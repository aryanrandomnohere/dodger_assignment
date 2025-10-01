import React from 'react';
import { X, Plus, Trash2, Move, Calendar, Ruler, Package } from 'lucide-react';
import { TREE_TYPES } from '../App';

export const DetailsPanel = ({ 
  selectedBin, 
  isOpen, 
  onClose, 
  onAddTree, 
  onRemoveTree, 
  onMoveTree 
}) => {
  const binPosition = selectedBin ? 
    `Row: ${selectedBin.row + 1}, Col: ${selectedBin.col + 1}` : '';

  return (
    <aside className={`fixed top-0 right-0 h-full bg-white shadow-lg transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} w-full sm:w-96`}>
      <div className="flex justify-between items-center p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold">Bin Details</h3>
        <button className="text-gray-500 hover:text-gray-700" onClick={onClose}>
          <X size={20} />
        </button>
      </div>
      
      <div className="p-3 sm:p-4">
        {selectedBin && (
          <div className="mb-4">
            <strong className="font-semibold">Position: {binPosition}</strong>
          </div>
        )}

        {!selectedBin?.data ? (
          <div className="text-center">
            <div className="flex justify-center items-center h-40 sm:h-48">
              <Package size={64} className="text-gray-400" />
            </div>
            <p className="text-gray-500 mb-4">No tree stored here</p>
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 flex items-center justify-center w-full" onClick={onAddTree}>
              <Plus size={16} className="mr-2" />
              Add Tree
            </button>
          </div>
        ) : (
          <div className="">
            <div className="mb-4">
              <div className="flex items-center mb-2">
                <div 
                  className="text-3xl sm:text-4xl mr-2"
                  style={{ color: TREE_TYPES[selectedBin.data.type]?.color }}
                >
                  {TREE_TYPES[selectedBin.data.type]?.icon}
                </div>
                <h4 className="text-lg sm:text-xl font-semibold">{selectedBin.data.type}</h4>
              </div>
              
              <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
                <div className="flex items-center">
                  <Calendar className="mr-2" size={16} />
                  <label className="font-semibold">Age:</label>
                  <span className="ml-1">{selectedBin.data.age} years</span>
                </div>
                
                <div className="flex items-center">
                  <Ruler className="mr-2" size={16} />
                  <label className="font-semibold">Height:</label>
                  <span className="ml-1">{selectedBin.data.height} ft</span>
                </div>
                
                <div className="flex items-center">
                  <Ruler className="mr-2" size={16} />
                  <label className="font-semibold">Width:</label>
                  <span className="ml-1">{selectedBin.data.width} ft</span>
                </div>
                
                <div className="flex items-center">
                  <Ruler className="mr-2" size={16} />
                  <label className="font-semibold">Depth:</label>
                  <span className="ml-1">{selectedBin.data.depth} ft</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:space-x-2 gap-2 sm:gap-0 mt-4">
              <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 flex items-center justify-center w-full" onClick={onRemoveTree}>
                <Trash2 size={16} className="mr-2" />
                Remove Tree
              </button>
              <button className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 flex items-center justify-center w-full" onClick={onMoveTree}>
                <Move size={16} className="mr-2" />
                Move Tree
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
