import React from 'react';

interface MarkdownContentProps {
  title: string;
  children?: React.ReactNode;
}

export const Section = ({ title, children }: { title: string, children?: React.ReactNode }) => (
  <div className="mb-10">
    <h2 className="text-xl font-bold text-slate-100 mb-4 border-b border-void-800 pb-2">{title}</h2>
    <div className="text-slate-300 leading-relaxed space-y-4">
      {children}
    </div>
  </div>
);

export const CodeBlock = ({ code, language = 'text' }: { code: string, language?: string }) => (
  <div className="my-6 rounded-md overflow-hidden border border-void-800 bg-void-950">
    <div className="px-4 py-2 bg-void-900 border-b border-void-800 text-xs font-mono text-slate-500 flex justify-between">
      <span>{language}</span>
      <span>UTF-8</span>
    </div>
    <pre className="p-4 overflow-x-auto text-sm font-mono text-quantum-100">
      <code>{code}</code>
    </pre>
  </div>
);

export const InfoBox = ({ children, title }: { children?: React.ReactNode, title?: string }) => (
  <div className="my-6 p-4 border-l-4 border-quantum-500 bg-quantum-900/10 rounded-r-md">
    {title && <h4 className="font-bold text-quantum-400 mb-2">{title}</h4>}
    <div className="text-slate-300 text-sm">
      {children}
    </div>
  </div>
);

const MarkdownContent: React.FC<MarkdownContentProps> = ({ title, children }) => {
  return (
    <div className="max-w-4xl mx-auto py-8 px-8">
      <h1 className="text-3xl font-bold text-slate-100 mb-2">{title}</h1>
      <div className="w-20 h-1 bg-quantum-500 mb-8"></div>
      {children}
    </div>
  );
};

export default MarkdownContent;