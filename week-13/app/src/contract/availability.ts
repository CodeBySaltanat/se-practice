// Part 2 of 3: the AVAILABILITY CALCULATION. Deterministic: no clock, no I/O, never changes its
// inputs. The rules and their order are the ones in src/booking.ts (availabilityReason), which are
// the contract's rules 1-6 (README 3.3); this file only adds the start + duration input and the message.
import { availabilityReason, overlaps, type ReasonCode } from '@/booking';
import { validateInput } from './validation';
import { ROOM_NAME, type ContractBooking } from '@/lib/contractData';

export type AvailabilityRequest = {
  start: string; // "HH:MM"
  durationMinutes: string | number;
  roomBlocked: boolean;
  now: string; // "HH:MM"
  bookings: readonly ContractBooking[];
};

export type AvailabilityResult = { isAvailable: boolean; reasonCode: ReasonCode; message: string };

export function hhmm(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

const DURATION_MESSAGE = 'Enter a duration from 1 to 120 minutes.';

export function checkAvailability(req: AvailabilityRequest): AvailabilityResult {
  const input = validateInput(req);
  if (!input.ok) return { isAvailable: false, reasonCode: 'invalid_time', message: input.message };

  const { start, end, now } = input;
  const reasonCode = availabilityReason({ start, end, now, blocked: req.roomBlocked, bookings: req.bookings });

  switch (reasonCode) {
    case 'invalid_time':
      return { isAvailable: false, reasonCode, message: DURATION_MESSAGE };
    case 'past_time':
      return { isAvailable: false, reasonCode, message: 'Choose a start time later than now.' };
    case 'too_long':
      return {
        isAvailable: false,
        reasonCode,
        message: `${input.durationMinutes} minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking.`,
      };
    case 'room_blocked':
      return { isAvailable: false, reasonCode, message: `${ROOM_NAME} is blocked.` };
    case 'overlap': {
      const hit = req.bookings.find((b) => overlaps({ start, end }, b));
      const which = hit ? ` ${hit.id} ${hhmm(hit.start)}-${hhmm(hit.end)}` : '';
      return { isAvailable: false, reasonCode, message: `Overlaps the booking${which}.` };
    }
    case 'available':
      return { isAvailable: true, reasonCode, message: `${ROOM_NAME} is available ${hhmm(start)}-${hhmm(end)}.` };
  }
}
