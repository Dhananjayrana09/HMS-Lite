/**
 * Pagination component for data tables.
 */

import { ChevronLeft, ChevronRight } from "lucide-react";

export interface PaginationProps {
  /** Current page (1-indexed) */
  currentPage: number;
  /** Total number of items */
  totalItems: number;
  /** Items per page */
  pageSize: number;
  /** Callback when page changes */
  onPageChange: (page: number) => void;
  /** Optional className */
  className?: string;
}

export function Pagination({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  className = "",
}: PaginationProps) {
  const totalPages = Math.ceil(totalItems / pageSize);
  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  if (totalItems === 0 || totalPages <= 1) {
    return null;
  }

  const canGoPrevious = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  return (
    <div
      className={`flex items-center justify-between px-4 py-3 border-t border-gray-200 bg-white ${className}`}
    >
      {/* Items info */}
      <div className="text-sm text-gray-600">
        Showing <span className="font-medium text-gray-900">{startItem}</span> to{" "}
        <span className="font-medium text-gray-900">{endItem}</span> of{" "}
        <span className="font-medium text-gray-900">{totalItems}</span> results
      </div>

      {/* Navigation buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!canGoPrevious}
          className={`
            inline-flex items-center justify-center gap-1.5 px-3 py-1.5
            text-sm font-medium rounded-lg border transition-all
            ${
              canGoPrevious
                ? "text-gray-700 bg-white border-gray-300 hover:bg-gray-50 hover:border-gray-400"
                : "text-gray-400 bg-gray-50 border-gray-200 cursor-not-allowed"
            }
          `}
          aria-label="Previous page"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>

        {/* Page indicator */}
        <span className="px-3 py-1.5 text-sm text-gray-600">
          Page <span className="font-medium text-gray-900">{currentPage}</span> of{" "}
          <span className="font-medium text-gray-900">{totalPages}</span>
        </span>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!canGoNext}
          className={`
            inline-flex items-center justify-center gap-1.5 px-3 py-1.5
            text-sm font-medium rounded-lg border transition-all
            ${
              canGoNext
                ? "text-gray-700 bg-white border-gray-300 hover:bg-gray-50 hover:border-gray-400"
                : "text-gray-400 bg-gray-50 border-gray-200 cursor-not-allowed"
            }
          `}
          aria-label="Next page"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
