// AIDEV-NOTE: TypeScript interfaces for the TMS Dashboard following strict typing requirements
// All types are explicitly defined to avoid any implicit 'any' types

export interface FilterOption {
  value: string;
  label: string;
}

export interface DashboardFilters {
  filial: string | null;
  segmento: string | null;
  cliente: string | null;
  veiculo: string | null;
  motorista: string | null;
}

export interface KPIMetric {
  id: string;
  label: string;
  value: number;
  formattedValue: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: number;
  color?: 'green' | 'red' | 'blue' | 'default';
}

export interface DRELineItem {
  id: string;
  label: string;
  value: number;
  formattedValue: string;
  isDeduction: boolean;
  isExpandable: boolean;
  expanded?: boolean;
  children?: DRELineItem[];
  level: number;
  isSummary?: boolean;
}

export interface ChartDataPoint {
  month: string;
  despesas: number;
  receitas: number;
  lucro: number;
  margemLucro: number;
}

export interface EmptyStateConfig {
  id: string;
  title: string;
  message: string;
  primaryAction: {
    label: string;
    onClick: () => void;
    variant: 'primary' | 'secondary';
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
    variant: 'primary' | 'secondary';
  };
}

export interface SidebarItem {
  id: string;
  icon: string;
  label: string;
  path: string;
  isActive?: boolean;
}

export interface NavbarTab {
  id: string;
  label: string;
  path: string;
  isActive?: boolean;
}

export interface DashboardCardProps {
  id: string;
  title: string;
  className?: string;
  isDraggable?: boolean;
  onRemove?: () => void;
  children: React.ReactNode;
}

export interface DateNavigationState {
  month: number;
  year: number;
}

// AIDEV-NOTE: Grid layout types for react-grid-layout integration
export interface GridLayoutItem {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minW?: number;
  minH?: number;
  maxW?: number;
  maxH?: number;
  isDraggable?: boolean;
  isResizable?: boolean;
}

export interface DashboardState {
  filters: DashboardFilters;
  dateRange: DateNavigationState;
  kpis: KPIMetric[];
  dreData: DRELineItem[];
  chartData: ChartDataPoint[];
  gridLayout: GridLayoutItem[];
  isLoading: boolean;
  error: string | null;
}

// AIDEV-NOTE: Action types for state management if using useReducer pattern
export type DashboardAction =
  | { type: 'SET_FILTER'; payload: { key: keyof DashboardFilters; value: string | null } }
  | { type: 'SET_DATE'; payload: DateNavigationState }
  | { type: 'SET_KPI_DATA'; payload: KPIMetric[] }
  | { type: 'SET_DRE_DATA'; payload: DRELineItem[] }
  | { type: 'SET_CHART_DATA'; payload: ChartDataPoint[] }
  | { type: 'UPDATE_LAYOUT'; payload: GridLayoutItem[] }
  | { type: 'TOGGLE_DRE_ITEM'; payload: string }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null };