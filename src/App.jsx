import React, { useState, useEffect } from 'react';
import { WarehouseGrid } from './components/WarehouseGrid';
import { DetailsPanel } from './components/DetailsPanel';
import { Header } from './components/Header';
import { AddTreeModal } from './components/AddTreeModal';
import { MoveTreeModal } from './components/MoveTreeModal';
import ErrorBoundary from './components/ErrorBoundary';

// Tree types with their colors for visual representation
export const TREE_TYPES = {
  Teak: { color: '#8B4513', icon: '🌳' },
  Mahogany: { color: '#A0522D', icon: '🌲' },
  Oak: { color: '#D2691E', icon: '🌴' },
  Pine: { color: '#228B22', icon: '🌲' },
  Cedar: { color: '#2E8B57', icon: '🌲' },
  Walnut: { color: '#8B4513', icon: '🌳' },
  Cherry: { color: '#CD853F', icon: '🌳' },
  Maple: { color: '#D2691E', icon: '🌴' }
};

function App() {
  // State management
  const [warehouse, setWarehouse] = useState(() => {
    // Initialize 6x6 grid with empty bins and add a sample tree
    const grid = Array(6).fill(null).map(() => Array(6).fill(null));
    // Add a sample tree for testing
    grid[0][0] = {
      id: 1,
      type: 'Oak',
      age: 12,
      height: 50,
      width: 20,
      depth: 20
    };
    return grid;
  });
  
  const [selectedBin, setSelectedBin] = useState(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isMoveModalOpen, setIsMoveModalOpen] = useState(false);
  const [hoveredBin, setHoveredBin] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const [isLoading, setIsLoading] = useState(false);

  // Calculate statistics
  const totalTrees = warehouse.flat().filter(bin => bin !== null).length;
  const emptyBins = 36 - totalTrees;
  const capacityPercentage = Math.round((totalTrees / 36) * 100);

  // Handle bin selection
  const handleBinClick = (row, col) => {
    const binData = warehouse[row][col];
    setSelectedBin({ row, col, data: binData });
    setIsPanelOpen(true);
    setIsAddModalOpen(false);
    setIsMoveModalOpen(false);
  };

  // Handle bin hover for tooltip
  const handleBinHover = (row, col, event) => {
    const binData = warehouse[row][col];
    setHoveredBin({ row, col, data: binData });
    setTooltipPosition({ x: event.clientX, y: event.clientY });
  };

  const handleBinLeave = () => {
    setHoveredBin(null);
  };

  // Add tree to selected bin
  const handleAddTree = (treeData) => {
    if (selectedBin && !warehouse[selectedBin.row][selectedBin.col]) {
      const newWarehouse = [...warehouse];
      newWarehouse[selectedBin.row][selectedBin.col] = {
        ...treeData,
        id: Date.now() + Math.random() // Unique ID
      };
      setWarehouse(newWarehouse);
      setIsAddModalOpen(false);
      // Update selected bin data
      setSelectedBin(prev => ({
        ...prev,
        data: newWarehouse[selectedBin.row][selectedBin.col]
      }));
    }
  };

  // Remove tree from selected bin
  const handleRemoveTree = () => {
    if (selectedBin && warehouse[selectedBin.row][selectedBin.col]) {
      const newWarehouse = [...warehouse];
      newWarehouse[selectedBin.row][selectedBin.col] = null;
      setWarehouse(newWarehouse);
      // Update selected bin data
      setSelectedBin(prev => ({
        ...prev,
        data: null
      }));
    }
  };

  // Move tree to another bin
  const handleMoveTree = (targetRow, targetCol) => {
    if (selectedBin && warehouse[selectedBin.row][selectedBin.col]) {
      const newWarehouse = [...warehouse];
      const treeData = newWarehouse[selectedBin.row][selectedBin.col];
      
      // Move tree to target bin
      newWarehouse[targetRow][targetCol] = treeData;
      newWarehouse[selectedBin.row][selectedBin.col] = null;
      
      setWarehouse(newWarehouse);
      setIsMoveModalOpen(false);
      
      // Update selected bin to target bin
      setSelectedBin({ row: targetRow, col: targetCol, data: treeData });
    }
  };

  // Close panel and reset selection
  const handleClosePanel = () => {
    setIsPanelOpen(false);
    setSelectedBin(null);
  };

  // Close modals
  const handleCloseModals = () => {
    setIsAddModalOpen(false);
    setIsMoveModalOpen(false);
  };

  // Open add tree modal
  const handleOpenAddModal = () => {
    setIsAddModalOpen(true);
  };

  // Open move tree modal
  const handleOpenMoveModal = () => {
    setIsMoveModalOpen(true);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.key === 'Escape') {
        handleClosePanel();
        handleCloseModals();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <ErrorBoundary>
      <div className="bg-gray-100 min-h-screen">
        <Header 
          totalTrees={totalTrees}
          emptyBins={emptyBins}
          capacityPercentage={capacityPercentage}
        />
        
        <div className="flex flex-col sm:flex-row">
          <main className={`flex-grow p-3 sm:p-4 transition-all duration-300 ${isPanelOpen ? 'sm:mr-96' : ''}`}>
            {isLoading ? (
              <div className="flex justify-center items-center h-64 sm:h-96 text-base sm:text-lg text-gray-500">
                Loading...
              </div>
            ) : (
              <WarehouseGrid
                warehouse={warehouse}
                selectedBin={selectedBin}
                hoveredBin={hoveredBin}
                onBinClick={handleBinClick}
                onBinHover={handleBinHover}
                onBinLeave={handleBinLeave}
              />
            )}
          </main>
          
          {isPanelOpen && (
            <DetailsPanel
              selectedBin={selectedBin}
              isOpen={isPanelOpen}
              onClose={handleClosePanel}
              onAddTree={handleOpenAddModal}
              onRemoveTree={handleRemoveTree}
              onMoveTree={handleOpenMoveModal}
            />
          )}
        </div>

      {/* Tooltip */}
      {hoveredBin && (
        <div 
          className="absolute bg-white p-2 rounded shadow-lg text-xs sm:text-sm"
          style={{
            left: tooltipPosition.x + 10,
            top: tooltipPosition.y - 10,
          }}
        >
          {hoveredBin.data ? (
            <div>
              <div className="flex items-center mb-1">
                <span className="mr-2">{TREE_TYPES[hoveredBin.data.type]?.icon}</span>
                <strong className="font-bold">{hoveredBin.data.type}</strong>
              </div>
              <div className="text-xs sm:text-sm">
                <div>Age: {hoveredBin.data.age} years</div>
                <div>Size: {hoveredBin.data.height}×{hoveredBin.data.width}×{hoveredBin.data.depth} ft</div>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center mb-1">
                <span className="mr-2">📦</span>
                <strong className="font-bold">Empty Bin</strong>
              </div>
              <div className="text-xs sm:text-sm">
                <div>Row: {hoveredBin.row + 1}, Col: {hoveredBin.col + 1}</div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Modals */}
      {isAddModalOpen && (
        <AddTreeModal
          isOpen={isAddModalOpen}
          onClose={handleCloseModals}
          onAddTree={handleAddTree}
        />
      )}

      {isMoveModalOpen && (
        <MoveTreeModal
          isOpen={isMoveModalOpen}
          warehouse={warehouse}
          selectedBin={selectedBin}
          onClose={handleCloseModals}
          onMoveTree={handleMoveTree}
        />
      )}
      </div>
    </ErrorBoundary>
  );
}

export default App;