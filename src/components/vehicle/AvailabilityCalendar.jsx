import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';

/** Month grid highlighting unavailable ISO dates from vehicle data. */
export function AvailabilityCalendar({ unavailableDates = [], title = 'Availability' }) {
  const [cursor, setCursor] = useState(() => startOfMonth(new Date()));

  const unavailableSet = useMemo(() => new Set(unavailableDates), [unavailableDates]);

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(cursor), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(cursor), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [cursor]);

  const today = new Date();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-corporate dark:border-slate-800 dark:bg-navy-900">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="font-display text-lg font-semibold text-navy-900 dark:text-white">{title}</h3>
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-navy-800"
            onClick={() => setCursor((d) => addMonths(d, -1))}
            aria-label="Previous month"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="min-w-[140px] text-center text-sm font-medium text-slate-800 dark:text-slate-200">
            {format(cursor, 'MMMM yyyy')}
          </span>
          <button
            type="button"
            className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-navy-800"
            onClick={() => setCursor((d) => addMonths(d, 1))}
            aria-label="Next month"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
        {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
          <div key={d} className="py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {days.map((day) => {
          const iso = format(day, 'yyyy-MM-dd');
          const inMonth = isSameMonth(day, cursor);
          const isUnavailable = unavailableSet.has(iso);
          const isToday = isSameDay(day, today);

          return (
            <div
              key={iso}
              className={`relative flex aspect-square items-center justify-center rounded-lg text-xs ${
                !inMonth ? 'text-slate-300 dark:text-slate-600' : 'text-slate-800 dark:text-slate-100'
              } ${isUnavailable ? 'bg-red-50 text-red-700 line-through dark:bg-red-950/40 dark:text-red-300' : ''} ${
                isToday && inMonth && !isUnavailable ? 'ring-1 ring-navy-900 dark:ring-slate-400' : ''
              }`}
              title={isUnavailable ? 'Unavailable' : 'Available'}
            >
              {format(day, 'd')}
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        Dates struck through are already reserved. Today is outlined.
      </p>
    </div>
  );
}
