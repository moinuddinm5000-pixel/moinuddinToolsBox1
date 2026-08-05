import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { Maximize, ArrowRightLeft } from 'lucide-react';

export const AspectRatioCalculator: React.FC = () => {
  const [ratioW, setRatioW] = useState<number>(16);
  const [ratioH, setRatioH] = useState<number>(9);
  const [width, setWidth] = useState<number>(1920);
  const [height, setHeight] = useState<number>(1080);

  const handleWidthChange = (w: number) => {
    setWidth(w);
    if (ratioW > 0) {
      setHeight(Math.round((w * ratioH) / ratioW));
    }
  };

  const handleHeightChange = (h: number) => {
    setHeight(h);
    if (ratioH > 0) {
      setWidth(Math.round((h * ratioW) / ratioH));
    }
  };

  const applyPreset = (rw: number, rh: number) => {
    setRatioW(rw);
    setRatioH(rh);
    setHeight(Math.round((width * rh) / rw));
  };

  return (
    <div className="space-y-6">
      {/* Presets */}
      <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
        <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
          <Maximize className="w-5 h-5 text-indigo-500" /> Aspect Ratio Presets
        </h3>

        <div className="flex flex-wrap gap-2">
          {[
            { label: '16:9 Widescreen', w: 16, h: 9 },
            { label: '4:3 Standard', w: 4, h: 3 },
            { label: '1:1 Square', w: 1, h: 1 },
            { label: '21:9 Ultrawide', w: 21, h: 9 },
            { label: '9:16 Vertical Story', w: 9, h: 16 },
          ].map((p) => (
            <button
              key={p.label}
              onClick={() => applyPreset(p.w, p.h)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                ratioW === p.w && ratioH === p.h
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dimensions Inputs */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
              Width (Pixels)
            </label>
            <input
              type="number"
              value={width}
              onChange={(e) => handleWidthChange(Number(e.target.value))}
              className="w-full p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xl font-bold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
              Height (Pixels)
            </label>
            <input
              type="number"
              value={height}
              onChange={(e) => handleHeightChange(Number(e.target.value))}
              className="w-full p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xl font-bold text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Visual Aspect Ratio Container Box */}
        <div className="p-4 rounded-xl bg-zinc-100 dark:bg-zinc-950 flex flex-col items-center justify-center min-h-[160px]">
          <div
            className="bg-indigo-600/20 border-2 border-indigo-500 rounded-xl flex items-center justify-center font-mono font-bold text-indigo-500 text-xs shadow-md transition-all max-w-full max-h-48"
            style={{
              aspectRatio: `${ratioW} / ${ratioH}`,
              width: ratioW >= ratioH ? '220px' : '110px',
            }}
          >
            {width} × {height} ({ratioW}:{ratioH})
          </div>
        </div>
      </div>
    </div>
  );
};
