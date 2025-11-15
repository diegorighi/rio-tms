// AIDEV-NOTE: Mock data generators for development and testing
// These will be replaced with actual API calls in production

import type {
  FilterOption,
  KPIMetric,
  DRELineItem,
  ChartDataPoint,
  SidebarItem,
  NavbarTab
} from '../types/dashboard.types';

export const mockFilterOptions: Record<string, FilterOption[]> = {
  filial: [
    { value: 'sp', label: 'São Paulo' },
    { value: 'rj', label: 'Rio de Janeiro' },
    { value: 'mg', label: 'Minas Gerais' },
    { value: 'rs', label: 'Rio Grande do Sul' },
  ],
  segmento: [
    { value: 'urbano', label: 'Urbano' },
    { value: 'rodoviario', label: 'Rodoviário' },
    { value: 'carga', label: 'Carga' },
    { value: 'especial', label: 'Especial' },
  ],
  cliente: [
    { value: 'cliente1', label: 'Volkswagen do Brasil' },
    { value: 'cliente2', label: 'MAN Latin America' },
    { value: 'cliente3', label: 'Scania Brasil' },
    { value: 'cliente4', label: 'TRATON Group' },
  ],
  veiculo: [
    { value: 'vw-constellation', label: 'VW Constellation' },
    { value: 'vw-delivery', label: 'VW Delivery' },
    { value: 'man-tgx', label: 'MAN TGX' },
    { value: 'scania-r450', label: 'Scania R450' },
  ],
  motorista: [
    { value: 'mot1', label: 'João Silva' },
    { value: 'mot2', label: 'Maria Santos' },
    { value: 'mot3', label: 'Pedro Oliveira' },
    { value: 'mot4', label: 'Ana Costa' },
  ],
};

// AIDEV-NOTE: KPI data using November values from the chart data
export const mockKPIData: KPIMetric[] = [
  {
    id: 'balance',
    label: 'Saldo',
    value: 79500,
    formattedValue: 'R$ 79.500,00',
    color: 'default',
  },
  {
    id: 'totalExpenses',
    label: 'Despesa Total',
    value: 198500,
    formattedValue: 'R$ 198.500,00',
    trend: 'down', // Down is bad for expenses (red arrow down)
    trendValue: 4.5, // Increased 4.5% from October (bad trend)
    color: 'red',
  },
  {
    id: 'totalRevenue',
    label: 'Receita Total',
    value: 278000,
    formattedValue: 'R$ 278.000,00',
    trend: 'up', // Up is good for revenue (green arrow up)
    trendValue: 13.5, // Increased 13.5% from October (good trend)
    color: 'green',
  },
  {
    id: 'profitMargin',
    label: 'Margem de Lucro',
    value: 28.60,
    formattedValue: '28,60%',
    color: 'blue',
  },
];

// AIDEV-NOTE: DRE data with realistic values based on November financial data
export const mockDREData: DRELineItem[] = [
  {
    id: 'gross-revenue',
    label: 'Receita Bruta dos Serviços',
    value: 278000,
    formattedValue: 'R$ 278.000,00',
    isDeduction: false,
    isExpandable: false,
    level: 0,
  },
  {
    id: 'tax-deductions',
    label: '(-) Deduções Impostos dos Serviços',
    value: 25020,
    formattedValue: '- R$ 25.020,00',
    isDeduction: true,
    isExpandable: true,
    expanded: false,
    level: 0,
    children: [
      {
        id: 'iss',
        label: 'ISS',
        value: 13900,
        formattedValue: 'R$ 13.900,00',
        isDeduction: true,
        isExpandable: false,
        level: 1,
      },
      {
        id: 'pis-cofins',
        label: 'PIS/COFINS',
        value: 11120,
        formattedValue: 'R$ 11.120,00',
        isDeduction: true,
        isExpandable: false,
        level: 1,
      },
    ],
  },
  {
    id: 'net-revenue',
    label: 'Receita Líquida',
    value: 252980,
    formattedValue: 'R$ 252.980,00',
    isDeduction: false,
    isExpandable: false,
    level: 0,
    isSummary: true,
  },
  {
    id: 'direct-expenses',
    label: '(-) Despesas Diretas dos Serviços Prestados',
    value: 138950,
    formattedValue: '- R$ 138.950,00',
    isDeduction: true,
    isExpandable: true,
    expanded: false,
    level: 0,
    children: [
      {
        id: 'fuel',
        label: 'Combustível',
        value: 67200,
        formattedValue: 'R$ 67.200,00',
        isDeduction: true,
        isExpandable: false,
        level: 1,
      },
      {
        id: 'maintenance',
        label: 'Manutenção',
        value: 28500,
        formattedValue: 'R$ 28.500,00',
        isDeduction: true,
        isExpandable: false,
        level: 1,
      },
      {
        id: 'drivers',
        label: 'Motoristas',
        value: 43250,
        formattedValue: 'R$ 43.250,00',
        isDeduction: true,
        isExpandable: false,
        level: 1,
      },
    ],
  },
  {
    id: 'gross-profit',
    label: 'Lucro Bruto',
    value: 114030,
    formattedValue: 'R$ 114.030,00',
    isDeduction: false,
    isExpandable: false,
    level: 0,
    isSummary: true,
  },
  {
    id: 'operational-expenses',
    label: '(-) Despesas Operacionais',
    value: 34530,
    formattedValue: '- R$ 34.530,00',
    isDeduction: true,
    isExpandable: true,
    expanded: false,
    level: 0,
    children: [
      {
        id: 'administrative',
        label: 'Administrativas',
        value: 19800,
        formattedValue: 'R$ 19.800,00',
        isDeduction: true,
        isExpandable: false,
        level: 1,
      },
      {
        id: 'commercial',
        label: 'Comerciais',
        value: 14730,
        formattedValue: 'R$ 14.730,00',
        isDeduction: true,
        isExpandable: false,
        level: 1,
      },
    ],
  },
  {
    id: 'operational-profit',
    label: 'Lucro Operacional',
    value: 79500,
    formattedValue: 'R$ 79.500,00',
    isDeduction: false,
    isExpandable: false,
    level: 0,
    isSummary: true,
  },
  {
    id: 'profit-margin',
    label: 'Margem de Lucro',
    value: 28.60,
    formattedValue: '28,60%',
    isDeduction: false,
    isExpandable: false,
    level: 0,
    isSummary: true,
  },
];

