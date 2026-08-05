import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { Shield, Copy, RefreshCw, Check, Sparkles } from 'lucide-react';

export const PasswordGenerator: React.FC = () => {
  const { showToast } = useToast();
  const [length, setLength] = useState<number>(16);
  const [useUpper, setUseUpper] = useState<boolean>(true);
  const [useLower, setUseLower] = useState<boolean>(true);
  const [useNums, setUseNums] = useState<boolean>(true);
  const [useSymbols, setUseSymbols] = useState<boolean>(true);
  const [password, setPassword] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    let chars = '';
    if (useUpper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (useLower) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (useNums) chars += '0123456789';
    if (useSymbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (!chars) {
      showToast('Select at least one character set!', 'error');
      return;
    }

    let pwd = '';
    const array = new Uint32Array(length);
    crypto.getRandomValues(array);
    for (let i = 0; i < length; i++) {
      pwd += chars[array[i] % chars.length];
    }

    setPassword(pwd);
  };

  React.useEffect(() => {
    generatePassword();
  }, [length, useUpper, useLower, useNums, useSymbols]);

  const getStrength = () => {
    if (length < 8) return { score: 'Weak', color: 'bg-rose-500 text-rose-100' };
    if (length < 12) return { score: 'Fair', color: 'bg-amber-500 text-amber-100' };
    if (length < 16) return { score: 'Strong', color: 'bg-emerald-500 text-emerald-100' };
    return { score: 'Very Strong', color: 'bg-indigo-600 text-indigo-100' };
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    showToast('Copied password to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const strength = getStrength();

  return (
    <div className="space-y-6">
      {/* Generated Password Box */}
      <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-indigo-500" /> Generated Secure Password
          </span>
          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${strength.color}`}>
            {strength.score}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex-1 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 font-mono text-base sm:text-lg font-bold text-zinc-900 dark:text-white break-all tracking-wider select-all">
            {password || 'Select options below...'}
          </div>

          <button
            onClick={copyPassword}
            className="px-4 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-2 shadow-md shrink-0"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            onClick={generatePassword}
            className="p-4 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 shrink-0"
            title="Generate New Password"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Options Panel */}
      <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
            Password Length: {length} Characters
          </label>
          <input
            type="range"
            min="6"
            max="64"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-indigo-600 cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          <label className="flex items-center gap-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={useUpper}
              onChange={(e) => setUseUpper(e.target.checked)}
              className="w-4 h-4 text-indigo-600 rounded"
            />
            <span>Uppercase (A-Z)</span>
          </label>

          <label className="flex items-center gap-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={useLower}
              onChange={(e) => setUseLower(e.target.checked)}
              className="w-4 h-4 text-indigo-600 rounded"
            />
            <span>Lowercase (a-z)</span>
          </label>

          <label className="flex items-center gap-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={useNums}
              onChange={(e) => setUseNums(e.target.checked)}
              className="w-4 h-4 text-indigo-600 rounded"
            />
            <span>Numbers (0-9)</span>
          </label>

          <label className="flex items-center gap-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 cursor-pointer">
            <input
              type="checkbox"
              checked={useSymbols}
              onChange={(e) => setUseSymbols(e.target.checked)}
              className="w-4 h-4 text-indigo-600 rounded"
            />
            <span>Symbols (!@#$)</span>
          </label>
        </div>
      </div>
    </div>
  );
};
