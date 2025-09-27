'use client';

import { Lightbulb } from 'lucide-react';

export function PlaceholderVisualizer() {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[200px] text-center bg-secondary/30 rounded-lg p-8">
      <Lightbulb className="w-12 h-12 text-muted-foreground mb-4" />
      <h3 className="text-lg font-semibold">Ready to Visualize</h3>
      <p className="text-sm text-muted-foreground mt-1">
        Select an algorithm, provide valid input, and use the controls to begin.
      </p>
    </div>
  );
}
