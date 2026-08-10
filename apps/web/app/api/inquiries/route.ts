import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import { parseServerEnvironment } from '@bestone/config';
import { prisma } from '@bestone/database';
import { inquiryRateLimitPolicies } from '@bestone/security';
import {
  createSha256Hmac,
  encryptPii,
  hashIpAddress,
  hashUserAgent,
  normalizeForHmac,
  verifyCsrfTokenPair,
  verifySignedFormIntent,
} from '@bestone/security/server';
import { inquirySubmissionSchema } from '@bestone/validation';
import {
  createHoneypotFieldName,
  isSuspiciouslyFastSubmission,
} from '@/lib/server/inquiry-form-security';
import { checkInMemorySlidingWindowRateLimit } from '@/lib/server/in-memory-rate-limit';
import { generateInquiryReference } from '@/lib/server/inquiry-reference';
import { getClientIpAddress, isAllowedOrigin } from '@/lib/server/request-context';
import { verifyTurnstileToken } from '@/lib/server/turnstile';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type JsonRecord = Record<string, unknown>;

function requireSecret(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(`${name} is not configured.`);
  }

  return value;
}

function jsonError(message: string, status: number, headers?: HeadersInit) {
  return NextResponse.json({ error: message }, headers ? { status, headers } : { status });
}

function safeSpamSuccess() {
  return NextResponse.json(
    {
      referenceNumber: generateInquiryReference(),
      status: 'submitted',
      duplicate: false,
    },
    { status: 200 },
  );
}

function toPrismaJson(value: unknown): Prisma.InputJsonValue {
  return JSON.parse(JSON.stringify(value)) as Prisma.InputJsonValue;
}

function calculateNights(checkInDate: string, checkOutDate: string): number {
  const checkIn = new Date(`${checkInDate}T00:00:00.000Z`);
  const checkOut = new Date(`${checkOutDate}T00:00:00.000Z`);
  return Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
}

async function recordSpamSignal(input: {
  ipAddressHash: string;
  sessionHash?: string;
  honeypotTriggered?: boolean;
  timeOnPageMs?: number;
  turnstileSuccess?: boolean;
  rateLimitTriggered?: boolean;
  riskScore?: number;
  classification: string;
  metadata?: JsonRecord;
}) {
  try {
    const data: Prisma.SpamSignalUncheckedCreateInput = {
      ipAddressHash: input.ipAddressHash,
      honeypotTriggered: input.honeypotTriggered ?? false,
      rateLimitTriggered: input.rateLimitTriggered ?? false,
      classification: input.classification,
      ...(input.sessionHash ? { sessionHash: input.sessionHash } : {}),
      ...(typeof input.timeOnPageMs === 'number' ? { timeOnPageMs: input.timeOnPageMs } : {}),
      ...(typeof input.turnstileSuccess === 'boolean'
        ? { turnstileSuccess: input.turnstileSuccess }
        : {}),
      ...(typeof input.riskScore === 'number' ? { riskScore: input.riskScore } : {}),
      ...(input.metadata ? { metadata: input.metadata as Prisma.InputJsonValue } : {}),
    };

    await prisma.spamSignal.create({ data });
  } catch {
    // Spam logging must never expose implementation details to a bot or block fake success handling.
  }
}

