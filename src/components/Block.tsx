import React, { useState, useRef, useEffect } from "react";

export interface BlockData {
  id: string;
  x: number;
  y: number;
  parentId?: string;
}

interface BlockProps {
  block: BlockData;
  onUpdatePosition: (id: string, x: number, y: number) => void;
  onAddChild: (parentId: string) => void;
  blockNumber: number;
}

const Block: React.FC<BlockProps> = ({
  block,
  onUpdatePosition,
  onAddChild,
  blockNumber,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const blockRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest(".add-button")) {
      return; // Don't start dragging if clicking the + button
    }

    setIsDragging(true);
    const rect = blockRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;

    const newX = e.clientX - dragOffset.x;
    const newY = e.clientY - dragOffset.y;

    onUpdatePosition(block.id, newX, newY);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);

      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  const handleAddChild = () => {
    onAddChild(block.id);
  };

  return (
    <div
      ref={blockRef}
      className={`absolute bg-pink-500 text-white font-bold text-xl flex flex-col items-center justify-center w-32 h-32 cursor-move select-none ${
        isDragging ? "z-50" : "z-10"
      }`}
      style={{ left: `${block.x}px`, top: `${block.y}px` }}
      onMouseDown={handleMouseDown}
    >
      <div className="text-2xl mb-2">{blockNumber}</div>
      <button
        className="add-button bg-pink-300 hover:bg-pink-200 text-pink-800 font-bold py-1 px-8 text-lg cursor-pointer"
        onClick={handleAddChild}
      >
        +
      </button>
    </div>
  );
};

export default Block;
