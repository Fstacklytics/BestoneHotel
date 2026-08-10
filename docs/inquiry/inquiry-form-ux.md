# Inquiry Form UX — Bestone Hotel Phase 8

## Implemented Components

Created:

```text
apps/web/components/inquiry/inquiry-form-client.tsx
```

Updated:

```text
apps/web/components/cta/inquiry-form-shell.tsx
```

## Form Model

The form is a three-step client experience:

1. Stay details.
2. Guest details.
3. Review, special requests, and consent.

## Security UX

The form uses invisible controls:

- Signed form intent.
- CSRF token.
- Dynamic honeypot field.
- Optional Turnstile token hook.

There is no default visible CAPTCHA.

## Confirmation UX

On successful submission, the guest sees:

- Inquiry reference number.
- Manual inquiry confirmation language.
- Clarification that this is not a booking confirmation.

## Failure UX

Failures produce human-readable messages and do not expose raw server errors.

## Phase 1 Language Boundary

The form must continue to communicate:

- Manual inquiry.
- Team follow-up.
- No confirmed booking.
- No live availability.
- No payment.
