import React from 'react';
import MarkdownContent, { Section, InfoBox } from '../components/MarkdownContent';

const ReadmeView: React.FC = () => {
  return (
    <MarkdownContent title="FC-496 Quantum Fractal Processor">
      <div className="font-mono text-sm text-quantum-400 mb-8 p-4 border border-quantum-500/30 bg-quantum-500/5 rounded">
        ABSTRACT: A visionary yet physically grounded computing architecture based on a single guiding principle: scale invariance.
      </div>

      <Section title="Core Principle">
        <p>
          A system that scales indefinitely must obey the same rules at every scale.
          FC-496 is not defined by the number 496 itself, but by the decision to keep that number invariant across all layers of the system.
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-4">
          <li>A local cell</li>
          <li>A compute block</li>
          <li>A stacked module</li>
          <li>A full processor assembly</li>
        </ul>
        <p className="mt-4">
          All share the same topological grammar. This removes the traditional distinction between micro-architecture and macro-architecture. Scaling becomes a matter of replication and alignment, not redesign.
        </p>
      </Section>

      <Section title="Architectural Thesis">
        <h3 className="text-lg font-bold text-white mb-2">A Post-Planar Computing Hypothesis</h3>
        <p>
          Modern computing architectures are constrained less by logic than by geometry. As transistor scaling slows and interconnect costs dominate latency, energy, and error propagation, performance gains increasingly depend on how computation is arranged in space.
        </p>
        <InfoBox title="Thesis">
          Sustainable scaling beyond Moore’s Law requires architectures whose local rules remain valid at every physical and logical scale.
        </InfoBox>
        <p>
          Rather than optimizing isolated metrics (frequency, qubit count, gate depth), FC-496 treats the processor as a spatial dynamical system, where:
        </p>
        <ul className="list-disc pl-5 space-y-1 mt-2 text-slate-400">
          <li>Information flow is constrained by geometry</li>
          <li>Stability emerges from repetition of local interaction rules</li>
          <li>Global behavior is an emergent property, not a centrally enforced one</li>
        </ul>
      </Section>

      <Section title="Status">
        <p>
          Visionary research architecture — clean, testable, and intentionally speculative.
        </p>
        <p className="mt-4">
            It is not presented as a finished product, nor as an immediate replacement for existing CPUs or QPUs.
            Its value lies in proposing a coherent alternative direction for post-Moore, post-planar computing — one where geometry, physics, and computation converge.
        </p>
      </Section>
    </MarkdownContent>
  );
};

export default ReadmeView;