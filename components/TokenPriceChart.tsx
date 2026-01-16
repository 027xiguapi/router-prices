"use client";

import { useRef, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  type ChartData,
  type ChartOptions,
  type LegendItem,
  type TooltipItem,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export interface ChartDataPoint {
  name: string;
  input: number;
  output: number;
  monthlyPrice?: number;
  minDeposit?: number;
  isOfficial?: boolean;
  isUnstable?: boolean;
}

interface ChartTexts {
  title: string;
  legendInput: string;
  legendOutput: string;
  legendMonthly: string;
  legendDeposit: string;
  tooltipInput: string;
  tooltipOutput: string;
  tooltipMonthly: string;
  tooltipDeposit: string;
  official: string;
}

export type ChartMode = "volume" | "monthly" | "deposit" | "all";
export type StackMode = "stacked" | "grouped";

interface TokenPriceChartProps {
  data: ChartDataPoint[];
  texts: ChartTexts;
  mode: ChartMode;
  stackMode: StackMode;
}

const COLORS = {
  input: "#007ec6",      // Blue
  output: "#97ca00",     // Green
  inputOfficial: "#fc60a8",  // Pink for official
  outputOfficial: "#fc60a8",
  monthly: "#44cc11",    // Bright green
  deposit: "#fc60a8",    // Pink
};

export function TokenPriceChart({ data, texts, mode, stackMode }: TokenPriceChartProps) {
  const chartRef = useRef<ChartJS<"bar">>(null);
  const [hiddenDatasets, setHiddenDatasets] = useState<Set<number>>(new Set());

  const showVolume = mode === "volume" || mode === "all";
  const showMonthly = mode === "monthly" || mode === "all";
  const showDeposit = mode === "deposit" || mode === "all";
  const isStacked = stackMode === "stacked";

  const labels = data.map((d) => (d.name === "Official" ? texts.official : d.name));

  const datasets: ChartData<"bar">["datasets"] = [];

  if (showVolume) {
    datasets.push({
      label: texts.legendInput,
      data: data.map((d) => d.input),
      backgroundColor: data.map((d) => 
        d.isOfficial ? COLORS.inputOfficial : d.isUnstable ? `${COLORS.input}66` : COLORS.input
      ),
      borderRadius: 2,
      stack: isStacked ? "volume" : undefined,
      hidden: hiddenDatasets.has(datasets.length),
    });
    datasets.push({
      label: texts.legendOutput,
      data: data.map((d) => d.output),
      backgroundColor: data.map((d) => 
        d.isOfficial ? COLORS.outputOfficial : d.isUnstable ? `${COLORS.output}66` : COLORS.output
      ),
      borderRadius: 2,
      stack: isStacked ? "volume" : undefined,
      hidden: hiddenDatasets.has(datasets.length),
    });
  }

  if (showMonthly) {
    datasets.push({
      label: texts.legendMonthly,
      data: data.map((d) => d.monthlyPrice ?? 0),
      backgroundColor: data.map((d) => 
        d.isOfficial ? COLORS.inputOfficial : d.isUnstable ? `${COLORS.monthly}66` : COLORS.monthly
      ),
      borderRadius: 2,
      hidden: hiddenDatasets.has(datasets.length),
    });
  }

  if (showDeposit) {
    datasets.push({
      label: texts.legendDeposit,
      data: data.map((d) => d.minDeposit ?? 0),
      backgroundColor: data.map((d) => 
        d.isOfficial ? COLORS.inputOfficial : d.isUnstable ? `${COLORS.deposit}66` : COLORS.deposit
      ),
      borderRadius: 2,
      hidden: hiddenDatasets.has(datasets.length),
    });
  }

  const chartData: ChartData<"bar"> = { labels, datasets };

  const colorMap: Record<string, string> = {
    [texts.legendInput]: COLORS.input,
    [texts.legendOutput]: COLORS.output,
    [texts.legendMonthly]: COLORS.monthly,
    [texts.legendDeposit]: COLORS.deposit,
  };

  const options: ChartOptions<"bar"> = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: texts.title,
        font: { size: 14, weight: "normal" },
        color: "#333",
        padding: { bottom: 10 },
      },
      legend: {
        position: "top",
        labels: {
          usePointStyle: true,
          pointStyle: "rect",
          padding: 20,
          font: { size: 12 },
          generateLabels: (chart: ChartJS<"bar">): LegendItem[] => {
            const original = ChartJS.defaults.plugins.legend.labels.generateLabels(chart);
            return original.map((label: LegendItem) => ({
              ...label,
              fontColor: colorMap[label.text || ""] || "#666",
              fillStyle: colorMap[label.text || ""] || label.fillStyle,
            }));
          },
        },
        onClick: (_e: unknown, legendItem: LegendItem, legend: { chart: ChartJS<"bar"> }) => {
          const index = legendItem.datasetIndex;
          if (index === undefined) return;
          
          const chart = legend.chart;
          const meta = chart.getDatasetMeta(index);
          meta.hidden = !meta.hidden;
          chart.update();
          
          setHiddenDatasets((prev) => {
            const next = new Set(prev);
            if (next.has(index)) {
              next.delete(index);
            } else {
              next.add(index);
            }
            return next;
          });
        },
      },
      tooltip: {
        backgroundColor: "rgba(50, 50, 50, 0.95)",
        titleColor: "#fff",
        bodyColor: "#fff",
        padding: 12,
        cornerRadius: 4,
        callbacks: {
          label: (context: TooltipItem<"bar">) => {
            return `${context.dataset.label}: ¥${Number(context.raw).toFixed(2)}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: { color: "#e5e5e5" },
        ticks: {
          callback: (value: string | number) => `¥${value}`,
          color: "#666",
          font: { size: 11 },
        },
      },
      y: {
        grid: { display: false },
        ticks: {
          color: "#333",
          font: { size: 11 },
        },
      },
    },
  };

  const chartHeight = Math.max(400, data.length * (isStacked ? 30 : 40) + 100);

  return (
    <div className="w-full bg-white p-6" style={{ height: chartHeight }}>
      <Bar ref={chartRef} data={chartData} options={options} />
    </div>
  );
}
