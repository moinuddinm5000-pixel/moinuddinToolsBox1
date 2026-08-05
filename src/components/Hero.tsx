import React, { useState } from 'react';
import { Search, Sparkles, ShieldCheck, Zap, Lock, ArrowDown } from 'lucide-react';

interface HeroProps {
  onSearchSubmit: (query: string) => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearchSubmit, onExploreClick }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearchSubmit(query.trim());
    }
  };

  return (
    <div className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 bg-gradient-to-b from-indigo-50/50 via-white to-white dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-900 border-b border-zinc-200/60 dark:border-zinc-800/60">
      {/* Dynamic Animated Ambient Shapes & Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-indigo-500/20 via-cyan-400/20 to-purple-500/20 blur-3xl rounded-full pointer-events-none animate-pulse" />
      
      <div className="absolute top-10 left-10 w-24 h-24 rounded-full bg-indigo-400/10 blur-xl animate-bounce duration-[6000ms] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-cyan-400/10 blur-xl animate-bounce duration-[8000ms] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Security Badge Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200 dark:border-indigo-800 text-xs font-medium text-indigo-700 dark:text-indigo-300 mb-6 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
          <span>30+ Free Web Tools • 100% Client-Side Private</span>
        </div>

        {/* Main Hero Title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-zinc-900 dark:text-white tracking-tight leading-[1.15] mb-6">
          Every Web Tool You Need, <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 dark:from-indigo-400 dark:via-cyan-400 dark:to-teal-300 bg-clip-text text-transparent">
            Right in Your Browser
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8">
          Extract images from PDFs, compress photos, format JSON, convert formats, generate QR codes, compute hashes & more. Lightning fast and completely serverless.
        </p>

        {/* Hero Search Bar */}
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto mb-10">
          <div className="relative flex items-center shadow-lg rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border-2 border-indigo-500/30 focus-within:border-indigo-500 dark:focus-within:border-indigo-400 transition-all">
            <Search className="w-5 h-5 text-indigo-500 ml-4 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What tool do you need? (e.g. PDF image extractor, JSON, QR code)..."
              className="w-full py-4 pl-3 pr-4 text-sm sm:text-base text-zinc-900 dark:text-white placeholder-zinc-400 bg-transparent focus:outline-none"
            />
            <button
              type="submit"
              className="m-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white font-medium text-sm transition-colors shrink-0 shadow-md flex items-center gap-2"
            >
              <span>Search</span>
            </button>
          </div>
        </form>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <button
            onClick={onExploreClick}
            className="px-6 py-3 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold text-sm shadow-md hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors flex items-center gap-2"
          >
            <span>Explore All 30 Tools</span>
            <ArrowDown className="w-4 h-4" />
          </button>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left">
          <div className="p-4 rounded-2xl bg-white/70 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800/80 backdrop-blur-sm flex items-start gap-3">
            <div className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                Instant Execution
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Zero network latency. Operates directly in client memory.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/70 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800/80 backdrop-blur-sm flex items-start gap-3">
            <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                100% Private
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Your uploaded files & text data never leave your browser.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/70 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800/80 backdrop-blur-sm flex items-start gap-3">
            <div className="p-2 rounded-xl bg-cyan-100 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                Zero Limits & Free
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                No paywalls, logins, or hidden subscription constraints.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
