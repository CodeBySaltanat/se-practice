// The booking rules (AC1-AC5, plus the R2 check of the schedule), written once as a list of
// rule objects (Strategy).
// canBook asks "does any rule fail?"; unavailableReasons asks "which rules fail?".
// Both read the same list, so a condition can no longer be changed in one place only.

export type Interval = { start: number; end: number };

export const MAX_BOOKING_MINUTES = 120;

type Request = { start: number; end: number; now: number; blocked: boolean; bookings: Interval[] };

type Rule = {
  // false when the rule does not apply yet (the time range itself is invalid)
  applies: (r: Request) => boolean;
  fails: (r: Request) => boolean;
  message: string;
};

const validRange = (r: Request) => 0 <= r.start && r.start < r.end && r.end <= 1440;

// Order = the order of the messages on the page.
const RULES: Rule[] = [
  {
    applies: () => true,
    fails: (r) => !validRange(r),
    message: 'The start time must be earlier than the end time, within the day.',
  },
  {
    applies: validRange,
    fails: (r) => !(r.start > r.now),
    message: 'The start time must be after the current time.',
  },
  {
    applies: validRange,
    fails: (r) => r.end - r.start > MAX_BOOKING_MINUTES,
    message: `A booking cannot be longer than ${MAX_BOOKING_MINUTES} minutes.`,
  },
  {
    applies: () => true,
    // risk R2: a booking whose end is not after its start overlaps nothing, so it would
    // let a booked time through; the schedule cannot be trusted, so refuse.
    fails: (r) => r.bookings.some((b) => !(Number.isFinite(b.start) && Number.isFinite(b.end) && b.start < b.end)),
    message: 'The schedule of this room contains an invalid booking.',
  },
  {
    applies: validRange,
    // touching endpoints are allowed (AC4)
    fails: (r) => r.bookings.some((b) => r.start < b.end && r.end > b.start),
    message: 'The time overlaps an existing booking of this room.',
  },
  {
    applies: () => true,
    fails: (r) => r.blocked,
    message: 'This room is blocked.',
  },
];

function failingRules(r: Request): Rule[] {
  return RULES.filter((rule) => rule.applies(r) && rule.fails(r));
}

export function canBook({ start, end, now, blocked, bookings }: {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: { start: number; end: number }[];
}): boolean {
  return failingRules({ start, end, now, blocked, bookings }).length === 0;
}

// The availability check for one room of the catalog (F3, F5): the chosen room's own
// blocked status and bookings go into canBook. An unknown id is not available.
// Nothing is changed (AC5): canBook only reads its input.
export function checkRoom(
  rooms: { id: string; blocked: boolean; bookings: Interval[] }[],
  roomId: string,
  request: { start: number; end: number; now: number },
): boolean {
  const room = rooms.find((r) => r.id === roomId);
  if (!room) return false;
  return canBook({ ...request, blocked: room.blocked, bookings: room.bookings });
}

// Why a request is Unavailable, in words for the page (AC6): the messages of the failing rules.
export function unavailableReasons(
  room: { blocked: boolean; bookings: Interval[] },
  request: { start: number; end: number; now: number },
): string[] {
  return failingRules({ ...request, blocked: room.blocked, bookings: room.bookings }).map((rule) => rule.message);
}
