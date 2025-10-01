import React from 'react';
import { Warehouse, TreePine, Package, Percent } from 'lucide-react';

export const Header = ({ totalTrees, emptyBins, capacityPercentage }) => {
  return (
    <header className="bg-gray-800 text-white p-3 sm:p-4">
      <div className="container mx-auto flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
        <h1 className="text-xl sm:text-2xl font-bold flex items-center">
          <Warehouse className="mr-2" />
          Furniture Warehouse Inventory
        </h1>
        <div className="flex flex-wrap gap-3 sm:gap-4">
          <div className="flex items-center text-sm sm:text-base">
            <TreePine className="mr-1" />
            <span>{totalTrees} Trees</span>
          </div>
          <div className="flex items-center text-sm sm:text-base">
            <Package className="mr-1" />
            <span>{emptyBins} Empty Bins</span>
          </div>
          <div className="flex items-center text-sm sm:text-base">
            <Percent className="mr-1" />
            <span>{capacityPercentage}% Capacity</span>
          </div>
        </div>
      </div>
    </header>
  );
};
