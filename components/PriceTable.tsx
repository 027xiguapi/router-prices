"use client";

import { useEffect } from "react";
import { HotTable } from "@handsontable/react";
import Handsontable from "handsontable";
import { registerAllModules } from "handsontable/registry";
import "handsontable/dist/handsontable.full.min.css";
import type { ChartDataPoint } from "./TokenPriceChart";

// Register all Handsontable modules
registerAllModules();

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

export function PriceTable({ data, texts }: PriceTableProps) {

  const tableData = data.map((item) => [
    item.name === "Official" ? texts.official : item.name,
    item.input,
    item.output,
    item.monthlyPrice ?? null,
    item.minDeposit ?? null,
    item.isOfficial ? texts.official : "",
    item.isUnstable ? "Yes" : "No",
  ]);

  const columns: Handsontable.ColumnSettings[] = [
    { 
      data: 0, 
      type: "text",
      width: 150,
    },
    { 
      data: 1, 
      type: "numeric",
      numericFormat: { pattern: "¥0.00" },
      width: 150,
    },
    { 
      data: 2, 
      type: "numeric",
      numericFormat: { pattern: "¥0.00" },
      width: 150,
    },
    { 
      data: 3, 
      type: "numeric",
      numericFormat: { pattern: "¥0.00" },
      width: 150,
    },
    { 
      data: 4, 
      type: "numeric",
      numericFormat: { pattern: "¥0.00" },
      width: 150,
    },
    { 
      data: 5, 
      type: "text",
      width: 100,
    },
    { 
      data: 6, 
      type: "text",
      width: 100,
    },
  ];

  const settings: Handsontable.GridSettings = {
    data: tableData,
    columns,
    colHeaders: [
      texts.provider,
      texts.inputPrice,
      texts.outputPrice,
      texts.monthlyPrice,
      texts.minDeposit,
      "Status",
      "Unstable",
    ],
    rowHeaders: true,
    width: "100%",
    height: "auto",
    maxRows: data.length,
    licenseKey: "non-commercial-and-evaluation",
    stretchH: "all",
    autoWrapRow: true,
    autoWrapCol: true,
    manualColumnResize: true,
    manualRowResize: true,
    manualColumnMove: true,
    manualRowMove: true,
    filters: true,
    dropdownMenu: true,
    contextMenu: true,
    columnSorting: true,
    multiColumnSorting: true,
    className: "htCenter htMiddle",
    cells: function (row: number, col: number) {
      const cellProperties: Partial<Handsontable.CellProperties> = {};
      
      // Highlight official rows
      if (tableData[row] && tableData[row][5] === texts.official) {
        cellProperties.className = "official-row";
      }
      
      // Dim unstable rows
      if (tableData[row] && tableData[row][6] === "Yes") {
        cellProperties.className = (cellProperties.className || "") + " unstable-row";
      }
      
      return cellProperties;
    },
  };

  useEffect(() => {
    // Add custom styles
    const style = document.createElement("style");
    style.textContent = `
      .handsontable .official-row {
        background-color: #fff7ed !important;
      }
      .handsontable .unstable-row {
        opacity: 0.5 !important;
      }
      .handsontable td {
        border-color: #e5e7eb !important;
      }
      .handsontable th {
        background-color: #f9fafb !important;
        color: #374151 !important;
        font-weight: 500 !important;
        border-color: #e5e7eb !important;
      }
      .handsontable .htCore tbody tr:hover td {
        background-color: #eff6ff !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, [texts.official]);

  return (
    <div className="w-full bg-white rounded-lg border shadow-sm overflow-hidden p-4 mt-10">
      <HotTable settings={settings} />
    </div>
  );
}
