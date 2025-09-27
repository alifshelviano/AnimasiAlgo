'use client';

import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Skeleton } from './ui/skeleton';
import type { ExecutionStep } from '@/lib/types';

interface VariableDisplayProps {
  step: ExecutionStep | undefined;
  importantVariables: string[];
  isLoading: boolean;
}

export function VariableDisplay({
  step,
  importantVariables,
  isLoading,
}: VariableDisplayProps) {

  const renderValue = (value: any) => {
    if (value === undefined || value === null) {
      return <span className="text-muted-foreground">null</span>;
    }
    if (typeof value === 'object') {
      return JSON.stringify(value);
    }
    return String(value);
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Important Variables</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-5 w-2/3" />
          </div>
        ) : importantVariables.length > 0 ? (
          <div className="space-y-2 font-code text-sm">
            {importantVariables.map((variable) => (
              <div key={variable} className="flex justify-between items-center">
                <span className="font-semibold text-primary">{variable}</span>
                <span className="p-1 rounded-md bg-secondary/50">
                  {renderValue(step?.variables[variable])}
                </span>
              </div>
            ))}
             {step?.action && (
              <div className="pt-4 text-xs text-muted-foreground italic border-t mt-4">
                {step.action}
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No important variables identified.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
