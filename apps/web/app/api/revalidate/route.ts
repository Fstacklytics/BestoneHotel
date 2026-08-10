import { createHmac, timingSafeEqual } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import { parseServerEnvironment } from '@bestone/config';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface SanityWebhookPayload {
  _type?: string;
  slug?: { current?: string } | string;
  propertySlug?: string;
}

function verifyWebhookSignature(
  body: string,
  signature: string | null,
  secret: string | undefined,
): boolean {
  if (!secret || !signature) {
    return false;
  }

  const expected = createHmac('sha256', secret).update(body, 'utf8').digest('hex');
  const normalizedSignature = signature.replace(/^sha256=/, '');
  const expectedBuffer = Buffer.from(expected, 'hex');
  const actualBuffer = Buffer.from(normalizedSignature, 'hex');

  if (expectedBuffer.length !== actualBuffer.length) {
    return false;
  }

  return timingSafeEqual(expectedBuffer, actualBuffer);
}

function getSlug(payload: SanityWebhookPayload): string | undefined {
  if (typeof payload.slug === 'string') {
    return payload.slug;
  }

  return payload.slug?.current;
}

function revalidateForPayload(payload: SanityWebhookPayload) {
  revalidateTag('sanity-content');

  if (payload._type === 'brandSettings') {
    revalidatePath('/');
    revalidatePath('/collection');
    revalidatePath('/hotels');
    return;
  }

  if (payload._type === 'property') {
    const slug = getSlug(payload);
    revalidatePath('/');
    revalidatePath('/collection');
    revalidatePath('/hotels');
    if (slug) {
      revalidatePath(`/hotels/${slug}`);
      revalidatePath(`/hotels/${slug}/rooms-and-suites`);
      revalidatePath(`/hotels/${slug}/dining`);
      revalidatePath(`/hotels/${slug}/experiences`);
      revalidatePath(`/hotels/${slug}/wellness`);
      revalidatePath(`/hotels/${slug}/events-and-weddings`);
      revalidatePath(`/hotels/${slug}/gallery`);
    }
    return;
  }

  if (payload._type === 'roomSuite') {
    if (payload.propertySlug) {
      revalidatePath(`/hotels/${payload.propertySlug}`);
      revalidatePath(`/hotels/${payload.propertySlug}/rooms-and-suites`);
    }
    return;
  }

  if (payload._type === 'story') {
    const slug = getSlug(payload);
    revalidatePath('/');
    revalidatePath('/stories');
    if (slug) {
      revalidatePath(`/stories/${slug}`);
    }
    return;
  }

  if (payload.propertySlug) {
    revalidatePath(`/hotels/${payload.propertySlug}`);
  }
}

export async function POST(request: NextRequest) {
  const env = parseServerEnvironment(process.env);
  const body = await request.text();
  const signature =
    request.headers.get('x-sanity-signature') ?? request.headers.get('sanity-webhook-signature');

  if (!verifyWebhookSignature(body, signature, env.SANITY_REVALIDATE_SECRET || undefined)) {
    return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 401 });
  }

  const payload = JSON.parse(body) as SanityWebhookPayload;
  revalidateForPayload(payload);

  return NextResponse.json({ revalidated: true, type: payload._type ?? 'unknown' });
}
