import type { Algorithm, ExecutionTrace, ExecutionStep } from './types';

// --- Merge Intervals ---

const mergeIntervalsCode = `var merge = function(intervals) {
    if (intervals.length <= 1) {
        return intervals;
    }
    
    intervals.sort((a, b) => a[0] - b[0]);

    const result = [intervals[0]];

    for (let i = 1; i < intervals.length; i++) {
        const current = intervals[i];
        const last = result[result.length - 1];

        if (current[0] <= last[1]) {
            last[1] = Math.max(last[1], current[1]);
        } else {
            result.push(current);
        }
    }
    return result;
};`;

function traceMergeIntervals(intervals: number[][]): ExecutionTrace {
  const trace: ExecutionStep[] = [];
  let result: number[][] = [];

  const addStep = (line: number, vars: object, action?: string) => {
    trace.push({
      line,
      variables: { ...vars },
      data: {
        intervals: JSON.parse(JSON.stringify(intervals)),
        result: JSON.parse(JSON.stringify(result)),
      },
      highlightedLineContent: '',
      action,
    });
  };

  addStep(2, {}, 'Check if merging is needed');
  if (intervals.length <= 1) {
    addStep(3, {}, 'Return intervals as is');
    return { steps: trace, result: intervals };
  }

  addStep(6, {}, 'Sort intervals by start time');
  intervals.sort((a, b) => a[0] - b[0]);
  
  addStep(8, { intervals }, 'Initialize result with the first interval');
  result = [intervals[0]];

  addStep(10, { result });
  for (let i = 1; i < intervals.length; i++) {
    addStep(10, { i, result }, `Start loop for interval [${intervals[i].join(', ')}]`);
    const current = intervals[i];
    addStep(11, { i, current, result }, 'Get current interval');
    
    const last = result[result.length - 1];
    addStep(12, { i, current, last, result }, 'Get last merged interval');

    addStep(14, { i, current, last, result }, `Check for overlap: ${current[0]} <= ${last[1]}`);
    if (current[0] <= last[1]) {
      addStep(15, { i, current, last, result }, `Merge: last end becomes max(${last[1]}, ${current[1]})`);
      last[1] = Math.max(last[1], current[1]);
    } else {
      addStep(17, { i, current, last, result }, 'No overlap, add to result');
      result.push(current);
    }
  }

  addStep(20, { result }, 'Return final merged intervals');
  return { steps: trace, result };
}

// --- Maximum Subarray (Kadane's Algorithm) ---

const maxSubarrayCode = `var maxSubArray = function(nums) {
    let current = nums[0];
    let maxSum = nums[0];

    for (let i = 1; i < nums.length; i++) {
        current = Math.max(nums[i], current + nums[i]);
        maxSum = Math.max(maxSum, current);
    }
    return maxSum;
};`;

function traceMaxSubarray(nums: number[]): ExecutionTrace {
  if (nums.length === 0) return { steps: [], result: -Infinity };

  const trace: ExecutionStep[] = [];
  let current = nums[0];
  let maxSum = nums[0];

  const addStep = (line: number, vars: object, action?: string) => {
    trace.push({
      line,
      variables: { ...vars },
      data: { nums: JSON.parse(JSON.stringify(nums)) },
      highlightedLineContent: '',
      action,
    });
  };

  addStep(2, { current }, 'Initialize current sum');
  addStep(3, { current, maxSum }, 'Initialize max sum');

  addStep(5, { current, maxSum });
  for (let i = 1; i < nums.length; i++) {
    addStep(5, { i, current, maxSum }, `Start loop for element ${nums[i]}`);
    const prevCurrent = current;
    addStep(6, { i, current: prevCurrent, maxSum }, `Should we start a new subarray (${nums[i]}) or extend the old one (${prevCurrent} + ${nums[i]})?`);
    current = Math.max(nums[i], current + nums[i]);
    addStep(6, { i, current, maxSum }, `New current sum is ${current}`);

    const prevMaxSum = maxSum;
    addStep(7, { i, current, maxSum: prevMaxSum }, `Is the new current sum (${current}) greater than the max sum so far (${prevMaxSum})?`);
    maxSum = Math.max(maxSum, current);
    addStep(7, { i, current, maxSum }, `New max sum is ${maxSum}`);
  }

  addStep(9, { maxSum }, 'Return the maximum sum found');
  return { steps: trace, result: maxSum };
}

