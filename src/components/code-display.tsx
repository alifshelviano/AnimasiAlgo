'use client';

import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ScrollArea } from './ui/scroll-area';

interface CodeDisplayProps {
  code: string;
  currentLine: number | null;
}

export function CodeDisplay({ code, currentLine }: CodeDisplayProps) {
  const lines = code.split('\n');

  return (
    <Card>
      <CardHeader>
        <CardTitle>Code</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px] w-full rounded-md border bg-secondary/30 p-4">
          <pre className="text-sm font-code">
            {lines.map((line, index) => (
              <div
                key={index}
                className={`w-full transition-colors duration-300 ${
                  index + 1 === currentLine
                    ? 'bg-accent/30 rounded-md'
                    : ''
                }`}
              >
                <span className="inline-block w-8 text-right pr-4 text-muted-foreground select-none">
                  {index + 1}
                </span>
                <span>{line}</span>
              </div>
            ))}
          </pre>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
