import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { ListOrdered, Copy, ArrowDownAZ, ArrowUpAZ, Trash2, Check } from 'lucide-react';

export const TextDeduplicatorSorter: React.FC = () => {
  const { showToast } = useToast();
  const [text, setText] = useState(
    "Banana\nApple\nCherry\nBanana\n  Date\nApple\nElderberry"
  );
  const [removeDuplicates, setRemoveDuplicates] = useState(true);
  const [trimLines, setTrimLines] = useState(true);
  const [sortOrder, setSortOrder] = useState<'none' | 'asc' | 'desc' | 'len'>('asc');
  const [addNumbers, setAddNumbers] = useState(false);
  const [copied, setCopied] = useState(false);

  const processLines = () => {
    let lines = text.split('\n');

    if (trimLines) {
      lines = lines.map((l) => l.trim());
    }

    if (removeDuplicates) {
      lines = Array.from(new Set(lines));
    }

    if (sortOrder === 'asc') {
      lines.sort((a, b) => a.localeCompare(b));
    } else if (sortOrder === 'desc') {
      lines.sort((a, b) => b.localeCompare(a));
    } else if (sortOrder === 'len') {
      lines.sort((a, b) => a.length - b.length);
    }

    if (addNumbers) {
      lines = lines.map((l, idx) => `${idx + 1}. ${l}`);
    }

    return lines.join('\n');
  };

  const outputText = processLines();

  const copyResult = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    showToast('Cleaned list copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Options Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
            <ListOrdered className="w-5 h-5 text-indigo-500" /> List Cleaning Controls
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSortOrder('asc')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${
                sortOrder === 'asc' ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              <ArrowDownAZ className="w-3.5 h-3.5" /> A-Z Sort
            </button>
            <button
              onClick={() => setSortOrder('desc')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${
                sortOrder === 'desc' ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              <ArrowUpAZ className="w-3.5 h-3.5" /> Z-A Sort
            </button>
            <button
              onClick={() => setSortOrder('len')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                sortOrder === 'len' ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              Length Sort
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <label className="flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={removeDuplicates}
              onChange={(e) => setRemoveDuplicates(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
            />
            <span>Deduplicate Unique Lines</span>
          </label>

          <label className="flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={trimLines}
              onChange={(e) => setTrimLines(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
            />
            <span>Trim Whitespace</span>
          </label>

          <label className="flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={addNumbers}
              onChange={(e) => setAddNumbers(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
            />
            <span>Add Line Numbers (1. 2. 3.)</span>
          </label>
        </div>
      </div>

      {/* Input vs Output */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
              Raw List Input ({text.split('\n').length} lines)
            </label>
            <button
              onClick={() => setText('')}
              className="text-xs text-zinc-400 hover:text-rose-500 flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear
            </button>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={10}
            className="w-full p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-mono text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
              Cleaned Output ({outputText.split('\n').filter(Boolean).length} lines)
            </label>
            <button
              onClick={copyResult}
              className="px-3 py-1 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 text-xs font-semibold flex items-center gap-1.5 shadow-sm"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Output'}</span>
            </button>
          </div>
          <textarea
            readOnly
            value={outputText}
            rows={10}
            className="w-full p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs font-mono text-zinc-900 dark:text-white focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};
