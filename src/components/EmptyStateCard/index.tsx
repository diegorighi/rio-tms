import React from 'react';
import { GripVertical } from 'lucide-react';
import type { EmptyStateConfig } from '../../types/dashboard.types';

interface EmptyStateCardProps {
  title: string;
  config: EmptyStateConfig;
  isDraggable?: boolean;
  className?: string;
}

// AIDEV-NOTE: Empty state card component for sections without data
// Displays lookup icon, message, and action buttons
const EmptyStateCard: React.FC<EmptyStateCardProps> = ({
  title,
  config,
  isDraggable = false,
  className = '',
}) => {
  return (
    <div className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 h-full flex flex-col relative ${className}`}>
      {/* Drag handle in top-right corner */}
      {isDraggable && (
        <div className="absolute top-2 right-2 cursor-move drag-handle z-10" aria-label="Arrastar para reorganizar">
          <GripVertical className="w-6 h-6 text-gray-400 hover:text-gray-600 transition-colors" aria-hidden="true" />
        </div>
      )}

      {/* Header */}
      <div className="flex items-center px-4 sm:px-6 py-3 border-b border-gray-200">
        <h3 className="text-lg sm:text-xl font-semibold text-[#001E50]">{title}</h3>
      </div>

      {/* Empty state content */}
      <div className="flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-12 flex-1">
        {/* Lookup icon */}
        <div className="mb-4">
          <img
            src="/src/assets/lookup.svg"
            alt=""
            className="w-20 h-20 sm:w-24 sm:h-24 opacity-50"
            aria-hidden="true"
          />
        </div>

        {/* Message */}
        <p className="text-gray-500 text-center mb-6 text-base sm:text-lg max-w-xs">
          {config.message}
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 w-full sm:w-auto">
          <button
            onClick={config.primaryAction.onClick}
            className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-200 text-base ${
              config.primaryAction.variant === 'primary'
                ? 'bg-[#00B8D4] text-white hover:bg-[#0097A7] shadow-md hover:shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            aria-label={config.primaryAction.label}
          >
            {config.primaryAction.label}
          </button>

          {config.secondaryAction && (
            <button
              onClick={config.secondaryAction.onClick}
              className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-200 text-base ${
                config.secondaryAction.variant === 'primary'
                  ? 'bg-[#00B8D4] text-white hover:bg-[#0097A7] shadow-md hover:shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              aria-label={config.secondaryAction.label}
            >
              {config.secondaryAction.label}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmptyStateCard;