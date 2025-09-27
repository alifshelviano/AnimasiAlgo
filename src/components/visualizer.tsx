'use client';

import type { ExecutionStep, ExecutionTrace } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { MergeIntervalsVisualizer } from './visualizers/merge-intervals-visualizer';
import { MaxSubarrayVisualizer } from './visualizers/max-subarray-visualizer';
import { TopKVisualizer } from './visualizers/top-k-visualizer';
import { TwoSumVisualizer } from './visualizers/two-sum-visualizer';
import { ValidParenthesesVisualizer } from './visualizers/valid-parentheses-visualizer';
import { PlaceholderVisualizer } from './visualizers/placeholder-visualizer';
import { DiameterOfBinaryTreeVisualizer } from './visualizers/diameter-of-binary-tree-visualizer';

interface VisualizerProps {
  algorithmId: string;
  step: ExecutionStep | undefined;
  trace: ExecutionTrace | null;
}

export function Visualizer({ algorithmId, step, trace }: VisualizerProps) {
  const renderVisualizer = () => {
    if (!step || !trace) {
      return <PlaceholderVisualizer />;
    }

    switch (algorithmId) {
      case 'merge-intervals':
        return <MergeIntervalsVisualizer step={step} />;
      case 'max-subarray':
        return <MaxSubarrayVisualizer step={step} />;
      case 'top-k-frequent':
        return <TopKVisualizer step={step} />;
      case 'two-sum':
        return <TwoSumVisualizer step={step} />;
      case 'valid-parentheses':
        return <ValidParenthesesVisualizer step={step} />;
      case 'diameter-of-binary-tree':
        return <DiameterOfBinaryTreeVisualizer step={step} />;
      default:
        return <PlaceholderVisualizer />;
    }
  };

  return (
    <Card className="min-h-[400px]">
      <CardHeader>
        <CardTitle>Visualization</CardTitle>
        {trace && trace.result !== undefined && (
          <CardDescription>
            Final Result: {JSON.stringify(trace.result)}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent>
        {renderVisualizer()}
      </CardContent>
    </Card>
  );
}
