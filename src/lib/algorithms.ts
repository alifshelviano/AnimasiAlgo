import type { Algorithm, ExecutionTrace, ExecutionStep } from './types';

// --- Merge Intervals ---

const mergeIntervalsCode = `var merge = function(intervals) {
    if (intervals.length === 0) {
        return [];
    }
    intervals.sort((a,b) => a[0] - b[0]);
    
    const res = [intervals[0]];
    
    for(let i = 1; i < intervals.length; i++){
        const last = res[res.length - 1];
        if(intervals[i][0] <= last[1]) {
            last[1] = Math.max(last[1], intervals[i][1]);
        } else {
            res.push(intervals[i]);
        }
    }
    return res;
};`;

function traceMergeIntervals(intervals: number[][]): ExecutionTrace {
  const trace: ExecutionStep[] = [];
  if (!intervals || intervals.length === 0) {
    return { steps: trace, result: [] };
  }

  const addStep = (line: number, vars: any, action?: string) => {
    trace.push({
      line,
      variables: { ...vars },
      data: {
        intervals: JSON.parse(JSON.stringify(intervals)),
        result: JSON.parse(JSON.stringify(vars.res || [])),
      },
      highlightedLineContent: '',
      action,
    });
  };
  
  addStep(2, {}, 'Check if intervals array is empty');
  if (intervals.length === 0) {
    addStep(3, {}, 'Return empty array');
    return { steps: trace, result: [] };
  }

  addStep(5, {}, 'Sort intervals by start time');
  intervals.sort((a,b) => a[0] - b[0]);
  
  const res: number[][] = [intervals[0]];
  addStep(7, { res }, 'Initialize result with the first interval');
  
  addStep(9, { res });
  for(let i = 1; i < intervals.length; i++){
      const current = intervals[i];
      const last = res[res.length - 1];
      addStep(9, { res, i, current, last }, `Start loop for interval [${current.join(', ')}]`);
      
      addStep(10, { res, i, current, last }, `Check for overlap: ${current[0]} <= ${last[1]}`);
      if(current[0] <= last[1]) {
          addStep(11, { res, i, current, last }, `Merge: last interval's end becomes max(${last[1]}, ${current[1]})`);
          last[1] = Math.max(last[1], current[1]);
      } else {
          addStep(13, { res, i, current, last }, 'No overlap, push current interval to result');
          res.push(current);
      }
  }

  addStep(16, { res }, 'Return final merged intervals');
  return { steps: trace, result: res };
}

// --- Maximum Subarray (Kadane's Algorithm) ---

const maxSubarrayCode = `var maxSubArray = function (arr) {
    let maxSum = currSum = arr[0];
    for (let i = 1; i < arr.length; i++) {
        currSum = Math.max(currSum + arr[i], arr[i]);
        maxSum = Math.max(maxSum, currSum);
    }
    return maxSum;
};`;

function traceMaxSubarray(nums: number[]): ExecutionTrace {
  if (!nums || nums.length === 0) return { steps: [], result: -Infinity };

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
  addStep(2, { maxSum, currSum }, 'Initialize currSum with the first element');
  
  addStep(3, { maxSum, currSum });
  for (let i = 1; i < nums.length; i++) {
    addStep(3, { i, maxSum, currSum }, `Start loop for element ${nums[i]}`);
    const prevCurrSum = currSum;
    addStep(4, { i, maxSum, currSum: prevCurrSum }, `Should we start a new subarray (${nums[i]}) or extend the old one (${prevCurrSum} + ${nums[i]})?`);
    currSum = Math.max(currSum + nums[i], nums[i]);
    addStep(4, { i, maxSum, currSum }, `New currSum is ${currSum}`);
    
    const prevMaxSum = maxSum;
    addStep(5, { i, maxSum: prevMaxSum, currSum }, `Is the new current sum (${currSum}) greater than the max sum so far (${prevMaxSum})?`);
    maxSum = Math.max(maxSum, currSum);
    addStep(5, { i, maxSum, currSum }, `New maxSum is ${maxSum}`);
  }

  addStep(7, { maxSum }, 'Return the maximum sum found');
  return { steps: trace, result: maxSum };
}

// --- Top K Frequent Words ---

