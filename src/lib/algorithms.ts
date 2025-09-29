import type { Algorithm, ExecutionTrace, ExecutionStep } from './types';

// --- Merge Intervals ---

const mergeIntervalsCode = `var merge = function(intervals) {
    intervals.sort((a,b) => a[0] - b[0]);
    
    const res = [];
    let prev = intervals[0];
    
    for(let i = 1; i < intervals.length; i++){
        if(intervals[i][0] <= prev[1]) {
            prev[1] = Math.max(prev[1],intervals[i][1]);
        } else {
            res.push(prev);
            prev = intervals[i];
        }
    }
    res.push(prev);
    return res;
};`;

function traceMergeIntervals(intervals: number[][]): ExecutionTrace {
  const trace: ExecutionStep[] = [];
  if (intervals.length === 0) {
    return { steps: trace, result: [] };
  }

  const addStep = (line: number, vars: object, action?: string) => {
    trace.push({
      line,
      variables: { ...vars },
      data: {
        intervals: JSON.parse(JSON.stringify(intervals)),
        result: JSON.parse(JSON.stringify((vars as any).res || [])),
      },
      highlightedLineContent: '',
      action,
    });
  };

  addStep(2, {}, 'Sort intervals by start time');
  intervals.sort((a,b) => a[0] - b[0]);
  
  const res: number[][] = [];
  addStep(4, { res }, 'Initialize result array');

  let prev = intervals[0];
  addStep(5, { res, prev }, 'Initialize prev with the first interval');
  
  addStep(7, { res, prev });
  for(let i = 1; i < intervals.length; i++){
      addStep(7, { res, prev, i, current: intervals[i] }, `Start loop for interval [${intervals[i].join(', ')}]`);
      addStep(8, { res, prev, i, current: intervals[i] }, `Check for overlap: ${intervals[i][0]} <= ${prev[1]}`);
      if(intervals[i][0] <= prev[1]) {
          addStep(9, { res, prev, i, current: intervals[i] }, `Merge: prev end becomes max(${prev[1]}, ${intervals[i][1]})`);
          prev[1] = Math.max(prev[1],intervals[i][1]);
      } else {
          addStep(11, { res, prev, i, current: intervals[i] }, 'No overlap, push prev to result');
          res.push(prev);
          addStep(12, { res, prev, i, current: intervals[i] }, `Update prev to current interval`);
          prev = intervals[i];
      }
  }

  addStep(15, { res, prev }, 'Push the last interval to result');
  res.push(prev);

  addStep(16, { res, prev }, 'Return final merged intervals');
  return { steps: trace, result: res };
}

// --- Maximum Subarray (Kadane's Algorithm) ---

const maxSubarrayCode = `var maxSubArray = function (arr) {
    let maxSum = arr[0];
    let currSum = arr[0];
    for (let i = 1; i < arr.length; i++) {
        currSum = Math.max(currSum + arr[i], arr[i]);
        maxSum = Math.max(maxSum, currSum);
    }
    return maxSum;
};`;

function traceMaxSubarray(nums: number[]): ExecutionTrace {
  if (nums.length === 0) return { steps: [], result: -Infinity };

  const trace: ExecutionStep[] = [];
  
  const addStep = (line: number, vars: object, action?: string) => {
    trace.push({
      line,
      variables: { ...vars },
      data: { nums: JSON.parse(JSON.stringify(nums)) },
      highlightedLineContent: '',
      action,
    });
  };

  let maxSum = nums[0];
  addStep(2, { maxSum }, 'Initialize maxSum with the first element');
  let currSum = nums[0];
  addStep(3, { maxSum, currSum }, 'Initialize currSum with the first element');
  
  addStep(4, { maxSum, currSum });
  for (let i = 1; i < nums.length; i++) {
    addStep(4, { i, maxSum, currSum }, `Start loop for element ${nums[i]}`);
    const prevCurrSum = currSum;
    addStep(5, { i, maxSum, currSum: prevCurrSum }, `Should we start a new subarray (${nums[i]}) or extend the old one (${prevCurrSum} + ${nums[i]})?`);
    currSum = Math.max(currSum + nums[i], nums[i]);
    addStep(5, { i, maxSum, currSum }, `New currSum is ${currSum}`);
    
    const prevMaxSum = maxSum;
    addStep(6, { i, maxSum: prevMaxSum, currSum }, `Is the new current sum (${currSum}) greater than the max sum so far (${prevMaxSum})?`);
    maxSum = Math.max(maxSum, currSum);
    addStep(6, { i, maxSum, currSum }, `New maxSum is ${maxSum}`);
  }

  addStep(8, { maxSum }, 'Return the maximum sum found');
  return { steps: trace, result: maxSum };
}

// --- Top K Frequent Words ---

const topKFrequentCode = `var topKFrequent = function (words, k) {
    const map = new Map();
    for(let i=0;i<words.length;i++) {
        map.set(words[i], (map.get(words[i])||0)+1);
    }
    
    const bucket = [];
    for(const [word, freq] of map) {
        if(!bucket[freq]) {
            bucket[freq] = []
        };
        bucket[freq].push(word);
    }

    const result = [];
    for(let i=bucket.length-1; i>=0; i--) {
        const bucketWords = bucket[i];
        if(bucketWords){
            bucketWords.sort();
            for(let j=0;j<bucketWords.length;j++) {
                result.push(bucketWords[j])
                if(result.length === k) return result;
            }
        }
    }
    return result;
};`;

