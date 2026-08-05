import React from 'react';
import { ToolItem, PageRoute } from '../types';
import { CATEGORIES } from '../data/toolsData';
import { DynamicIcon } from './DynamicIcon';
import { Star, ArrowRight } from 'lucide-react';

interface ToolCardProps {
  tool: ToolItem;
  isFavorite: boolean;
  onToggleFavorite: (toolId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

export const ToolCard: React.FC<ToolCardProps> = ({
  tool,
  isFavorite,
  onToggleFavorite,
  onNavigate,
}) => {
  const category = CATEGORIES.find((c) => c.id === tool.category);

  return (
    <div
      onClick={() => onNavigate({ type: 'tool', toolId: tool.id })}
      className="group relative bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800/90 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 rounded-2xl p-5 shadow-xs hover:shadow-xl transition-all duration-200 flex flex-col justify-between cursor-pointer"
    >
      <div>
        {/* Header row: Icon, Category Badge & Favorite Star */}
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/40 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-indigo-600 group-hover:text-white dark:group-hover:bg-indigo-500 transition-all">
            <DynamicIcon name={tool.iconName} className="w-6 h-6" />
          </div>

          <div className="flex items-center gap-1.5">
            {category && (
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${category.badgeColor}`}>
                {category.name.split('&')[0]}
              </span>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(tool.id);
              }}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-amber-500 transition-colors"
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Star
                className={`w-4 h-4 ${
                  isFavorite ? 'fill-amber-400 text-amber-400' : 'hover:fill-amber-400/20'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors mb-1.5 flex items-center gap-1.5">
          <span>{tool.title}</span>
          {tool.isPopular && (
            <span className="text-[10px] uppercase tracking-wide font-semibold px-1.5 py-0.2 rounded bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300">
              Popular
            </span>
          )}
        </h3>

        {/* Description */}
        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2 mb-4">
          {tool.shortDesc}
        </p>
      </div>

      {/* Bottom Row: Tags & CTA */}
      <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between gap-2 mt-auto">
        <div className="flex flex-wrap gap-1 overflow-hidden h-5">
          {tool.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 font-mono"
            >
              #{tag}
            </span>
          ))}
        </div>

        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 shrink-0 group-hover:translate-x-1 transition-transform">
          Use Tool
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  );
};
