import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { useToast } from '../ToastManager';
import { QrCode, Download, Sparkles } from 'lucide-react';

export const QrCodeGenerator: React.FC = () => {
  const { showToast } = useToast();
  const [text, setText] = useState('https://ai.studio');
  const [fgColor, setFgColor] = useState('#09090b');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    if (!text.trim()) {
      setQrDataUrl('');
      return;
    }

    QRCode.toDataURL(
      text,
      {
        width: 320,
        margin: 2,
        color: {
          dark: fgColor,
          light: bgColor,
        },
      },
      (err, url) => {
        if (!err && url) {
          setQrDataUrl(url);
        }
      }
    );
  }, [text, fgColor, bgColor]);

  const downloadQr = () => {
    if (!qrDataUrl) return;
    const a = document.createElement('a');
    a.href = qrDataUrl;
    a.download = 'qrcode.png';
    a.click();
    showToast('Downloaded QR Code PNG!', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Settings Form */}
        <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
          <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
            <QrCode className="w-5 h-5 text-indigo-500" /> QR Code Payload & Styling
          </h3>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              URL / Text Content
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={3}
              placeholder="Enter URL (https://...) or plain text..."
              className="w-full p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                QR Foreground Color
              </label>
              <input
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="w-full h-10 rounded-xl cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                Background Color
              </label>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-full h-10 rounded-xl cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* QR Render Preview */}
        <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center text-center space-y-4">
          {qrDataUrl ? (
            <>
              <div className="p-4 rounded-2xl bg-white shadow-md border border-zinc-200">
                <img src={qrDataUrl} alt="QR Code" className="w-48 h-48" />
              </div>
              <button
                onClick={downloadQr}
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-2 shadow-md"
              >
                <Download className="w-4 h-4" /> Download QR Code PNG
              </button>
            </>
          ) : (
            <p className="text-xs text-zinc-400">Enter text above to generate QR code</p>
          )}
        </div>
      </div>
    </div>
  );
};
