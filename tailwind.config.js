/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary brand colors from screenshot
        'vw-dark-blue': '#001E50',     // Sidebar dark navy blue
        'vw-teal': '#00B8D4',          // Primary teal for buttons and accents
        'vw-teal-light': '#E0F7FA',    // Light teal for hover states

        // Background colors
        'vw-bg-light': '#EFF3F8',      // Main background light grayish-blue
        'vw-bg-white': '#FFFFFF',      // Card/panel backgrounds

        // Text colors
        'vw-text-primary': '#1F2937',  // Primary text dark gray
        'vw-text-secondary': '#6B7280', // Secondary text medium gray
        'vw-text-light': '#9CA3AF',    // Light text

        // Border colors
        'vw-border': '#E5E7EB',        // Light gray borders
        'vw-border-light': '#F3F4F6',  // Lighter borders

        // Semantic colors
        'vw-success': '#10B981',       // Green for positive values
        'vw-error': '#EF4444',         // Red for negative values
        'vw-warning': '#F59E0B',       // Orange/amber for warnings
        'vw-info': '#3B82F6',          // Blue for info

        // Chart specific colors
        'vw-chart-pink': '#EC4899',    // Pink for Despesas in charts
        'vw-chart-green': '#22C55E',   // Green for Receitas in charts
        'vw-chart-blue': '#3B82F6',    // Blue for Lucro line in charts
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      // AIDEV-NOTE: Adding custom spacing and sizing for consistent layout
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
      },
      // AIDEV-NOTE: Custom keyframes for smooth animations
      keyframes: {
        'slide-down': {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'slide-down': 'slide-down 0.3s ease-out',
        'fade-in': 'fade-in 0.2s ease-out',
      },
    },
  },
  plugins: [],
}
