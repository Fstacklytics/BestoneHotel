'use client';

import { useEffect, useMemo, useState } from 'react';
import { Button, Checkbox, Field, Input, Textarea } from '@bestone/ui';
import { TurnstileWidget } from '@/components/forms/turnstile-widget';
import type { InquiryReferenceResponse, PropertySummary } from '@bestone/types';

interface FormIntentResponse {
  csrfToken: string;
  formIntent: string;
  honeypotFieldName: string;
  expiresAt: number;
}

export function InquiryFormClient({
  properties,
  selectedProperty,
  selectedRoomSlug,
}: {
  properties: PropertySummary[];
  selectedProperty?: PropertySummary | undefined;
  selectedRoomSlug?: string | undefined;
}) {
  const [step, setStep] = useState(1);
  const [intent, setIntent] = useState<FormIntentResponse | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<InquiryReferenceResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const intentUrl = useMemo(() => {
    const params = new URLSearchParams();
    if (selectedProperty) {
      params.set('propertySlug', selectedProperty.slug);
    }
    if (selectedRoomSlug) {
      params.set('roomSlug', selectedRoomSlug);
    }
    const query = params.toString();
    return `/api/inquiries/form-intent${query ? `?${query}` : ''}`;
  }, [selectedProperty, selectedRoomSlug]);

  useEffect(() => {
    let active = true;

    async function loadIntent() {
      try {
        const response = await fetch(intentUrl, { cache: 'no-store' });
        if (!response.ok) {
          throw new Error('Secure form session could not be created.');
        }
        const payload = (await response.json()) as FormIntentResponse;
        if (active) {
          setIntent(payload);
        }
      } catch {
        if (active) {
          setError('The secure inquiry form is not configured in this environment.');
        }
      }
    }

    void loadIntent();

    return () => {
      active = false;
    };
  }, [intentUrl]);

  async function submitInquiry(formData: FormData) {
    setIsSubmitting(true);
    setError(null);

    try {
      if (!intent) {
        throw new Error('Secure form session is not ready.');
      }

      const getFormString = (name: string, fallback = ''): string => {
        const val = formData.get(name);
        return typeof val === 'string' ? val : fallback;
      };

      const propertyId = getFormString('propertyId');
      const payload: Record<string, unknown> = {
        propertyId,
        targetRoomName: selectedRoomSlug,
        guest: {
          firstName: getFormString('firstName'),
          lastName: getFormString('lastName'),
          email: getFormString('email'),
          phone: getFormString('phone') || undefined,
          countryCode: getFormString('countryCode', 'US'),
          preferredContactMethod: getFormString('preferredContactMethod', 'email'),
          preferredContactTime: getFormString('preferredContactTime') || undefined,
        },
        stayDetails: {
          checkInDate: getFormString('checkInDate'),
          checkOutDate: getFormString('checkOutDate'),
          adults: Number(formData.get('adults') ?? 2),
          children: Number(formData.get('children') ?? 0),
          childrenAges: [],
          specialOccasion: getFormString('specialOccasion') || undefined,
          specialRequests: getFormString('specialRequests') || undefined,
          packageInterest: [],
        },
        gdprConsent: formData.get('gdprConsent') === 'on',
        marketingOptIn: formData.get('marketingOptIn') === 'on',
        formIntent: intent.formIntent,
        csrfToken: intent.csrfToken,
        turnstileToken: turnstileToken ?? undefined,
        honeypot: '',
      };
      payload[intent.honeypotFieldName] = getFormString(intent.honeypotFieldName);

      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const responsePayload = (await response.json()) as
        | InquiryReferenceResponse
        | { error?: string };

      if (!response.ok) {
        throw new Error(
          'error' in responsePayload ? responsePayload.error : 'Inquiry submission failed.',
        );
      }

      setResult(responsePayload as InquiryReferenceResponse);
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : 'We could not submit your inquiry. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (result) {
    return (
      <div className="border border-border-accent bg-surface-elevated p-8 md:p-10">
        <p className="text-xs uppercase tracking-[0.22em] text-accent-readable">Inquiry Received</p>
        <h2 className="mt-4 font-display text-4xl tracking-[-0.025em] text-text-primary">
          {result.referenceNumber}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-text-secondary">
          Thank you. Our reservations team will review your inquiry and respond personally. This is
          not a booking confirmation.
        </p>
        {result.duplicate ? (
          <p className="mt-4 text-sm text-text-secondary">
            We found a recent matching inquiry and returned the existing reference number.
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void submitInquiry(new FormData(event.currentTarget));
      }}
      className="space-y-8"
    >
      <input
        type="hidden"
        name={intent?.honeypotFieldName ?? 'bestone_placeholder'}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="flex gap-3 text-xs uppercase tracking-[0.18em] text-text-secondary">
        <span className={step === 1 ? 'text-accent-readable' : ''}>Stay</span>
        <span>—</span>
        <span className={step === 2 ? 'text-accent-readable' : ''}>Guest</span>
        <span>—</span>
        <span className={step === 3 ? 'text-accent-readable' : ''}>Review</span>
      </div>

      {error ? (
        <p className="border border-error/40 p-4 text-sm leading-6 text-error">{error}</p>
      ) : null}

      <div className={step === 1 ? 'grid gap-6 md:grid-cols-2' : 'hidden'}>
        <Field label="Property" htmlFor="propertyId">
          <select
            id="propertyId"
            name="propertyId"
            defaultValue={selectedProperty?.id ?? ''}
            required
            className="min-h-12 w-full border border-border-subtle bg-surface px-4 text-text-primary"
          >
            <option value="">Select a property</option>
            {properties.map((property) => (
              <option key={property.id} value={property.id}>
                {property.displayName}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Arrival" htmlFor="checkInDate">
          <Input id="checkInDate" name="checkInDate" type="date" required />
        </Field>
        <Field label="Departure" htmlFor="checkOutDate">
          <Input id="checkOutDate" name="checkOutDate" type="date" required />
        </Field>
        <Field label="Adults" htmlFor="adults">
          <Input
            id="adults"
            name="adults"
            type="number"
            min={1}
            max={20}
            defaultValue={2}
            required
          />
        </Field>
        <Field label="Children" htmlFor="children">
          <Input
            id="children"
            name="children"
            type="number"
            min={0}
            max={20}
            defaultValue={0}
            required
          />
        </Field>
        <Field label="Special Occasion" htmlFor="specialOccasion">
          <Input
            id="specialOccasion"
            name="specialOccasion"
            placeholder="Anniversary, honeymoon, celebration"
          />
        </Field>
      </div>

      <div className={step === 2 ? 'grid gap-6 md:grid-cols-2' : 'hidden'}>
        <Field label="First Name" htmlFor="firstName">
          <Input id="firstName" name="firstName" required />
        </Field>
        <Field label="Last Name" htmlFor="lastName">
          <Input id="lastName" name="lastName" required />
        </Field>
        <Field label="Email" htmlFor="email">
          <Input id="email" name="email" type="email" required />
        </Field>
        <Field label="Phone" htmlFor="phone">
          <Input id="phone" name="phone" />
        </Field>
        <Field label="Country Code" htmlFor="countryCode">
          <Input id="countryCode" name="countryCode" defaultValue="US" maxLength={2} required />
        </Field>
        <Field label="Preferred Contact" htmlFor="preferredContactMethod">
          <select
            id="preferredContactMethod"
            name="preferredContactMethod"
            className="min-h-12 w-full border border-border-subtle bg-surface px-4 text-text-primary"
          >
            <option value="email">Email</option>
            <option value="phone">Phone</option>
            <option value="whatsapp">WhatsApp</option>
          </select>
        </Field>
        <div className="md:col-span-2">
          <Field label="Preferred Contact Time" htmlFor="preferredContactTime">
            <Input
              id="preferredContactTime"
              name="preferredContactTime"
              placeholder="Mornings, Eastern Time"
            />
          </Field>
        </div>
      </div>

      <div className={step === 3 ? 'space-y-6' : 'hidden'}>
        <Field label="Special Requests" htmlFor="specialRequests">
          <Textarea
            id="specialRequests"
            name="specialRequests"
            maxLength={2000}
            placeholder="Share any preferences, occasions, or questions for our reservations team."
          />
        </Field>
        <Checkbox
          name="gdprConsent"
          required
          label="I consent to Bestone Hotel processing this inquiry and contacting me according to the privacy policy."
        />
        <Checkbox
          name="marketingOptIn"
          label="I would like to receive occasional Bestone editorial and offer communications."
        />
        <TurnstileWidget onToken={setTurnstileToken} />
      </div>

      <div className="flex flex-wrap gap-4">
        {step > 1 ? (
          <Button type="button" tone="secondary" onClick={() => setStep((current) => current - 1)}>
            Back
          </Button>
        ) : null}
        {step < 3 ? (
          <Button type="button" onClick={() => setStep((current) => current + 1)}>
            Continue
          </Button>
        ) : (
          <Button type="submit" disabled={isSubmitting || !intent}>
            {isSubmitting ? 'Submitting' : 'Submit Inquiry'}
          </Button>
        )}
      </div>
    </form>
  );
}
