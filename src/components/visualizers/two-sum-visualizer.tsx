'use client';

import type { ExecutionStep } from '@/lib/types';
import { cn } from '@/lib/utils';

interface TwoSumVisualizerProps {
  step: ExecutionStep;
}

export function TwoSumVisualizer({ step }: TwoSumVisualizerProps) {
  const { nums, map } = step.data;
  const { i, complement } = step.variables;

  if (!nums || !Array.isArray(nums)) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">Waiting for array data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2">Array `nums`</h3>
        <div className="flex gap-2 flex-wrap pb-4">
          {nums.map((num: number, index: number) => (
            <div
              key={index}
              className={cn(
                "w-12 h-12 flex flex-col items-center justify-center rounded-md border text-lg font-semibold transition-all duration-300",
                index === i ? 'bg-accent text-accent-foreground shadow-lg scale-110' : 'bg-card'
              )}
            >
              <span>{num}</span>
              <span className="text-xs font-normal text-muted-foreground">[{index}]</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2">Map</h3>
        <div className="flex gap-2 flex-wrap p-2 rounded-md border min-h-[4rem]">
          {map && Object.entries(map).map(([key, value]) => (
            <div
              key={key}
              className={cn(
                "px-3 py-2 flex items-center gap-2 justify-center rounded-md border text-sm font-mono transition-all duration-300",
                Number(key) === complement ? 'bg-accent text-accent-foreground shadow-lg scale-110' : 'bg-card'
              )}
            >
              <span>{key}</span>
              <span className='text-muted-foreground'>-&gt;</span>
              <span>{value as number}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