export async function POST(request: NextRequest) {
  let ipAddressHash = 'unavailable';

  try {
    const env = parseServerEnvironment(process.env);
    const appEnv = env.NEXT_PUBLIC_APP_ENV;
    const ipAddress = getClientIpAddress(request);
    const hmacPepper = requireSecret(env.PII_HMAC_PEPPER_BASE64, 'PII_HMAC_PEPPER_BASE64');
    ipAddressHash = hashIpAddress(ipAddress, hmacPepper);
    const userAgentHash = hashUserAgent(request.headers.get('user-agent') ?? '', hmacPepper);
    if (!request.headers.get('content-type')?.includes('application/json')) {
      return jsonError('Inquiry submissions must use JSON.', 415);
    }

    const contentLength = Number(request.headers.get('content-length') ?? '0');
    if (contentLength > 64 * 1024) {
      return jsonError('Inquiry submission is too large.', 413);
    }

    if (!isAllowedOrigin(request, [env.NEXT_PUBLIC_WEB_URL, env.NEXT_PUBLIC_ADMIN_URL])) {
      return jsonError('Request origin is not allowed.', 403);
    }

    const ipRateLimit = checkInMemorySlidingWindowRateLimit(
      ipAddressHash,
      inquiryRateLimitPolicies.byIp,
    );

    if (!ipRateLimit.allowed) {
      await recordSpamSignal({
        ipAddressHash,
        rateLimitTriggered: true,
        classification: 'rate_limited',
        metadata: { policy: inquiryRateLimitPolicies.byIp.name },
      });

      return jsonError('Too many inquiry attempts. Please try again later.', 429, {
        'Retry-After': Math.max(
          1,
          Math.ceil((ipRateLimit.resetAt.getTime() - Date.now()) / 1000),
        ).toString(),
      });
    }

    const body = (await request.json()) as JsonRecord;
    const csrfSecret = requireSecret(env.CSRF_HMAC_SECRET_BASE64, 'CSRF_HMAC_SECRET_BASE64');
    const formIntentSecret = requireSecret(
      env.FORM_INTENT_HMAC_SECRET_BASE64,
      'FORM_INTENT_HMAC_SECRET_BASE64',
    );
    const piiEncryptionKey = requireSecret(
      env.PII_ENCRYPTION_KEY_BASE64,
      'PII_ENCRYPTION_KEY_BASE64',
    );

    const submittedFormIntent = typeof body.formIntent === 'string' ? body.formIntent : '';
    const verifiedIntent = verifySignedFormIntent(submittedFormIntent, {
      keyBase64: formIntentSecret,
    });

    if (!verifiedIntent.ok || verifiedIntent.payload.routeContext !== 'inquiry') {
      return jsonError('Secure inquiry session has expired. Please refresh the form.', 400);
    }

    const expectedHoneypotFieldName = createHoneypotFieldName(verifiedIntent.payload, {
      keyBase64: formIntentSecret,
    });
    const honeypotValue = body[expectedHoneypotFieldName];
    const timeOnPageMs = Date.now() - verifiedIntent.payload.issuedAt;

    if (typeof honeypotValue === 'string' && honeypotValue.length > 0) {
      await recordSpamSignal({
        ipAddressHash,
        ...(verifiedIntent.payload.sessionHash
          ? { sessionHash: verifiedIntent.payload.sessionHash }
          : {}),
        honeypotTriggered: true,
        timeOnPageMs,
        riskScore: 99,
        classification: 'honeypot',
      });
      return safeSpamSuccess();
    }

    if (isSuspiciouslyFastSubmission(verifiedIntent.payload.issuedAt)) {
      await recordSpamSignal({
        ipAddressHash,
        ...(verifiedIntent.payload.sessionHash
          ? { sessionHash: verifiedIntent.payload.sessionHash }
          : {}),
        timeOnPageMs,
        riskScore: 80,
        classification: 'too_fast',
      });
      return safeSpamSuccess();
    }

    const submittedCsrfToken = typeof body.csrfToken === 'string' ? body.csrfToken : '';
    const csrfCookie = request.cookies.get('bestone.csrf')?.value;

    if (!verifyCsrfTokenPair(csrfCookie, submittedCsrfToken, { keyBase64: csrfSecret })) {
      return jsonError('Secure inquiry session is invalid. Please refresh the form.', 400);
    }

    const validation = inquirySubmissionSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Inquiry details are invalid.', details: validation.error.flatten() },
        { status: 400 },
      );
    }

    const data = validation.data;
    const sessionHash = verifiedIntent.payload.sessionHash ?? data.formIntent.slice(0, 32);

    const sessionRateLimit = checkInMemorySlidingWindowRateLimit(
      sessionHash,
      inquiryRateLimitPolicies.bySession,
    );

    if (!sessionRateLimit.allowed) {
      await recordSpamSignal({
        ipAddressHash,
        sessionHash,
        rateLimitTriggered: true,
        classification: 'session_rate_limited',
        metadata: { policy: inquiryRateLimitPolicies.bySession.name },
      });
      return jsonError('Too many inquiry attempts. Please try again later.', 429);
    }

    let turnstileSuccess: boolean | undefined;

    if (data.turnstileToken) {
      const verification = await verifyTurnstileToken(
        {
          token: data.turnstileToken,
          remoteIp: ipAddress,
          expectedAction: 'inquiry_submit',
        },
        env.TURNSTILE_SECRET_KEY || undefined,
      );
      turnstileSuccess = verification.success;

      if (!verification.success && appEnv === 'production') {
        await recordSpamSignal({
          ipAddressHash,
          sessionHash,
          turnstileSuccess: false,
          riskScore: 75,
          classification: 'turnstile_failed',
          metadata: { errorCodes: verification.errorCodes },
        });
        return safeSpamSuccess();
      }
    } else if (appEnv === 'production') {
      await recordSpamSignal({
        ipAddressHash,
        sessionHash,
        turnstileSuccess: false,
        riskScore: 65,
        classification: 'turnstile_missing',
      });
      return safeSpamSuccess();
    }

    const normalizedEmail = normalizeForHmac(data.guest.email);
    const guestEmailHmac = createSha256Hmac(normalizedEmail, { keyBase64: hmacPepper });
    const guestLastNameHmac = createSha256Hmac(normalizeForHmac(data.guest.lastName), {
      keyBase64: hmacPepper,
    });
    const emailRateLimit = checkInMemorySlidingWindowRateLimit(
      guestEmailHmac,
      inquiryRateLimitPolicies.byEmailHmac,
    );

    if (!emailRateLimit.allowed) {
      await recordSpamSignal({
        ipAddressHash,
        sessionHash,
        rateLimitTriggered: true,
        classification: 'email_rate_limited',
        metadata: { policy: inquiryRateLimitPolicies.byEmailHmac.name },
      });
      return jsonError('Too many inquiry attempts. Please try again later.', 429);
    }

    const property = await prisma.property.findFirst({
      where: {
        id: data.propertyId,
        isActive: true,
        operationalConfig: {
          inquiryEnabled: true,
        },
      },
      include: { operationalConfig: true },
    });

    if (!property) {
      return jsonError('Selected property is not currently accepting inquiries.', 400);
    }

    const duplicate = await prisma.reservationInquiry.findFirst({
      where: {
        guestEmailHmac,
        propertyId: data.propertyId,
        checkInDate: new Date(`${data.stayDetails.checkInDate}T00:00:00.000Z`),
        submittedAt: {
          gte: new Date(Date.now() - 24 * 60 * 60 * 1000),
        },
      },
      select: {
        id: true,
        referenceNumber: true,
        status: true,
      },
    });

    if (duplicate) {
      await prisma.auditLog.create({
        data: {
          actorType: 'system',
          action: 'DUPLICATE_INQUIRY_RETURNED',
          resourceType: 'reservation_inquiry',
          resourceId: duplicate.id,
          propertyId: data.propertyId,
          inquiryId: duplicate.id,
          ipAddressHash,
          metadata: { status: duplicate.status },
        },
      });

      return NextResponse.json({
        referenceNumber: duplicate.referenceNumber,
        status: duplicate.status,
        duplicate: true,
      });
    }

    const nights = calculateNights(data.stayDetails.checkInDate, data.stayDetails.checkOutDate);

    if (nights < 1 || nights > 365) {
      return jsonError('Stay duration is invalid.', 400);
    }

    const encryptionKeyMaterial = {
      keyBase64: piiEncryptionKey,
      version: env.PII_ENCRYPTION_KEY_VERSION,
    };
    const referenceNumber = generateInquiryReference();
    const now = new Date();
    const inquiry = await prisma.reservationInquiry.create({
      data: {
        referenceNumber,
        propertyId: data.propertyId,
        targetRoomSanityId: data.targetRoomSanityId ?? null,
        targetRoomName: data.targetRoomName ?? null,
        status: 'submitted',
        channel: 'web_form',
        guestFirstNameEncrypted: toPrismaJson(
          encryptPii(data.guest.firstName, encryptionKeyMaterial),
        ),
        guestLastNameEncrypted: toPrismaJson(
          encryptPii(data.guest.lastName, encryptionKeyMaterial),
        ),
        guestEmailEncrypted: toPrismaJson(encryptPii(data.guest.email, encryptionKeyMaterial)),
        guestPhoneEncrypted: data.guest.phone
          ? toPrismaJson(encryptPii(data.guest.phone, encryptionKeyMaterial))
          : Prisma.JsonNull,
        guestEmailHmac,
        guestLastNameHmac,
        guestCountry: data.guest.countryCode,
        preferredContact: data.guest.preferredContactMethod,
        preferredContactTimeEncrypted: data.guest.preferredContactTime
          ? toPrismaJson(encryptPii(data.guest.preferredContactTime, encryptionKeyMaterial))
          : Prisma.JsonNull,
        checkInDate: new Date(`${data.stayDetails.checkInDate}T00:00:00.000Z`),
        checkOutDate: new Date(`${data.stayDetails.checkOutDate}T00:00:00.000Z`),
        nights,
        adults: data.stayDetails.adults,
        children: data.stayDetails.children,
        childrenAges: data.stayDetails.childrenAges,
        specialOccasion: data.stayDetails.specialOccasion ?? null,
        specialRequestsEncrypted: data.stayDetails.specialRequests
          ? toPrismaJson(encryptPii(data.stayDetails.specialRequests, encryptionKeyMaterial))
          : Prisma.JsonNull,
        budgetIndicator: data.stayDetails.budgetIndicator ?? null,
        packageInterest: data.stayDetails.packageInterest,
        userAgentHash,
        ipAddressHash,
        sessionHash,
        gdprConsent: data.gdprConsent,
        gdprConsentAt: now,
        marketingOptIn: data.marketingOptIn,
        dataRetentionExpiresAt: new Date(Date.now() + 3 * 365 * 24 * 60 * 60 * 1000),
        statusHistory: {
          create: {
            nextStatus: 'submitted',
            actorType: 'system',
            reason: 'Inquiry submitted through secure public form.',
          },
        },
        auditLogs: {
          create: {
            actorType: 'public_guest',
            action: 'INQUIRY_CREATED',
            resourceType: 'reservation_inquiry',
            propertyId: data.propertyId,
            ipAddressHash,
            metadata: {
              channel: 'web_form',
              turnstileSuccess,
              timeOnPageMs,
            },
          },
        },
        emailNotifications: {
          create: [
            {
              recipientType: 'guest',
              recipientEmail: data.guest.email,
              templateKey: 'guest-inquiry-confirmation',
              status: 'queued',
            },
            {
              recipientType: 'staff',
              recipientEmail: env.RESEND_FROM_EMAIL || 'reservations@bestone.example',
              templateKey: 'staff-inquiry-notification',
              status: 'queued',
            },
          ],
        },
      },
      select: {
        id: true,
        referenceNumber: true,
        status: true,
      },
    });

    return NextResponse.json(
      {
        referenceNumber: inquiry.referenceNumber,
        status: inquiry.status,
        duplicate: false,
      },
      { status: 201 },
    );
  } catch (error) {
    await recordSpamSignal({
      ipAddressHash,
      classification: 'server_error',
      metadata: { name: error instanceof Error ? error.name : 'UnknownError' },
    });

    return jsonError(
      'We could not process your inquiry. Please try again or contact the property directly.',
      500,
    );
  }
}
