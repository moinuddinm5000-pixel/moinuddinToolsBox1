import React, { useState } from 'react';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export const DateCalculator: React.FC = () => {
  const [startDate, setStartDate] = useState<string>('2025-01-01');
  const [endDate, setEndDate] = useState<string>(new Date().toISOString().split('T')[0]);

  // Offset Calculator
  const [baseDate, setBaseDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [daysOffset, setDaysOffset] = useState<number>(30);
  const [offsetDirection, setOffsetDirection] = useState<'add' | 'subtract'>('add');

  const calculateDuration = () => {
    const d1 = new Date(startDate);
    const d2 = new Date(endDate);
    const diffMs = Math.abs(d2.getTime() - d1.getTime());
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const totalHours = Math.floor(diffMs / (1000 * 60 * 60));

    const years = Math.floor(totalDays / 365);
    const months = Math.floor((totalDays % 365) / 30);
    const days = (totalDays % 365) % 30;

    return { totalDays, totalHours, years, months, days };
  };

  const calculateOffsetDate = () => {
    const d = new Date(baseDate);
    const delta = offsetDirection === 'add' ? daysOffset : -daysOffset;
    d.setDate(d.getDate() + delta);
    return d.toDateString();
  };

  const dur = calculateDuration();
  const offsetResult = calculateOffsetDate();

  return (
    <div className="space-y-6">
      {/* Mode 1: Date Difference */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
        <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
          <Calendar className="w-5 h-5 text-indigo-500" /> Difference Between Two Dates
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Start Date
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm font-semibold text-zinc-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              End Date
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm font-semibold text-zinc-900 dark:text-white"
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-900 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">{dur.totalDays}</p>
            <p className="text-xs text-zinc-500">Total Days</p>
          </div>
          <div>
            <p className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">{dur.years}y {dur.months}m {dur.days}d</p>
            <p className="text-xs text-zinc-500">Breakdown</p>
          </div>
          <div>
            <p className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">{dur.totalHours}</p>
            <p className="text-xs text-zinc-500">Total Hours</p>
          </div>
          <div>
            <p className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">{(dur.totalDays / 7).toFixed(1)}</p>
            <p className="text-xs text-zinc-500">Total Weeks</p>
          </div>
        </div>
      </div>

      {/* Mode 2: Add/Subtract Offset Days */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
        <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-indigo-500" /> Add or Subtract Days from Date
        </h3>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="date"
            value={baseDate}
            onChange={(e) => setBaseDate(e.target.value)}
            className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold"
          />

          <select
            value={offsetDirection}
            onChange={(e) => setOffsetDirection(e.target.value as any)}
            className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold"
          >
            <option value="add">+ Add</option>
            <option value="subtract">- Subtract</option>
          </select>

          <input
            type="number"
            value={daysOffset}
            onChange={(e) => setDaysOffset(Number(e.target.value))}
            className="w-24 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-bold text-center"
          />

          <span>Days</span>
          <ArrowRight className="w-4 h-4 text-zinc-400" />

          <span className="p-3 px-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 font-bold text-xs text-emerald-600 dark:text-emerald-400">
            {offsetResult}
          </span>
        </div>
      </div>
    </div>
  );
};
