import React, { useState, useRef, useEffect } from 'react';
import { useToast } from '../ToastManager';
import { Upload, Download, RotateCw, RotateCcw, FlipHorizontal, FlipVertical, RefreshCw } from 'lucide-react';

export const ImageCropRotate: React.FC = () => {
  const { showToast } = useToast();
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [rotation, setRotation] = useState<number>(0);
  const [flipH, setFlipH] = useState<boolean>(false);
  const [flipV, setFlipV] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      setImageSrc(ev.target?.result as string);
      setRotation(0);
      setFlipH(false);
      setFlipV(false);
      showToast('Image loaded for editing.', 'success');
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (!imageSrc || !canvasRef.current) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const isRotated90 = (rotation / 90) % 2 !== 0;
      canvas.width = isRotated90 ? img.height : img.width;
      canvas.height = isRotated90 ? img.width : img.height;

      ctx.save();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.translate(canvas.width / 2, canvas.height / 2);

      ctx.rotate((rotation * Math.PI) / 180);
      ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);

      ctx.drawImage(img, -img.width / 2, -img.height / 2);
      ctx.restore();
    };
    img.src = imageSrc;
  }, [imageSrc, rotation, flipH, flipV]);

  const downloadEdited = () => {
    if (!canvasRef.current) return;
    const a = document.createElement('a');
    a.href = canvasRef.current.toDataURL('image/png');
    a.download = 'edited_image.png';
    a.click();
    showToast('Downloaded transformed image!', 'success');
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
                Upload Image to Rotate & Flip
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Rotate 90°, 180°, 270° or flip horizontally/vertically.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Controls Bar */}
          <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setRotation((prev) => (prev - 90 + 360) % 360)}
                className="px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" /> Rotate -90°
              </button>
              <button
                onClick={() => setRotation((prev) => (prev + 90) % 360)}
                className="px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold flex items-center gap-1.5"
              >
                <RotateCw className="w-4 h-4" /> Rotate +90°
              </button>
              <button
                onClick={() => setFlipH(!flipH)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${
                  flipH ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                <FlipHorizontal className="w-4 h-4" /> Flip Horizontal
              </button>
              <button
                onClick={() => setFlipV(!flipV)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${
                  flipV ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                <FlipVertical className="w-4 h-4" /> Flip Vertical
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setImageSrc(null)}
                className="px-3 py-2 rounded-xl text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-white flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Reset Image
              </button>
              <button
                onClick={downloadEdited}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Download Result
              </button>
            </div>
          </div>

          {/* Canvas Preview */}
          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center min-h-[300px]">
            <canvas ref={canvasRef} className="max-w-full max-h-[500px] object-contain rounded-lg shadow-md" />
          </div>
        </div>
      )}
    </div>
  );
};
