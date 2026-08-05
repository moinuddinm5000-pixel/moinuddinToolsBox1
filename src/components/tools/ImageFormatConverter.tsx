import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { Upload, Download, RefreshCw, CheckCircle2 } from 'lucide-react';

export const ImageFormatConverter: React.FC = () => {
  const { showToast } = useToast();
  const [sourceImage, setSourceImage] = useState<{ src: string; name: string } | null>(null);
  const [targetFormat, setTargetFormat] = useState<'png' | 'jpeg' | 'webp'>('png');
  const [convertedUrl, setConvertedUrl] = useState<string>('');

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      setSourceImage({ src: ev.target?.result as string, name: file.name });
      convertFormat(ev.target?.result as string, targetFormat);
    };
    reader.readAsDataURL(file);
  };

  const convertFormat = (src: string, fmt: 'png' | 'jpeg' | 'webp') => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      if (fmt === 'jpeg') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.drawImage(img, 0, 0);
      const mime = `image/${fmt}`;
      const url = canvas.toDataURL(mime, 0.92);
      setConvertedUrl(url);
      showToast(`Converted image to ${fmt.toUpperCase()}`, 'success');
    };
    img.src = src;
  };

  const handleFormatChange = (fmt: 'png' | 'jpeg' | 'webp') => {
    setTargetFormat(fmt);
    if (sourceImage) {
      convertFormat(sourceImage.src, fmt);
    }
  };

  const downloadResult = () => {
    if (!convertedUrl || !sourceImage) return;
    const baseName = sourceImage.name.substring(0, sourceImage.name.lastIndexOf('.')) || sourceImage.name;
    const a = document.createElement('a');
    a.href = convertedUrl;
    a.download = `${baseName}.${targetFormat === 'jpeg' ? 'jpg' : targetFormat}`;
    a.click();
    showToast(`Downloaded ${targetFormat.toUpperCase()} image`, 'success');
  };

  return (
    <div className="space-y-6">
      {!sourceImage ? (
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
                Upload Image to Convert Format
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Convert PNG, JPG, WebP, GIF, or BMP files instantly.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-indigo-500" />
                Select Output Format
              </h3>
              <button
                onClick={() => setSourceImage(null)}
                className="text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
              >
                Upload Different File
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              {(['png', 'jpeg', 'webp'] as const).map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => handleFormatChange(fmt)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                    targetFormat === fmt
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                  }`}
                >
                  {targetFormat === fmt && <CheckCircle2 className="w-4 h-4" />}
                  <span>{fmt.toUpperCase()} ({fmt === 'jpeg' ? '.jpg' : `.${fmt}`})</span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-center space-y-4">
            <div className="rounded-xl overflow-hidden bg-zinc-200 dark:bg-zinc-800 max-h-96 flex items-center justify-center p-2">
              <img src={convertedUrl || sourceImage.src} alt="Converted" className="max-h-80 object-contain rounded" />
            </div>

            <button
              onClick={downloadResult}
              className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs inline-flex items-center gap-2 shadow-md"
            >
              <Download className="w-4 h-4" /> Download Converted {targetFormat.toUpperCase()} Image
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
