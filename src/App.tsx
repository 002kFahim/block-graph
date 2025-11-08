import { useState, useEffect } from 'react';
import Block, { BlockData } from './components/Block';
import ConnectionLines from './components/ConnectionLines';

function App() {
  const [blocks, setBlocks] = useState<BlockData[]>([]);

  // Generate random position within viewport bounds
  const getRandomPosition = () => {
    const margin = 150; // Keep blocks away from edges
    const maxX = window.innerWidth - margin;
    const maxY = window.innerHeight - margin;
    
    return {
      x: Math.random() * (maxX - margin) + margin,
      y: Math.random() * (maxY - margin) + margin,
    };
  };

  // Initialize with first block on component mount
  useEffect(() => {
    const initialPosition = getRandomPosition();
    const firstBlock: BlockData = {
      id: '0',
      x: initialPosition.x,
      y: initialPosition.y,
    };
    setBlocks([firstBlock]);
  }, []);

  // Update block position when dragged
  const handleUpdatePosition = (id: string, x: number, y: number) => {
    setBlocks(prevBlocks =>
      prevBlocks.map(block =>
        block.id === id ? { ...block, x, y } : block
      )
    );
  };

  // Add new child block when + button is clicked
  const handleAddChild = (parentId: string) => {
    const newPosition = getRandomPosition();
    const newBlock: BlockData = {
      id: Date.now().toString(), // Simple ID generation
      x: newPosition.x,
      y: newPosition.y,
      parentId,
    };
    
    setBlocks(prevBlocks => [...prevBlocks, newBlock]);
  };

  return (
    <div className="w-full h-screen bg-pink-100 relative overflow-hidden">
      <ConnectionLines blocks={blocks} />
      {blocks.map((block, index) => (
        <Block
          key={block.id}
          block={block}
          blockNumber={index}
          onUpdatePosition={handleUpdatePosition}
          onAddChild={handleAddChild}
        />
      ))}
    </div>
  );
}

export default App;