function traceTopKFrequent(input: { words: string[]; k: number }): ExecutionTrace {
  const { words, k } = input;
  const trace: ExecutionStep[] = [];
  const map = new Map<string, number>();

  const addStep = (line: number, vars: object, action?: string) => {
    trace.push({
      line,
      variables: { ...vars },
      data: {
        words,
        k,
        map: Object.fromEntries(map),
        bucket: (vars as any).bucket,
        result: (vars as any).result,
      },
      highlightedLineContent: '',
      action,
    });
  };

  addStep(2, { k }, 'Initialize frequency map');
  
  addStep(3, { k, map });
  for(let i=0; i<words.length; i++) {
    const word = words[i];
    addStep(3, { k, map, i, word }, `Processing word: "${word}"`);
    const currentCount = map.get(word) || 0;
    map.set(word, currentCount + 1);
    addStep(4, { k, map, i, word }, `Frequency of "${word}" is now ${currentCount + 1}`);
  }

  const bucket: string[][] = [];
  addStep(7, { k, map, bucket }, 'Initialize bucket for frequency sort');

  addStep(8, { k, map, bucket });
  for(const [word, freq] of map) {
    addStep(8, { k, map, bucket, word, freq }, `Processing "${word}" with frequency ${freq}`);
    addStep(9, { k, map, bucket, word, freq }, `Check if bucket for frequency ${freq} exists`);
    if(!bucket[freq]) {
        addStep(10, { k, map, bucket, word, freq }, `Create bucket for frequency ${freq}`);
        bucket[freq] = []
    };
    addStep(12, { k, map, bucket, word, freq }, `Add "${word}" to bucket[${freq}]`);
    bucket[freq].push(word);
  }

  const result: string[] = [];
  addStep(15, { k, map, bucket, result }, 'Initialize result array');

  addStep(16, { k, map, bucket, result });
  for(let i=bucket.length-1; i>=0; i--) {
      addStep(16, { k, i, bucket, result }, `Iterating backwards through buckets. Index: ${i}`);
      const bucketWords = bucket[i];
      addStep(17, { k, i, bucket, result, bucketWords }, `Get words from bucket[${i}]`);
      if(bucketWords){
          addStep(18, { k, i, bucket, result, bucketWords }, `Bucket not empty. Sorting words lexicographically.`);
          bucketWords.sort();
          addStep(19, { k, i, bucket, result, bucketWords });
          for(let j=0; j<bucketWords.length; j++) {
              addStep(19, { k, i, j, bucket, result, bucketWords }, `Adding "${bucketWords[j]}" to result.`);
              result.push(bucketWords[j]);
              addStep(20, { k, i, j, bucket, result, bucketWords }, `Check if result has ${k} words.`);
              if(result.length === k) {
                addStep(20, { k, i, j, bucket, result, bucketWords }, `Result has ${k} words. Returning.`);
                return { steps: trace, result: result };
              }
          }
      }
  }

  addStep(25, { k, bucket, result }, 'Return final result');
  return { steps: trace, result };
}


// --- Two Sum ---

const twoSumCode = `var twoSum = function(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        let complement = target - nums[i];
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

  addStep(3, { target, map });
  for (let i = 0; i < nums.length; i++) {
    addStep(3, { i, target, map }, `Start loop for element ${nums[i]}`);
    
    let complement = target - nums[i];
    addStep(4, { i, complement, target, map }, `Calculate complement: ${target} - ${nums[i]} = ${complement}`);

    addStep(5, { i, complement, target, map }, `Does map contain ${complement}?`);
    if (map.has(complement)) {
      addStep(6, { i, complement, target, map }, `Found! Indices are ${map.get(complement)} and ${i}`);
      return { steps: trace, result: [map.get(complement)!, i] };
    }

    addStep(8, { i, complement, target, map }, `Not found. Add ${nums[i]} with index ${i} to map.`);
    map.set(nums[i], i);
  }

  addStep(10, { target, map }, 'No solution found');
  return { steps: trace, result: [] };
}

// --- Valid Parentheses ---

const isValidCode = `var isValid = function(s) {
    let stack = [];
    const mapping = {"{":"}", "[":"]", "(":")"};

    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        if (char in mapping) { // is opening bracket
            stack.push(char);
        } else { // is closing bracket
            let lastOpen = stack.pop();
            if (mapping[lastOpen] !== char) {
                return false;
            }
        }
    }
    return stack.length === 0;
};`;

function traceIsValid(s: string): ExecutionTrace {
  const trace: ExecutionStep[] = [];
  let stack: string[] = [];
  const mapping: Record<string, string> = {"{":"}", "[":"]", "(":")"};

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
  addStep(3, { stack }, 'Define parentheses mapping');
  
  addStep(5, { stack });
  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    addStep(5, { i, char, stack }, `Processing character: '${char}'`);

    addStep(7, { i, char, stack }, `Is '${char}' an opening bracket?`);
    if (char in mapping) {
        addStep(8, { i, char, stack }, `It is. Push '${char}' to stack.`);
        stack.push(char);
    } else {
        addStep(9, { i, char, stack }, `It is a closing bracket.`);
        let lastOpen = stack.pop();
        addStep(10, { i, char, stack, lastOpen }, `Pop from stack. Got '${lastOpen}'.`);
        addStep(11, { i, char, stack, lastOpen }, `Does mapping['${lastOpen}'] ('${mapping[lastOpen!]}') match '${char}'?`);
        if (mapping[lastOpen!] !== char) {
            addStep(12, { i, char, stack, lastOpen }, 'Mismatch! Return false.');
            return { steps: trace, result: false };
        }
    }
  }

  addStep(16, { stack }, `End of string. Is stack empty? ${stack.length === 0}`);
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
    complexity: { time: 'O(n log k)', space: 'O(n)' },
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
