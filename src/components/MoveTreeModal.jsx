import React from 'react';
import { X, TreePine, Package } from 'lucide-react';
import { TREE_TYPES } from '../App';

export const MoveTreeModal = ({ isOpen, onClose, warehouse, selectedBin, onMoveTree }) => {
  if (!isOpen || !selectedBin) return null;

  const handleBinClick = (row, col) => {
    // Check if target bin is empty
    if (!warehouse[row][col]) {
      onMoveTree(row, col);
    }
  };

  const getBinLabel = (row, col) => {
    const isOccupied = warehouse[row][col] !== null;
    const isSelected = selectedBin.row === row && selectedBin.col === col;
    
    if (isSelected) return 'Current';
    if (isOccupied) return 'Occupied';
    return `${row + 1},${col + 1}`;
  };

  return (
    <div className="fixed inset-0 backdrop-blur-xs min-w-screen min-h-screen  z-50 w-full h-full bg-opacity-50 flex justify-center items-center">
      <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 w-full max-w-sm sm:max-w-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg sm:text-xl font-semibold">Move Tree</h3>
          <button className="text-gray-500 hover:text-gray-700" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <div className="">
          <p className="mb-2">Select destination bin:</p>
          <div className="grid grid-cols-6 gap-1">
            {warehouse.map((row, rowIndex) =>
              row.map((bin, colIndex) => (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className={`w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center border rounded-md cursor-pointer transition-all duration-200 ${
                    warehouse[rowIndex][colIndex]
                      ? 'bg-red-200 text-red-800'
                      : 'bg-green-200 text-green-800 hover:bg-green-300'
                  } ${
                    selectedBin.row === rowIndex && selectedBin.col === colIndex
                      ? 'ring-4 ring-blue-500'
                      : ''
                  }`}
                  onClick={() => handleBinClick(rowIndex, colIndex)}
                >
                  <div className="text-center">
                    {warehouse[rowIndex][colIndex] ? (
                      <TreePine className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                    ) : (
                      <Package className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                    )}
                    <div className="text-[10px] sm:text-xs font-semibold">
                      {getBinLabel(rowIndex, colIndex)}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="mt-4 text-sm text-gray-600">
            <div className="flex items-center mb-1">
              <span className="w-4 h-4 bg-green-200 rounded-full mr-2"></span>
              <span>Available Bins</span>
            </div>
            <div className="flex items-center mb-1">
              <span className="w-4 h-4 bg-red-200 rounded-full mr-2"></span>
              <span>Occupied Bins</span>
            </div>
            <div className="flex items-center">
              <span className="w-4 h-4 ring-2 ring-blue-500 rounded-full mr-2"></span>
              <span>Current Bin</span>
            </div>
          </div>
          
          <div className="flex justify-end mt-4">
            <button type="button" className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
