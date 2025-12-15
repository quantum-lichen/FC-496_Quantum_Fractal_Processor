import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ReadmeView from './views/ReadmeView';
import CellDefView from './views/CellDefView';
import TheoryView from './views/TheoryView';
import SimulationResults from './components/SimulationResults';
import MarkdownContent, { Section } from './components/MarkdownContent';
import { FileNode, FileType } from './types';
import { Menu, Github } from 'lucide-react';

// Define the file structure
const initialFiles: FileNode[] = [
  { 
    id: 'readme', 
    name: 'README.md', 
    type: FileType.MARKDOWN 
  },
  { 
    id: 'theory', 
    name: 'theory', 
    type: FileType.FOLDER,
    isOpen: true,
    children: [
      { id: 'thesis', name: 'architectural_thesis.md', type: FileType.THEORY },
      { id: 'falsifiability', name: 'falsifiability.md', type: FileType.THEORY },
      { id: 'cell', name: 'cell_definition.tex', type: FileType.CODE },
    ]
  },
  { 
    id: 'simulation', 
    name: 'simulation', 
    type: FileType.FOLDER,
    isOpen: true,
    children: [
      { id: 'results', name: 'results.json', type: FileType.DATA },
      { id: 'code', name: 'fc_qf_simulator.py', type: FileType.CODE },
    ]
  },
];

const App: React.FC = () => {
  const [files, setFiles] = useState<FileNode[]>(initialFiles);
  const [activeFileId, setActiveFileId] = useState<string>('readme');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleFolder = (id: string) => {
    const toggleNode = (nodes: FileNode[]): FileNode[] => {
      return nodes.map(node => {
        if (node.id === id) {
          return { ...node, isOpen: !node.isOpen };
        }
        if (node.children) {
          return { ...node, children: toggleNode(node.children) };
        }
        return node;
      });
    };
    setFiles(toggleNode(files));
  };

  const handleFileSelect = (node: FileNode) => {
    setActiveFileId(node.id);
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  const renderContent = () => {
    switch (activeFileId) {
      case 'readme':
        return <ReadmeView />;
      case 'cell':
        return <CellDefView />;
      case 'thesis':
      case 'falsifiability':
        return <TheoryView />; // Combined for simplicity in this demo
      case 'results':
        return (
          <div className="max-w-6xl mx-auto py-8">
             <div className="px-8 mb-4">
                <h1 className="text-2xl font-bold text-slate-100 mb-2">Simulation Results</h1>
                <div className="font-mono text-xs text-quantum-400">./simulation/results.json</div>
             </div>
             <SimulationResults />
          </div>
        );
      case 'code':
        return (
          <MarkdownContent title="fc_qf_simulator.py">
             <Section title="Simulation Logic">
                 <p className="mb-4">
                    The following Python script simulates the fractal dimension and error rate propagation. 
                    Actual execution requires the <span className="font-mono text-quantum-400">numpy</span> and custom <span className="font-mono text-quantum-400">qfp_core</span> libraries.
                 </p>
                 <div className="bg-void-950 p-4 rounded border border-void-800 font-mono text-sm text-slate-400">
                    <span className="text-pink-400">import</span> numpy <span className="text-pink-400">as</span> np<br/>
                    <span className="text-pink-400">from</span> qfp_core <span className="text-pink-400">import</span> FractalNode, propagate_error<br/><br/>
                    <span className="text-slate-500"># Configuration</span><br/>
                    BRANCHING_FACTOR = <span className="text-yellow-400">496</span><br/>
                    LEVELS = <span className="text-yellow-400">3</span><br/><br/>
                    <span className="text-purple-400">def</span> <span className="text-blue-400">calculate_fractal_dimension</span>():<br/>
                    &nbsp;&nbsp;<span className="text-slate-500"># D = log(N) / log(S)</span><br/>
                    &nbsp;&nbsp;<span className="text-pink-400">return</span> np.log(BRANCHING_FACTOR) / np.log(<span className="text-yellow-400">22.27</span>)<br/><br/>
                    <span className="text-slate-500"># ... implementation hidden ...</span>
                 </div>
             </Section>
          </MarkdownContent>
        );
      default:
        return <ReadmeView />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-void-950 text-slate-200 font-sans selection:bg-quantum-500/30">
      {/* Mobile Toggle */}
      <div className="fixed top-4 left-4 z-50 md:hidden">
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 bg-void-800 rounded border border-void-700 text-slate-200"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Sidebar */}
      <div 
        className={`
          fixed inset-y-0 left-0 z-40 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <Sidebar 
          files={files} 
          activeFileId={activeFileId} 
          onFileSelect={handleFileSelect} 
          toggleFolder={toggleFolder}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
         <header className="h-12 border-b border-void-800 bg-void-950 flex items-center px-6 justify-between shrink-0">
             <div className="text-xs font-mono text-slate-500 flex items-center gap-2">
                <span>fc-496-qfp</span>
                <span className="text-slate-700">/</span>
                <span className="text-quantum-400">{activeFileId}</span>
             </div>
             <div className="flex gap-4">
                <a href="#" className="text-slate-500 hover:text-slate-300 transition-colors">
                    <Github size={16} />
                </a>
             </div>
         </header>
         <main className="flex-1 overflow-y-auto bg-void-950 scroll-smooth">
            {renderContent()}
            <footer className="py-10 px-8 text-center text-xs text-slate-600 border-t border-void-900 mt-10">
                <p>FC-496 ARCHITECTURAL HYPOTHESIS &copy; 2025</p>
                <p className="mt-2 font-mono">Exploring scale invariance as a stabilizing mechanism.</p>
            </footer>
         </main>
      </div>
      
      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default App;