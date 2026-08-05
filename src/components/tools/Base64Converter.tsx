import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { Binary, Copy, Upload, ArrowRightLeft, Image as ImageIcon } from 'lucide-react';

export const Base64Converter: React.FC = () => {
  const { showToast } = useToast();
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [inputVal, setInputVal] = useState('Hello World!');
  const [outputVal, setOutputVal] = useState('');
  const [fileBase64, setFileBase64] = useState<string | null>(null);

  React.useEffect(() => {
    try {
      if (mode === 'encode') {
        setOutputVal(btoa(unescape(encodeURIComponent(inputVal))));
      } else {
        setOutputVal(decodeURIComponent(escape(atob(inputVal))));
      }
    } catch {
      setOutputVal('Invalid Base64 string for decoding.');
    }
  }, [inputVal, mode]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUri = ev.target?.result as string;
      setFileBase64(dataUri);
      setInputVal(dataUri);
      setMode('encode');
      showToast(`Encoded file ${file.name} to Base64!`, 'success');
    };
    reader.readAsDataURL(file);
  };

  const isImageBase64 = (str: string) => {
    return str.startsWith('data:image/') || (str.length > 50 && (str.startsWith('iVBORw0KGg') || str.startsWith('/9j/')));
  };

  const copyOutput = () => {
    navigator.clipboard.writeText(outputVal);
    showToast('Copied Base64 output!', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Binary className="w-5 h-5 text-indigo-500" />
          <span className="text-xs font-bold text-zinc-900 dark:text-white">Operation Mode:</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setMode('encode')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                mode === 'encode' ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              Encode to Base64
            </button>
            <button
              onClick={() => setMode('decode')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                mode === 'decode' ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              Decode Base64
            </button>
          </div>
        </div>

        <label className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold text-zinc-700 dark:text-zinc-300 cursor-pointer flex items-center gap-1.5">
          <Upload className="w-3.5 h-3.5 text-indigo-500" />
          <span>Encode File to Base64</span>
          <input type="file" onChange={handleFileUpload} className="hidden" />
        </label>
      </div>

      {/* Editor inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
            {mode === 'encode' ? 'Plain Text / Input' : 'Base64 Input String'}
          </label>
          <textarea
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            rows={10}
            className="w-full p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-indigo-500">
              {mode === 'encode' ? 'Base64 Encoded Output' : 'Decoded Plain Text'}
            </label>
            <button
              onClick={copyOutput}
              className="px-3 py-1 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 text-xs font-semibold flex items-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5" /> Copy Output
            </button>
          </div>
          <textarea
            readOnly
            value={outputVal}
            rows={10}
            className="w-full p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-900 dark:text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Base64 Image Preview if applicable */}
      {isImageBase64(mode === 'encode' ? outputVal : inputVal) && (
        <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2 text-center">
          <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider flex items-center justify-center gap-1.5">
            <ImageIcon className="w-4 h-4 text-indigo-500" /> Base64 Image Render Preview
          </h4>
          <img
            src={mode === 'encode' ? outputVal : inputVal}
            alt="Base64 Preview"
            className="max-h-48 mx-auto object-contain rounded-lg border border-zinc-200 dark:border-zinc-700"
          />
        </div>
      )}
    </div>
  );
};
