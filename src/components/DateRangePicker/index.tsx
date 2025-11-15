import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isWithinInterval,
  isBefore,
  isAfter,
  startOfDay,
  endOfDay,
  getDay,
  subDays,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

// AIDEV-NOTE: TypeScript interfaces for DateRangePicker component
interface DateRange {
  start: Date | null;
  end: Date | null;
}

interface DateRangePickerProps {
  startDate?: Date | null;
  endDate?: Date | null;
  onChange: (range: DateRange) => void;
  minDate?: Date;
  maxDate?: Date;
  placeholder?: string;
  className?: string;
  inline?: boolean; // New prop: render calendar inline without trigger button
}

// AIDEV-NOTE: Booking.com style date range picker with calendar popup
// Features: 2-month view, range selection, keyboard navigation, mobile responsive
const DateRangePicker: React.FC<DateRangePickerProps> = ({
  startDate = null,
  endDate = null,
  onChange,
  minDate,
  maxDate,
  placeholder = 'Selecione o período',
  className = '',
  inline = false,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(inline);
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [selectedRange, setSelectedRange] = useState<DateRange>({
    start: startDate,
    end: endDate,
  });
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const [isSelectingStart, setIsSelectingStart] = useState<boolean>(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);

  // AIDEV-NOTE: Close calendar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // AIDEV-NOTE: Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (!isOpen) return;

      switch (event.key) {
        case 'Escape':
          setIsOpen(false);
          break;
        case 'ArrowLeft':
          event.preventDefault();
          handlePreviousMonth();
          break;
        case 'ArrowRight':
          event.preventDefault();
          handleNextMonth();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentMonth]);

  const handlePreviousMonth = (): void => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const handleNextMonth = (): void => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const handleDateClick = (date: Date): void => {
    if (minDate && isBefore(date, startOfDay(minDate))) return;
    if (maxDate && isAfter(date, endOfDay(maxDate))) return;

    if (isSelectingStart || !selectedRange.start) {
      // Selecting start date
      setSelectedRange({ start: date, end: null });
      setIsSelectingStart(false);
    } else {
      // Selecting end date
      if (isBefore(date, selectedRange.start!)) {
        // If end date is before start, swap them
        setSelectedRange({ start: date, end: selectedRange.start });
      } else {
        setSelectedRange({ ...selectedRange, end: date });
      }

      // Emit change and close after selecting end date
      const newRange = isBefore(date, selectedRange.start!)
        ? { start: date, end: selectedRange.start }
        : { start: selectedRange.start, end: date };

      onChange(newRange);
      setTimeout(() => {
        setIsOpen(false);
        setIsSelectingStart(true);
      }, 200);
    }
  };

  const isDateInRange = (date: Date): boolean => {
    if (!selectedRange.start) return false;

    if (selectedRange.end) {
      return isWithinInterval(date, {
        start: selectedRange.start,
        end: selectedRange.end,
      });
    }

    // If hovering and only start is selected, show preview range
    if (hoveredDate && !isSelectingStart) {
      const rangeEnd = isBefore(hoveredDate, selectedRange.start)
        ? selectedRange.start
        : hoveredDate;
      const rangeStart = isBefore(hoveredDate, selectedRange.start)
        ? hoveredDate
        : selectedRange.start;

      return isWithinInterval(date, {
        start: rangeStart,
        end: rangeEnd,
      });
    }

    return false;
  };

  const isStartDate = (date: Date): boolean => {
    return selectedRange.start ? isSameDay(date, selectedRange.start) : false;
  };

  const isEndDate = (date: Date): boolean => {
    return selectedRange.end ? isSameDay(date, selectedRange.end) : false;
  };

  const isDisabled = (date: Date): boolean => {
    if (minDate && isBefore(date, startOfDay(minDate))) return true;
    if (maxDate && isAfter(date, endOfDay(maxDate))) return true;
    return false;
  };

  const renderCalendarMonth = (monthDate: Date, isMobile: boolean = false): JSX.Element => {
    const monthStart = startOfMonth(monthDate);
    const monthEnd = endOfMonth(monthDate);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

    // Add empty cells for days before month starts (to align with day of week)
    const startDayOfWeek = getDay(monthStart);
    const emptyDays = Array.from({ length: startDayOfWeek }, (_, i) => i);

    return (
      <div className={`${isMobile ? 'w-full' : 'flex-1'} p-4`}>
        {/* Month header */}
        <div className="text-center mb-4">
          <h3 className="text-lg font-semibold text-vw-text-primary capitalize">
            {format(monthDate, 'MMMM yyyy', { locale: ptBR })}
          </h3>
        </div>

        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((day, index) => (
            <div
              key={index}
              className="text-center text-xs font-medium text-vw-text-secondary py-1"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-1">
          {/* Empty cells for alignment */}
          {emptyDays.map((_, index) => (
            <div key={`empty-${index}`} className="p-2" />
          ))}

          {/* Actual days */}
          {days.map((date) => {
            const inRange = isDateInRange(date);
            const isStart = isStartDate(date);
            const isEnd = isEndDate(date);
            const disabled = isDisabled(date);
            const isToday = isSameDay(date, new Date());

            return (
              <button
                key={date.toISOString()}
                onClick={() => !disabled && handleDateClick(date)}
                onMouseEnter={() => !disabled && setHoveredDate(date)}
                onMouseLeave={() => setHoveredDate(null)}
                disabled={disabled}
                className={`
                  relative p-2 text-sm font-medium rounded-lg transition-all duration-150
                  ${disabled
                    ? 'text-vw-text-light cursor-not-allowed'
                    : 'cursor-pointer hover:bg-vw-teal-light'
                  }
                  ${inRange && !isStart && !isEnd ? 'bg-vw-teal/10' : ''}
                  ${(isStart || isEnd) ? 'bg-vw-teal text-white hover:bg-vw-teal' : ''}
                  ${isToday && !isStart && !isEnd ? 'ring-1 ring-vw-teal' : ''}
                  ${!disabled && !inRange && !isStart && !isEnd ? 'text-vw-text-primary' : ''}
                `}
                aria-label={format(date, 'd MMMM yyyy', { locale: ptBR })}
                aria-selected={isStart || isEnd}
                aria-disabled={disabled}
              >
                {format(date, 'd')}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const formatDisplayValue = (): string => {
    if (!selectedRange.start) return placeholder;

    if (!selectedRange.end) {
      return format(selectedRange.start, "d 'de' MMMM 'de' yyyy", { locale: ptBR });
    }

    // Check if same month and year
    if (
      isSameMonth(selectedRange.start, selectedRange.end) &&
      selectedRange.start.getFullYear() === selectedRange.end.getFullYear()
    ) {
      return `${format(selectedRange.start, 'd')} - ${format(
        selectedRange.end,
        "d 'de' MMMM 'de' yyyy",
        { locale: ptBR }
      )}`;
    }

    // Different months
    return `${format(selectedRange.start, "d 'de' MMM", { locale: ptBR })} - ${format(
      selectedRange.end,
      "d 'de' MMM 'de' yyyy",
      { locale: ptBR }
    )}`;
  };

  // Inline mode: render only the calendar without trigger button
  if (inline) {
    return (
      <div ref={containerRef} className={className}>
        <div
          ref={calendarRef}
          className="bg-white border border-vw-border rounded-xl shadow-lg"
          role="dialog"
          aria-label="Calendário para seleção de período"
        >
          {/* Navigation header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-vw-border">
            <button
              onClick={handlePreviousMonth}
              className="p-1.5 rounded-lg hover:bg-vw-bg-light transition-colors focus:outline-none focus:ring-2 focus:ring-vw-teal"
              aria-label="Mês anterior"
            >
              <ChevronLeft className="w-4 h-4 text-vw-text-secondary" aria-hidden="true" />
            </button>

            <div className="text-sm text-vw-text-secondary">
              {isSelectingStart ? 'Selecione a data inicial' : 'Selecione a data final'}
            </div>

            <button
              onClick={handleNextMonth}
              className="p-1.5 rounded-lg hover:bg-vw-bg-light transition-colors focus:outline-none focus:ring-2 focus:ring-vw-teal"
              aria-label="Próximo mês"
            >
              <ChevronRight className="w-4 h-4 text-vw-text-secondary" aria-hidden="true" />
            </button>
          </div>

          {/* Calendar grid - responsive layout */}
          <div className="flex flex-col md:flex-row">
            {/* Mobile: Show one month */}
            <div className="md:hidden">
              {renderCalendarMonth(currentMonth, true)}
            </div>

            {/* Desktop: Show two months side by side */}
            <div className="hidden md:flex">
              {renderCalendarMonth(currentMonth)}
              <div className="w-px bg-vw-border" />
              {renderCalendarMonth(addMonths(currentMonth, 1))}
            </div>
          </div>

          {/* Quick selection buttons */}
          <div className="px-4 py-3 border-t border-vw-border flex flex-wrap gap-2">
            <button
              onClick={() => {
                const today = new Date();
                setSelectedRange({ start: today, end: today });
                onChange({ start: today, end: today });
              }}
              className="px-3 py-1.5 text-xs font-medium text-vw-text-primary hover:bg-vw-bg-light rounded-lg transition-colors"
            >
              Hoje
            </button>
            <button
              onClick={() => {
                const end = new Date();
                const start = subDays(end, 6);
                setSelectedRange({ start, end });
                onChange({ start, end });
              }}
              className="px-3 py-1.5 text-xs font-medium text-vw-text-primary hover:bg-vw-bg-light rounded-lg transition-colors"
            >
              Últimos 7 dias
            </button>
            <button
              onClick={() => {
                const end = new Date();
                const start = subDays(end, 29);
                setSelectedRange({ start, end });
                onChange({ start, end });
              }}
              className="px-3 py-1.5 text-xs font-medium text-vw-text-primary hover:bg-vw-bg-light rounded-lg transition-colors"
            >
              Últimos 30 dias
            </button>
            <button
              onClick={() => {
                const start = startOfMonth(new Date());
                const end = endOfMonth(new Date());
                setSelectedRange({ start, end });
                onChange({ start, end });
              }}
              className="px-3 py-1.5 text-xs font-medium text-vw-text-primary hover:bg-vw-bg-light rounded-lg transition-colors"
            >
              Este mês
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Default mode with trigger button
  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Input trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-4 py-2.5 bg-white border border-vw-border rounded-lg hover:border-vw-teal focus:outline-none focus:ring-2 focus:ring-vw-teal focus:ring-offset-2 transition-all duration-200"
        aria-label="Selecionar período de datas"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
      >
        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4 text-vw-text-secondary" aria-hidden="true" />
          <span className="text-sm font-medium text-vw-text-primary">
            {formatDisplayValue()}
          </span>
        </div>
        <ChevronRight
          className={`w-4 h-4 text-vw-text-secondary transition-transform duration-200 ${
            isOpen ? 'rotate-90' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Calendar popup */}
      {isOpen && (
        <div
          ref={calendarRef}
          className="absolute z-50 mt-2 bg-white border border-vw-border rounded-xl shadow-xl"
          role="dialog"
          aria-label="Calendário para seleção de período"
        >
          {/* Navigation header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-vw-border">
            <button
              onClick={handlePreviousMonth}
              className="p-1.5 rounded-lg hover:bg-vw-bg-light transition-colors focus:outline-none focus:ring-2 focus:ring-vw-teal"
              aria-label="Mês anterior"
            >
              <ChevronLeft className="w-4 h-4 text-vw-text-secondary" aria-hidden="true" />
            </button>

            <div className="text-sm text-vw-text-secondary">
              {isSelectingStart ? 'Selecione a data inicial' : 'Selecione a data final'}
            </div>

            <button
              onClick={handleNextMonth}
              className="p-1.5 rounded-lg hover:bg-vw-bg-light transition-colors focus:outline-none focus:ring-2 focus:ring-vw-teal"
              aria-label="Próximo mês"
            >
              <ChevronRight className="w-4 h-4 text-vw-text-secondary" aria-hidden="true" />
            </button>
          </div>

          {/* Calendar grid - responsive layout */}
          <div className="flex flex-col md:flex-row">
            {/* Mobile: Show one month */}
            <div className="md:hidden">
              {renderCalendarMonth(currentMonth, true)}
            </div>

            {/* Desktop: Show two months side by side */}
            <div className="hidden md:flex">
              {renderCalendarMonth(currentMonth)}
              <div className="w-px bg-vw-border" />
              {renderCalendarMonth(addMonths(currentMonth, 1))}
            </div>
          </div>

          {/* Quick selection buttons */}
          <div className="px-4 py-3 border-t border-vw-border flex flex-wrap gap-2">
            <button
              onClick={() => {
                const today = new Date();
                const range = { start: today, end: today };
                setSelectedRange(range);
                onChange(range);
                setIsOpen(false);
              }}
              className="px-3 py-1.5 text-xs font-medium text-vw-text-secondary hover:text-vw-teal hover:bg-vw-teal-light rounded-lg transition-colors"
            >
              Hoje
            </button>
            <button
              onClick={() => {
                const today = new Date();
                const range = { start: subDays(today, 7), end: today };
                setSelectedRange(range);
                onChange(range);
                setIsOpen(false);
              }}
              className="px-3 py-1.5 text-xs font-medium text-vw-text-secondary hover:text-vw-teal hover:bg-vw-teal-light rounded-lg transition-colors"
            >
              Últimos 7 dias
            </button>
            <button
              onClick={() => {
                const today = new Date();
                const range = { start: subDays(today, 30), end: today };
                setSelectedRange(range);
                onChange(range);
                setIsOpen(false);
              }}
              className="px-3 py-1.5 text-xs font-medium text-vw-text-secondary hover:text-vw-teal hover:bg-vw-teal-light rounded-lg transition-colors"
            >
              Últimos 30 dias
            </button>
            <button
              onClick={() => {
                const today = new Date();
                const monthStart = startOfMonth(today);
                const monthEnd = endOfMonth(today);
                const range = { start: monthStart, end: monthEnd };
                setSelectedRange(range);
                onChange(range);
                setIsOpen(false);
              }}
              className="px-3 py-1.5 text-xs font-medium text-vw-text-secondary hover:text-vw-teal hover:bg-vw-teal-light rounded-lg transition-colors"
            >
              Este mês
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateRangePicker;