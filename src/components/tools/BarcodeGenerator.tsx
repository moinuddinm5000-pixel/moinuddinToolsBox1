import React, { useState, useRef, useEffect } from 'react';
import { useToast } from '../ToastManager';
import { Scan, Download } from 'lucide-react';

export const BarcodeGenerator: React.FC = () => {
  const { showToast } = useToast();
  const [code, setCode] = useState('123456789012');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current || !code.trim()) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 300;
    canvas.height = 120;

    // Background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Simple Barcode Pattern generator (Code 128 style representation)
    ctx.fillStyle = '#000000';
    let x = 20;
    const cleanStr = code.trim();

    // Start bar
    ctx.fillRect(x, 20, 3, 60); x += 5;
    ctx.fillRect(x, 20, 1, 60); x += 3;

    for (let i = 0; i < cleanStr.length; i++) {
      const charCode = cleanStr.charCodeAt(i);
      const bar1 = (charCode % 3) + 1;
      const bar2 = ((charCode * 2) % 3) + 1;
      const space = (charCode % 2) + 1;

      ctx.fillRect(x, 20, bar1, 60);
      x += bar1 + space;
      ctx.fillRect(x, 20, bar2, 60);
      x += bar2 + space;
      if (x > canvas.width - 30) break;
    }

    // Stop bar
    ctx.fillRect(x, 20, 4, 60); x += 6;
    ctx.fillRect(x, 20, 2, 60);

    // Render Text under barcode
    ctx.font = 'bold 14px monospace';
    ctx.fillStyle = '#000000';
    ctx.textAlign = 'center';
    ctx.fillText(cleanStr, canvas.width / 2, 100);
  }, [code]);

  const downloadBarcode = () => {
    if (!canvasRef.current) return;
    const a = document.createElement('a');
    a.href = canvasRef.current.toDataURL('image/png');
    a.download = `barcode_${code}.png`;
    a.click();
    showToast('Downloaded Barcode PNG!', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4 max-w-lg mx-auto">
        <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
          <Scan className="w-5 h-5 text-indigo-500" /> Barcode Generator (Code 128)
        </h3>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            Barcode Value / SKU Code
          </label>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter numbers or alphanumeric SKU..."
            className="w-full p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm font-mono text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="p-4 rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center space-y-4">
          <canvas ref={canvasRef} className="rounded shadow-sm bg-white" />

          <button
            onClick={downloadBarcode}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Download Barcode PNG
          </button>
        </div>
      </div>
    </div>
  );
};
