# No-IBE Language Audit — Bestone Hotel Phase 1

## Purpose

This audit confirms that Phase 1 copy does not imply instant booking, payment, live rates, or live availability.

## Approved Language

Approved concepts:

- Manual inquiry.
- Reservations team follow-up.
- Submit inquiry.
- Begin a personal inquiry.
- Static display-only rate.
- Rates are indicative and subject to availability.
- This is not a booking confirmation.

## Forbidden Phase 1 Language

Do not use guest-facing CTAs such as:

- Book Now.
- Check Availability.
- Confirm Booking.
- Pay Now.
- Enter Card Details.
- Guaranteed Rate.
- Instant Confirmation.

## Current Static Audit

Script:

```bash
node scripts/phase-11-static-audit.mjs
```

Current result:

```text
Passed
```

## Notes

The codebase may contain explanatory references to booking engines in disclaimers, documentation, or boundary language. These are acceptable when used to clarify that Phase 1 does not include booking-engine behavior.

Guest-facing calls to action must remain inquiry-led.
