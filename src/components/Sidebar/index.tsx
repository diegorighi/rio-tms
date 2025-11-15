import React, { useState } from 'react';
import {
  Home,
  MessageSquare,
  Calendar,
  ChevronLeft,
  Menu,
  X
} from 'lucide-react';
import type { SidebarItem } from '../../types/dashboard.types';

// AIDEV-NOTE: Map icon names to Lucide React components
const iconMap: Record<string, React.ElementType> = {
  Home,
  MessageSquare,
  Calendar,
  ChevronLeft,
};

interface SidebarProps {
  items: SidebarItem[];
  onItemClick?: (item: SidebarItem) => void;
}

// AIDEV-NOTE: Sidebar component with responsive behavior - collapsible on mobile, fixed on desktop
// Implements proper keyboard navigation and ARIA labels for accessibility
const Sidebar: React.FC<SidebarProps> = ({ items, onItemClick }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [activeItem, setActiveItem] = useState<string>('dashboard');

  const handleItemClick = (item: SidebarItem): void => {
    setActiveItem(item.id);
    onItemClick?.(item);
    // Close sidebar on mobile after selection
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  const toggleSidebar = (): void => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={toggleSidebar}
        className="md:hidden fixed top-20 left-4 z-40 p-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
        aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
      >
        {isOpen ? (
          <X className="w-7 h-7 text-gray-700" aria-hidden="true" />
        ) : (
          <Menu className="w-7 h-7 text-gray-700" aria-hidden="true" />
        )}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={toggleSidebar}
          aria-hidden="true"
        />
      )}

      {/* Sidebar - Black background with fixed icons, higher priority than navbar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-black shadow-lg transition-transform duration-300 z-50
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0 w-16`}
        role="navigation"
        aria-label="Menu lateral"
      >
        <nav className="h-full flex flex-col justify-between py-4">
          {/* Home icon at top */}
          <ul className="space-y-6 px-2">
            {items.filter(item => item.id === 'home').map((item) => {
              const Icon = iconMap[item.icon];
              const isActive = activeItem === item.id;

              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleItemClick(item)}
                    className={`w-full flex items-center justify-center p-3 rounded-lg transition-all duration-200 group relative
                      ${
                        isActive
                          ? 'bg-white/10 text-white'
                          : 'text-white/60 hover:bg-white/5 hover:text-white'
                      }`}
                    aria-current={isActive ? 'page' : undefined}
                    title={item.label}
                    aria-label={item.label}
                  >
                    <Icon
                      className="w-7 h-7 flex-shrink-0"
                      aria-hidden="true"
                    />
                    {/* Tooltip */}
                    <span
                      className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded
                        opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none
                        whitespace-nowrap z-50"
                    >
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Chat, Calendar, and Back icons at bottom */}
          <ul className="space-y-6 px-2">
            {items.filter(item => item.id !== 'home').map((item) => {
              const Icon = iconMap[item.icon];
              const isActive = activeItem === item.id;

              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleItemClick(item)}
                    className={`w-full flex items-center justify-center p-3 rounded-lg transition-all duration-200 group relative
                      ${
                        isActive
                          ? 'bg-white/10 text-white'
                          : 'text-white/60 hover:bg-white/5 hover:text-white'
                      }`}
                    aria-current={isActive ? 'page' : undefined}
                    title={item.label}
                    aria-label={item.label}
                  >
                    <Icon
                      className="w-7 h-7 flex-shrink-0"
                      aria-hidden="true"
                    />
                    {/* Tooltip */}
                    <span
                      className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded
                        opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none
                        whitespace-nowrap z-50"
                    >
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;