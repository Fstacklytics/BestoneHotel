# State Management Boundaries — Bestone Hotel

## Purpose

This document defines how server state and client state are separated.

## Server State

Server state is data that originates outside the UI runtime:

- Properties.
- Rooms.
- Stories.
- Galleries.
- Dining venues.
- Experiences.
- Inquiries.
- Admin profiles.
- Admin users.

Server state must be fetched through services.

Future client-side querying may use:

- React Server Components where possible.
- TanStack Query for client-interactive admin/filter experiences.

## Client State

Client state is temporary UI state:

- Active gallery image.
- Mobile menu open/closed.
- Current inquiry form step.
- Filter panel open/closed.
- Active tabs.
- Local unsaved form state.

Client state must not store canonical server records.

## Rules

1. Do not put server records into client state stores.
2. Do not put UI-only state into server query caches.
3. Do not store decrypted PII in long-lived client state.
4. Do not persist inquiry form data to localStorage without privacy approval.
5. Do not expose service-role data to client components.

## Current Implementation

Phase 6 establishes services and mocks only. Global client stores are intentionally not introduced yet because no complex interactive state requires them at this phase.
