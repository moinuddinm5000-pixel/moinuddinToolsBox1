import React, { useState, useEffect } from 'react';
import { PageRoute } from './types';
import { toolsData, CATEGORIES } from './data/toolsData';

// UI Layout Components
import { ToastProvider, useToast } from './components/ToastManager';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ToolCard } from './components/ToolCard';
import { SearchModal } from './components/SearchModal';
import { DynamicIcon } from './components/DynamicIcon';

// Tool Components
import { PdfImageExtractor } from './components/tools/PdfImageExtractor';
import { ImageCompressor } from './components/tools/ImageCompressor';
import { ImageFormatConverter } from './components/tools/ImageFormatConverter';
import { ImageCropRotate } from './components/tools/ImageCropRotate';
import { ColorPaletteExtractor } from './components/tools/ColorPaletteExtractor';
import { FaviconGenerator } from './components/tools/FaviconGenerator';
import { WordCounter } from './components/tools/WordCounter';
import { TextCaseConverter } from './components/tools/TextCaseConverter';
import { LoremGenerator } from './components/tools/LoremGenerator';
import { DiffChecker } from './components/tools/DiffChecker';
import { MarkdownEditor } from './components/tools/MarkdownEditor';
import { TextDeduplicatorSorter } from './components/tools/TextDeduplicatorSorter';
import { JsonFormatter } from './components/tools/JsonFormatter';
import { Base64Converter } from './components/tools/Base64Converter';
import { UrlEncoderDecoder } from './components/tools/UrlEncoderDecoder';
import { CodeFormatterMinifier } from './components/tools/CodeFormatterMinifier';
import { HashGenerator } from './components/tools/HashGenerator';
import { RegexTester } from './components/tools/RegexTester';
import { JwtDecoder } from './components/tools/JwtDecoder';
import { UuidGenerator } from './components/tools/UuidGenerator';
import { UnitConverter } from './components/tools/UnitConverter';
import { CssGradientShadowGenerator } from './components/tools/CssGradientShadowGenerator';
import { QrCodeGenerator } from './components/tools/QrCodeGenerator';
import { BarcodeGenerator } from './components/tools/BarcodeGenerator';
import { AspectRatioCalculator } from './components/tools/AspectRatioCalculator';
import { PasswordGenerator } from './components/tools/PasswordGenerator';
import { PercentageCalculator } from './components/tools/PercentageCalculator';
import { DateCalculator } from './components/tools/DateCalculator';
import { StopwatchTimer } from './components/tools/StopwatchTimer';
import { LoanCalculator } from './components/tools/LoanCalculator';

// Static Pages
import {
  AboutPage,
  ContactPage,
  PrivacyPage,
  TermsPage,
  DisclaimerPage,
} from './components/StaticPages';

