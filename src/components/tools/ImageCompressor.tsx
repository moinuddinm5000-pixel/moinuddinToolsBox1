import React, { useState, useEffect } from 'react';
import { useToast } from '../ToastManager';
import { Upload, Download, Sliders, Image as ImageIcon, Sparkles, RefreshCw } from 'lucide-react';

export const ImageCompressor: React.FC = () => {
  const { showToast } = useToast();
  const [originalImage, setOriginalImage] = useState<{ src: string; name: string; size: number; width: number; height: number } | null>(null);
  const [compressedSrc, setCompressedSrc] = useState<string>('');
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const [quality, setQuality] = useState<number>(80);
  const [scaleWidth, setScaleWidth] = useState<number>(100); // percentage scale
  const [format, setFormat] = useState<'image/jpeg' | 'image/webp' | 'image/png'>('image/jpeg');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        setOriginalImage({
          src: event.target?.result as string,
          name: file.name,
          size: file.size,
          width: img.width,
          height: img.height,
        });
        showToast('Image loaded! Adjust quality & scale settings.', 'success');
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (!originalImage) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const targetWidth = Math.max(10, Math.round((originalImage.width * scaleWidth) / 100));
      const targetHeight = Math.max(10, Math.round((originalImage.height * scaleWidth) / 100));

      canvas.width = targetWidth;
      canvas.height = targetHeight;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

      const dataUrl = canvas.toDataURL(format, quality / 100);
      setCompressedSrc(dataUrl);

      // Estimate compressed size from Base64 string length
      const head = `data:${format};base64,`;
      const base64Len = dataUrl.length - head.length;
      const approxBytes = Math.round((base64Len * 3) / 4);
      setCompressedSize(approxBytes);
    };
    img.src = originalImage.src;
  }, [originalImage, quality, scaleWidth, format]);

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getSavedPercentage = () => {
    if (!originalImage || !compressedSize) return 0;
    const diff = originalImage.size - compressedSize;
    return Math.max(0, Math.round((diff / originalImage.size) * 100));
  };

  const downloadCompressed = () => {
    if (!compressedSrc || !originalImage) return;
    const ext = format === 'image/jpeg' ? 'jpg' : format === 'image/webp' ? 'webp' : 'png';
    const a = document.createElement('a');
    a.href = compressedSrc;
    a.download = `compressed_${originalImage.name.split('.')[0]}.${ext}`;
    a.click();
    showToast('Compressed image downloaded!', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Upload Zone */}
      {!originalImage ? (
        <div className="relative border-2 border-dashed border-zinc-300 dark:border-zinc-700 hover:border-indigo-500 rounded-2xl p-10 text-center bg-white dark:bg-zinc-900 transition-colors">
          <input
            type="file"
            accept="image/png, image/jpeg, image/webp"
            onChange={handleImageUpload}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="space-y-3 pointer-events-none">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Upload className="w-8 h-8" />
            </div>
            <div>
              <p className="text-base font-bold text-zinc-900 dark:text-white">
                Upload Image to Compress
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Supports JPG, PNG, WebP up to 50MB. Processed entirely in browser.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Controls Bar */}
          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-indigo-500" />
                <h3 className="font-bold text-sm text-zinc-900 dark:text-white">
                  Compression Settings
                </h3>
              </div>
              <button
                onClick={() => setOriginalImage(null)}
                className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Change Image
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              {/* Quality Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  <span>Quality Target: {quality}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              {/* Resize Scale */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  <span>Dimension Scale: {scaleWidth}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={scaleWidth}
                  onChange={(e) => setScaleWidth(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              {/* Format Select */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  Output Format
                </label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value as any)}
                  className="w-full px-3 py-1.5 rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-medium focus:outline-none"
                >
                  <option value="image/jpeg">JPEG (.jpg)</option>
                  <option value="image/webp">WebP (.webp - Smallest)</option>
                  <option value="image/png">PNG (.png)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Savings Metric Card */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-indigo-500/10 border border-emerald-500/20 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Original Size</p>
                <p className="text-base font-bold text-zinc-900 dark:text-white">
                  {formatBytes(originalImage.size)}
                </p>
              </div>
              <div className="text-zinc-400 font-bold">→</div>
              <div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Compressed Size</p>
                <p className="text-base font-bold text-emerald-600 dark:text-emerald-400">
                  {formatBytes(compressedSize)}
                </p>
              </div>
              <div className="pl-4 border-l border-emerald-500/20">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  {getSavedPercentage()}% Saved
                </span>
              </div>
            </div>

            <button
              onClick={downloadCompressed}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-2 shadow-md transition-all"
            >
              <Download className="w-4 h-4" /> Download Compressed Image
            </button>
          </div>

          {/* Side-by-Side Image Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                Original Image ({originalImage.width}×{originalImage.height}px)
              </h4>
              <div className="rounded-xl overflow-hidden bg-zinc-200 dark:bg-zinc-800 aspect-video flex items-center justify-center">
                <img
                  src={originalImage.src}
                  alt="Original"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Compressed Result ({Math.round((originalImage.width * scaleWidth) / 100)}×{Math.round((originalImage.height * scaleWidth) / 100)}px)
              </h4>
              <div className="rounded-xl overflow-hidden bg-zinc-200 dark:bg-zinc-800 aspect-video flex items-center justify-center">
                {compressedSrc && (
                  <img
                    src={compressedSrc}
                    alt="Compressed"
                    className="w-full h-full object-contain"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
