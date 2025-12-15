import React from 'react';
import MarkdownContent, { Section, CodeBlock } from '../components/MarkdownContent';

const CellDefView: React.FC = () => {
  return (
    <MarkdownContent title="Formal Definition: The FC-496 Cell">
      <Section title="Definition">
        <p>
          An FC-496 Cell is the minimal, self-similar computational unit of the architecture.
          It is defined as a tuple:
        </p>
        
        <div className="my-8 p-8 bg-void-950 border border-quantum-500/50 rounded flex justify-center items-center">
            <span className="font-mono text-2xl md:text-3xl text-quantum-300 tracking-wider">
                C = (P, N, Γ, τ, ε)
            </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="p-4 bg-void-900 rounded border border-void-800">
                <span className="font-mono font-bold text-quantum-400">P</span>
                <p className="text-sm mt-1">496 interface pins (logical + physical)</p>
            </div>
            <div className="p-4 bg-void-900 rounded border border-void-800">
                <span className="font-mono font-bold text-quantum-400">N</span>
                <p className="text-sm mt-1">Neighborhood function defining admissible connections</p>
            </div>
            <div className="p-4 bg-void-900 rounded border border-void-800">
                <span className="font-mono font-bold text-quantum-400">Γ (Gamma)</span>
                <p className="text-sm mt-1">Local interaction grammar (routing, coupling, synchronization)</p>
            </div>
             <div className="p-4 bg-void-900 rounded border border-void-800">
                <span className="font-mono font-bold text-quantum-400">τ (Tau)</span>
                <p className="text-sm mt-1">Characteristic time constant</p>
            </div>
             <div className="p-4 bg-void-900 rounded border border-void-800">
                <span className="font-mono font-bold text-quantum-400">ε (Epsilon)</span>
                <p className="text-sm mt-1">Local energy budget</p>
            </div>
        </div>
      </Section>

      <Section title="Scale Invariance">
        <p>For any aggregation of cells:</p>
        <div className="font-mono text-lg text-center my-4 text-slate-200">
            Cₙ = ⋃ᵢ Cᵢ
        </div>
        <p>
            The resulting composite Cₙ obeys the same tuple definition.
            This property eliminates architectural phase transitions between:
        </p>
        <div className="flex items-center gap-4 text-sm font-mono text-quantum-400 justify-center my-6">
            <span>gate</span>
            <span>→</span>
            <span>core</span>
            <span>→</span>
            <span>chiplet</span>
            <span>→</span>
            <span>system</span>
        </div>
      </Section>
    </MarkdownContent>
  );
};

export default CellDefView;