import { ArrowLeft, Star, Share2, Sparkles, LayoutGrid } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { showToast } = useToast();
  const [currentRoute, setCurrentRoute] = useState<PageRoute>('home');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('omnitools_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Dark Mode State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('omnitools_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('omnitools_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('omnitools_theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const toggleFavorite = (toolId: string) => {
    setFavorites((prev) => {
      const updated = prev.includes(toolId)
        ? prev.filter((id) => id !== toolId)
        : [...prev, toolId];
      localStorage.setItem('omnitools_favorites', JSON.stringify(updated));
      showToast(
        updated.includes(toolId) ? 'Added to Favorites!' : 'Removed from Favorites',
        'info'
      );
      return updated;
    });
  };

  // Keyboard shortcut for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const selectTool = (toolId: string) => {
    setCurrentRoute({ type: 'tool', id: toolId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderToolComponent = (id: string) => {
    switch (id) {
      case 'pdf-image-extractor':
        return <PdfImageExtractor />;
      case 'image-compressor':
        return <ImageCompressor />;
      case 'image-format-converter':
        return <ImageFormatConverter />;
      case 'image-crop-rotate':
        return <ImageCropRotate />;
      case 'color-palette-extractor':
        return <ColorPaletteExtractor />;
      case 'favicon-generator':
        return <FaviconGenerator />;
      case 'word-counter':
        return <WordCounter />;
      case 'text-case-converter':
        return <TextCaseConverter />;
      case 'lorem-ipsum-generator':
        return <LoremGenerator />;
      case 'diff-checker':
        return <DiffChecker />;
      case 'markdown-editor':
        return <MarkdownEditor />;
      case 'text-deduplicator-sorter':
        return <TextDeduplicatorSorter />;
      case 'json-formatter':
        return <JsonFormatter />;
      case 'base64-converter':
        return <Base64Converter />;
      case 'url-encoder-decoder':
        return <UrlEncoderDecoder />;
      case 'code-formatter-minifier':
        return <CodeFormatterMinifier />;
      case 'hash-generator':
        return <HashGenerator />;
      case 'regex-tester':
        return <RegexTester />;
      case 'jwt-decoder':
        return <JwtDecoder />;
      case 'uuid-generator':
        return <UuidGenerator />;
      case 'unit-converter':
        return <UnitConverter />;
      case 'css-gradient-shadow-generator':
        return <CssGradientShadowGenerator />;
      case 'qr-code-generator':
        return <QrCodeGenerator />;
      case 'barcode-generator':
        return <BarcodeGenerator />;
      case 'aspect-ratio-calculator':
        return <AspectRatioCalculator />;
      case 'password-generator':
        return <PasswordGenerator />;
      case 'percentage-calculator':
        return <PercentageCalculator />;
      case 'date-calculator':
        return <DateCalculator />;
      case 'stopwatch-timer':
        return <StopwatchTimer />;
      case 'loan-calculator':
        return <LoanCalculator />;
      default:
        return (
          <div className="text-center py-12 text-zinc-500">
            Tool under active development.
          </div>
        );
    }
  };

  const filteredTools =
    activeCategory === 'all'
      ? toolsData
      : activeCategory === 'favorites'
      ? toolsData.filter((t) => favorites.includes(t.id))
      : toolsData.filter((t) => t.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans transition-colors duration-200">
      {/* Navigation Bar */}
      <Navbar
        currentRoute={currentRoute}
        onNavigate={setCurrentRoute}
        onOpenSearch={() => setIsSearchOpen(true)}
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {currentRoute === 'home' && (
          <div className="space-y-10">
            {/* Hero Banner */}
            <Hero onOpenSearch={() => setIsSearchOpen(true)} />

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeCategory === 'all'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300'
                }`}
              >
                All Tools ({toolsData.length})
              </button>

              <button
                onClick={() => setActiveCategory('favorites')}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  activeCategory === 'favorites'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300'
                }`}
              >
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>Favorites ({favorites.length})</span>
              </button>

              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    activeCategory === cat.id
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300'
                  }`}
                >
                  <DynamicIcon name={cat.iconName} className="w-3.5 h-3.5" />
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>

            {/* Tools Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  <LayoutGrid className="w-5 h-5 text-indigo-500" />
                  <span>
                    {activeCategory === 'all'
                      ? 'Featured Utilities'
                      : activeCategory === 'favorites'
                      ? 'Saved Favorite Tools'
                      : CATEGORIES.find((c) => c.id === activeCategory)?.name}
                  </span>
                </h2>
                <span className="text-xs font-medium text-zinc-500">
                  Showing {filteredTools.length} tools
                </span>
              </div>

              {filteredTools.length === 0 ? (
                <div className="p-12 text-center rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
                  <Star className="w-8 h-8 text-zinc-400 mx-auto" />
                  <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                    No tools found in this view
                  </p>
                  <p className="text-xs text-zinc-500">
                    Click the star icon on any tool card to add it to your favorites.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filteredTools.map((tool) => (
                    <ToolCard
                      key={tool.id}
                      tool={tool}
                      onSelect={selectTool}
                      isFavorite={favorites.includes(tool.id)}
                      onToggleFavorite={toggleFavorite}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Individual Tool View */}
        {typeof currentRoute === 'object' && currentRoute.type === 'tool' && (
          <div className="space-y-6">
            {/* Tool Navigation & Header */}
            {(() => {
              const tool = toolsData.find((t) => t.id === currentRoute.id);
              if (!tool) return <div>Tool not found</div>;

              const isFav = favorites.includes(tool.id);

              return (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-200 dark:border-zinc-800">
                    <button
                      onClick={() => setCurrentRoute('home')}
                      className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center gap-1.5 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleFavorite(tool.id)}
                        className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 ${
                          isFav
                            ? 'bg-amber-500/10 border-amber-500/30 text-amber-500'
                            : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                        }`}
                      >
                        <Star className={`w-4 h-4 ${isFav ? 'fill-amber-400' : ''}`} />
                        <span>{isFav ? 'Favorited' : 'Favorite'}</span>
                      </button>

                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(window.location.href);
                          showToast('Copied tool link!', 'success');
                        }}
                        className="p-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        title="Share Tool"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Tool Information */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                      <DynamicIcon name={tool.iconName} className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                          {tool.title}
                        </h1>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-900">
                          {tool.category}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-2xl">
                        {tool.fullDesc}
                      </p>
                    </div>
                  </div>

                  {/* Active Tool Render */}
                  <div className="pt-4">{renderToolComponent(tool.id)}</div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Static Pages */}
        {currentRoute === 'about' && <AboutPage />}
        {currentRoute === 'contact' && <ContactPage />}
        {currentRoute === 'privacy' && <PrivacyPage />}
        {currentRoute === 'terms' && <TermsPage />}
        {currentRoute === 'disclaimer' && <DisclaimerPage />}
      </main>

      {/* Global Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        tools={toolsData}
        onSelectTool={selectTool}
      />

      {/* Footer */}
      <Footer onNavigate={setCurrentRoute} />
    </div>
  );
};

export function App() {
  return (
    <ToastProvider>
      <MainAppContent />
    </ToastProvider>
  );
}

export default App;
