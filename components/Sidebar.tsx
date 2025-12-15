import React from 'react';
import { FileNode, FileType } from '../types';
import { Folder, FileText, Code, Database, ChevronRight, ChevronDown, Cpu, Box } from 'lucide-react';

interface SidebarProps {
  files: FileNode[];
  activeFileId: string;
  onFileSelect: (file: FileNode) => void;
  toggleFolder: (folderId: string) => void;
}

const FileIcon = ({ type }: { type: FileType }) => {
  switch (type) {
    case FileType.FOLDER: return <Folder size={16} className="text-quantum-400" />;
    case FileType.CODE: return <Code size={16} className="text-yellow-500" />;
    case FileType.DATA: return <Database size={16} className="text-purple-400" />;
    case FileType.THEORY: return <Box size={16} className="text-pink-400" />;
    default: return <FileText size={16} className="text-slate-400" />;
  }
};

const Sidebar: React.FC<SidebarProps> = ({ files, activeFileId, onFileSelect, toggleFolder }) => {
  
  const renderTree = (nodes: FileNode[], depth: number = 0) => {
    return nodes.map((node) => {
      const isFolder = node.type === FileType.FOLDER;
      const isActive = node.id === activeFileId;
      const paddingLeft = `${depth * 1.2}rem`;

      return (
        <div key={node.id}>
          <div
            className={`
              flex items-center gap-2 py-1.5 px-3 cursor-pointer text-sm font-mono transition-colors
              ${isActive ? 'bg-quantum-900/30 text-quantum-300 border-l-2 border-quantum-500' : 'text-slate-400 hover:bg-void-800 hover:text-slate-200 border-l-2 border-transparent'}
            `}
            style={{ paddingLeft: depth === 0 ? '1rem' : `calc(1rem + ${paddingLeft})` }}
            onClick={() => isFolder ? toggleFolder(node.id) : onFileSelect(node)}
          >
            <span className="opacity-70">
              {isFolder ? (
                 node.isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />
              ) : (
                <span className="w-3.5 inline-block" /> 
              )}
            </span>
            <FileIcon type={node.type} />
            <span>{node.name}</span>
          </div>
          {isFolder && node.isOpen && node.children && (
            <div className="border-l border-void-800 ml-4">
              {renderTree(node.children, depth + 1)}
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <div className="w-64 h-full bg-void-950 border-r border-void-800 flex flex-col">
      <div className="p-4 border-b border-void-800 flex items-center gap-2">
        <Cpu className="text-quantum-500" />
        <div>
          <h1 className="font-bold text-slate-100 text-sm tracking-wide">FC-496 QFP</h1>
          <p className="text-xs text-slate-500">Repository v0.1.0-alpha</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto py-4">
        <div className="px-4 mb-2 text-xs font-bold text-slate-600 uppercase tracking-wider">Explorer</div>
        {renderTree(files)}
      </div>
      <div className="p-4 border-t border-void-800 text-[10px] text-slate-600 font-mono">
        <div className="flex justify-between">
          <span>STATUS:</span>
          <span className="text-quantum-400">THEORETICAL</span>
        </div>
        <div className="flex justify-between mt-1">
          <span>BRANCH:</span>
          <span className="text-slate-400">main</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;