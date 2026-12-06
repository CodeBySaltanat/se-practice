// Week 12: the eight cases T1-T8 of README 3.5, run on the code build's calculation.
import { describe, expect, test } from 'vitest';
import { checkAvailability } from '@/contract/availability';
import { parseDuration, parseHHMM, validateInput } from '@/contract/validation';
import { CONTRACT_BOOKINGS } from '@/lib/contractData';

const run = (start: string, durationMinutes: string | number, roomBlocked = false) =>
  checkAvailability({ start, durationMinutes, roomBlocked, now: '09:00', bookings: CONTRACT_BOOKINGS });

describe('Week 12 contract - T1-T8', () => {
  test('T1 11:30, 60 min is Available - available', () => {
    expect(run('11:30', 60)).toEqual({ isAvailable: true, reasonCode: 'available', message: 'Room A-101 is available 11:30-12:30.' });
  });
  test('T2 10:30, 60 min is Unavailable - overlap with B1', () => {
    expect(run('10:30', 60)).toEqual({ isAvailable: false, reasonCode: 'overlap', message: 'Overlaps the booking B1 10:00-11:00.' });
  });
  test('T3 11:30, 60 min, blocked is Unavailable - room_blocked', () => {
    expect(run('11:30', 60, true)).toMatchObject({ isAvailable: false, reasonCode: 'room_blocked' });
  });
  test('T4 11:30, 0 min is a validation error - invalid_time', () => {
    expect(run('11:30', 0)).toMatchObject({ isAvailable: false, reasonCode: 'invalid_time' });
  });
  test('T5 11:30, 121 min is a validation error - too_long', () => {
    expect(run('11:30', 121)).toMatchObject({ isAvailable: false, reasonCode: 'too_long' });
  });
  test('T6 08:00, 30 min at 09:00 is a validation error - past_time', () => {
    expect(run('08:00', 30)).toMatchObject({ isAvailable: false, reasonCode: 'past_time' });
  });
  test('T7 13:00, 60 min ends when B2 starts and is Available - available', () => {
    expect(run('13:00', 60)).toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });
  test('T8 after T1-T7 the bookings are still exactly B1 and B2 - unchanged', () => {
    const before = JSON.stringify(CONTRACT_BOOKINGS);
    run('11:30', 60); run('10:30', 60); run('11:30', 60, true); run('11:30', 0);
    run('11:30', 121); run('08:00', 30); run('13:00', 60);
    expect(JSON.stringify(CONTRACT_BOOKINGS)).toBe(before);
    expect(CONTRACT_BOOKINGS.map((b) => `${b.id} ${b.start}-${b.end}`)).toEqual(['B1 600-660', 'B2 840-900']);
    expect(Object.isFrozen(CONTRACT_BOOKINGS)).toBe(true);
  });
});

describe('Week 12 contract - validation and hostile input (SC6)', () => {
  test('a duration of abc, -5, 30.5 or an HTML string is invalid_time', () => {
    for (const d of ['abc', '-5', '30.5', '<img src=x onerror=alert(1)>', '']) {
      expect(run('11:30', d)).toMatchObject({ isAvailable: false, reasonCode: 'invalid_time' });
    }
  });
  test('an end after 24:00 is invalid_time (rule 1 comes before too_long)', () => {
    expect(run('23:30', 60).reasonCode).toBe('invalid_time');
  });
  test('rule order: a past start that is also too long gives past_time', () => {
    expect(run('08:00', 121).reasonCode).toBe('past_time');
  });
  test('parseHHMM accepts 00:00-23:59 only; parseDuration accepts digits only', () => {
    expect(parseHHMM('11:30')).toBe(690);
    expect(parseHHMM('24:00')).toBeNull();
    expect(parseHHMM('12:75')).toBeNull();
    expect(parseDuration('60')).toBe(60);
    expect(parseDuration('-5')).toBeNull();
    expect(validateInput({ start: 'x', durationMinutes: 60, now: '09:00' }).ok).toBe(false);
  });
});
