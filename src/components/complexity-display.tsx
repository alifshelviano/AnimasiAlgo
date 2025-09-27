'use client';

import { Badge } from './ui/badge';

interface ComplexityDisplayProps {
  complexity: {
    time: string;
    space: string;
  };
}

export function ComplexityDisplay({ complexity }: ComplexityDisplayProps) {
  return (
    <div className="flex items-center gap-4 text-sm">
      <div className="flex items-center gap-2">
        <span className="font-medium text-muted-foreground">Time:</span>
        <Badge variant="secondary">{complexity.time}</Badge>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-medium text-muted-foreground">Space:</span>
        <Badge variant="secondary">{complexity.space}</Badge>
      </div>
    </div>
  );
}
