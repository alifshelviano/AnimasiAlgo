'use client';

import { Button } from './ui/button';
import {
  SkipBack,
  SkipForward,
  Play,
  Pause,
  RotateCcw,
} from 'lucide-react';

interface ControlsProps {
  onPrev: () => void;
  onNext: () => void;
  onReset: () => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  isFinished: boolean;
  isStart: boolean;
}

export function Controls({
  onPrev,
  onNext,
  onReset,
  isPlaying,
  setIsPlaying,
  isFinished,
  isStart,
}: ControlsProps) {
  return (
    <div className="flex items-center justify-between gap-2">
      <Button
        variant="outline"
        size="icon"
        onClick={onReset}
        aria-label="Reset"
      >
        <RotateCcw className="h-4 w-4" />
      </Button>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={onPrev}
          disabled={isStart}
          aria-label="Previous Step"
        >
          <SkipBack className="h-4 w-4" />
        </Button>
        <Button
          size="icon"
          onClick={() => setIsPlaying(!isPlaying)}
          disabled={isFinished}
          aria-label={isPlaying ? "Pause" : "Play"}
          className="w-16"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          <span className='ml-2'>{isPlaying ? "Pause" : "Play"}</span>
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={onNext}
          disabled={isFinished}
          aria-label="Next Step"
        >
          <SkipForward className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
