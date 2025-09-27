'use client';

import type { ExecutionStep } from '@/lib/types';
import { cn } from '@/lib/utils';
import React from 'react';

interface TreeNode {
  val: number;
  left?: TreeNode | null;
  right?: TreeNode | null;
  x: number;
  y: number;
}

interface TreeVisualizerProps {
  step: ExecutionStep;
}

const buildTree = (
  nodes: (number | null)[],
  index = 0,
  depth = 0,
  x = 0,
  y = 0,
  positions: { [key: number]: { x: number; y: number } } = {},
  xOffset = 16
): TreeNode | null => {
  if (index >= nodes.length || nodes[index] === null) {
    return null;
  }

  const node: TreeNode = {
    val: nodes[index]!,
    left: null,
    right: null,
    x: 0,
    y: 0,
  };

  const leftChildIndex = 2 * index + 1;
  const rightChildIndex = 2 * index + 2;

  node.left = buildTree(nodes, leftChildIndex);
  node.right = buildTree(nodes, rightChildIndex);

  return node;
};

const assignPositions = (
  node: TreeNode | null,
  depth = 0,
  x = 0,
  positions: { [key: number]: { x: number; y: number; val: number } } = {},
  xOffset = 32
): [number, { [key: number]: { x: number; y: number; val: number } }] => {
  if (!node) {
    return [x, positions];
  }

  let currentX = x;
  if (node.left) {
    [currentX, positions] = assignPositions(
      node.left,
      depth + 1,
      currentX,
      positions,
      xOffset / 2
    );
  }

  node.x = currentX;
  node.y = depth * 60 + 30;
  positions[node.val] = { x: node.x, y: node.y, val: node.val };
  currentX += xOffset;

  if (node.right) {
    [currentX, positions] = assignPositions(
      node.right,
      depth + 1,
      currentX,
      positions,
      xOffset / 2
    );
  }

  return [currentX, positions];
};

const Tree = ({
  nodes,
  currentNodeVal,
}: {
  nodes: (number | null)[];
  currentNodeVal?: number;
}) => {
  const root = buildTree(nodes);
  if (!root) return null;
  const [, positions] = assignPositions(root);

  const posArray = Object.values(positions);
  const minX = Math.min(...posArray.map((p) => p.x));
  const maxX = Math.max(...posArray.map((p) => p.x));
  const maxY = Math.max(...posArray.map((p) => p.y));
  const width = maxX - minX + 60;
  const height = maxY + 30;

  const renderNode = (node: TreeNode | null, parentPos?: { x: number; y: number }) => {
    if (!node) return null;

    const pos = positions[node.val];
    const parent = parentPos ? positions[parentPos.val] : undefined;

    return (
      <React.Fragment key={node.val}>
        {parent && pos && (
          <line
            x1={parent.x + 15 - minX}
            y1={parent.y + 15}
            x2={pos.x + 15 - minX}
            y2={pos.y + 15}
            stroke="hsl(var(--border))"
            strokeWidth="2"
          />
        )}
        {pos && (
          <g transform={`translate(${pos.x - minX}, ${pos.y})`}>
            <circle
              cx="15"
              cy="15"
              r="15"
              className={cn(
                'stroke-primary fill-background transition-colors duration-300',
                pos.val === currentNodeVal
                  ? 'fill-accent stroke-accent-foreground'
                  : 'fill-card'
              )}
              strokeWidth="2"
            />
            <text
              x="15"
              y="15"
              dy=".3em"
              textAnchor="middle"
              className={cn(
                'font-semibold',
                pos.val === currentNodeVal
                  ? 'fill-accent-foreground'
                  : 'fill-foreground'
              )}
            >
              {node.val}
            </text>
          </g>
        )}
        {renderNode(node.left, node)}
        {renderNode(node.right, node)}
      </React.Fragment>
    );
  };
  
  const getNodesAndEdges = (node: TreeNode | null, parent: TreeNode | null, list: {nodes: any[], edges: any[]}) => {
    if(!node) return;
    const pos = positions[node.val];
    list.nodes.push(
       <g transform={`translate(${pos.x - minX}, ${pos.y})`} key={node.val}>
            <circle
              cx="15"
              cy="15"
              r="15"
              className={cn(
                'stroke-primary fill-background transition-colors duration-300',
                pos.val === currentNodeVal
                  ? 'fill-accent stroke-accent-foreground'
                  : 'fill-card'
              )}
              strokeWidth="2"
            />
            <text
              x="15"
              y="15"
              dy=".3em"
              textAnchor="middle"
              className={cn(
                'font-semibold',
                pos.val === currentNodeVal
                  ? 'fill-accent-foreground'
                  : 'fill-foreground'
              )}
            >
              {node.val}
            </text>
          </g>
    )

    if (parent) {
      const parentPos = positions[parent.val];
      list.edges.push(
         <line
            key={`${parent.val}-${node.val}`}
            x1={parentPos.x + 15 - minX}
            y1={parentPos.y + 15}
            x2={pos.x + 15 - minX}
            y2={pos.y + 15}
            stroke="hsl(var(--border))"
            strokeWidth="2"
          />
      )
    }
    getNodesAndEdges(node.left, node, list)
    getNodesAndEdges(node.right, node, list)
  }

  const list = {nodes: [], edges: []};
  getNodesAndEdges(root, null, list);


  return (
    <svg
      width="100%"
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="max-w-full"
    >
      {list.edges}
      {list.nodes}
    </svg>
  );
};

export function DiameterOfBinaryTreeVisualizer({ step }: TreeVisualizerProps) {
  const { root: treeData } = step.data;
  const { node } = step.variables;

  return (
    <div className="flex justify-center items-center p-4">
      {treeData ? (
        <Tree nodes={treeData} currentNodeVal={node?.val} />
      ) : (
        <p>No tree data available.</p>
      )}
    </div>
  );
}
