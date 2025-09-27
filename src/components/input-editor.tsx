'use client';

import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';

interface InputEditorProps {
  value: string;
  onValueChange: (value: string) => void;
}

export function InputEditor({ value, onValueChange }: InputEditorProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="input-editor">Input Data (JSON format)</Label>
      <Textarea
        id="input-editor"
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        className="h-24 font-code"
        placeholder="Enter input data here..."
      />
    </div>
  );
}
