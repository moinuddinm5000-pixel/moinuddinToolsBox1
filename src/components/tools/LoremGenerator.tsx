import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { FileText, Copy, Download, RefreshCw, Check } from 'lucide-react';

const LOREM_WORDS = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'sed', 'do',
  'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna', 'aliqua', 'ut',
  'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud', 'exercitation', 'ullamco', 'laboris', 'nisi',
  'ut', 'aliquip', 'ex', 'ea', 'commodo', 'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit',
  'in', 'voluptate', 'velit', 'esse', 'cillum', 'dolore', 'eu', 'fugiat', 'nulla', 'pariatur',
  'excepteur', 'sint', 'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'in', 'culpa', 'qui',
  'officia', 'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum'
];

export const LoremGenerator: React.FC = () => {
  const { showToast } = useToast();
  const [type, setType] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
  const [count, setCount] = useState<number>(3);
  const [startWithLorem, setStartWithLorem] = useState<boolean>(true);
  const [asHtml, setAsHtml] = useState<boolean>(false);
  const [generatedText, setGeneratedText] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const generateLorem = () => {
    let result = '';

    if (type === 'words') {
      const wordsArr: string[] = [];
      if (startWithLorem) wordsArr.push('Lorem', 'ipsum', 'dolor', 'sit', 'amet');
      while (wordsArr.length < count) {
        const rand = LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)];
        wordsArr.push(rand);
      }
      result = wordsArr.slice(0, count).join(' ') + '.';
    } else if (type === 'sentences') {
      const sents: string[] = [];
      for (let i = 0; i < count; i++) {
        const len = 8 + Math.floor(Math.random() * 8);
        const w: string[] = [];
        if (i === 0 && startWithLorem) {
          w.push('Lorem', 'ipsum', 'dolor', 'sit', 'amet');
        }
        while (w.length < len) {
          w.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]);
        }
        const sentenceStr = w.join(' ');
        sents.push(sentenceStr.charAt(0).toUpperCase() + sentenceStr.slice(1) + '.');
      }
      result = sents.join(' ');
    } else {
      // Paragraphs
      const paras: string[] = [];
      for (let i = 0; i < count; i++) {
        const numSentences = 4 + Math.floor(Math.random() * 4);
        const sents: string[] = [];
        for (let j = 0; j < numSentences; j++) {
          const len = 7 + Math.floor(Math.random() * 8);
          const w: string[] = [];
          if (i === 0 && j === 0 && startWithLorem) {
            w.push('Lorem', 'ipsum', 'dolor', 'sit', 'amet');
          }
          while (w.length < len) {
            w.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]);
          }
          const sStr = w.join(' ');
          sents.push(sStr.charAt(0).toUpperCase() + sStr.slice(1) + '.');
        }
        const paraText = sents.join(' ');
        paras.push(asHtml ? `<p>${paraText}</p>` : paraText);
      }
      result = paras.join(asHtml ? '\n\n' : '\n\n');
    }

    setGeneratedText(result);
    showToast('Generated new dummy text!', 'success');
  };

  React.useEffect(() => {
    generateLorem();
  }, [type, count, startWithLorem, asHtml]);

  const copyText = () => {
    navigator.clipboard.writeText(generatedText);
    setCopied(true);
    showToast('Copied Lorem Ipsum text to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadFile = () => {
    const blob = new Blob([generatedText], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `lorem_ipsum.${asHtml ? 'html' : 'txt'}`;
    a.click();
    showToast('Downloaded text file', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-500" />
            <h3 className="font-bold text-sm text-zinc-900 dark:text-white">Generator Controls</h3>
          </div>

          <button
            onClick={generateLorem}
            className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Regenerate
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Unit Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as any)}
              className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-medium"
            >
              <option value="paragraphs">Paragraphs</option>
              <option value="sentences">Sentences</option>
              <option value="words">Words</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              Quantity: {count}
            </label>
            <input
              type="range"
              min="1"
              max="20"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer mt-2"
            />
          </div>

          <div className="flex items-center gap-2 pt-5">
            <input
              type="checkbox"
              id="startLorem"
              checked={startWithLorem}
              onChange={(e) => setStartWithLorem(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
            />
            <label htmlFor="startLorem" className="text-xs text-zinc-700 dark:text-zinc-300 font-medium">
              Start with "Lorem ipsum"
            </label>
          </div>

          <div className="flex items-center gap-2 pt-5">
            <input
              type="checkbox"
              id="wrapHtml"
              checked={asHtml}
              onChange={(e) => setAsHtml(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
            />
            <label htmlFor="wrapHtml" className="text-xs text-zinc-700 dark:text-zinc-300 font-medium">
              Wrap in HTML &lt;p&gt; tags
            </label>
          </div>
        </div>
      </div>

      {/* Output Box */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
            Generated Result ({generatedText.length} characters)
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={copyText}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 font-medium text-xs flex items-center gap-1.5 shadow-sm"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Text'}</span>
            </button>
            <button
              onClick={downloadFile}
              className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 font-medium text-xs flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Download
            </button>
          </div>
        </div>

        <textarea
          readOnly
          value={generatedText}
          rows={12}
          className="w-full p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white font-sans leading-relaxed focus:outline-none"
        />
      </div>
    </div>
  );
};
