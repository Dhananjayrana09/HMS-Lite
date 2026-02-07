/**
 * Custom dropdown/select component with brand styling.
 * Replaces native browser dropdown with custom UI.
 */

import { useState, useRef, useEffect, useCallback } from "react";
import { ChevronDown, Check } from "lucide-react";

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  label?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
  value?: string | number;
  onChange?: (e: { target: { value: string } }) => void;
  disabled?: boolean;
  className?: string;
  id?: string;
}

export function Select({
  label,
  error,
  options,
  placeholder = "Select an option",
  value,
  onChange,
  disabled = false,
  className = "",
  id,
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const selectId = id || label?.toLowerCase().replace(/\s+/g, "-");

  // Find selected option label
  const selectedOption = options.find(
    (opt) => String(opt.value) === String(value),
  );
  const displayValue = selectedOption?.label || placeholder;

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (disabled) return;

      switch (e.key) {
        case "Enter":
        case " ":
          e.preventDefault();
          if (isOpen && highlightedIndex >= 0) {
            const option = options[highlightedIndex];
            if (!option.disabled) {
              onChange?.({ target: { value: String(option.value) } });
              setIsOpen(false);
            }
          } else {
            setIsOpen(true);
          }
          break;
        case "ArrowDown":
          e.preventDefault();
          if (!isOpen) {
            setIsOpen(true);
          } else {
            setHighlightedIndex((prev) =>
              prev < options.length - 1 ? prev + 1 : prev,
            );
          }
          break;
        case "ArrowUp":
          e.preventDefault();
          setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : prev));
          break;
        case "Escape":
          setIsOpen(false);
          break;
        case "Tab":
          setIsOpen(false);
          break;
      }
    },
    [disabled, isOpen, highlightedIndex, options, onChange],
  );

  const handleSelect = (option: SelectOption) => {
    if (option.disabled) return;
    onChange?.({ target: { value: String(option.value) } });
    setIsOpen(false);
  };

  return (
    <div className="w-full" ref={containerRef}>
      {label && (
        <label htmlFor={selectId} className="label">
          {label}
        </label>
      )}

      <div className="relative">
        {/* Trigger button */}
        <button
          type="button"
          id={selectId}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-labelledby={label ? `${selectId}-label` : undefined}
          className={`
            w-full px-3.5 py-2.5 pr-10 text-left text-sm
            bg-white border rounded-lg cursor-pointer
            transition-all duration-200
            focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10
            ${isOpen ? "border-brand-500 ring-4 ring-brand-500/10" : "border-slate-200 hover:border-slate-300"}
            ${error ? "border-red-400 focus:border-red-500 focus:ring-red-500/10" : ""}
            ${disabled ? "bg-slate-50 text-slate-500 cursor-not-allowed" : ""}
            ${selectedOption ? "text-slate-900" : "text-slate-400"}
            ${className}
          `}
          style={{ boxShadow: "var(--shadow-xs)" }}
        >
          <span className="block truncate">{displayValue}</span>

          {/* Dropdown arrow */}
          <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                isOpen ? "rotate-180 text-brand-500" : "text-slate-400"
              }`}
            />
          </span>
        </button>

        {/* Dropdown list */}
        {isOpen && (
          <ul
            ref={listRef}
            role="listbox"
            aria-labelledby={selectId}
            className="
              absolute z-50 w-full mt-1.5 py-1
              bg-white border border-slate-200 rounded-lg
              shadow-lg shadow-slate-200/50
              max-h-60 overflow-auto
              animate-fade-in-down
            "
            style={{ animationDuration: "150ms" }}
          >
            {options.map((option, index) => {
              const isSelected = String(option.value) === String(value);
              const isHighlighted = index === highlightedIndex;

              return (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={option.disabled}
                  onClick={() => handleSelect(option)}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  className={`
                    relative px-3.5 py-2.5 text-sm cursor-pointer
                    transition-colors duration-100
                    ${
                      option.disabled
                        ? "text-slate-300 cursor-not-allowed"
                        : isSelected
                          ? "bg-brand-50 text-brand-700"
                          : isHighlighted
                            ? "bg-slate-50 text-slate-900"
                            : "text-slate-700 hover:bg-slate-50"
                    }
                  `}
                >
                  <span className="block truncate pr-8">{option.label}</span>

                  {/* Check mark for selected item */}
                  {isSelected && (
                    <span className="absolute inset-y-0 right-0 flex items-center pr-3">
                      <Check className="w-4 h-4 text-brand-500" />
                    </span>
                  )}
                </li>
              );
            })}

            {options.length === 0 && (
              <li className="px-3.5 py-2.5 text-sm text-slate-400 text-center">
                No options available
              </li>
            )}
          </ul>
        )}
      </div>

      {error && (
        <p id={`${selectId}-error`} className="error-text" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

Select.displayName = "Select";