// AIDEV-NOTE: Realistic mock data for financial evolution chart
// Shows typical transportation company financial patterns with seasonal variations
export const mockChartData: ChartDataPoint[] = [
  {
    month: 'DEZ',
    despesas: 185000,
    receitas: 245000,
    lucro: 60000,
    margemLucro: 24.49
  },
  {
    month: 'JAN',
    despesas: 156000,
    receitas: 198000,
    lucro: 42000,
    margemLucro: 21.21
  },
  {
    month: 'FEV',
    despesas: 142000,
    receitas: 175000,
    lucro: 33000,
    margemLucro: 18.86
  },
  {
    month: 'MAR',
    despesas: 168500,
    receitas: 215000,
    lucro: 46500,
    margemLucro: 21.63
  },
  {
    month: 'ABR',
    despesas: 178000,
    receitas: 225000,
    lucro: 47000,
    margemLucro: 20.89
  },
  {
    month: 'MAI',
    despesas: 195000,
    receitas: 268000,
    lucro: 73000,
    margemLucro: 27.24
  },
  {
    month: 'JUN',
    despesas: 210000,
    receitas: 295000,
    lucro: 85000,
    margemLucro: 28.81
  },
  {
    month: 'JUL',
    despesas: 225000,
    receitas: 312000,
    lucro: 87000,
    margemLucro: 27.88
  },
  {
    month: 'AGO',
    despesas: 218000,
    receitas: 285000,
    lucro: 67000,
    margemLucro: 23.51
  },
  {
    month: 'SET',
    despesas: 205000,
    receitas: 198000,
    lucro: -7000, // Negative profit month to show realistic variance
    margemLucro: -3.54
  },
  {
    month: 'OUT',
    despesas: 190000,
    receitas: 245000,
    lucro: 55000,
    margemLucro: 22.45
  },
  {
    month: 'NOV',
    despesas: 198500,
    receitas: 278000,
    lucro: 79500,
    margemLucro: 28.60
  },
];

// AIDEV-NOTE: Sidebar items matching screenshot - only 4 icons
export const sidebarItems: SidebarItem[] = [
  { id: 'home', icon: 'Home', label: 'Início', path: '/', isActive: true },
  { id: 'chat', icon: 'MessageSquare', label: 'Mensagens', path: '/chat' },
  { id: 'calendar', icon: 'Calendar', label: 'Calendário', path: '/calendar' },
  { id: 'back', icon: 'ChevronLeft', label: 'Voltar', path: '/back' },
];

export const navbarTabs: NavbarTab[] = [
  { id: 'dashboard', label: 'DASHBOARD', path: '/dashboard', isActive: true },
  { id: 'expenses', label: 'DESPESAS', path: '/expenses' },
  { id: 'revenue', label: 'RECEITAS', path: '/revenue' },
  { id: 'settings', label: 'CONFIGURAÇÕES', path: '/settings' },
];

// AIDEV-NOTE: Format currency values for Brazilian Real
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

// AIDEV-NOTE: Format percentage values
export const formatPercentage = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value / 100);
};

// AIDEV-NOTE: Get month name in Portuguese
export const getMonthName = (month: number): string => {
  const months = [
    'JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO',
    'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'
  ];
  return months[month];
};