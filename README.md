# TMS - Transport Management System Dashboard

A comprehensive Transport Management System dashboard built with React, TypeScript, and Vite.

## Features Implemented

### Core Technologies
- **React 18+** with TypeScript strict mode
- **Vite** for fast development and optimized builds
- **Tailwind CSS** for responsive, mobile-first styling
- **Chart.js** for financial data visualization
- **React Grid Layout** for drag-and-drop dashboard customization

### Components Created

#### Layout Components
- **Navbar** - Static navigation bar with TMS dropdown, navigation tabs, and utility icons
- **Sidebar** - Collapsible sidebar with icon-based navigation, responsive behavior

#### Dashboard Components
- **DateNavigation** - Month/year navigation with previous/next controls
- **Select** - Custom dropdown component with search functionality and clear option
- **KPICard** - Key performance indicator cards with trend arrows and formatting
- **EmptyStateCard** - Empty state displays with action buttons
- **DRETable** - Financial statement table with expandable rows
- **EvolutionChart** - Combined bar and line chart for financial trends
- **DraggableCard** - Wrapper component for drag-and-drop functionality

### Design System
- **VW Color Scheme**:
  - Primary: #001E50 (VW Blue)
  - Accent: #00B8D4 (VW Teal)
  - Success: #4CAF50
  - Error: #F44336
  - Background: #F5F7FA

### Responsive Design
- Mobile-first approach with breakpoints:
  - sm: 640px
  - md: 768px
  - lg: 1024px
  - xl: 1280px
- Root font-size: 62.5% (10px base) with body at 1.6rem (16px)

### Accessibility Features
- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Screen reader compatibility
- Skip to main content link

## Getting Started

### Prerequisites
- Node.js (v16+)
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development Server
The application runs at: http://localhost:3001/

## Project Structure
```
src/
├── components/         # Reusable UI components
│   ├── Navbar/
│   ├── Sidebar/
│   ├── Select/
│   ├── DateNavigation/
│   ├── KPICard/
│   ├── EmptyStateCard/
│   ├── DRETable/
│   ├── EvolutionChart/
│   └── DraggableCard/
├── pages/             # Page components
│   └── Dashboard/
├── types/             # TypeScript type definitions
│   └── dashboard.types.ts
├── utils/             # Utility functions and mock data
│   └── mockData.ts
├── assets/            # Static assets (SVGs)
├── App.tsx           # Main application component
├── main.tsx          # React entry point
└── index.css         # Global styles and Tailwind imports
```

## Features

### Dashboard Grid Layout
- Drag-and-drop enabled for desktop view (lg breakpoint and above)
- Static layout for mobile and tablet devices
- Persistent layout configuration (ready for localStorage/backend integration)

### Filter System
- Five dropdown filters: Filial, Segmento, Cliente, Veículo, Motorista
- Custom select components with search functionality
- Clear button for easy filter reset

### KPI Metrics
- Saldo (Balance)
- Despesa Total (Total Expenses) with trend indicator
- Receita Total (Total Revenue) with trend indicator
- Margem de Lucro (Profit Margin)

### Financial Reports
- DRE (Income Statement) with expandable categories
- Evolution chart showing monthly trends for expenses, revenue, and profit
- Download functionality (ready for CSV/PDF export implementation)

## TypeScript Configuration
- Strict mode enabled
- No implicit any types
- Complete interface definitions
- Proper typing for all props, states, and functions

## Performance Optimizations
- Lazy loading ready for routes
- Code splitting at component boundaries
- Optimized bundle size
- React.memo for expensive components (where beneficial)
- Virtual scrolling ready for large lists

## Next Steps
- Implement React Router for navigation
- Connect to backend API for real data
- Add authentication and authorization
- Implement data persistence for layout preferences
- Add export functionality for reports (CSV/PDF)
- Implement real-time data updates
- Add more dashboard widgets
- Implement advanced filtering and search
- Add unit and integration tests

## Browser Support
- Modern evergreen browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive for iOS and Android devices

## License
Proprietary - Volkswagen Internal Use Only