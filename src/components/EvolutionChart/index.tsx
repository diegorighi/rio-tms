import React, { useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
  TooltipItem,
} from 'chart.js';
import { Chart } from 'react-chartjs-2';
import { GripVertical } from 'lucide-react';
import type { ChartDataPoint } from '../../types/dashboard.types';
import { formatCurrency, formatPercentage } from '../../utils/mockData';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface EvolutionChartProps {
  data: ChartDataPoint[];
  isDraggable?: boolean;
  className?: string;
}

// AIDEV-NOTE: Evolution chart component displaying expenses, revenue, and profit trends
// Uses Chart.js with combined bar and line chart for comprehensive financial visualization
const EvolutionChart: React.FC<EvolutionChartProps> = ({
  data,
  isDraggable = false,
  className = '',
}) => {

  // AIDEV-OPTIMIZE: Consider implementing chart data memoization if data updates frequently
  // AIDEV-NOTE: Despesas shown as negative values (below zero axis)
  const chartData = {
    labels: data.map(d => d.month),
    datasets: [
      {
        type: 'bar' as const,
        label: 'Despesas',
        data: data.map(d => -d.despesas), // Negative values to show below zero axis
        backgroundColor: 'rgba(244, 67, 54, 0.6)',
        borderColor: '#F44336',
        borderWidth: 1,
        barPercentage: 0.6,
        categoryPercentage: 0.8,
      },
      {
        type: 'bar' as const,
        label: 'Receitas',
        data: data.map(d => d.receitas),
        backgroundColor: 'rgba(76, 175, 80, 0.6)',
        borderColor: '#4CAF50',
        borderWidth: 1,
        barPercentage: 0.6,
        categoryPercentage: 0.8,
      },
      {
        type: 'line' as const,
        label: 'Lucro',
        data: data.map(d => d.lucro),
        borderColor: '#2196F3',
        backgroundColor: 'rgba(33, 150, 243, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: '#2196F3',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      },
    ],
  };

  const options: ChartOptions<'bar' | 'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          boxWidth: 14,
          boxHeight: 14,
          padding: 15,
          font: {
            size: 14,
          },
        },
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: {
          size: 15,
        },
        bodyFont: {
          size: 14,
        },
        callbacks: {
          label: function(context: TooltipItem<'bar' | 'line'>) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            const value = context.parsed.y;
            label += formatCurrency(typeof value === 'number' ? value : 0);
            return label;
          },
          afterBody: function(tooltipItems: TooltipItem<'bar' | 'line'>[]) {
            if (tooltipItems.length > 0) {
              const index = tooltipItems[0].dataIndex;
              const dataPoint = data[index];
              return [
                '',
                `Margem de Lucro: ${formatPercentage(dataPoint.margemLucro)}`,
              ];
            }
            return [];
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 13,
          },
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          font: {
            size: 13,
          },
          callback: function(value) {
            if (typeof value === 'number') {
              return formatCurrency(value);
            }
            return String(value);
          },
        },
      },
    },
  };

  // AIDEV-NOTE: Chart cleanup handled internally by react-chartjs-2
  useEffect(() => {
    // Component lifecycle management
    return () => {
      // Cleanup handled by react-chartjs-2
    };
  }, []);

  return (
    <div className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 relative ${className}`}>
      {/* Drag handle in top-right corner */}
      {isDraggable && (
        <div className="absolute top-2 right-2 cursor-move drag-handle z-10" aria-label="Arrastar para reorganizar">
          <GripVertical className="w-6 h-6 text-gray-400 hover:text-gray-600 transition-colors" aria-hidden="true" />
        </div>
      )}

      {/* Header */}
      <div className="flex items-center px-4 sm:px-6 py-3 border-b border-gray-200">
        <h3 className="text-lg sm:text-xl font-semibold text-[#001E50]">
          Evolução Financeira
        </h3>
      </div>

      {/* Chart */}
      <div className="p-4 sm:p-6">
        <div className="h-64 sm:h-80">
          <Chart
            type='bar'
            data={chartData}
            options={options}
          />
        </div>
      </div>
    </div>
  );
};

export default EvolutionChart;