/**
 * Reusable Table component with sorting and empty states.
 */

import { type ReactNode } from "react";

interface Column<T> {
  key: string;
  header: string;
  render?: (item: T) => ReactNode;
  className?: string;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (item: T) => string | number;
  emptyMessage?: string;
  isLoading?: boolean;
}

export function Table<T>({
  columns,
  data,
  keyExtractor,
  emptyMessage = "No data available",
  isLoading = false,
}: TableProps<T>) {
  if (isLoading) {
    return (
      <div className="p-4 space-y-3">
        {/* Header skeleton */}
        <div className="h-10 animate-shimmer rounded-lg" />
        {/* Row skeletons */}
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-14 animate-shimmer rounded-lg"
            style={{ animationDelay: `${i * 100}ms` }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} className={column.className || ""}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-5 py-12 text-center text-slate-400"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr
                key={keyExtractor(item)}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 30}ms` }}
              >
                {columns.map((column) => (
                  <td key={column.key} className={column.className || ""}>
                    {column.render
                      ? column.render(item)
                      : ((item as Record<string, unknown>)[
                          column.key
                        ] as ReactNode)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
