import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { Sparkles, Copy, Check } from 'lucide-react';

export const CssGradientShadowGenerator: React.FC = () => {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<'gradient' | 'shadow'>('gradient');

  // Gradient state
  const [color1, setColor1] = useState('#6366f1');
  const [color2, setColor2] = useState('#06b6d4');
  const [angle, setAngle] = useState(135);

  // Shadow state
  const [shadowX, setShadowX] = useState(0);
  const [shadowY, setShadowY] = useState(10);
  const [blur, setBlur] = useState(25);
  const [spread, setSpread] = useState(-5);
  const [shadowColor, setShadowColor] = useState('rgba(99, 102, 241, 0.4)');
  const [copied, setCopied] = useState(false);

  const gradientCss = `background: linear-gradient(${angle}deg, ${color1}, ${color2});`;
  const shadowCss = `box-shadow: ${shadowX}px ${shadowY}px ${blur}px ${spread}px ${shadowColor};`;

  const currentCss = activeTab === 'gradient' ? gradientCss : shadowCss;

  const copyCss = () => {
    navigator.clipboard.writeText(currentCss);
    setCopied(true);
    showToast('Copied CSS code to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="p-2 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex gap-2">
        <button
          onClick={() => setActiveTab('gradient')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'gradient' ? 'bg-indigo-600 text-white shadow-md' : 'text-zinc-600 dark:text-zinc-400'
          }`}
        >
          CSS Gradient Generator
        </button>
        <button
          onClick={() => setActiveTab('shadow')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'shadow' ? 'bg-indigo-600 text-white shadow-md' : 'text-zinc-600 dark:text-zinc-400'
          }`}
        >
          CSS Box Shadow Studio
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Visual Controls */}
        <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
          <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            {activeTab === 'gradient' ? 'Gradient Controls' : 'Box Shadow Controls'}
          </h3>

          {activeTab === 'gradient' ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Color Stop 1
                  </label>
                  <input
                    type="color"
                    value={color1}
                    onChange={(e) => setColor1(e.target.value)}
                    className="w-full h-10 rounded-xl cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                    Color Stop 2
                  </label>
                  <input
                    type="color"
                    value={color2}
                    onChange={(e) => setColor2(e.target.value)}
                    className="w-full h-10 rounded-xl cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Gradient Angle: {angle}°
                </label>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={angle}
                  onChange={(e) => setAngle(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Y-Offset: {shadowY}px
                </label>
                <input
                  type="range"
                  min="-50"
                  max="50"
                  value={shadowY}
                  onChange={(e) => setShadowY(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Blur Radius: {blur}px
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={blur}
                  onChange={(e) => setBlur(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Spread: {spread}px
                </label>
                <input
                  type="range"
                  min="-30"
                  max="30"
                  value={spread}
                  onChange={(e) => setSpread(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>
            </div>
          )}
        </div>

        {/* Live Preview Box */}
        <div className="space-y-4">
          <div className="h-64 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 flex items-center justify-center p-6">
            <div
              className="w-48 h-32 rounded-2xl transition-all flex items-center justify-center text-white font-bold text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
              style={
                activeTab === 'gradient'
                  ? { background: `linear-gradient(${angle}deg, ${color1}, ${color2})` }
                  : { boxShadow: `${shadowX}px ${shadowY}px ${blur}px ${spread}px ${shadowColor}` }
              }
            >
              <span>Preview Card</span>
            </div>
          </div>

          {/* CSS Code Snippet */}
          <div className="p-4 rounded-2xl bg-zinc-950 text-zinc-100 font-mono text-xs flex items-center justify-between gap-2 border border-zinc-800">
            <code className="text-emerald-300 truncate">{currentCss}</code>
            <button
              onClick={copyCss}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-sans text-xs font-semibold flex items-center gap-1.5 shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy CSS'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
