'use client';

import type { ExecutionStep } from '@/lib/types';
import { cn } from '@/lib/utils';

interface MergeIntervalsVisualizerProps {
  step: ExecutionStep;
}

export function MergeIntervalsVisualizer({ step }: MergeIntervalsVisualizerProps) {
  const { intervals, result } = step.data;
  const { i, current, last } = step.variables;

  const renderIntervals = (title: string, data: number[][], highlightItem?: number[] | number) => {
    return (
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-2">{title}</h3>
        <div className="flex gap-2 flex-wrap pb-4 border-b">
          {data.length > 0 ? data.map((interval: number[], index: number) => (
            <div
              key={index}
              className={cn(
                "px-3 py-2 flex items-center justify-center rounded-md border text-sm font-mono transition-all duration-300",
                JSON.stringify(interval) === JSON.stringify(highlightItem) ? 'bg-accent text-accent-foreground scale-110 shadow-lg' : 'bg-card'
              )}
            >
              [{interval.join(', ')}]
            </div>
          )) : <p className='text-xs text-muted-foreground'>empty</p>}
        </div>
      </div>
    );
  };
  
  return (
    <div className="space-y-6">
      {renderIntervals('Input Intervals', intervals, current)}
      {renderIntervals('Merged Result', result, last)}
    </div>
  );
}
