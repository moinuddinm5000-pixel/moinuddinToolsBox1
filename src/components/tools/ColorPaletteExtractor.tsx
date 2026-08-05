import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { Upload, Pipette, Copy, Check, Sparkles } from 'lucide-react';

interface ColorInfo {
  hex: string;
  rgb: string;
  hsl: string;
  count: number;
}

export const ColorPaletteExtractor: React.FC = () => {
  const { showToast } = useToast();
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [colors, setColors] = useState<ColorInfo[]>([]);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const src = ev.target?.result as string;
      setImageSrc(src);
      extractPalette(src);
    };
    reader.readAsDataURL(file);
  };

  const extractPalette = (src: string) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = 120;
      canvas.height = 120;
      ctx.drawImage(img, 0, 0, 120, 120);

      const imageData = ctx.getImageData(0, 0, 120, 120).data;
      const colorCounts: { [hex: string]: number } = {};

      for (let i = 0; i < imageData.length; i += 16) {
        const r = imageData[i];
        const g = imageData[i + 1];
        const b = imageData[i + 2];
        const a = imageData[i + 3];

        if (a < 128) continue; // skip transparent

        // Quantize slightly to group similar colors
        const qr = Math.round(r / 16) * 16;
        const qg = Math.round(g / 16) * 16;
        const qb = Math.round(b / 16) * 16;

        const hex = `#${((1 << 24) + (qr << 16) + (qg << 8) + qb).toString(16).slice(1).toUpperCase()}`;
        colorCounts[hex] = (colorCounts[hex] || 0) + 1;
      }

      const sorted = Object.entries(colorCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);

      const palette: ColorInfo[] = sorted.map(([hex, count]) => {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return {
          hex,
          rgb: `rgb(${r}, ${g}, ${b})`,
          hsl: hexToHsl(r, g, b),
          count,
        };
      });

      setColors(palette);
      showToast('Extracted color palette!', 'success');
    };
    img.src = src;
  };

  const hexToHsl = (r: number, g: number, b: number) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHex(text);
    showToast(`Copied ${text} to clipboard`, 'success');
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <div className="space-y-6">
      {!imageSrc ? (
        <div className="relative border-2 border-dashed border-zinc-300 dark:border-zinc-700 hover:border-indigo-500 rounded-2xl p-10 text-center bg-white dark:bg-zinc-900 transition-colors">
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="space-y-3 pointer-events-none">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Upload className="w-8 h-8" />
            </div>
            <div>
              <p className="text-base font-bold text-zinc-900 dark:text-white">
                Upload Image to Extract Palette
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Extract top 10 dominant HEX & RGB color codes.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
              <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                Source Graphic
              </h4>
              <div className="rounded-xl overflow-hidden bg-zinc-200 dark:bg-zinc-800 aspect-square flex items-center justify-center">
                <img src={imageSrc} alt="Source" className="w-full h-full object-cover" />
              </div>
              <button
                onClick={() => setImageSrc(null)}
                className="w-full py-2 text-xs font-semibold rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300"
              >
                Change Image
              </button>
            </div>

            <div className="md:col-span-2 space-y-4">
              <h4 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <Pipette className="w-4 h-4 text-indigo-500" />
                Dominant Color Palette ({colors.length} Colors)
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {colors.map((c) => (
                  <div
                    key={c.hex}
                    onClick={() => copyToClipboard(c.hex)}
                    className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-indigo-500/50 cursor-pointer transition-all flex items-center gap-3 group"
                  >
                    <div
                      className="w-10 h-10 rounded-lg shadow-sm shrink-0 border border-black/10"
                      style={{ backgroundColor: c.hex }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-mono font-bold text-sm text-zinc-900 dark:text-white group-hover:text-indigo-500">
                        {c.hex}
                      </p>
                      <p className="font-mono text-[11px] text-zinc-400 truncate">{c.rgb}</p>
                    </div>
                    <button className="p-1.5 rounded-lg text-zinc-400 group-hover:text-indigo-500">
                      {copiedHex === c.hex ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
