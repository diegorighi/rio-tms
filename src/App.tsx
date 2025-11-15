import { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import { sidebarItems } from './utils/mockData';
import type { SidebarItem } from './types/dashboard.types';

// AIDEV-NOTE: Root App component with main layout structure
// Implements responsive layout with fixed navbar, collapsible sidebar, and main content area
function App(): JSX.Element {
  const [currentPage, setCurrentPage] = useState<string>('dashboard');

  const handleSidebarItemClick = (item: SidebarItem): void => {
    setCurrentPage(item.id);
    // AIDEV-TODO: Implement routing when React Router is added
    console.log('Navigate to:', item.path);
  };

  return (
    <div className="min-h-screen bg-vw-bg-light">
      {/* Fixed Navbar */}
      <Navbar />

      {/* Sidebar */}
      <Sidebar
        items={sidebarItems}
        onItemClick={handleSidebarItemClick}
      />

      {/* Main Content Area - Fixed margin for sidebar */}
      <main
        className="pt-16 md:ml-16 min-h-screen"
        role="main"
        aria-label="Conteúdo principal"
      >
        {/* Dashboard content - no extra padding needed as Dashboard component handles it */}
        {currentPage === 'dashboard' && <Dashboard />}

        {/* Other pages with padding */}
        <div className="p-4 sm:p-6 lg:p-8">
          {/* AIDEV-TODO: Add other pages as they are developed */}
          {currentPage === 'expenses' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h1 className="text-2xl font-bold text-[#001E50]">Despesas</h1>
              <p className="mt-2 text-gray-600">Página de despesas em desenvolvimento...</p>
            </div>
          )}
          {currentPage === 'invoices' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h1 className="text-2xl font-bold text-[#001E50]">Notas Fiscais</h1>
              <p className="mt-2 text-gray-600">Página de notas fiscais em desenvolvimento...</p>
            </div>
          )}
          {currentPage === 'documents' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h1 className="text-2xl font-bold text-[#001E50]">Documentos</h1>
              <p className="mt-2 text-gray-600">Página de documentos em desenvolvimento...</p>
            </div>
          )}
          {currentPage === 'settings' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h1 className="text-2xl font-bold text-[#001E50]">Configurações</h1>
              <p className="mt-2 text-gray-600">Página de configurações em desenvolvimento...</p>
            </div>
          )}
          {currentPage === 'calendar' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h1 className="text-2xl font-bold text-[#001E50]">Calendário</h1>
              <p className="mt-2 text-gray-600">Página de calendário em desenvolvimento...</p>
            </div>
          )}
        </div>
      </main>

      {/* AIDEV-NOTE: Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-20 focus:left-4 bg-[#00B8D4] text-white px-4 py-2 rounded-lg z-50"
      >
        Pular para o conteúdo principal
      </a>
    </div>
  );
}

export default App;