// --- Top K Frequent Words ---

const topKFrequentCode = `var topKFrequent = function(words, k) {
    const freqMap = new Map();
    
    for (const word of words) {
        freqMap.set(word, (freqMap.get(word) || 0) + 1);
    }
    
    const sorted = [...freqMap.entries()].sort((a, b) => {
        if (b[1] === a[1]) {
            return a[0].localeCompare(b[0]);
        }
        return b[1] - a[1];
    });
    
    return sorted.slice(0, k).map(entry => entry[0]);
};`;

function traceTopKFrequent(input: { words: string[]; k: number }): ExecutionTrace {
  const { words, k } = input;
  const trace: ExecutionStep[] = [];
  const freqMap = new Map<string, number>();

  const addStep = (line: number, vars: object, action?: string) => {
    trace.push({
      line,
      variables: { ...vars },
      data: { 
        freqMap: Object.fromEntries(freqMap),
        sorted: (vars as any).sorted || null,
        k
      },
      highlightedLineContent: '',
      action,
    });
  };

  addStep(2, { k }, 'Initialize frequency map');
  
  addStep(4, { k, freqMap });
  for (const word of words) {
    addStep(4, { k, word, freqMap }, `Processing word: "${word}"`);
    const currentCount = freqMap.get(word) || 0;
    freqMap.set(word, currentCount + 1);
    addStep(5, { k, word, freqMap }, `Frequency of "${word}" is now ${currentCount + 1}`);
  }
  
  addStep(8, { k, freqMap }, 'Convert map to array and sort');
  const sorted = [...freqMap.entries()].sort((a, b) => {
    if (b[1] === a[1]) {
      return a[0].localeCompare(b[0]);
    }
    return b[1] - a[1];
  });
  addStep(14, { k, freqMap, sorted }, 'Sorting complete');

  addStep(16, { k, sorted }, `Take top ${k} elements and extract words`);
  const result = sorted.slice(0, k).map(entry => entry[0]);

  return { steps: trace, result };
}

// --- Two Sum ---

const twoSumCode = `var twoSum = function(nums, target) {
    const map = new Map();
    
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        map.set(nums[i], i);
    }
    return [];
};`;

function traceTwoSum(input: { nums: number[]; target: number }): ExecutionTrace {
  const { nums, target } = input;
  const trace: ExecutionStep[] = [];
  const map = new Map<number, number>();

  const addStep = (line: number, vars: object, action?: string) => {
    trace.push({
      line,
      variables: { ...vars },
      data: {
        nums,
        target,
        map: Object.fromEntries(map),
      },
      highlightedLineContent: '',
      action,
    });
  };

  addStep(2, { target }, 'Initialize map');

  addStep(4, { target, map });
  for (let i = 0; i < nums.length; i++) {
    addStep(4, { i, target, map }, `Start loop for element ${nums[i]}`);
    
    const complement = target - nums[i];
    addStep(5, { i, complement, target, map }, `Calculate complement: ${target} - ${nums[i]} = ${complement}`);

    addStep(6, { i, complement, target, map }, `Does map contain ${complement}?`);
    if (map.has(complement)) {
      addStep(7, { i, complement, target, map }, `Found! Indices are ${map.get(complement)} and ${i}`);
      return { steps: trace, result: [map.get(complement)!, i] };
    }

    addStep(9, { i, complement, target, map }, `Not found. Add ${nums[i]} with index ${i} to map.`);
    map.set(nums[i], i);
  }

  addStep(11, { target, map }, 'No solution found');
  return { steps: trace, result: [] };
}

// --- Valid Parentheses ---

const isValidCode = `var isValid = function(s) {
    const stack = [];
    const map = { ')': '(', ']': '[', '}': '{' };
    
    for (const char of s) {
        if (char in map) {
            const top = stack.length === 0 ? '#' : stack.pop();
            if (top !== map[char]) {
                return false;
            }
        } else {
            stack.push(char);
        }
    }
    return stack.length === 0;
};`;

