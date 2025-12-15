import React from 'react';
import MarkdownContent, { Section, CodeBlock, InfoBox } from '../components/MarkdownContent';

const TheoryView: React.FC = () => {
  return (
    <MarkdownContent title="Theory & Programming Model">
        
      <Section title="Fractal Execution Model">
        <p>
          Programs targeting FC-496 do not address individual cores or qubits. Instead, they define local interaction rules that are instantiated recursively.
        </p>
        <h4 className="font-bold text-slate-200 mt-4 mb-2">Key Principles</h4>
        <ul className="list-disc pl-5 space-y-2 text-slate-400">
            <li>No global clock assumption</li>
            <li>Synchronization via neighbor phase alignment</li>
            <li>Computation expressed as spatial patterns, not instruction streams</li>
        </ul>

        <CodeBlock 
            language="pseudo-code" 
            code={`rule stabilize(node):
  align_phase(node, neighbors(node))
  exchange_state(node, neighbors(node))
  damp_noise(node)`} 
        />
        
        <p className="italic text-slate-500 text-sm">This rule executes identically at every scale — from a single cell to the full stack.</p>
      </Section>

      <Section title="Falsifiability & Testability">
        <InfoBox title="Scientific Rigor">
            FC-496 is explicitly framed as a falsifiable research hypothesis.
        </InfoBox>
        <p className="mt-4">
          The architecture can be empirically challenged by testing whether:
        </p>
        <ul className="list-none space-y-3 mt-4">
            <li className="flex gap-3">
                <span className="text-red-400 font-mono">[TEST_01]</span>
                <span>Error rates decrease monotonically with fractal depth</span>
            </li>
            <li className="flex gap-3">
                <span className="text-red-400 font-mono">[TEST_02]</span>
                <span>Thermal dissipation scales sub-linearly with qubit count</span>
            </li>
            <li className="flex gap-3">
                <span className="text-red-400 font-mono">[TEST_03]</span>
                <span>Phase synchronization emerges without centralized control</span>
            </li>
            <li className="flex gap-3">
                <span className="text-red-400 font-mono">[TEST_04]</span>
                <span>Performance remains stable under random cell removal</span>
            </li>
        </ul>
        <p className="mt-6 text-sm text-slate-500 border-t border-void-800 pt-4">
            Failure of these criteria would invalidate core assumptions of the model.
        </p>
      </Section>
    </MarkdownContent>
  );
};

export default TheoryView;