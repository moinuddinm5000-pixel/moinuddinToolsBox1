import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { Code2, Copy, Check, Sparkles } from 'lucide-react';

export const CodeFormatterMinifier: React.FC = () => {
  const { showToast } = useToast();
  const [lang, setLang] = useState<'html' | 'css' | 'js'>('js');
  const [code, setCode] = useState(
    `function calculateDiscount(price, percent) {\n  const savings = (price * percent) / 100;\n  return price - savings;\n}`
  );
  const [mode, setMode] = useState<'format' | 'minify'>('format');
  const [copied, setCopied] = useState(false);

  const getProcessedCode = () => {
    if (!code.trim()) return '';

    if (mode === 'minify') {
      return code
        .replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '') // strip comments
        .replace(/\s+/g, ' ')
        .replace(/\s*([{}:;,=()+*-])\s*/g, '$1')
        .trim();
    } else {
      // Basic Beautifier
      let depth = 0;
      const lines = code.split('\n');
      return lines
        .map((line) => {
          const trimmed = line.trim();
          if (trimmed.startsWith('}') || trimmed.startsWith('</')) depth = Math.max(0, depth - 1);
          const indented = '  '.repeat(depth) + trimmed;
          if (trimmed.endsWith('{') || (trimmed.startsWith('<') && !trimmed.startsWith('</') && !trimmed.endsWith('/>'))) depth++;
          return indented;
        })
        .join('\n');
    }
  };

  const processed = getProcessedCode();

  const copyResult = () => {
    navigator.clipboard.writeText(processed);
    setCopied(true);
    showToast(`Copied ${mode}ed ${lang.toUpperCase()} code!`, 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Code2 className="w-5 h-5 text-indigo-500" />
          <span className="text-xs font-bold text-zinc-900 dark:text-white">Language:</span>
          <div className="flex items-center gap-1">
            {(['js', 'css', 'html'] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1 rounded-lg text-xs font-bold uppercase ${
                  lang === l ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setMode('format')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold ${
              mode === 'format' ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            Format Beautify
          </button>
          <button
            onClick={() => setMode('minify')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold ${
              mode === 'minify' ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
            }`}
          >
            Minify Code
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
            Source Code Input
          </label>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={12}
            className="w-full p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-indigo-500">
              {mode === 'format' ? 'Beautified Code' : 'Minified Code'}
            </label>
            <button
              onClick={copyResult}
              className="px-3 py-1 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 text-xs font-semibold flex items-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Result'}</span>
            </button>
          </div>
          <pre className="w-full h-[260px] p-4 rounded-2xl bg-zinc-950 border border-zinc-800 font-mono text-xs text-cyan-300 overflow-auto">
            {processed}
          </pre>
        </div>
      </div>
    </div>
  );
};
