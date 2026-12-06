// Risk R1 (SIS 05): parseTimeInput must reject times that are not real clock times.
import { describe, expect, test } from 'vitest';
import { parseTimeInput } from './lib/timeUtils';

describe('parseTimeInput', () => {
  test('R1 a time with 75 minutes ("12:75") is rejected, not read as 13:15', () => {
    expect(parseTimeInput('12:75')).toBeNull();
  });
  test('R1 hours outside 00-23 ("25:00", "-1:00") are rejected', () => {
    expect(parseTimeInput('25:00')).toBeNull();
    expect(parseTimeInput('-1:00')).toBeNull();
  });
  test('R1 real times still work: "00:00" is 0, "10:30" is 630, "23:59" is 1439', () => {
    expect(parseTimeInput('00:00')).toBe(0);
    expect(parseTimeInput('10:30')).toBe(630);
    expect(parseTimeInput('23:59')).toBe(1439);
  });
});
