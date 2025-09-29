'use client';

import type { ExecutionStep } from '@/lib/types';
import { cn } from '@/lib/utils';

interface TopKVisualizerProps {
  step: ExecutionStep;
}

export function TopKVisualizer({ step }: TopKVisualizerProps) {
  const { freqMap, sorted } = step.data;
  const { word } = step.variables;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2">Frequency Map</h3>
        <div className="space-y-2 p-2 rounded-md border max-h-60 overflow-y-auto">
          {freqMap && Object.entries(freqMap).map(([key, value]) => (
            <div
              key={key}
              className={cn(
                "flex justify-between items-center p-2 rounded transition-colors duration-300",
                key === word ? 'bg-accent/30' : 'bg-card'
              )}
            >
              <span className="font-mono text-sm">"{key}"</span>
              <span className="font-semibold text-primary">{value as number}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2">Sorted List</h3>
        <div className="space-y-2 p-2 rounded-md border max-h-60 overflow-y-auto">
          {sorted && sorted.map(([key, value]: [string, number], index: number) => (
             <div
             key={key}
             className="flex justify-between items-center p-2 rounded bg-card"
           >
             <span className="font-mono text-sm">{index + 1}. "{key}"</span>
             <span className="font-semibold text-primary">{value}</span>
           </div>
          ))}
        </div>
      </div>
    </div>
  );
}
