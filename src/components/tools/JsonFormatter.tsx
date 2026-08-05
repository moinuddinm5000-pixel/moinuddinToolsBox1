import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { Braces, Copy, Check, AlertCircle, FileCode, CheckCircle2 } from 'lucide-react';

export const JsonFormatter: React.FC = () => {
  const { showToast } = useToast();
  const [jsonInput, setJsonInput] = useState(
    '{"name":"OmniTools","version":1.0,"features":["PDF Extractor","Image Compressor","JSON Formatter"],"active":true}'
  );
  const [indentSize, setIndentSize] = useState<number>(2);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const getFormatted = (minify: boolean = false) => {
    try {
      const parsed = JSON.parse(jsonInput);
      setErrorMsg(null);
      return minify ? JSON.stringify(parsed) : JSON.stringify(parsed, null, indentSize);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Invalid JSON Syntax';
      setErrorMsg(msg);
      return '';
    }
  };

  const handlePrettyPrint = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonInput(JSON.stringify(parsed, null, indentSize));
      setErrorMsg(null);
      showToast('JSON formatted successfully!', 'success');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Invalid JSON';
      setErrorMsg(msg);
      showToast('JSON Syntax Error!', 'error');
    }
  };

  const handleMinify = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonInput(JSON.stringify(parsed));
      setErrorMsg(null);
      showToast('JSON minified!', 'success');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Invalid JSON';
      setErrorMsg(msg);
      showToast('JSON Syntax Error!', 'error');
    }
  };

  const formattedOutput = getFormatted();

  const copyResult = () => {
    navigator.clipboard.writeText(formattedOutput || jsonInput);
    setCopied(true);
    showToast('Copied JSON to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Braces className="w-5 h-5 text-indigo-500" />
          <span className="text-xs font-bold text-zinc-900 dark:text-white">Indentation:</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIndentSize(2)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                indentSize === 2 ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              2 Spaces
            </button>
            <button
              onClick={() => setIndentSize(4)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                indentSize === 4 ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              4 Spaces
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrettyPrint}
            className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm"
          >
            Pretty Format
          </button>
          <button
            onClick={handleMinify}
            className="px-3.5 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold"
          >
            Minify Compact
          </button>
        </div>
      </div>

      {/* Syntax Error / Valid Indicator */}
      {errorMsg ? (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-medium flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>JSON Syntax Error: {errorMsg}</span>
        </div>
      ) : (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Valid JSON Syntax</span>
        </div>
      )}

      {/* Code Editor Windows */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
            Raw JSON Input
          </label>
          <textarea
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            rows={14}
            className="w-full p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-indigo-500">
              Formatted & Validated Output
            </label>
            <button
              onClick={copyResult}
              className="px-3 py-1 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 text-xs font-semibold flex items-center gap-1.5 shadow-sm"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Output'}</span>
            </button>
          </div>
          <pre className="w-full h-[300px] p-4 rounded-2xl bg-zinc-950 border border-zinc-800 font-mono text-xs text-emerald-300 overflow-auto">
            {formattedOutput || jsonInput}
          </pre>
        </div>
      </div>
    </div>
  );
};
