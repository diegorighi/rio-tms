import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import type { DateNavigationState } from '../../types/dashboard.types';
import { getMonthName } from '../../utils/mockData';
import DateRangePicker from '../DateRangePicker';

interface DateNavigationProps {
  currentDate: DateNavigationState;
  onChange: (date: DateNavigationState) => void;
  onRangeChange?: (range: { start: Date | null; end: Date | null }) => void;
}

// AIDEV-NOTE: Date navigation component with integrated date range picker
// Clicking on month/year opens calendar for range selection
const DateNavigation: React.FC<DateNavigationProps> = ({ currentDate, onChange, onRangeChange }) => {
  const [showCalendar, setShowCalendar] = useState(false);
  const [dateRange, setDateRange] = useState<{ start: Date | null; end: Date | null }>({
    start: new Date(currentDate.year, currentDate.month, 1),
    end: new Date(currentDate.year, currentDate.month + 1, 0),
  });
  const containerRef = useRef<HTMLDivElement>(null);

  // Close calendar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setShowCalendar(false);
      }
    };

    if (showCalendar) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showCalendar]);

  const handlePreviousMonth = (): void => {
    const newMonth = currentDate.month === 0 ? 11 : currentDate.month - 1;
    const newYear = currentDate.month === 0 ? currentDate.year - 1 : currentDate.year;
    onChange({ month: newMonth, year: newYear });
    // Reset to month view (clear custom range)
    setDateRange({
      start: new Date(newYear, newMonth, 1),
      end: new Date(newYear, newMonth + 1, 0),
    });
  };

  const handleNextMonth = (): void => {
    const newMonth = currentDate.month === 11 ? 0 : currentDate.month + 1;
    const newYear = currentDate.month === 11 ? currentDate.year + 1 : currentDate.year;
    onChange({ month: newMonth, year: newYear });
    // Reset to month view (clear custom range)
    setDateRange({
      start: new Date(newYear, newMonth, 1),
      end: new Date(newYear, newMonth + 1, 0),
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent, action: () => void): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      action();
    }
  };

  const handleDateRangeChange = (range: { start: Date | null; end: Date | null }): void => {
    setDateRange(range);
    if (onRangeChange) {
      onRangeChange(range);
    }
    // Update month/year based on selected range start
    if (range.start) {
      onChange({
        month: range.start.getMonth(),
        year: range.start.getFullYear(),
      });
    }
  };

  const toggleCalendar = (): void => {
    setShowCalendar(!showCalendar);
  };

  // Format the display text based on selected range
  const getDisplayText = (): string => {
    if (dateRange.start && dateRange.end) {
      // Check if it's a full month (first day to last day)
      const isFirstDay = dateRange.start.getDate() === 1;
      const lastDayOfMonth = new Date(
        dateRange.end.getFullYear(),
        dateRange.end.getMonth() + 1,
        0
      ).getDate();
      const isLastDay = dateRange.end.getDate() === lastDayOfMonth;
      const isSameMonth =
        dateRange.start.getMonth() === dateRange.end.getMonth() &&
        dateRange.start.getFullYear() === dateRange.end.getFullYear();

      if (isFirstDay && isLastDay && isSameMonth) {
        // Full month - show just month name and year
        return `${getMonthName(dateRange.start.getMonth())} ${dateRange.start.getFullYear()}`;
      }

      // Check if it's a single day
      if (dateRange.start.getTime() === dateRange.end.getTime()) {
        return format(dateRange.start, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
      }

      // Check if same month and year (but not full month)
      if (isSameMonth) {
        return `${format(dateRange.start, 'dd', { locale: ptBR })} - ${format(dateRange.end, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}`;
      }

      // Check if same year
      if (dateRange.start.getFullYear() === dateRange.end.getFullYear()) {
        return `${format(dateRange.start, "dd 'de' MMM", { locale: ptBR })} - ${format(dateRange.end, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}`;
      }

      // Different years
      return `${format(dateRange.start, "dd/MM/yyyy", { locale: ptBR })} - ${format(dateRange.end, "dd/MM/yyyy", { locale: ptBR })}`;
    }

    // Default: show month and year
    return `${getMonthName(currentDate.month)} ${currentDate.year}`;
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="flex items-center justify-between px-4">
        <button
          onClick={handlePreviousMonth}
          onKeyDown={(e) => handleKeyDown(e, handlePreviousMonth)}
          className="p-2 rounded-lg hover:bg-vw-teal-light transition-colors focus:outline-none focus:ring-2 focus:ring-vw-teal focus:ring-offset-2"
          aria-label="Mês anterior"
          title="Mês anterior"
        >
          <ChevronLeft className="w-7 h-7 text-vw-teal" aria-hidden="true" />
        </button>

        <button
          onClick={toggleCalendar}
          className="text-3xl font-bold text-vw-teal uppercase tracking-wide text-center flex-1 hover:bg-vw-teal-light rounded-lg py-2 transition-colors"
          aria-label="Selecionar período"
          title="Clique para selecionar período"
        >
          {getDisplayText()}
        </button>

        <button
          onClick={handleNextMonth}
          onKeyDown={(e) => handleKeyDown(e, handleNextMonth)}
          className="p-2 rounded-lg hover:bg-vw-teal-light transition-colors focus:outline-none focus:ring-2 focus:ring-vw-teal focus:ring-offset-2"
          aria-label="Próximo mês"
          title="Próximo mês"
        >
          <ChevronRight className="w-7 h-7 text-vw-teal" aria-hidden="true" />
        </button>
      </div>

      {/* Calendar Popup - Inline mode with smooth animation */}
      <div
        className={`absolute top-full left-0 right-0 mt-4 z-50 max-w-4xl mx-auto transition-all duration-300 ease-in-out overflow-hidden ${
          showCalendar
            ? 'opacity-100 max-h-[600px] translate-y-0'
            : 'opacity-0 max-h-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <DateRangePicker
          startDate={dateRange.start}
          endDate={dateRange.end}
          onChange={handleDateRangeChange}
          inline={true}
        />
      </div>
    </div>
  );
};

export default DateNavigation;