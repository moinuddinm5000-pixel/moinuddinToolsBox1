import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { KeyRound, ShieldAlert, CheckCircle2, Copy } from 'lucide-react';

export const JwtDecoder: React.FC = () => {
  const { showToast } = useToast();
  const [token, setToken] = useState(
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE5NzgxNTAwMDB9.signature'
  );

  const decodeJwt = () => {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return { header: null, payload: null, error: 'JWT must contain 3 dot-separated parts (header.payload.signature).' };

      const headerJson = JSON.parse(atob(parts[0]));
      const payloadJson = JSON.parse(atob(parts[1]));

      return { header: headerJson, payload: payloadJson, error: null };
    } catch {
      return { header: null, payload: null, error: 'Failed to decode Base64 JSON Web Token.' };
    }
  };

  const { header, payload, error } = decodeJwt();

  const getExpirationStatus = () => {
    if (!payload || !payload.exp) return null;
    const expMs = payload.exp * 1000;
    const nowMs = Date.now();
    const isExpired = nowMs > expMs;
    const dateStr = new Date(expMs).toLocaleString();
    return { isExpired, dateStr };
  };

  const expInfo = getExpirationStatus();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-indigo-500" /> JSON Web Token (JWT) Input
        </label>
        <textarea
          value={token}
          onChange={(e) => setToken(e.target.value)}
          rows={4}
          placeholder="Paste eyJhbGci... JWT string here"
          className="w-full p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 break-all"
        />
      </div>

      {error ? (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-medium flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      ) : (
        <div className="space-y-4">
          {expInfo && (
            <div
              className={`p-3.5 rounded-xl border text-xs font-medium flex items-center justify-between ${
                expInfo.isExpired
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400'
                  : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
              }`}
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  Token Status: <strong>{expInfo.isExpired ? 'EXPIRED' : 'VALID & ACTIVE'}</strong>
                </span>
              </div>
              <span>Expiration Date: {expInfo.dateStr}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold text-rose-500 uppercase tracking-wider">
                Decoded Header
              </span>
              <pre className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 font-mono text-xs text-rose-300 overflow-auto">
                {JSON.stringify(header, null, 2)}
              </pre>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-indigo-500 uppercase tracking-wider">
                Decoded Payload Data
              </span>
              <pre className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 font-mono text-xs text-indigo-300 overflow-auto">
                {JSON.stringify(payload, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
