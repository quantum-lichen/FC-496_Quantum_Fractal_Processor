import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const errorData = [
  { name: 'Linear (Current)', rate: 0.0502, fill: '#ef4444' },
  { name: 'FC-496 (Fractal)', rate: 0.00234, fill: '#2dd4bf' },
];

const scalingData = [
  { level: 1, branches: 496, pins: 496 },
  { level: 2, branches: 246016, pins: 246016 }, // Scaled down logically for viz, logarithmic scale used conceptually
  { level: 3, branches: 122023936, pins: 60523832256 },
];

const SimulationResults: React.FC = () => {
  return (
    <div className="space-y-8 p-6">
      <div className="bg-void-900 border border-void-800 rounded-lg p-6">
        <h3 className="text-lg font-bold text-quantum-300 mb-2 font-mono">Error Rate Comparison (Log Scale)</h3>
        <p className="text-sm text-slate-400 mb-6 font-mono">
          Simulated error rates showing 21.4x improvement via topological stabilization.
        </p>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={errorData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis type="number" stroke="#94a3b8" />
              <YAxis dataKey="name" type="category" width={120} stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b' }}
                itemStyle={{ color: '#e2e8f0' }}
                cursor={{fill: 'transparent'}}
              />
              <Bar dataKey="rate" name="Error Rate (lower is better)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4 border-t border-void-800 pt-4">
           <div>
              <div className="text-xs text-slate-500 font-mono">IMPROVEMENT</div>
              <div className="text-2xl font-bold text-quantum-400">21.4×</div>
           </div>
           <div>
              <div className="text-xs text-slate-500 font-mono">FRACTAL DIMENSION</div>
              <div className="text-2xl font-bold text-slate-200">2.077</div>
           </div>
           <div>
              <div className="text-xs text-slate-500 font-mono">VON NEUMANN ENTROPY</div>
              <div className="text-2xl font-bold text-slate-200">17.931</div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-void-900 border border-void-800 rounded-lg p-6">
            <h3 className="text-md font-bold text-slate-200 mb-4 font-mono">Thermal Metrics (Simulated)</h3>
            <div className="space-y-4 font-mono text-sm">
                <div className="flex justify-between border-b border-void-800 pb-2">
                    <span className="text-slate-400">Surface Area</span>
                    <span className="text-quantum-300">769,149 m²</span>
                </div>
                <div className="flex justify-between border-b border-void-800 pb-2">
                    <span className="text-slate-400">Volume</span>
                    <span className="text-quantum-300">4.19 m³</span>
                </div>
                <div className="flex justify-between border-b border-void-800 pb-2">
                    <span className="text-slate-400">Surface/Volume Ratio</span>
                    <span className="text-quantum-400 font-bold">183,614 ×</span>
                </div>
                <div className="flex justify-between pt-2">
                    <span className="text-slate-400">Equilibrium (100W)</span>
                    <span className="text-yellow-500">~10 s</span>
                </div>
            </div>
        </div>

        <div className="bg-void-900 border border-void-800 rounded-lg p-6 flex flex-col justify-center">
             <h3 className="text-md font-bold text-slate-200 mb-4 font-mono">Geometric Scaling</h3>
             <div className="space-y-2">
                <div className="bg-void-950 p-3 rounded border border-void-800">
                    <div className="flex justify-between text-xs text-slate-500 mb-1">LEVEL 1</div>
                    <div className="font-mono text-quantum-300">496 Branches</div>
                </div>
                <div className="bg-void-950 p-3 rounded border border-void-800">
                    <div className="flex justify-between text-xs text-slate-500 mb-1">LEVEL 2 (496²)</div>
                    <div className="font-mono text-quantum-300">246,016 Branches</div>
                </div>
                <div className="bg-void-950 p-3 rounded border border-void-800">
                    <div className="flex justify-between text-xs text-slate-500 mb-1">LEVEL 3 (496³)</div>
                    <div className="font-mono text-quantum-300">122,023,936 Branches</div>
                </div>
             </div>
        </div>
      </div>
    </div>
  );
};

export default SimulationResults;