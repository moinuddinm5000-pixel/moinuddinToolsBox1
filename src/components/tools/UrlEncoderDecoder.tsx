import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { Link, Copy, Check, Table } from 'lucide-react';

export const UrlEncoderDecoder: React.FC = () => {
  const { showToast } = useToast();
  const [urlInput, setUrlInput] = useState(
    'https://example.com/search?query=hello world & category=web tools#results'
  );
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [copied, setCopied] = useState(false);

  const getResult = () => {
    try {
      if (mode === 'encode') {
        return encodeURIComponent(urlInput);
      } else {
        return decodeURIComponent(urlInput);
      }
    } catch {
      return 'Invalid URL encoding format.';
    }
  };

  const getQueryParams = () => {
    try {
      const url = new URL(urlInput);
      const params: { key: string; value: string }[] = [];
      url.searchParams.forEach((val, key) => {
        params.push({ key, value: val });
      });
      return params;
    } catch {
      return [];
    }
  };

  const resultText = getResult();
  const queryParams = getQueryParams();

  const copyResult = () => {
    navigator.clipboard.writeText(resultText);
    setCopied(true);
    showToast('Copied URL output to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Link className="w-5 h-5 text-indigo-500" />
          <span className="text-xs font-bold text-zinc-900 dark:text-white">Operation:</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setMode('encode')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                mode === 'encode' ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              Encode URL Component
            </button>
            <button
              onClick={() => setMode('decode')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                mode === 'decode' ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              Decode URL Component
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
            {mode === 'encode' ? 'Decoded / Raw URL Input' : 'Percent-Encoded URL String'}
          </label>
          <textarea
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            rows={6}
            className="w-full p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-indigo-500">
              {mode === 'encode' ? 'Encoded Result' : 'Decoded Result'}
            </label>
            <button
              onClick={copyResult}
              className="px-3 py-1 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 text-xs font-semibold flex items-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Result'}</span>
            </button>
          </div>
          <textarea
            readOnly
            value={resultText}
            rows={6}
            className="w-full p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-900 dark:text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Query Parameters Inspector Table */}
      {queryParams.length > 0 && (
        <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
          <h4 className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider flex items-center gap-2">
            <Table className="w-4 h-4 text-indigo-500" /> Detected Query Parameters ({queryParams.length})
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-semibold">
                <tr>
                  <th className="p-2.5 rounded-l-lg">Key</th>
                  <th className="p-2.5 rounded-r-lg">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 font-mono">
                {queryParams.map((p, idx) => (
                  <tr key={idx} className="hover:bg-white dark:hover:bg-zinc-800/50">
                    <td className="p-2.5 text-indigo-600 dark:text-indigo-400 font-bold">{p.key}</td>
                    <td className="p-2.5 text-zinc-900 dark:text-zinc-100">{p.value}</td>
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
