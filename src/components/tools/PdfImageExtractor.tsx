import React, { useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import { useToast } from '../ToastManager';
import { Upload, Download, FileImage, Layers, Loader2, Sparkles, AlertCircle } from 'lucide-react';

// Setup pdfjs worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;

interface ExtractedImage {
  id: string;
  pageNumber: number;
  dataUrl: string;
  width: number;
  height: number;
}

export const PdfImageExtractor: React.FC = () => {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [progressText, setProgressText] = useState('');
  const [fileName, setFileName] = useState('');
  const [extractedImages, setExtractedImages] = useState<ExtractedImage[]>([]);
  const [renderQuality, setRenderQuality] = useState<'high' | 'standard'>('high');

  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      showToast('Please select a valid PDF file.', 'error');
      return;
    }

    setFileName(file.name);
    setLoading(true);
    setExtractedImages([]);
    setProgressText('Reading PDF file structure...');

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      
      const imagesList: ExtractedImage[] = [];
      const numPages = pdf.numPages;
      const scale = renderQuality === 'high' ? 2.0 : 1.5;

      for (let i = 1; i <= numPages; i++) {
        setProgressText(`Processing page ${i} of ${numPages}...`);
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale });

        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        if (!context) continue;

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({ canvasContext: context, viewport, canvas }).promise;

        const dataUrl = canvas.toDataURL('image/png');
        imagesList.push({
          id: `page-${i}-${Date.now()}`,
          pageNumber: i,
          dataUrl,
          width: Math.round(viewport.width),
          height: Math.round(viewport.height),
        });
      }

      setExtractedImages(imagesList);
      showToast(`Successfully extracted ${imagesList.length} pages as high-resolution images!`, 'success');
    } catch (err: unknown) {
      console.error(err);
      const msg = err instanceof Error ? err.message : 'Unknown error';
      showToast(`Failed to parse PDF: ${msg}`, 'error');
    } finally {
      setLoading(false);
      setProgressText('');
    }
  };

  const downloadImage = (img: ExtractedImage) => {
    const a = document.createElement('a');
    a.href = img.dataUrl;
    a.download = `${fileName.replace('.pdf', '')}_page_${img.pageNumber}.png`;
    a.click();
    showToast(`Downloaded Page ${img.pageNumber}`, 'success');
  };

  const downloadAllImages = () => {
    extractedImages.forEach((img, idx) => {
      setTimeout(() => {
        downloadImage(img);
      }, idx * 250);
    });
    showToast(`Downloading all ${extractedImages.length} images...`, 'info');
  };

  return (
    <div className="space-y-6">
      {/* Settings Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300 font-medium">
          <Sparkles className="w-4 h-4 text-indigo-500" />
          <span>Extraction Resolution:</span>
          <select
            value={renderQuality}
            onChange={(e) => setRenderQuality(e.target.value as 'high' | 'standard')}
            className="px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-medium focus:outline-none"
          >
            <option value="high">High HD (300 DPI / 2x)</option>
            <option value="standard">Standard (150 DPI / 1.5x)</option>
          </select>
        </div>

        {extractedImages.length > 0 && (
          <button
            onClick={downloadAllImages}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs flex items-center gap-2 shadow-sm transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download All ({extractedImages.length})</span>
          </button>
        )}
      </div>

      {/* File Upload Zone */}
      <div className="relative border-2 border-dashed border-zinc-300 dark:border-zinc-700 hover:border-indigo-500 dark:hover:border-indigo-400 rounded-2xl p-8 text-center bg-white dark:bg-zinc-900 transition-colors">
        <input
          type="file"
          accept=".pdf"
          onChange={handlePdfUpload}
          disabled={loading}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
        />
        <div className="space-y-3 pointer-events-none">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            {loading ? <Loader2 className="w-8 h-8 animate-spin" /> : <Upload className="w-8 h-8" />}
          </div>
          <div>
            <p className="text-base font-bold text-zinc-900 dark:text-white">
              {loading ? progressText : 'Click or Drag & Drop PDF File Here'}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              Supports single or multi-page PDF documents. 100% processed in browser.
            </p>
          </div>
        </div>
      </div>

      {/* Extracted Images Grid */}
      {extractedImages.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <FileImage className="w-5 h-5 text-indigo-500" />
              <span>Extracted Pages & Images ({extractedImages.length})</span>
            </h3>
            <span className="text-xs text-zinc-500">File: {fileName}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {extractedImages.map((img) => (
              <div
                key={img.id}
                className="group relative bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-3 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="relative overflow-hidden rounded-xl bg-zinc-200 dark:bg-zinc-800 aspect-[3/4] flex items-center justify-center mb-3">
                  <img
                    src={img.dataUrl}
                    alt={`Page ${img.pageNumber}`}
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute inset-0 bg-zinc-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                    <button
                      onClick={() => downloadImage(img)}
                      className="px-4 py-2 rounded-xl bg-white text-zinc-900 font-semibold text-xs shadow-lg flex items-center gap-2 hover:bg-zinc-100 transition-colors"
                    >
                      <Download className="w-4 h-4" /> Save Image
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
                  <span className="font-semibold">Page {img.pageNumber}</span>
                  <span>{img.width} × {img.height} px</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
