import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { GitCompare, Columns, ListFilter, RotateCcw } from 'lucide-react';

export const DiffChecker: React.FC = () => {
  const { showToast } = useToast();
  const [textOriginal, setTextOriginal] = useState(
    `const user = {\n  id: 101,\n  name: "Alice Smith",\n  role: "Editor"\n};`
  );
  const [textModified, setTextModified] = useState(
    `const user = {\n  id: 101,\n  name: "Alice Smith",\n  role: "Administrator",\n  active: true\n};`
  );
  const [viewMode, setViewMode] = useState<'split' | 'unified'>('split');

  const getDiffLines = () => {
    const origLines = textOriginal.split('\n');
    const modLines = textModified.split('\n');
    const maxLen = Math.max(origLines.length, modLines.length);

    const result: { orig?: string; mod?: string; type: 'same' | 'added' | 'removed' | 'modified' }[] = [];

    for (let i = 0; i < maxLen; i++) {
      const o = origLines[i];
      const m = modLines[i];

      if (o === m) {
        result.push({ orig: o, mod: m, type: 'same' });
      } else if (o !== undefined && m !== undefined) {
        result.push({ orig: o, mod: m, type: 'modified' });
      } else if (o !== undefined) {
        result.push({ orig: o, mod: '', type: 'removed' });
      } else {
        result.push({ orig: '', mod: m, type: 'added' });
      }
    }

    return result;
  };

  const diffs = getDiffLines();

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-bold text-sm text-zinc-900 dark:text-white">
          <GitCompare className="w-5 h-5 text-indigo-500" />
          <span>Text Diff & Line Comparison</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('split')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${
              viewMode === 'split'
                ? 'bg-indigo-600 text-white'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            <Columns className="w-3.5 h-3.5" /> Side-by-Side
          </button>
          <button
            onClick={() => setViewMode('unified')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${
              viewMode === 'unified'
                ? 'bg-indigo-600 text-white'
                : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            <ListFilter className="w-3.5 h-3.5" /> Unified View
          </button>
        </div>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
            Original Text (Left)
          </label>
          <textarea
            value={textOriginal}
            onChange={(e) => setTextOriginal(e.target.value)}
            rows={8}
            className="w-full p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
            Modified Text (Right)
          </label>
          <textarea
            value={textModified}
            onChange={(e) => setTextModified(e.target.value)}
            rows={8}
            className="w-full p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Diff Result Display */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
          Difference Highlights ({diffs.filter((d) => d.type !== 'same').length} line changes)
        </h4>

        <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 font-mono text-xs overflow-x-auto space-y-1">
          {diffs.map((d, i) => {
            if (viewMode === 'split') {
              return (
                <div key={i} className="grid grid-cols-2 gap-2 text-[11px] font-mono leading-relaxed">
                  <div
                    className={`p-1.5 rounded overflow-x-auto ${
                      d.type === 'removed' || d.type === 'modified'
                        ? 'bg-rose-950/70 text-rose-200 border-l-2 border-rose-500'
                        : 'text-zinc-400'
                    }`}
                  >
                    <span className="text-zinc-600 select-none mr-2">{i + 1}</span>
                    {d.orig}
                  </div>
                  <div
                    className={`p-1.5 rounded overflow-x-auto ${
                      d.type === 'added' || d.type === 'modified'
                        ? 'bg-emerald-950/70 text-emerald-200 border-l-2 border-emerald-500'
                        : 'text-zinc-400'
                    }`}
                  >
                    <span className="text-zinc-600 select-none mr-2">{i + 1}</span>
                    {d.mod}
                  </div>
                </div>
              );
            }

            return (
              <div key={i} className="text-[11px] font-mono leading-relaxed">
                {d.type === 'removed' && (
                  <div className="bg-rose-950/80 text-rose-300 p-1 rounded border-l-2 border-rose-500">
                    - {d.orig}
                  </div>
                )}
                {d.type === 'added' && (
                  <div className="bg-emerald-950/80 text-emerald-300 p-1 rounded border-l-2 border-emerald-500">
                    + {d.mod}
                  </div>
                )}
                {d.type === 'modified' && (
                  <>
                    <div className="bg-rose-950/80 text-rose-300 p-1 rounded border-l-2 border-rose-500">
                      - {d.orig}
                    </div>
                    <div className="bg-emerald-950/80 text-emerald-300 p-1 rounded border-l-2 border-emerald-500">
                      + {d.mod}
                    </div>
                  </>
                )}
                {d.type === 'same' && <div className="text-zinc-400 p-1">  {d.orig}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
