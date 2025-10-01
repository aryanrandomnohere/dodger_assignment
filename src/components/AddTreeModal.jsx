import React, { useState } from 'react';
import { X } from 'lucide-react';

export const AddTreeModal = ({ isOpen, onClose, onAddTree }) => {
  const [formData, setFormData] = useState({
    type: '',
    age: '',
    height: '',
    width: '',
    depth: ''
  });

  const [errors, setErrors] = useState({});

  const treeTypes = [
    'Teak', 'Mahogany', 'Oak', 'Pine', 'Cedar', 'Walnut', 'Cherry', 'Maple'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.type) newErrors.type = 'Please select a tree type';
    if (!formData.age || formData.age < 1 || formData.age > 200) {
      newErrors.age = 'Age must be between 1 and 200 years';
    }
    if (!formData.height || formData.height <= 0 || formData.height > 50) {
      newErrors.height = 'Height must be between 0.1 and 50 feet';
    }
    if (!formData.width || formData.width <= 0 || formData.width > 20) {
      newErrors.width = 'Width must be between 0.1 and 20 feet';
    }
    if (!formData.depth || formData.depth <= 0 || formData.depth > 20) {
      newErrors.depth = 'Depth must be between 0.1 and 20 feet';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onAddTree({
        type: formData.type,
        age: parseInt(formData.age),
        height: parseFloat(formData.height),
        width: parseFloat(formData.width),
        depth: parseFloat(formData.depth)
      });
      
      // Reset form
      setFormData({
        type: '',
        age: '',
        height: '',
        width: '',
        depth: ''
      });
      setErrors({});
    }
  };

  const handleCancel = () => {
    setFormData({
      type: '',
      age: '',
      height: '',
      width: '',
      depth: ''
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-xs min-w-screen min-h-screen  z-50 w-full h-full bg-opacity-50 flex justify-center items-center">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Add New Tree</h3>
          <button className="text-gray-500 hover:text-gray-700" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="type" className="block text-sm font-medium text-gray-700">Tree Type:</label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleInputChange}
              required
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="">Select Tree Type</option>
              {treeTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errors.type && <span className="text-red-500 text-sm">{errors.type}</span>}
          </div>
          
          <div className="mb-4">
            <label htmlFor="age" className="block text-sm font-medium text-gray-700">Age (years):</label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age}
              onChange={handleInputChange}
              min="1"
              max="200"
              required
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {errors.age && <span className="text-red-500 text-sm">{errors.age}</span>}
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="height" className="block text-sm font-medium text-gray-700">Height (ft):</label>
              <input
                type="number"
                id="height"
                name="height"
                value={formData.height}
                onChange={handleInputChange}
                min="0.1"
                max="50"
                step="0.1"
                required
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
              {errors.height && <span className="text-red-500 text-sm">{errors.height}</span>}
            </div>
            
            <div>
              <label htmlFor="width" className="block text-sm font-medium text-gray-700">Width (ft):</label>
              <input
                type="number"
                id="width"
                name="width"
                value={formData.width}
                onChange={handleInputChange}
                min="0.1"
                max="20"
                step="0.1"
                required
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
              {errors.width && <span className="text-red-500 text-sm">{errors.width}</span>}
            </div>
          </div>
          
          <div className="mb-4">
            <label htmlFor="depth" className="block text-sm font-medium text-gray-700">Depth (ft):</label>
            <input
              type="number"
              id="depth"
              name="depth"
              value={formData.depth}
              onChange={handleInputChange}
              min="0.1"
              max="20"
              step="0.1"
              required
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
            {errors.depth && <span className="text-red-500 text-sm">{errors.depth}</span>}
          </div>
          
          <div className="flex justify-end space-x-2">
            <button type="button" className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300" onClick={handleCancel}>
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">
              Add Tree
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
