// Part 1 of 3: VALIDATION. Turns the raw inputs of the page into minutes, or says which input is
// unusable. No booking rule here: it never decides Available / Unavailable.

export type ValidInput = { ok: true; start: number; end: number; now: number; durationMinutes: number };
export type InvalidInput = { ok: false; message: string };

// "HH:MM" from 00:00 to 23:59, or null.
export function parseHHMM(value: string): number | null {
  const m = /^(\d{2}):(\d{2})$/.exec((value ?? '').trim());
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return null;
  return h * 60 + min;
}

// A whole number of minutes written with digits only ("60"), or null ("abc", "-5", "30.5", "").
export function parseDuration(value: string | number): number | null {
  const text = String(value ?? '').trim();
  if (!/^\d+$/.test(text)) return null;
  return Number(text);
}

export function validateInput(raw: { start: string; durationMinutes: string | number; now: string }): ValidInput | InvalidInput {
  const now = parseHHMM(raw.now);
  if (now === null) return { ok: false, message: 'Enter the current time as HH:MM.' };
  const start = parseHHMM(raw.start);
  if (start === null) return { ok: false, message: 'Enter a start time as HH:MM.' };
  const durationMinutes = parseDuration(raw.durationMinutes);
  if (durationMinutes === null) return { ok: false, message: 'Enter a duration from 1 to 120 minutes.' };
  // 0 minutes and an end after 24:00 are left to the rules (rule 1, invalid_time), not decided here.
  return { ok: true, start, end: start + durationMinutes, now, durationMinutes };
}