function traceIsValid(s: string): ExecutionTrace {
  const trace: ExecutionStep[] = [];
  const stack: string[] = [];
  const map: Record<string, string> = { ')': '(', ']': '[', '}': '{' };

  const addStep = (line: number, vars: object, action?: string) => {
    trace.push({
      line,
      variables: { ...vars },
      data: {
        s,
        stack: [...stack],
      },
      highlightedLineContent: '',
      action,
    });
  };

  addStep(2, {}, 'Initialize stack');
  addStep(3, { stack }, 'Define parentheses map');

  addStep(5, { stack });
  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    addStep(5, { i, char, stack }, `Processing character: '${char}'`);

    addStep(6, { i, char, stack }, `Is '${char}' a closing bracket?`);
    if (char in map) {
      const top = stack.length === 0 ? '#' : stack.pop()!;
      addStep(7, { i, char, stack, top }, `It is. Pop from stack. Does '${top}' match '${map[char]}'?`);
      
      if (top !== map[char]) {
        addStep(8, { i, char, stack, top }, 'Mismatch! Return false.');
        return { steps: trace, result: false };
      }
    } else {
      addStep(11, { i, char, stack }, `'${char}' is an opening bracket. Push to stack.`);
      stack.push(char);
    }
  }

  addStep(14, { stack }, `End of string. Is stack empty? ${stack.length === 0}`);
  return { steps: trace, result: stack.length === 0 };
}

// --- Diameter of Binary Tree (Python) ---

const diameterOfBinaryTreeCode = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

class Solution:
    def diameterOfBinaryTree(self, root: Optional[TreeNode]) -> int:
        self.diameter = 0
        
        def dfs(node):
            if not node:
                return 0
            
            left_height = dfs(node.left)
            right_height = dfs(node.right)
            
            self.diameter = max(self.diameter, left_height + right_height)
            
            return 1 + max(left_height, right_height)

        dfs(root)
        return self.diameter`;

// The traceGenerator for Python is handled by an AI flow.
const placeholderTraceGenerator = (input: any): ExecutionTrace => {
  return { steps: [], result: null };
};


export const algorithms: Algorithm[] = [
  {
    id: 'merge-intervals',
    name: 'Merge Intervals',
    language: 'javascript',
    code: mergeIntervalsCode,
    complexity: { time: 'O(n log n)', space: 'O(n)' },
    defaultInput: '[[1,3],[2,6],[8,10],[15,18]]',
    traceGenerator: (input: number[][]) => traceMergeIntervals(input),
  },
  {
    id: 'max-subarray',
    name: 'Maximum Subarray',
    language: 'javascript',
    code: maxSubarrayCode,
    complexity: { time: 'O(n)', space: 'O(1)' },
    defaultInput: '[-2,1,-3,4,-1,2,1,-5,4]',
    traceGenerator: (input: number[]) => traceMaxSubarray(input),
  },
  {
    id: 'top-k-frequent',
    name: 'Top K Frequent Words',
    language: 'javascript',
    code: topKFrequentCode,
    complexity: { time: 'O(n log n)', space: 'O(n)' },
    defaultInput: '{"words": ["i","love","leetcode","i","love","coding"], "k": 2}',
    traceGenerator: (input: { words: string[]; k: number }) => traceTopKFrequent(input),
  },
  {
    id: 'two-sum',
    name: 'Two Sum',
    language: 'javascript',
    code: twoSumCode,
    complexity: { time: 'O(n)', space: 'O(n)' },
    defaultInput: '{"nums": [2,7,11,15], "target": 9}',
    traceGenerator: (input: { nums: number[]; target: number }) => traceTwoSum(input),
  },
  {
    id: 'valid-parentheses',
    name: 'Valid Parentheses',
    language: 'javascript',
    code: isValidCode,
    complexity: { time: 'O(n)', space: 'O(n)' },
    defaultInput: '"()[]{}"',
    traceGenerator: (input: string) => traceIsValid(input),
  },
  {
    id: 'diameter-of-binary-tree',
    name: 'Diameter of Binary Tree (Python)',
    language: 'python',
    code: diameterOfBinaryTreeCode,
    complexity: { time: 'O(n)', space: 'O(n)' },
    defaultInput: '{"root": [1,2,3,4,5]}', // Note: This is a simplified representation
    traceGenerator: placeholderTraceGenerator,
  },
];
