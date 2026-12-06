// The fixed data of the Week 12 contract (README section 3.1). Fictional room, fictional bookings.
// Frozen, so no check can change them (SC5, T8).
import type { Interval } from '@/booking';

export type ContractBooking = Readonly<Interval & { id: string }>;

export const ROOM_NAME = 'Room A-101';

export const CONTRACT_BOOKINGS: readonly ContractBooking[] = Object.freeze([
  Object.freeze({ id: 'B1', start: 600, end: 660 }), // 10:00-11:00
  Object.freeze({ id: 'B2', start: 840, end: 900 }), // 14:00-15:00
]);

export const DEFAULT_NOW = '09:00';
