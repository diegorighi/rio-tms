import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, X } from 'lucide-react';
import type { FilterOption } from '../../types/dashboard.types';

interface SelectProps {
  id: string;
  label: string;
  placeholder?: string;
  options: FilterOption[];
  value: string | null;
  onChange: (value: string | null) => void;
  clearable?: boolean;
  disabled?: boolean;
  className?: string;
}

// AIDEV-NOTE: Custom select component with dropdown styling matching the design
// Implements keyboard navigation and proper ARIA attributes for accessibility
const Select: React.FC<SelectProps> = ({
  id,
  label,
  placeholder = 'Selecione',
  options,
  value,
  onChange,
  clearable = true,
  disabled = false,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const selectRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Get selected option label
  const selectedOption = options.find((opt) => opt.value === value);
  const displayValue = selectedOption?.label || '';

  // Filter options based on search term
  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle outside clicks
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = (event: React.KeyboardEvent): void => {
    if (disabled) return;

    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault();
        setIsOpen(!isOpen);
        if (isOpen && inputRef.current) {
          inputRef.current.focus();
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setSearchTerm('');
        break;
      case 'ArrowDown':
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        }
        break;
    }
  };

  const handleSelect = (optionValue: string): void => {
    onChange(optionValue);
    setIsOpen(false);
    setSearchTerm('');
  };

  const handleClear = (event: React.MouseEvent): void => {
    event.stopPropagation();
    onChange(null);
    setSearchTerm('');
  };

  const toggleDropdown = (): void => {
    if (!disabled) {
      setIsOpen(!isOpen);
      if (!isOpen && inputRef.current) {
        setTimeout(() => inputRef.current?.focus(), 100);
      }
    }
  };

  return (
    <div className={`relative ${className}`} ref={selectRef}>
      <label
        htmlFor={id}
        className="block text-base font-medium text-gray-700 mb-1"
      >
        {label}
      </label>

      <button
        id={id}
        type="button"
        onClick={toggleDropdown}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        className={`w-full px-4 py-2.5 text-left bg-white border border-gray-300 rounded-lg shadow-sm text-base
          flex items-center justify-between transition-all duration-200
          ${disabled ? 'bg-gray-100 cursor-not-allowed opacity-60' : 'hover:border-[#00B8D4] focus:border-[#00B8D4] focus:ring-1 focus:ring-[#00B8D4]'}
          ${isOpen ? 'border-[#00B8D4] ring-1 ring-[#00B8D4]' : ''}`}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-labelledby={`${id}-label`}
      >
        <span className={`block truncate ${!value ? 'text-gray-400' : 'text-gray-900'}`}>
          {displayValue || placeholder}
        </span>

        <div className="flex items-center space-x-1">
          {clearable && value && !disabled && (
            <button
              onClick={handleClear}
              className="p-0.5 hover:bg-gray-100 rounded transition-colors"
              aria-label="Limpar seleção"
            >
              <X className="w-5 h-5 text-gray-400 hover:text-gray-600" aria-hidden="true" />
            </button>
          )}
          <ChevronDown
            className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </div>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div
          className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto"
          role="listbox"
          aria-labelledby={`${id}-label`}
        >
          {/* Search input */}
          <div className="sticky top-0 bg-white border-b border-gray-200 p-2">
            <input
              ref={inputRef}
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Pesquisar..."
              className="w-full px-3 py-2 text-base border border-gray-300 rounded focus:outline-none focus:border-[#00B8D4]"
              aria-label="Pesquisar opções"
            />
          </div>

          {/* Options list */}
          <ul className="py-1">
            {filteredOptions.length === 0 ? (
              <li className="px-4 py-2.5 text-base text-gray-500 text-center">
                Nenhuma opção encontrada
              </li>
            ) : (
              filteredOptions.map((option) => (
                <li key={option.value}>
                  <button
                    type="button"
                    onClick={() => handleSelect(option.value)}
                    className={`w-full text-left px-4 py-2.5 text-base transition-colors
                      ${value === option.value
                        ? 'bg-[#00B8D4] text-white'
                        : 'text-gray-900 hover:bg-gray-100'}`}
                    role="option"
                    aria-selected={value === option.value}
                  >
                    {option.label}
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Select;