const topKFrequentCode = `var topKFrequent = function (words, k) {
    const map = new Map();
    const result = [];
    const bucket = [];
    for(let i=0;i<words.length;i++) {
        map.set(words[i], (map.get(words[i])||0)+1);
    }
    for(const [word, freq] of map) {
        if(!bucket[freq]) {
            bucket[freq] = []
        };
        bucket[freq].push(word);
    }
    for(let i=bucket.length-1;i>=0;i--) {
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
  const freqMap = new Map<string, number>();

  const addStep = (line: number, vars: object, action?: string) => {
    const data: any = {
      words,
      k,
      freqMap: Object.fromEntries(freqMap),
    };
    if ((vars as any).sorted) {
      data.sorted = (vars as any).sorted.map((word: string) => [word, freqMap.get(word)]);
    } else if((vars as any).result) {
       data.sorted = (vars as any).result.map((word:string) => [word, freqMap.get(word)])
    }
    trace.push({
      line,
      variables: { ...vars },
      data,
      highlightedLineContent: '',
      action,
    });
  };
  
  addStep(2, { k }, 'Initialize frequency map');
  const result: string[] = [];
  addStep(3, {k, result}, 'Initialize result array');
  const bucket: string[][] = [];
  addStep(4, {k, result, bucket}, 'Initialize bucket array');
  
  addStep(5, { k });
  for(let i=0; i<words.length; i++) {
    const word = words[i];
    addStep(5, { k, i, word }, `Processing word: "${word}"`);
    const currentCount = freqMap.get(word) || 0;
    freqMap.set(word, currentCount + 1);
    addStep(6, { k, i, word }, `Frequency of "${word}" is now ${currentCount + 1}`);
  }

  addStep(8, { k }, 'Create array from map keys to sort');
  
  for(const [word, freq] of freqMap) {
    addStep(8, { k, word, freq }, `Processing word "${word}" with frequency ${freq}`);
    if(!bucket[freq]) {
        addStep(9, { k, word, freq }, `Bucket for frequency ${freq} does not exist, creating it`);
        bucket[freq] = []
    };
    addStep(12, { k, word, freq }, `Pushing "${word}" to bucket for frequency ${freq}`);
    bucket[freq].push(word);
  }
  
  addStep(14, {k}, "Iterating through buckets from highest frequency to lowest");
  for(let i=bucket.length-1;i>=0;i--) {
    const bucketWords = bucket[i];
    addStep(15, {k, i, bucketWords}, `Processing bucket for frequency ${i}`);
    if(bucketWords){
        addStep(16, {k, i, bucketWords}, `Sorting words in the bucket`);
        bucketWords.sort();
        addStep(17, {k, i, bucketWords}, `Iterating through sorted words in the bucket`);
        for(let j=0;j<bucketWords.length;j++) {
          addStep(18, {k, i, j, bucketWords}, `Adding word "${bucketWords[j]}" to result`);
            result.push(bucketWords[j])
            addStep(19, {k, i, j, bucketWords, result}, `Checking if result length is equal to k`);
            if(result.length === k) {
              addStep(19, {k, i, j, bucketWords, result}, `Result length is k, returning result`);
              return { steps: trace, result };
            }
        }
    }
  }


  addStep(23, { k, result }, 'Return final result');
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
  const trace: ExecutionStep[] = [];
  
  if (!input || !input.nums) {
    return { steps: trace, result: [] };
  }
  const { nums, target } = input;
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

  addStep(3, { target });
  for (let i = 0; i < nums.length; i++) {
    addStep(3, { i, target }, `Start loop for element ${nums[i]}`);
    
    let complement = target - nums[i];
    addStep(4, { i, complement, target }, `Calculate complement: ${target} - ${nums[i]} = ${complement}`);

    addStep(5, { i, complement, target }, `Does map contain ${complement}?`);
    if (map.has(complement)) {
      addStep(6, { i, complement, target }, `Found! Indices are ${map.get(complement)} and ${i}`);
      return { steps: trace, result: [map.get(complement)!, i] };
    }

    addStep(8, { i, complement, target }, `Not found. Add ${nums[i]} with index ${i} to map.`);
    map.set(nums[i], i);
  }

  addStep(10, { target }, 'No solution found');
  return { steps: trace, result: [] };
}

// --- Valid Parentheses ---

const isValidCode = `var isValid = function(s) {
    let stack = []
    const mapping = {"{":"}", "[":"]", "(":")"}
    for (let i = 0; i < s.length; i++) {
        const string = s[i];
        if(Object.keys(mapping).includes(string)){
            stack.push(string)
        } else if (Object.values(mapping).includes(string)) {
            let coba = stack.pop() ?? ""
            if(mapping[coba] != string){
                return false
            }
        }
    }
    if(stack.length != 0){
        return false
    }
    return true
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
  
  addStep(4, { stack });
  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    addStep(4, { i, char, stack }, `Processing character: '${char}'`);

    addStep(6, { i, char, stack }, `Is '${char}' an opening bracket?`);
    if (Object.keys(mapping).includes(char)) {
        addStep(7, { i, char, stack }, `It is. Push '${char}' to stack.`);
        stack.push(char);
    } else if (Object.values(mapping).includes(char)) {
        addStep(9, { i, char, stack }, `It is a closing bracket.`);
        const lastOpen = stack.pop();
        addStep(9, { i, char, stack, lastOpen }, `Pop from stack. Got '${lastOpen}'.`);
        addStep(10, { i, char, stack, lastOpen }, `Does mapping['${lastOpen}'] ('${mapping[lastOpen!] || 'undefined'}') match '${char}'?`);
        if (mapping[lastOpen!] !== char) {
            addStep(11, { i, char, stack, lastOpen }, 'Mismatch! Return false.');
            return { steps: trace, result: false };
        }
    }
  }

  addStep(15, { stack }, `End of string. Is stack empty? ${stack.length === 0}`);
  if(stack.length != 0){
    addStep(16, { stack }, `Stack is not empty, return false.`);
    return { steps: trace, result: false };
  }
  addStep(18, { stack }, `Stack is empty, return true.`);
  return { steps: trace, result: true };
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
