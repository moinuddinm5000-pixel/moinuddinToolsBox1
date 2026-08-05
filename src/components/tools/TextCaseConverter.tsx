import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { Type, Copy, Check } from 'lucide-react';

export const TextCaseConverter: React.FC = () => {
  const { showToast } = useToast();
  const [inputText, setInputText] = useState('Hello World! Welcome to OmniTools case converter.');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const toTitleCase = (str: string) =>
    str.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());

  const toSentenceCase = (str: string) =>
    str.toLowerCase().replace(/(^\s*\w|[\.\!\?]\s*\w)/g, (c) => c.toUpperCase());

  const toCamelCase = (str: string) =>
    str
      .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) =>
        index === 0 ? word.toLowerCase() : word.toUpperCase()
      )
      .replace(/\s+/g, '')
      .replace(/[^\w]/g, '');

  const toPascalCase = (str: string) =>
    str
      .replace(/(?:^\w|[A-Z]|\b\w)/g, (word) => word.toUpperCase())
      .replace(/\s+/g, '')
      .replace(/[^\w]/g, '');

  const toSnakeCase = (str: string) =>
    str
      .trim()
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .replace(/\s+/g, '_');

  const toKebabCase = (str: string) =>
    str
      .trim()
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .replace(/\s+/g, '-');

  const toConstantCase = (str: string) =>
    str
      .trim()
      .toUpperCase()
      .replace(/[^\w\s]/g, '')
      .replace(/\s+/g, '_');

  const toAlternatingCase = (str: string) =>
    str
      .split('')
      .map((c, i) => (i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()))
      .join('');

  const conversions = [
    { key: 'UPPERCASE', label: 'UPPERCASE', value: inputText.toUpperCase() },
    { key: 'lowercase', label: 'lowercase', value: inputText.toLowerCase() },
    { key: 'Title Case', label: 'Title Case', value: toTitleCase(inputText) },
    { key: 'Sentence case', label: 'Sentence case', value: toSentenceCase(inputText) },
    { key: 'camelCase', label: 'camelCase', value: toCamelCase(inputText) },
    { key: 'PascalCase', label: 'PascalCase', value: toPascalCase(inputText) },
    { key: 'snake_case', label: 'snake_case', value: toSnakeCase(inputText) },
    { key: 'kebab-case', label: 'kebab-case', value: toKebabCase(inputText) },
    { key: 'CONSTANT_CASE', label: 'CONSTANT_CASE', value: toConstantCase(inputText) },
    { key: 'aLtErNaTiNg', label: 'Alternating cAsE', value: toAlternatingCase(inputText) },
  ];

  const copyVal = (key: string, val: string) => {
    navigator.clipboard.writeText(val);
    setCopiedKey(key);
    showToast(`Copied ${key} format!`, 'success');
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
          <Type className="w-4 h-4 text-indigo-500" /> Input Text to Convert
        </label>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          rows={4}
          placeholder="Enter text to convert casing..."
          className="w-full p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {conversions.map(({ key, label, value }) => (
          <div
            key={key}
            className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                {label}
              </span>
              <button
                onClick={() => copyVal(key, value)}
                className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-950 dark:hover:text-indigo-400 text-xs font-medium transition-colors flex items-center gap-1.5"
              >
                {copiedKey === key ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === key ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800/80 font-mono text-xs text-zinc-900 dark:text-zinc-100 break-all select-all">
              {value || <span className="text-zinc-400 font-sans italic">Output will appear here...</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
