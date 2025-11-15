import React, { useState } from 'react';
import { ChevronDown, Check, Info, User } from 'lucide-react';
import type { NavbarTab } from '../../types/dashboard.types';
import { navbarTabs } from '../../utils/mockData';

// AIDEV-NOTE: Static navbar component with TMS dropdown, navigation tabs, and utility icons
// Follows mobile-first responsive design with proper ARIA labels for accessibility

const Navbar: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  const handleTabClick = (tabId: string): void => {
    setActiveTab(tabId);
    // AIDEV-TODO: Implement navigation logic when router is added
  };

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 md:left-16 right-0 z-50" role="navigation" aria-label="Main navigation">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        {/* Left section - TMS Dropdown and Navigation tabs */}
        <div className="flex items-center space-x-6">
          {/* TMS Dropdown - Wider to occupy ~20% */}
          <div className="relative min-w-[200px]">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center justify-between w-full px-4 py-2 text-vw-dark-blue font-semibold hover:bg-gray-50 rounded-lg transition-colors"
              aria-expanded={isDropdownOpen}
              aria-haspopup="true"
            >
              <span className="text-xl">TMS</span>
              <ChevronDown
                className={`w-6 h-6 text-vw-success transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {/* Dropdown menu */}
            {isDropdownOpen && (
              <div
                className="absolute top-full left-0 mt-2 w-full bg-white rounded-lg shadow-lg border border-gray-200 py-2"
                role="menu"
              >
                <button
                  className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                  role="menuitem"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Sistema TMS
                </button>
                <button
                  className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                  role="menuitem"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Configurações
                </button>
                <hr className="my-2 border-gray-200" />
                <button
                  className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                  role="menuitem"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Sair
                </button>
              </div>
            )}
          </div>

          {/* Vertical pipe separator */}
          <div className="hidden md:block h-8 w-px bg-gray-300" aria-hidden="true"></div>

          {/* Navigation tabs - Hidden on mobile, visible on tablet and up */}
          <div className="hidden md:flex items-center space-x-1">
            {navbarTabs.map((tab: NavbarTab) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`px-4 py-2 text-base font-medium transition-colors uppercase tracking-wide relative ${
                  activeTab === tab.id
                    ? 'text-vw-dark-blue font-bold'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
                aria-current={activeTab === tab.id ? 'page' : undefined}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-vw-dark-blue"></span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Right section - Utility icons */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          <button
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
            aria-label="Verificações"
            title="Verificações"
          >
            <Check className="w-6 h-6" aria-hidden="true" />
          </button>
          <button
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
            aria-label="Informações"
            title="Informações"
          >
            <Info className="w-6 h-6" aria-hidden="true" />
          </button>
          <button
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
            aria-label="Perfil do usuário"
            title="Perfil"
          >
            <User className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile navigation tabs - Visible only on mobile */}
      <div className="md:hidden border-t border-gray-200">
        <div className="flex overflow-x-auto px-4 py-2 space-x-2">
          {navbarTabs.map((tab: NavbarTab) => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`px-3 py-1 text-xs font-medium whitespace-nowrap rounded transition-colors ${
                activeTab === tab.id
                  ? 'text-[#00B8D4] bg-cyan-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
              aria-current={activeTab === tab.id ? 'page' : undefined}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;