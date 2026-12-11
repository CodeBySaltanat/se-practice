// Part 3 of 3: the UI DISPLAY. Holds the form state and shows the result of checkAvailability.
// No rule here. All text is rendered as React text (escaped), never as HTML.
import { useMemo, useState } from 'react';
import { CalendarClock, CheckCircle2, XCircle } from 'lucide-react';
import { checkAvailability, hhmm } from '@/contract/availability';
import { CONTRACT_BOOKINGS, DEFAULT_NOW, ROOM_NAME } from '@/lib/contractData';

const field =
  'w-full rounded-lg border border-slate-300 px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-emerald-500';

export default function ContractChecker() {
  const [start, setStart] = useState('11:30');
  const [duration, setDuration] = useState('60');
  const [blocked, setBlocked] = useState<'no' | 'yes'>('no');
  const [now, setNow] = useState(DEFAULT_NOW);

  const result = useMemo(
    () =>
      checkAvailability({
        start,
        durationMinutes: duration,
        roomBlocked: blocked === 'yes',
        now,
        bookings: CONTRACT_BOOKINGS,
      }),
    [start, duration, blocked, now],
  );

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-5 flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 shrink-0 rounded-lg bg-emerald-600 text-white">
            <CalendarClock size={22} />
          </div>
          <div className="min-w-0">
            <h1 className="text-lg sm:text-2xl font-semibold text-slate-900">Smart Campus - {ROOM_NAME}</h1>
            <p className="text-sm text-slate-500">Choose a start time and a duration. Fictional data only.</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 grid gap-6 md:grid-cols-2">
        <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h2 className="text-base font-semibold text-slate-900 mb-4">Request</h2>
          <div className="grid gap-4">
            <label className="block text-sm font-medium text-slate-700">
              Start (HH:MM)
              <input type="time" value={start} onChange={(e) => setStart(e.target.value)} className={`${field} mt-1`} />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Duration (minutes)
              <input
                type="text"
                inputMode="numeric"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className={`${field} mt-1`}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Room blocked
              <select value={blocked} onChange={(e) => setBlocked(e.target.value as 'no' | 'yes')} className={`${field} mt-1`}>
                <option value="no">no</option>
                <option value="yes">yes</option>
              </select>
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Current time (09:00 in the tests)
              <input type="time" value={now} onChange={(e) => setNow(e.target.value)} className={`${field} mt-1`} />
            </label>
          </div>
        </section>

        <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h2 className="text-base font-semibold text-slate-900 mb-4">Decision</h2>
          <div
            role="status"
            className={`flex items-start gap-3 p-4 rounded-lg border ${
              result.isAvailable ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'
            }`}
          >
            {result.isAvailable ? (
              <CheckCircle2 className="text-emerald-600 mt-0.5 shrink-0" size={22} />
            ) : (
              <XCircle className="text-red-600 mt-0.5 shrink-0" size={22} />
            )}
            <div className="min-w-0">
              <p className={`font-semibold ${result.isAvailable ? 'text-emerald-800' : 'text-red-800'}`}>
                {result.isAvailable ? 'Available' : 'Unavailable'}
              </p>
              <p className="text-sm mt-1 break-words">{result.message}</p>
              <p className="text-xs mt-2 font-mono text-slate-600 break-words">
                isAvailable: {String(result.isAvailable)} · reasonCode: {result.reasonCode}
              </p>
            </div>
          </div>

          <h3 className="text-sm font-semibold text-slate-700 mt-5 mb-2">Existing bookings (read only)</h3>
          <ul className="space-y-2">
            {CONTRACT_BOOKINGS.map((b) => (
              <li key={b.id} className="flex justify-between text-sm border border-slate-200 rounded-lg px-3 py-2">
                <span className="font-medium">{b.id}</span>
                <span>
                  {hhmm(b.start)}-{hhmm(b.end)}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-slate-400">Checking availability never changes these bookings.</p>
        </section>
      </main>
    </div>
  );
}
