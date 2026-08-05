import React, { useState } from 'react';
import { useToast } from '../ToastManager';
import { Edit3, Bold, Italic, Code, List, Heading, Copy, Download, Eye } from 'lucide-react';

export const MarkdownEditor: React.FC = () => {
  const { showToast } = useToast();
  const [markdown, setMarkdown] = useState<string>(
    `# OmniTools Live Markdown Editor\n\nWelcome to the **browser-native** Markdown editor!\n\n### Key Features\n- *Real-time rendering*\n- High performance\n- Client-side data safety\n\n\`\`\`javascript\nconsole.log("Hello, World!");\n\`\`\`\n\n> Enjoy crafting your documents!`
  );

  const insertFormatting = (prefix: string, suffix: string = '') => {
    setMarkdown((prev) => `${prev}\n${prefix}Text${suffix}`);
  };

  const simpleHtmlRender = (md: string) => {
    return md
      .replace(/^### (.*$)/gim, '<h3 class="text-base font-bold text-indigo-400 mt-4 mb-2">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-lg font-bold text-indigo-400 mt-5 mb-2">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-xl font-extrabold text-indigo-400 mt-6 mb-3">$1</h1>')
      .replace(/\*\*(.*?)\*\*/gim, '<strong class="font-bold">$1</strong>')
      .replace(/\*(.*?)\*/gim, '<em class="italic">$1</em>')
      .replace(/```([\s\S]*?)```/gim, '<pre class="p-3 my-2 rounded-xl bg-zinc-950 font-mono text-xs text-emerald-300 border border-zinc-800 overflow-x-auto">$1</pre>')
      .replace(/`([^`]+)`/gim, '<code class="px-1.5 py-0.5 rounded bg-zinc-800 font-mono text-xs text-indigo-300">$1</code>')
      .replace(/^\> (.*$)/gim, '<blockquote class="border-l-4 border-indigo-500 pl-3 my-2 text-zinc-400 italic">$1</blockquote>')
      .replace(/^\- (.*$)/gim, '<li class="ml-4 list-disc text-sm">$1</li>')
      .replace(/\n\n/gim, '<br/><br/>');
  };

  const copyMd = () => {
    navigator.clipboard.writeText(markdown);
    showToast('Markdown copied!', 'success');
  };

  const downloadMd = () => {
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'document.md';
    a.click();
    showToast('Downloaded document.md', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Formatting Toolbar */}
      <div className="p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => insertFormatting('# ')}
            className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold"
            title="Heading 1"
          >
            <Heading className="w-4 h-4" />
          </button>
          <button
            onClick={() => insertFormatting('**', '**')}
            className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold"
            title="Bold"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            onClick={() => insertFormatting('*', '*')}
            className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold"
            title="Italic"
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            onClick={() => insertFormatting('```\n', '\n```')}
            className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold"
            title="Code Block"
          >
            <Code className="w-4 h-4" />
          </button>
          <button
            onClick={() => insertFormatting('- ')}
            className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold"
            title="Bullet List"
          >
            <List className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={copyMd}
            className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold flex items-center gap-1.5"
          >
            <Copy className="w-3.5 h-3.5" /> Copy MD
          </button>
          <button
            onClick={downloadMd}
            className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" /> Download .md
          </button>
        </div>
      </div>

      {/* Editor & Preview Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
            <Edit3 className="w-4 h-4 text-indigo-500" /> Markdown Input
          </label>
          <textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            rows={14}
            className="w-full p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 leading-relaxed"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
            <Eye className="w-4 h-4 text-emerald-500" /> Formatted HTML Preview
          </label>
          <div
            className="w-full h-[360px] p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-800 dark:text-zinc-200 overflow-y-auto leading-relaxed"
            dangerouslySetInnerHTML={{ __html: simpleHtmlRender(markdown) }}
          />
        </div>
      </div>
    </div>
  );
};
