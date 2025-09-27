'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import type { Algorithm, ExecutionTrace } from '@/lib/types';
import { algorithms } from '@/lib/algorithms';
import { getImportantVariables } from './actions';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { AlgorithmSelector } from '@/components/algorithm-selector';
import { InputEditor } from '@/components/input-editor';
import { Controls } from '@/components/controls';
import { ComplexityDisplay } from '@/components/complexity-display';
import { VariableDisplay } from '@/components/variable-display';
import { CodeDisplay } from '@/components/code-display';
import { Visualizer } from '@/components/visualizer';
import { useToast } from '@/hooks/use-toast';
import { Github } from 'lucide-react';

export default function Home() {
  const [selectedAlgorithmId, setSelectedAlgorithmId] = useState<string>(
    algorithms[0].id
  );
  const [userInput, setUserInput] = useState<string>('');
  const [code, setCode] = useState<string>('');
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [importantVariables, setImportantVariables] = useState<string[]>([]);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const { toast } = useToast();

  const selectedAlgorithm: Algorithm | undefined = useMemo(
    () => algorithms.find((algo) => algo.id === selectedAlgorithmId),
    [selectedAlgorithmId]
  );

  useEffect(() => {
    if (selectedAlgorithm) {
      setUserInput(selectedAlgorithm.defaultInput);
      setCode(selectedAlgorithm.code);
      setCurrentStep(0);
      setIsPlaying(false);
    }
  }, [selectedAlgorithm]);
  
  useEffect(() => {
    if (code) {
      setIsLoadingAi(true);
      getImportantVariables(code)
        .then(setImportantVariables)
        .finally(() => setIsLoadingAi(false));
    }
  }, [code]);

  const executionTrace: ExecutionTrace | null = useMemo(() => {
    if (!selectedAlgorithm) return null;
    try {
      const parsedInput = JSON.parse(userInput);
      return selectedAlgorithm.traceGenerator(parsedInput);
    } catch (error) {
      return null;
    }
  }, [selectedAlgorithm, userInput]);

  const handleAlgorithmChange = (id: string) => {
    setSelectedAlgorithmId(id);
  };
  
  const handleUserInputChange = (value: string) => {
    setUserInput(value);
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handleReset = useCallback(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, []);

  const handleNext = useCallback(() => {
    if (executionTrace && currentStep < executionTrace.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsPlaying(false);
    }
  }, [currentStep, executionTrace]);
  
  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isPlaying) {
      interval = setInterval(() => {
        handleNext();
      }, 1200);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, handleNext]);
  
  const currentExecutionStep = executionTrace?.steps[currentStep];

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8 font-body">
      <main className="max-w-screen-2xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold text-primary font-headline">
              Algorithm Animator
            </h1>
            <p className="text-muted-foreground mt-1">
              Visualize popular algorithms step-by-step.
            </p>
          </div>
          <a href="https://github.com/firebase/genkit/tree/main/studio/samples/algorithm-animator" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Github size={24} />
          </a>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <aside className="lg:col-span-4 xl:col-span-3 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Controls</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <AlgorithmSelector
                  algorithms={algorithms}
                  selectedAlgorithmId={selectedAlgorithmId}
                  onAlgorithmChange={handleAlgorithmChange}
                />
                {selectedAlgorithm && (
                  <ComplexityDisplay complexity={selectedAlgorithm.complexity} />
                )}
                <Separator />
                <InputEditor
                  value={userInput}
                  onValueChange={handleUserInputChange}
                />
                <Controls
                  onPrev={handlePrev}
                  onNext={handleNext}
                  onReset={handleReset}
                  isPlaying={isPlaying}
                  setIsPlaying={setIsPlaying}
                  isFinished={
                    !executionTrace || currentStep === executionTrace.steps.length - 1
                  }
                  isStart={currentStep === 0}
                />
              </CardContent>
            </Card>
            <VariableDisplay
                step={currentExecutionStep}
                importantVariables={importantVariables}
                isLoading={isLoadingAi}
              />
          </aside>

          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            <CodeDisplay
              code={code}
              currentLine={currentExecutionStep?.line ?? null}
            />
            <Visualizer
              algorithmId={selectedAlgorithmId}
              step={currentExecutionStep}
              trace={executionTrace}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
