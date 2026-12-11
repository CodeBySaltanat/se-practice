// Week 13, Issue #2: the regression test for a 121-minute request (case C3).
import { describe, expect, test } from 'vitest';
import { checkAvailability } from '@/contract/availability';
import { CONTRACT_BOOKINGS } from '@/lib/contractData';

const run = (start: string, durationMinutes: number) =>
  checkAvailability({ start, durationMinutes, roomBlocked: false, now: '09:00', bookings: CONTRACT_BOOKINGS });

describe('Week 13 - duration feedback', () => {
  test('C3: 121 minutes is too_long and says the limit', () => {
    const r = run('11:30', 121);
    expect(r.reasonCode).toBe('too_long');
    expect(r.isAvailable).toBe(false);
    expect(r.message).toContain('121');
    expect(r.message).toContain('120');
    expect(r.message).toBe('121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking.');
  });
  test('C2: 120 minutes is still available', () => {
    expect(run('11:30', 120)).toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });
});
