'use client';

import type { ExecutionStep } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ValidParenthesesVisualizerProps {
  step: ExecutionStep;
}

export function ValidParenthesesVisualizer({ step }: ValidParenthesesVisualizerProps) {
  const { s, stack } = step.data;
  const { i } = step.variables;

  if (typeof s !== 'string' || !Array.isArray(stack)) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">Waiting for input string...</p>
      </div>
    );
  }

  return (
    <div className="flex gap-8">
      <div className="flex-1">
        <h3 className="text-sm font-medium text-muted-foreground mb-2">Input String</h3>
        <div className="flex gap-1 p-2 rounded-md border bg-secondary/30">
          {[...s].map((char: string, index: number) => (
            <div
              key={index}
              className={cn(
                "w-8 h-8 flex items-center justify-center rounded font-mono text-lg transition-colors duration-300",
                index === i ? 'bg-accent text-accent-foreground' : 'bg-card'
              )}
            >
              {char}
            </div>
          ))}
        </div>
      </div>
      <div className="w-24">
        <h3 className="text-sm font-medium text-muted-foreground mb-2 text-center">Stack</h3>
        <div className="h-60 w-full rounded-md border-b-4 border-x-4 border-primary/50 flex flex-col-reverse items-center p-2 gap-1 bg-secondary/30">
          {stack.map((char: string, index: number) => (
            <div
              key={index}
              className="w-16 h-8 flex items-center justify-center rounded bg-primary text-primary-foreground font-mono text-lg animate-in fade-in"
            >
              {char}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
