# AGENTS.md — Smart Campus Room Availability Checker

Read this file before you change anything in this folder.

## Purpose

A small React + TypeScript page for students: filter a fictional catalog of campus rooms by the
number of attendees and the equipment needed, pick a room, and check whether a time slot is free.
It only checks; it never books, saves or sends anything. All data is fictional.

## Architecture

- `src/rooms.ts` — the `Room` type, the `EQUIPMENT` list and the five fictional `ROOMS` (data only).
- `src/filter.ts` — `filterRooms`: capacity >= attendees, and ALL selected equipment.
- `src/booking.ts` — the booking rules (AC1-AC5): `canBook`, `checkRoom` (the chosen room's own
  bookings), `unavailableReasons` (the text shown under "Unavailable"). The only place rules live.
- `src/lib/timeUtils.ts` — time text only: labels, `parseTimeInput`, `toTimeInput`.
- `src/components/` — the page (`RoomChecker`, `FilterPanel`, `Timeline`). UI only, no rules.
- `src/*.test.ts` — the Vitest tests.

## Setup

```
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173). Node 18 or newer.

## Safe commands

- Install: `npm install`
- Tests: `npm test` (runs `vitest run`; `npx vitest run` is the same)
- Lint: `npm run lint`
- Type check: `npm run typecheck`
- Build: `npm run build`
- Run locally: `npm run dev`

## Coding conventions

- TypeScript, strict mode; import with the `@/` alias (see `vite.config.ts`).
- Times are whole minutes after midnight (600 = 10:00); a day is 0-1440.
- Booking rules only in `src/booking.ts`; components never repeat a rule or hold room data.
- Functions in `src/booking.ts` and `src/filter.ts` are pure: they never change their inputs.
- Touching endpoints are allowed (a request may start when a booking ends).

## Test expectations

- `npm test` must pass with no failures before a change is proposed as done; report the counts.
- `npm run lint`, `npm run typecheck` and `npm run build` must pass too.
- Never delete, skip (`.skip`, `.todo`) or weaken an existing test; a new rule needs a new test.
- A fix for a risk gets a test named after it (`R1 ...`) that fails before the fix.

## Forbidden actions

- Never commit secrets: no API keys, tokens, passwords or `.env` files.
- Never deploy to production or publish the page anywhere.
- Never run destructive commands (`rm -rf`, `git reset --hard`, `git push --force`, deleting files
  outside your task).
- Never add, remove or upgrade dependencies (`package.json`, `package-lock.json`) without a human
  review.
- No real personal data, no login, no database, no network calls.
- A human reviews and approves every change before it is merged.
