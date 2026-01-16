"use client";

import { useState, useMemo } from "react";
import { ChevronDown, ChevronUp, ChevronsUpDown, Filter, X } from "lucide-react";
import type { ChartDataPoint } from "./TokenPriceChart";

interface PriceTableProps {
  data: ChartDataPoint[];
  texts: {
    provider: string;
    inputPrice: string;
    outputPrice: string;
    monthlyPrice: string;
    minDeposit: string;
    official: string;
  };
}

type SortKey = "name" | "input" | "output" | "monthlyPrice" | "minDeposit";
type SortDirection = "asc" | "desc" | null;

interface ColumnConfig {
  key: SortKey;
  label: string;
  align: "left" | "right";
}

export function PriceTable({ data, texts }: PriceTableProps) {
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [showFilterRow, setShowFilterRow] = useState(false);
  const [columns, setColumns] = useState<ColumnConfig[]>([
    { key: "name", label: texts.provider, align: "left" },
    { key: "input", label: texts.inputPrice, align: "right" },
    { key: "output", label: texts.outputPrice, align: "right" },
    { key: "monthlyPrice", label: texts.monthlyPrice, align: "right" },
    { key: "minDeposit", label: texts.minDeposit, align: "right" },
  ]);
  const [draggedColumn, setDraggedColumn] = useState<number | null>(null);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      if (sortDirection === "asc") {
        setSortDirection("desc");
      } else if (sortDirection === "desc") {
        setSortKey(null);
        setSortDirection(null);
      } else {
        setSortDirection("asc");
      }
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => {
      if (value === "") {
        const { [key]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [key]: value };
    });
  };

  const clearFilter = (key: string) => {
    setFilters((prev) => {
      const { [key]: _, ...rest } = prev;
      return rest;
    });
  };

  const handleDragStart = (index: number) => {
    setDraggedColumn(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedColumn === null || draggedColumn === index) return;

    const newColumns = [...columns];
    const draggedItem = newColumns[draggedColumn];
    newColumns.splice(draggedColumn, 1);
    newColumns.splice(index, 0, draggedItem);
    
    setColumns(newColumns);
    setDraggedColumn(index);
  };

  const handleDragEnd = () => {
    setDraggedColumn(null);
  };

  const filteredAndSortedData = useMemo(() => {
    let result = [...data];

    // Apply filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        result = result.filter((item) => {
          const itemValue = item[key as keyof ChartDataPoint];
          if (itemValue === undefined || itemValue === null) return false;
          return String(itemValue).toLowerCase().includes(value.toLowerCase());
        });
      }
    });

    // Apply sorting
    if (sortKey && sortDirection) {
      result.sort((a, b) => {
        const aVal = a[sortKey];
        const bVal = b[sortKey];

        if (aVal === undefined || aVal === null) return 1;
        if (bVal === undefined || bVal === null) return -1;

        if (typeof aVal === "number" && typeof bVal === "number") {
          return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
        }

        const aStr = String(aVal).toLowerCase();
        const bStr = String(bVal).toLowerCase();
        return sortDirection === "asc" 
          ? aStr.localeCompare(bStr) 
          : bStr.localeCompare(aStr);
      });
    }

    return result;
  }, [data, filters, sortKey, sortDirection]);

  const getSortIcon = (key: SortKey) => {
    if (sortKey !== key) {
      return <ChevronsUpDown className="h-4 w-4 text-gray-400" />;
    }
    if (sortDirection === "asc") {
      return <ChevronUp className="h-4 w-4 text-blue-600" />;
    }
    return <ChevronDown className="h-4 w-4 text-blue-600" />;
  };

  const getCellValue = (item: ChartDataPoint, key: SortKey) => {
    if (key === "name") {
      return item.name === "Official" ? texts.official : item.name;
    }
    const value = item[key];
    if (value === undefined || value === null) return "-";
    if (typeof value === "number") return `¥${value.toFixed(2)}`;
    return value;
  };

  return (
    <div className="w-full bg-white rounded-lg border shadow-sm overflow-hidden mt-10">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-50 border-b">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilterRow(!showFilterRow)}
            className={`flex items-center gap-1 px-3 py-1.5 text-sm rounded transition-colors ${
              showFilterRow ? "bg-blue-100 text-blue-700" : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Filter className="h-4 w-4" />
            Filter
          </button>
          {Object.keys(filters).length > 0 && (
            <span className="text-xs text-gray-500">
              {Object.keys(filters).length} filter(s) active
            </span>
          )}
        </div>
        <div className="text-xs text-gray-500">
          {filteredAndSortedData.length} / {data.length} rows
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b sticky top-0">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={column.key}
                  draggable
                  onDragStart={() => handleDragStart(index)}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDragEnd={handleDragEnd}
                  className={`px-4 py-3 font-medium text-gray-700 cursor-move select-none ${
                    column.align === "right" ? "text-right" : "text-left"
                  } ${draggedColumn === index ? "opacity-50" : ""}`}
                >
                  <div className={`flex items-center gap-2 ${column.align === "right" ? "justify-end" : ""}`}>
                    <button
                      onClick={() => handleSort(column.key)}
                      className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                    >
                      {column.label}
                      {getSortIcon(column.key)}
                    </button>
                  </div>
                </th>
              ))}
            </tr>
            {showFilterRow && (
              <tr className="bg-white border-b">
                {columns.map((column) => (
                  <th key={`filter-${column.key}`} className="px-4 py-2">
                    <div className="relative">
                      <input
                        type="text"
                        value={filters[column.key] || ""}
                        onChange={(e) => handleFilterChange(column.key, e.target.value)}
                        placeholder="Filter..."
                        className="w-full px-2 py-1 text-xs border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                      {filters[column.key] && (
                        <button
                          onClick={() => clearFilter(column.key)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            )}
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredAndSortedData.map((item, index) => (
              <tr 
                key={index} 
                className={`hover:bg-blue-50 transition-colors ${
                  item.isOfficial ? "bg-orange-50" : item.isUnstable ? "opacity-50" : ""
                }`}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`px-4 py-3 ${
                      column.key === "name" ? "font-medium text-gray-900" : "text-gray-700"
                    } ${column.align === "right" ? "text-right" : "text-left"}`}
                  >
                    {column.key === "name" ? (
                      <div className="flex items-center gap-2">
                        {getCellValue(item, column.key)}
                        {item.isOfficial && (
                          <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded">
                            {texts.official}
                          </span>
                        )}
                        {item.isUnstable && (
                          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                            Unstable
                          </span>
                        )}
                      </div>
                    ) : (
                      getCellValue(item, column.key)
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
