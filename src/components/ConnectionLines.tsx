import React from "react";
import { BlockData } from "./Block";

interface ConnectionLinesProps {
  blocks: BlockData[];
}

const ConnectionLines: React.FC<ConnectionLinesProps> = ({ blocks }) => {
  const getBlockCenter = (block: BlockData) => ({
    x: block.x + 64, // Half of block width (128px / 2)
    y: block.y + 64, // Half of block height (128px / 2)
  });

  const renderLine = (parentBlock: BlockData, childBlock: BlockData) => {
    const parent = getBlockCenter(parentBlock);
    const child = getBlockCenter(childBlock);

    // Calculate the differences to determine the best L-shape direction
    const dx = Math.abs(child.x - parent.x);
    const dy = Math.abs(child.y - parent.y);

    let pathData: string;

    if (dx > dy) {
      // Child is more to the side - go horizontal first, then vertical
      pathData = `M ${parent.x} ${parent.y} L ${child.x} ${parent.y} L ${child.x} ${child.y}`;
    } else {
      // Child is more above/below - go vertical first, then horizontal
      pathData = `M ${parent.x} ${parent.y} L ${parent.x} ${child.y} L ${child.x} ${child.y}`;
    }

    return (
      <path
        key={`${parentBlock.id}-${childBlock.id}`}
        d={pathData}
        stroke="black"
        strokeWidth="2"
        strokeDasharray="5,5"
        fill="none"
        className="pointer-events-none"
      />
    );
  };

  const connections = blocks
    .filter((block) => block.parentId)
    .map((childBlock) => {
      const parentBlock = blocks.find(
        (block) => block.id === childBlock.parentId
      );
      return parentBlock ? { parent: parentBlock, child: childBlock } : null;
    })
    .filter(Boolean);

  if (connections.length === 0) return null;

  // Calculate SVG dimensions to cover the entire viewport
  const maxX = Math.max(
    ...blocks.map((block) => block.x + 128),
    window.innerWidth
  );
  const maxY = Math.max(
    ...blocks.map((block) => block.y + 128),
    window.innerHeight
  );

  return (
    <svg
      className="absolute top-0 left-0 pointer-events-none z-0 overflow-visible"
      width={maxX}
      height={maxY}
    >
      {connections.map((connection) =>
        connection ? renderLine(connection.parent, connection.child) : null
      )}
    </svg>
  );
};

export default ConnectionLines;
