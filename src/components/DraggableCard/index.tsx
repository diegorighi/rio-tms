import React from 'react';
import { GripVertical } from 'lucide-react';
import type { DashboardCardProps } from '../../types/dashboard.types';

// AIDEV-NOTE: Wrapper component for draggable dashboard cards
// Provides consistent styling and drag handle for react-grid-layout integration
const DraggableCard: React.FC<DashboardCardProps> = ({
  id,
  title,
  className = '',
  isDraggable = true,
  children,
}) => {
  return (
    <div
      data-grid-id={id}
      className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden ${className}`}
    >
      {/* Header with drag handle */}
      {title && (
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-gray-200 bg-gray-50">
          <h3 className="text-base sm:text-lg font-semibold text-[#001E50]">{title}</h3>
          {isDraggable && (
            <div
              className="cursor-move drag-handle"
              aria-label="Arrastar para reorganizar"
            >
              <GripVertical className="w-5 h-5 text-gray-400" aria-hidden="true" />
            </div>
          )}
        </div>
      )}

      {/* Card content */}
      <div className="p-4 sm:p-6">
        {children}
      </div>
    </div>
  );
};

export default DraggableCard;