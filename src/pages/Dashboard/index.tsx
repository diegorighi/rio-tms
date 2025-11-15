import React, { useState, useCallback } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';

// Components
import DateNavigation from '../../components/DateNavigation';
import Select from '../../components/Select';
import KPICard from '../../components/KPICard';
import EmptyStateCard from '../../components/EmptyStateCard';
import DRETable from '../../components/DRETable';
import EvolutionChart from '../../components/EvolutionChart';

// Types and Data
import type {
  DashboardFilters,
  EmptyStateConfig,
  DateNavigationState,
} from '../../types/dashboard.types';
import {
  mockFilterOptions,
  mockKPIData,
  mockDREData,
  mockChartData,
} from '../../utils/mockData';

// AIDEV-NOTE: Main Dashboard page component with flexible layout
// Implements all dashboard widgets with responsive design and state management
const Dashboard: React.FC = () => {
  // State management
  const [filters, setFilters] = useState<DashboardFilters>({
    filial: null,
    segmento: null,
    cliente: null,
    veiculo: null,
    motorista: null,
  });

  // AIDEV-NOTE: Date navigation state (month/year only)
  const [currentDate, setCurrentDate] = useState<DateNavigationState>({
    month: 10, // November (0-indexed)
    year: 2025,
  });

  // AIDEV-NOTE: Dashboard widgets order state for drag and drop
  type WidgetType = 'top-categories' | 'dre' | 'chart';
  const [widgetOrder, setWidgetOrder] = useState<WidgetType[]>([
    'top-categories',
    'dre',
    'chart',
  ]);

  // Filter handlers
  const handleFilterChange = useCallback((key: keyof DashboardFilters, value: string | null) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    // AIDEV-TODO: Implement data fetching based on filter changes
  }, []);

  const handleDateChange = useCallback((date: DateNavigationState) => {
    setCurrentDate(date);
    // AIDEV-TODO: Implement data fetching based on date changes
    console.log('Date changed:', date);
  }, []);

  // Drag and drop handler
  const handleDragEnd = useCallback((result: DropResult) => {
    if (!result.destination) {
      return;
    }

    const items = Array.from(widgetOrder);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setWidgetOrder(items);
  }, [widgetOrder]);

  // Empty state configurations
  const expensesEmptyConfig: EmptyStateConfig = {
    id: 'expenses-empty',
    title: 'Top Categorias de Despesas',
    message: 'Nenhuma despesa cadastrada no período',
    primaryAction: {
      label: '+ Nova despesa',
      onClick: () => console.log('Add new expense'),
      variant: 'primary',
    },
    secondaryAction: {
      label: 'Ver despesas',
      onClick: () => console.log('View expenses'),
      variant: 'secondary',
    },
  };

  const revenueEmptyConfig: EmptyStateConfig = {
    id: 'revenue-empty',
    title: 'Top Categorias de Receitas',
    message: 'Nenhuma receita cadastrada no período',
    primaryAction: {
      label: '+ Nova receita',
      onClick: () => console.log('Add new revenue'),
      variant: 'primary',
    },
    secondaryAction: {
      label: 'Ver receitas',
      onClick: () => console.log('View revenues'),
      variant: 'secondary',
    },
  };

  // Widget rendering function
  const renderWidget = (widgetId: WidgetType) => {
    switch (widgetId) {
      case 'top-categories':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <EmptyStateCard
              title="Top Categorias de Despesas"
              config={expensesEmptyConfig}
              isDraggable={true}
            />
            <EmptyStateCard
              title="Top Categorias de Receitas"
              config={revenueEmptyConfig}
              isDraggable={true}
            />
          </div>
        );
      case 'dre':
        return <DRETable data={mockDREData} isDraggable={true} />;
      case 'chart':
        return <EvolutionChart data={mockChartData} isDraggable={true} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-vw-bg-light">
      {/* Top Section - Dark gray background container */}
      <div className="bg-gray-200 pb-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Date Navigation Row - White card */}
          <div className="bg-white rounded-lg shadow-sm mb-4 p-6">
            <DateNavigation
              currentDate={currentDate}
              onChange={handleDateChange}
              onRangeChange={(range) => console.log('Range selected:', range)}
            />
          </div>

          {/* Filters Row - White card */}
          <div className="bg-white rounded-lg shadow-sm mb-6 p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <Select
                id="filial"
                label="Filial"
                options={mockFilterOptions.filial}
                value={filters.filial}
                onChange={(value) => handleFilterChange('filial', value)}
              />
              <Select
                id="segmento"
                label="Segmento"
                options={mockFilterOptions.segmento}
                value={filters.segmento}
                onChange={(value) => handleFilterChange('segmento', value)}
              />
              <Select
                id="cliente"
                label="Cliente"
                options={mockFilterOptions.cliente}
                value={filters.cliente}
                onChange={(value) => handleFilterChange('cliente', value)}
              />
              <Select
                id="veiculo"
                label="Veículo"
                options={mockFilterOptions.veiculo}
                value={filters.veiculo}
                onChange={(value) => handleFilterChange('veiculo', value)}
              />
              <Select
                id="motorista"
                label="Motorista"
                options={mockFilterOptions.motorista}
                value={filters.motorista}
                onChange={(value) => handleFilterChange('motorista', value)}
              />
            </div>
          </div>

          {/* KPI Cards Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {mockKPIData.map((metric) => (
              <KPICard key={metric.id} metric={metric} />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section - Light background for content cards */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Dashboard Content - Drag and drop enabled */}
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="dashboard-widgets">
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="space-y-4"
              >
                {widgetOrder.map((widgetId, index) => (
                  <Draggable key={widgetId} draggableId={widgetId} index={index}>
                    {(provided, snapshot) => {
                      // Clone element and pass dragHandleProps to only the drag-handle
                      const widget = renderWidget(widgetId);

                      return (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className={`transition-all duration-200 ${
                            snapshot.isDragging ? 'opacity-75 shadow-2xl scale-[1.02]' : ''
                          }`}
                        >
                          {/* Apply dragHandleProps to the wrapper - the .drag-handle inside will receive it */}
                          <div
                            {...provided.dragHandleProps}
                            style={{
                              // Only the .drag-handle child should be the handle
                              ...provided.dragHandleProps?.style,
                              cursor: 'default' // Reset cursor for the wrapper
                            }}
                          >
                            {widget}
                          </div>
                        </div>
                      );
                    }}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>
    </div>
  );
};

export default Dashboard;