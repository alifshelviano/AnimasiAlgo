export type ExecutionStep = {
  line: number;
  variables: Record<string, any>;
  data: Record<string, any>;
  action?: string;
  highlightedLineContent: string;
};

export type ExecutionTrace = {
  steps: ExecutionStep[];
  result: any;
};

export type Algorithm = {
  id: string;
  name: string;
  code: string;
  language: 'javascript' | 'python';
  complexity: {
    time: string;
    space: string;
  };
  defaultInput: string;
  traceGenerator: (input: any) => ExecutionTrace;
};
