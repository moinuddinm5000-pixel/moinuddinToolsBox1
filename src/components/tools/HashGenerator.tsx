import React, { useState, useEffect } from 'react';
import { useToast } from '../ToastManager';
import { ShieldCheck, Copy, Check, Upload, FileCheck } from 'lucide-react';

export const HashGenerator: React.FC = () => {
  const { showToast } = useToast();
  const [inputText, setInputText] = useState('OmniTools Secure Hash String');
  const [hashes, setHashes] = useState<{ sha1: string; sha256: string; sha512: string }>({
    sha1: '',
    sha256: '',
    sha512: '',
  });
  const [fileHash, setFileHash] = useState<{ name: string; size: number; sha256: string } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const computeHashes = async () => {
      const encoder = new TextEncoder();
      const data = encoder.encode(inputText);

      const buf1 = await crypto.subtle.digest('SHA-1', data);
      const buf256 = await crypto.subtle.digest('SHA-256', data);
      const buf512 = await crypto.subtle.digest('SHA-512', data);

      setHashes({
        sha1: Array.from(new Uint8Array(buf1)).map((b) => b.toString(16).padStart(2, '0')).join(''),
        sha256: Array.from(new Uint8Array(buf256)).map((b) => b.toString(16).padStart(2, '0')).join(''),
        sha512: Array.from(new Uint8Array(buf512)).map((b) => b.toString(16).padStart(2, '0')).join(''),
      });
    };

    if (inputText) {
      computeHashes();
    }
  }, [inputText]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const arrayBuffer = await file.arrayBuffer();
    const hashBuf = await crypto.subtle.digest('SHA-256', arrayBuffer);
    const hashHex = Array.from(new Uint8Array(hashBuf)).map((b) => b.toString(16).padStart(2, '0')).join('');

    setFileHash({ name: file.name, size: file.size, sha256: hashHex });
    showToast(`Computed SHA-256 checksum for ${file.name}`, 'success');
  };

  const copyHash = (key: string, val: string) => {
    navigator.clipboard.writeText(val);
    setCopiedKey(key);
    showToast(`Copied ${key.toUpperCase()} hash!`, 'success');
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Input */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-indigo-500" /> Input Text for Hash Calculation
        </label>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          rows={3}
          placeholder="Enter string or password to compute hash..."
          className="w-full p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Hashes Output List */}
      <div className="space-y-3">
        {[
          { key: 'sha256', label: 'SHA-256 (Standard Security)', val: hashes.sha256 },
          { key: 'sha512', label: 'SHA-512 (High Entropy)', val: hashes.sha512 },
          { key: 'sha1', label: 'SHA-1 Checksum', val: hashes.sha1 },
        ].map(({ key, label, val }) => (
          <div
            key={key}
            className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">{label}</span>
              <button
                onClick={() => copyHash(key, val)}
                className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-950 dark:hover:text-indigo-400 text-xs font-medium transition-colors flex items-center gap-1.5"
              >
                {copiedKey === key ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === key ? 'Copied' : 'Copy Hash'}</span>
              </button>
            </div>
            <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 font-mono text-xs text-emerald-600 dark:text-emerald-400 break-all select-all">
              {val || 'Calculating...'}
            </div>
          </div>
        ))}
      </div>

      {/* File Checksum Box */}
      <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-indigo-500" /> Calculate File Checksum (SHA-256)
          </h4>
          <label className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs cursor-pointer flex items-center gap-1.5">
            <Upload className="w-3.5 h-3.5" /> Select File
            <input type="file" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>

        {fileHash && (
          <div className="p-3 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs space-y-1">
            <p className="font-semibold text-zinc-800 dark:text-zinc-200">File: {fileHash.name} ({Math.round(fileHash.size / 1024)} KB)</p>
            <p className="font-mono text-emerald-600 dark:text-emerald-400 break-all">SHA-256: {fileHash.sha256}</p>
          </div>
        )}
      </div>
    </div>
  );
};
