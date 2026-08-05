import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { Hash, Copy, Trash2, Clock, AlignLeft, Sparkles, BookOpen } from 'lucide-react';

export const WordCounter: React.FC = () => {
  const { showToast } = useToast();
  const [text, setText] = useState<string>(
    'OmniTools is a powerful browser-based multi-tool suite designed to streamline web development, design, and content editing. All features process data client-side with zero server latency.'
  );

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charsWithSpaces = text.length;
  const charsNoSpaces = text.replace(/\s/g, '').length;
  const sentences = text.trim() ? text.split(/[.!?]+/).filter(Boolean).length : 0;
  const paragraphs = text.trim() ? text.split(/\n+/).filter(Boolean).length : 0;

  // Reading time (~200 words per minute)
  const readTimeMin = Math.ceil(words / 200);

  // Keyword density
  const getTopKeywords = () => {
    if (!text.trim()) return [];
    const cleanWords = text
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter((w) => w.length > 3);

    const freq: { [w: string]: number } = {};
    cleanWords.forEach((w) => (freq[w] = (freq[w] || 0) + 1));

    return Object.entries(freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  };

  const copyText = () => {
    navigator.clipboard.writeText(text);
    showToast('Text copied to clipboard!', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/50 text-center">
          <p className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">{words}</p>
          <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 mt-0.5">Words</p>
        </div>
        <div className="p-4 rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-100 dark:border-cyan-900/50 text-center">
          <p className="text-2xl font-extrabold text-cyan-600 dark:text-cyan-400">{charsWithSpaces}</p>
          <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 mt-0.5">Characters</p>
        </div>
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-100 dark:border-emerald-900/50 text-center">
          <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">{charsNoSpaces}</p>
          <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 mt-0.5">No Spaces</p>
        </div>
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-100 dark:border-amber-900/50 text-center">
          <p className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">{sentences}</p>
          <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 mt-0.5">Sentences</p>
        </div>
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-100 dark:border-rose-900/50 text-center col-span-2 sm:col-span-1">
          <p className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">{readTimeMin} min</p>
          <p className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 mt-0.5">Read Time</p>
        </div>
      </div>

      {/* Main Text Area */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
            <AlignLeft className="w-4 h-4 text-indigo-500" /> Enter or Paste Your Document Text
          </label>

          <div className="flex items-center gap-2">
            <button
              onClick={copyText}
              className="px-3 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5" /> Copy
            </button>
            <button
              onClick={() => setText('')}
              className="px-3 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-rose-100 hover:text-rose-600 text-xs font-medium text-zinc-500 flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear
            </button>
          </div>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
          placeholder="Type or paste text here to analyze..."
          className="w-full p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-sans leading-relaxed"
        />
      </div>

      {/* Keyword Density Breakdown */}
      {getTopKeywords().length > 0 && (
        <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
          <h4 className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-500" /> Top Keyword Density
          </h4>
          <div className="flex flex-wrap gap-2">
            {getTopKeywords().map(([word, count]) => (
              <span
                key={word}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 flex items-center gap-2"
              >
                <span>{word}</span>
                <span className="px-1.5 py-0.2 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold">
                  {count}x
                </span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
