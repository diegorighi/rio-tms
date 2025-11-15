import React from 'react';
import type { KPIMetric } from '../../types/dashboard.types';

interface KPICardProps {
  metric: KPIMetric;
  className?: string;
}

// AIDEV-NOTE: KPI Card component displaying key metrics with trend indicators
// Uses imported SVG assets for trend arrows
const KPICard: React.FC<KPICardProps> = ({ metric, className = '' }) => {
  const getTrendIcon = (): React.ReactNode => {
    if (!metric.trend) return null;

    if (metric.trend === 'up') {
      return (
        <img
          src="/src/assets/green-arrow.svg"
          alt="Tendência crescente"
          className="w-5 h-5"
          aria-label="Indicador de crescimento"
        />
      );
    }

    if (metric.trend === 'down') {
      return (
        <img
          src="/src/assets/red-arrow.svg"
          alt="Tendência decrescente"
          className="w-5 h-5"
          aria-label="Indicador de queda"
        />
      );
    }

    return null;
  };

  const getColorClasses = (): string => {
    switch (metric.color) {
      case 'green':
        return 'text-vw-success';
      case 'red':
        return 'text-vw-error';
      case 'blue':
        return 'text-vw-info';
      default:
        return 'text-vw-text-primary';
    }
  };

  return (
    <div
      className={`bg-vw-bg-white rounded-lg border border-vw-border p-4 sm:p-6 hover:shadow-md transition-shadow duration-200 ${className}`}
      role="article"
      aria-label={`${metric.label}: ${metric.formattedValue}`}
    >
      <div className="flex flex-col space-y-2">
        {/* Label */}
        <h3 className="text-base font-medium text-vw-text-secondary uppercase tracking-wider">
          {metric.label}
        </h3>

        {/* Value and trend */}
        <div className="flex items-center justify-between">
          <span className={`text-3xl sm:text-4xl font-bold ${getColorClasses()}`}>
            {metric.formattedValue}
          </span>

          {metric.trend && (
            <div className="flex items-center space-x-1">
              {getTrendIcon()}
              {metric.trendValue !== undefined && (
                <span
                  className={`text-base font-medium ${
                    metric.trend === 'up' ? 'text-vw-success' : 'text-vw-error'
                  }`}
                >
                  {metric.trendValue}%
                </span>
              )}
            </div>
          )}
        </div>

        {/* Optional bottom border for visual separation */}
        <div
          className={`h-1 w-full rounded-full mt-2 ${
            metric.color === 'green' ? 'bg-vw-success/20' :
            metric.color === 'red' ? 'bg-vw-error/20' :
            metric.color === 'blue' ? 'bg-vw-info/20' :
            'bg-vw-border'
          }`}
          aria-hidden="true"
        />
      </div>
    </div>
  );
};

export default KPICard;