'use client';

import type { Algorithm } from '@/lib/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

interface AlgorithmSelectorProps {
  algorithms: Algorithm[];
  selectedAlgorithmId: string;
  onAlgorithmChange: (id: string) => void;
}

export function AlgorithmSelector({
  algorithms,
  selectedAlgorithmId,
  onAlgorithmChange,
}: AlgorithmSelectorProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="algorithm-selector">Select Algorithm</Label>
      <Select value={selectedAlgorithmId} onValueChange={onAlgorithmChange}>
        <SelectTrigger id="algorithm-selector" className="w-full">
          <SelectValue placeholder="Select an algorithm" />
        </SelectTrigger>
        <SelectContent>
          {algorithms.map((algo) => (
            <SelectItem key={algo.id} value={algo.id}>
              {algo.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
