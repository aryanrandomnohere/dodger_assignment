import React from 'react';
import { TreePine, Package } from 'lucide-react';
import { TREE_TYPES } from '../App';

export const WarehouseGrid = ({ 
  warehouse, 
  selectedBin, 
  hoveredBin, 
  onBinClick, 
  onBinHover, 
  onBinLeave 
}) => {
  return (
    <section className="p-3 sm:p-4">
      <h2 className="text-lg sm:text-2xl font-bold mb-3 sm:mb-4">Warehouse Grid (6×6)</h2>
      <div className="flex justify-center">
        <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
          {warehouse.map((row, rowIndex) =>
            row.map((bin, colIndex) => {
              const isSelected = selectedBin && 
                selectedBin.row === rowIndex && 
                selectedBin.col === colIndex;
              
              const binClass = `w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 flex items-center justify-center border rounded-md cursor-pointer transition-all duration-200 ${
                isSelected ? 'ring-4 ring-blue-500' : ''
              } ${
                bin ? 'text-white' : 'text-gray-400'
              }`;

              return (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className={binClass}
                  onClick={() => onBinClick(rowIndex, colIndex)}
                  onMouseEnter={(e) => onBinHover(rowIndex, colIndex, e)}
                  onMouseLeave={onBinLeave}
                  style={{
                    backgroundColor: bin ? TREE_TYPES[bin.type]?.color : '#f0f0f0'
                  }}
                >
                  {bin ? (
                    <TreePine className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12" />
                  ) : (
                    <Package className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12" />
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};
