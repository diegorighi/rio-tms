import React, { useState } from 'react';
import { ChevronRight, Download, GripVertical } from 'lucide-react';
import type { DRELineItem } from '../../types/dashboard.types';

interface DRETableProps {
  data: DRELineItem[];
  isDraggable?: boolean;
  onToggleItem?: (itemId: string) => void;
  onDownload?: () => void;
  className?: string;
}

// AIDEV-NOTE: DRE (Income Statement) table component with expandable rows
// Displays financial data with proper formatting and hierarchy
const DRETable: React.FC<DRETableProps> = ({
  data,
  isDraggable = false,
  onToggleItem,
  onDownload,
  className = '',
}) => {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpanded = (itemId: string): void => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
    onToggleItem?.(itemId);
  };

  const handleDownload = (): void => {
    // AIDEV-TODO: Implement actual download functionality (CSV/PDF export)
    onDownload?.();
    console.log('Download DRE data');
  };

  const renderLineItem = (item: DRELineItem): React.ReactNode => {
    const isExpanded = expandedItems.has(item.id);
    const hasChildren = item.children && item.children.length > 0;

    return (
      <React.Fragment key={item.id}>
        <tr
          className={`border-b border-gray-200 transition-colors ${
            item.isSummary ? 'bg-gray-50 font-semibold' : ''
          } ${item.isExpandable ? 'cursor-pointer hover:bg-gray-50' : ''}`}
          onClick={() => item.isExpandable && toggleExpanded(item.id)}
        >
          <td className={`py-3 px-4 text-base ${item.level > 0 ? `pl-${8 + item.level * 4}` : ''}`}>
            <div className="flex items-center">
              {item.isExpandable && (
                <div className="mr-2 p-0.5">
                  <ChevronRight
                    className={`w-5 h-5 text-gray-600 transition-transform duration-200 ${
                      isExpanded ? 'rotate-90' : 'rotate-0'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              )}
              <span className={`${item.isDeduction ? 'text-red-600' : 'text-gray-900'}`}>
                {item.label}
              </span>
            </div>
          </td>
          <td className={`py-3 px-4 text-base text-right ${
            item.isDeduction ? 'text-red-600' :
            item.isSummary ? 'text-[#001E50] font-bold' :
            'text-gray-900'
          }`}>
            {item.formattedValue}
          </td>
        </tr>

        {/* AIDEV-NOTE: Render children inline when expanded - pushes content down with animation */}
        {isExpanded && hasChildren && item.children && (
          <>
            {item.children.map((child, index) => (
              <tr
                key={child.id}
                className="border-b border-gray-100 bg-gray-50 hover:bg-gray-100 animate-slide-down"
                style={{
                  animationDelay: `${index * 50}ms`,
                  animationFillMode: 'backwards',
                }}
              >
                <td className="py-2.5 px-4 pl-12 text-base text-gray-700">
                  {child.label}
                </td>
                <td className={`py-2.5 px-4 text-base text-right ${
                  child.isDeduction ? 'text-red-600' : 'text-gray-900'
                }`}>
                  {child.formattedValue}
                </td>
              </tr>
            ))}
          </>
        )}
      </React.Fragment>
    );
  };

  // AIDEV-NOTE: Inline expansion - children render within table, pushing content down
  return (
    <div className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden relative ${className}`}>
      {/* Drag handle in top-right corner */}
      {isDraggable && (
        <div className="absolute top-2 right-2 cursor-move drag-handle z-10" aria-label="Arrastar para reorganizar">
          <GripVertical className="w-6 h-6 text-gray-400 hover:text-gray-600 transition-colors" aria-hidden="true" />
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-gray-200 bg-gray-50">
        <h3 className="text-lg sm:text-xl font-semibold text-[#001E50]">
          DRE - Demonstrativo de Resultados
        </h3>

        <button
          onClick={handleDownload}
          className="flex items-center space-x-1 px-4 py-2 text-base text-gray-600 hover:text-[#001E50] hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Baixar relatório DRE"
        >
          <Download className="w-5 h-5" aria-hidden="true" />
          <span className="hidden sm:inline">Baixar</span>
        </button>
      </div>

      {/* Table - expands dynamically as items are expanded */}
      <div className="overflow-x-auto">
        <table className="w-full" role="table">
          <thead className="sr-only">
            <tr>
              <th scope="col">Descrição</th>
              <th scope="col">Valor</th>
            </tr>
          </thead>
          <tbody>
            {data.filter(item => item.level === 0).map(item => renderLineItem(item))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DRETable;