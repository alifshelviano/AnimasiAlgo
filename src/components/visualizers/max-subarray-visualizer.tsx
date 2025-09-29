'use client';

import type { ExecutionStep } from '@/lib/types';
import { cn } from '@/lib/utils';

interface MaxSubarrayVisualizerProps {
  step: ExecutionStep;
}

export function MaxSubarrayVisualizer({ step }: MaxSubarrayVisualizerProps) {
  const { nums } = step.data;
  const { i } = step.variables;

  if (!nums || !Array.isArray(nums)) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">Waiting for array data...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-medium text-muted-foreground">Array `nums`</h3>
      <div className="flex gap-2 flex-wrap pb-4">
        {nums.map((num: number, index: number) => (
          <div
            key={index}
            className={cn(
              "w-12 h-12 flex items-center justify-center rounded-md border text-lg font-semibold transition-all duration-300",
              index === i ? 'bg-accent text-accent-foreground shadow-lg scale-110' : 'bg-card'
            )}
          >
            {num}
          </div>
        ))}
      </div>
    </div>
  );
}
