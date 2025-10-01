# Furniture Warehouse Inventory Management System

A modern, interactive web application for managing furniture warehouse inventory with a visual 6×6 grid system.

## Features

### 🏭 Warehouse Grid Visualization
- **6×6 Interactive Grid**: Visual representation of storage bins
- **Real-time Updates**: Instant visual feedback for all operations
- **Color-coded Trees**: Different tree types have unique colors for easy identification
- **Hover Previews**: Tooltip showing tree details on hover

### 📦 Bin Management
- **Click to Select**: Click any bin to view details in the side panel
- **Empty Bin Handling**: Clear indication when bins are empty
- **Occupied Bin Display**: Visual representation of stored trees

### 🌳 Tree Operations
- **Add Trees**: Place new trees with type, age, and dimensions
- **Remove Trees**: Remove trees from bins
- **Move Trees**: Transfer trees between bins with visual selection

### 🎨 User Interface
- **Modern Design**: Beautiful gradient backgrounds and glassmorphism effects
- **Responsive Layout**: Works on desktop, tablet, and mobile devices
- **Smooth Animations**: Elegant transitions and hover effects
- **Accessibility**: Keyboard shortcuts (ESC to close panels)

## Tree Types Supported

- **Teak** 🌳 - Dark brown color
- **Mahogany** 🌲 - Medium brown color  
- **Oak** 🌴 - Light brown color
- **Pine** 🌲 - Green color
- **Cedar** 🌲 - Forest green color
- **Walnut** 🌳 - Dark brown color
- **Cherry** 🌳 - Cherry brown color
- **Maple** 🌴 - Golden brown color

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd furniture-warehouse
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage Guide

### 1. Viewing the Warehouse
- The main grid shows all 36 storage bins (6×6)
- Empty bins show a package icon
- Occupied bins show a tree icon with the tree's color

### 2. Adding Trees
1. Click on an empty bin
2. Click "Add Tree" in the details panel
3. Fill in the tree information:
   - Tree type (required)
   - Age in years (1-200)
   - Height, width, depth in feet
4. Click "Add Tree" to confirm

### 3. Viewing Tree Details
1. Click on any occupied bin
2. View tree information in the side panel:
   - Tree type with emoji
   - Age in years
   - Dimensions (height × width × depth)

### 4. Removing Trees
1. Click on an occupied bin
2. Click "Remove Tree" in the details panel
3. The tree will be removed immediately

### 5. Moving Trees
1. Click on an occupied bin
2. Click "Move Tree" in the details panel
3. Select a destination bin from the grid:
   - Green bins are available
   - Red bins are occupied
   - Current bin is highlighted in blue
4. Click on an available bin to move the tree

### 6. Hover Previews
- Hover over any bin to see a tooltip with:
  - Tree type and emoji (if occupied)
  - Age and dimensions (if occupied)
  - Bin position (if empty)

## Technical Details

### Built With
- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Lucide React** - Beautiful icon library
- **CSS3** - Modern styling with gradients and animations

### Project Structure
```
src/
├── components/
│   ├── Header.jsx           # Top navigation and statistics
│   ├── WarehouseGrid.jsx    # Main 6×6 grid component
│   ├── DetailsPanel.jsx     # Side panel for bin details
│   ├── AddTreeModal.jsx     # Modal for adding new trees
│   └── MoveTreeModal.jsx    # Modal for moving trees
├── App.jsx                  # Main application component
├── App.css                  # Global styles
└── main.jsx                 # Application entry point
```

### State Management
- Uses React hooks (useState) for local state management
- Warehouse data stored as a 2D array (6×6 grid)
- Real-time updates across all components

### Key Features Implementation
- **Grid System**: CSS Grid for responsive 6×6 layout
- **Tooltips**: Positioned tooltips with tree information
- **Modals**: Overlay modals for forms and actions
- **Animations**: CSS transitions and transforms
- **Responsive Design**: Mobile-first approach with breakpoints

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Icons provided by [Lucide](https://lucide.dev/)
- Built with [Vite](https://vitejs.dev/)
- Powered by [React](https://reactjs.org/)# dodger_assignment
