import React, { useState } from 'react';
import { Percent } from 'lucide-react';

export const PercentageCalculator: React.FC = () => {
  // Mode 1: What is X% of Y?
  const [val1X, setVal1X] = useState<number>(15);
  const [val1Y, setVal1Y] = useState<number>(200);

  // Mode 2: X is what % of Y?
  const [val2X, setVal2X] = useState<number>(30);
  const [val2Y, setVal2Y] = useState<number>(150);

  // Mode 3: Percentage increase/decrease from X to Y
  const [val3X, setVal3X] = useState<number>(100);
  const [val3Y, setVal3Y] = useState<number>(125);

  const res1 = (val1X * val1Y) / 100;
  const res2 = val2Y !== 0 ? (val2X / val2Y) * 100 : 0;
  const res3 = val3X !== 0 ? ((val3Y - val3X) / val3X) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Mode 1 */}
      <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
        <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
          <Percent className="w-4 h-4 text-indigo-500" /> What is X% of Y?
        </h3>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span>What is</span>
          <input
            type="number"
            value={val1X}
            onChange={(e) => setVal1X(Number(e.target.value))}
            className="w-24 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 font-bold text-center"
          />
          <span>% of</span>
          <input
            type="number"
            value={val1Y}
            onChange={(e) => setVal1Y(Number(e.target.value))}
            className="w-28 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 font-bold text-center"
          />
          <span>=</span>
          <span className="p-2 px-4 rounded-xl bg-indigo-50 dark:bg-indigo-950 font-bold text-indigo-600 dark:text-indigo-400">
            {res1.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Mode 2 */}
      <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
        <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
          <Percent className="w-4 h-4 text-indigo-500" /> X is what percentage of Y?
        </h3>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <input
            type="number"
            value={val2X}
            onChange={(e) => setVal2X(Number(e.target.value))}
            className="w-24 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 font-bold text-center"
          />
          <span>is what % of</span>
          <input
            type="number"
            value={val2Y}
            onChange={(e) => setVal2Y(Number(e.target.value))}
            className="w-28 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 font-bold text-center"
          />
          <span>=</span>
          <span className="p-2 px-4 rounded-xl bg-indigo-50 dark:bg-indigo-950 font-bold text-indigo-600 dark:text-indigo-400">
            {res2.toFixed(2)}%
          </span>
        </div>
      </div>

      {/* Mode 3 */}
      <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
        <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
          <Percent className="w-4 h-4 text-indigo-500" /> Percentage Change (Increase/Decrease)
        </h3>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span>From</span>
          <input
            type="number"
            value={val3X}
            onChange={(e) => setVal3X(Number(e.target.value))}
            className="w-28 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 font-bold text-center"
          />
          <span>to</span>
          <input
            type="number"
            value={val3Y}
            onChange={(e) => setVal3Y(Number(e.target.value))}
            className="w-28 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 font-bold text-center"
          />
          <span>=</span>
          <span
            className={`p-2 px-4 rounded-xl font-bold ${
              res3 >= 0
                ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400'
                : 'bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400'
            }`}
          >
            {res3 >= 0 ? `+${res3.toFixed(2)}% Increase` : `${res3.toFixed(2)}% Decrease`}
          </span>
        </div>
      </div>
    </div>
  );
};
