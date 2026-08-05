import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { Regex, Table, AlertCircle, CheckCircle2 } from 'lucide-react';

export const RegexTester: React.FC = () => {
  const { showToast } = useToast();
  const [pattern, setPattern] = useState(`([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})`);
  const [flags, setFlags] = useState<{ g: boolean; i: boolean; m: boolean }>({ g: true, i: true, m: false });
  const [testText, setTestText] = useState(
    "Contact support at info@omnitools.com or sales@example.org for inquiries."
  );

  const getFlagString = () => {
    let f = '';
    if (flags.g) f += 'g';
    if (flags.i) f += 'i';
    if (flags.m) f += 'm';
    return f;
  };

  const getMatches = () => {
    try {
      const flagStr = getFlagString();
      const rx = new RegExp(pattern, flagStr);
      const matches: { index: number; match: string; groups: string[] }[] = [];

      if (flags.g) {
        let m;
        while ((m = rx.exec(testText)) !== null) {
          matches.push({
            index: m.index,
            match: m[0],
            groups: m.slice(1),
          });
          if (m.index === rx.lastIndex) rx.lastIndex++;
        }
      } else {
        const m = rx.exec(testText);
        if (m) {
          matches.push({ index: m.index, match: m[0], groups: m.slice(1) });
        }
      }

      return { matches, error: null };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Invalid Regular Expression';
      return { matches: [], error: msg };
    }
  };

  const { matches, error } = getMatches();

  return (
    <div className="space-y-6">
      {/* Pattern & Flags Header */}
      <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
        <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
          <Regex className="w-4 h-4 text-indigo-500" /> Regular Expression Pattern
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] flex items-center bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 font-mono text-sm text-zinc-900 dark:text-white">
            <span className="text-zinc-400 font-bold mr-1">/</span>
            <input
              type="text"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder="e.g. \b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b"
              className="w-full bg-transparent focus:outline-none"
            />
            <span className="text-indigo-500 font-bold ml-1">/{getFlagString()}</span>
          </div>

          <div className="flex items-center gap-2">
            <label className="flex items-center gap-1 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              <input
                type="checkbox"
                checked={flags.g}
                onChange={(e) => setFlags((prev) => ({ ...prev, g: e.target.checked }))}
                className="w-4 h-4 text-indigo-600 rounded"
              />
              <span>g (global)</span>
            </label>
            <label className="flex items-center gap-1 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              <input
                type="checkbox"
                checked={flags.i}
                onChange={(e) => setFlags((prev) => ({ ...prev, i: e.target.checked }))}
                className="w-4 h-4 text-indigo-600 rounded"
              />
              <span>i (case-insensitive)</span>
            </label>
          </div>
        </div>
      </div>

      {error ? (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-medium flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Regex Error: {error}</span>
        </div>
      ) : (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Found {matches.length} matches</span>
        </div>
      )}

      {/* Test Text Area */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
          Test Input String
        </label>
        <textarea
          value={testText}
          onChange={(e) => setTestText(e.target.value)}
          rows={5}
          className="w-full p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Matches Breakdown Table */}
      {matches.length > 0 && (
        <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
          <h4 className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider flex items-center gap-2">
            <Table className="w-4 h-4 text-indigo-500" /> Matches & Captured Groups ({matches.length})
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-semibold">
                <tr>
                  <th className="p-2 rounded-l-lg">Index</th>
                  <th className="p-2">Match Value</th>
                  <th className="p-2 rounded-r-lg">Captured Groups</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 font-mono">
                {matches.map((m, idx) => (
                  <tr key={idx} className="hover:bg-white dark:hover:bg-zinc-800/50">
                    <td className="p-2 text-zinc-400">{m.index}</td>
                    <td className="p-2 text-indigo-600 dark:text-indigo-400 font-bold">{m.match}</td>
                    <td className="p-2 text-emerald-600 dark:text-emerald-400">
                      {m.groups.length > 0 ? m.groups.join(' | ') : <span className="text-zinc-400 italic font-sans">No groups</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
