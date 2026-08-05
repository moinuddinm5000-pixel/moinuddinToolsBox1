import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { Fingerprint, Copy, RefreshCw, Download, Check } from 'lucide-react';

export const UuidGenerator: React.FC = () => {
  const { showToast } = useToast();
  const [count, setCount] = useState<number>(5);
  const [uppercase, setUppercase] = useState<boolean>(false);
  const [hyphens, setHyphens] = useState<boolean>(true);
  const [outputFormat, setOutputFormat] = useState<'lines' | 'json'>('lines');
  const [uuids, setUuids] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const generateUuids = () => {
    const list: string[] = [];
    for (let i = 0; i < count; i++) {
      let id: string = crypto.randomUUID();
      if (!hyphens) id = id.replace(/-/g, '');
      if (uppercase) id = id.toUpperCase();
      list.push(id);
    }
    setUuids(list);
    showToast(`Generated ${count} random UUID v4 string(s)!`, 'success');
  };

  React.useEffect(() => {
    generateUuids();
  }, [count, uppercase, hyphens]);

  const getOutputString = () => {
    if (outputFormat === 'json') {
      return JSON.stringify(uuids, null, 2);
    }
    return uuids.join('\n');
  };

  const outputText = getOutputString();

  const copyUuids = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    showToast('Copied UUIDs to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold text-sm text-zinc-900 dark:text-white">
            <Fingerprint className="w-5 h-5 text-indigo-500" />
            <span>UUID v4 Generator Settings</span>
          </div>

          <button
            onClick={generateUuids}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Generate New
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Quantity: {count}
            </label>
            <input
              type="range"
              min="1"
              max="100"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Output Format
            </label>
            <select
              value={outputFormat}
              onChange={(e) => setOutputFormat(e.target.value as any)}
              className="w-full px-3 py-1.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-medium"
            >
              <option value="lines">Plain Text (Lines)</option>
              <option value="json">JSON Array</option>
            </select>
          </div>

          <div className="flex items-center gap-2 pt-4">
            <input
              type="checkbox"
              id="hyphens"
              checked={hyphens}
              onChange={(e) => setHyphens(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
            />
            <label htmlFor="hyphens" className="text-xs text-zinc-700 dark:text-zinc-300 font-medium">
              Include Hyphens (-)
            </label>
          </div>

          <div className="flex items-center gap-2 pt-4">
            <input
              type="checkbox"
              id="uppercase"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
            />
            <label htmlFor="uppercase" className="text-xs text-zinc-700 dark:text-zinc-300 font-medium">
              Uppercase Letters
            </label>
          </div>
        </div>
      </div>

      {/* Output Display */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
            Generated UUID v4 Output ({uuids.length})
          </label>
          <button
            onClick={copyUuids}
            className="px-3.5 py-1.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 text-xs font-semibold flex items-center gap-1.5 shadow-sm"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy All'}</span>
          </button>
        </div>
        <textarea
          readOnly
          value={outputText}
          rows={10}
          className="w-full p-4 rounded-2xl bg-zinc-950 border border-zinc-800 font-mono text-xs text-emerald-300 focus:outline-none"
        />
      </div>
    </div>
  );
};
