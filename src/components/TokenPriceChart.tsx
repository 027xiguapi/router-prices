import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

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

interface TokenPriceChartProps {
  data: ChartDataPoint[];
  texts: ChartTexts;
  mode: ChartMode;
}

export function TokenPriceChart({ data, texts, mode }: TokenPriceChartProps) {
  
  const showVolume = mode === "volume" || mode === "all";
  const showMonthly = mode === "monthly" || mode === "all";
  const showDeposit = mode === "deposit" || mode === "all";

  return (
    <div className="w-full h-[800px] bg-card rounded-xl border p-6 shadow-sm">
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold text-foreground">
          {texts.title}
        </h2>
        <div className="flex flex-wrap justify-center gap-6 mt-2 text-sm text-muted-foreground">
          {showVolume && (
            <>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-[#60a5fa] rounded-sm"></span>
                <span>{texts.legendInput}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-[#4ade80] rounded-sm"></span>
                <span>{texts.legendOutput}</span>
              </div>
            </>
          )}
          {showMonthly && (
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-[#a78bfa] rounded-sm"></span>
              <span>{texts.legendMonthly}</span>
            </div>
          )}
          {showDeposit && (
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-[#f472b6] rounded-sm"></span>
              <span>{texts.legendDeposit}</span>
            </div>
          )}
        </div>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          layout="vertical"
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 100, // Space for Y-axis labels
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
          <XAxis 
            type="number" 
            tickFormatter={(value) => `¥${value}`}
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
          />
          <YAxis
            dataKey="name"
            type="category"
            width={90}
            tick={({ x, y, payload }) => {
                // Custom tick to translate "官方"
                const name = payload.value;
                const displayName = name === "官方" ? texts.official : name;
                return (
                    <text x={x} y={y} dy={4} textAnchor="end" fill="hsl(var(--foreground))" fontSize={12}>
                        {displayName}
                    </text>
                );
            }}
            interval={0}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--popover))",
              borderColor: "hsl(var(--border))",
              borderRadius: "var(--radius)",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
            }}
            cursor={{ fill: "hsl(var(--muted)/0.5)" }}
            formatter={(value: number, name: string) => {
                let label = name;
                if (name === "input") label = texts.tooltipInput;
                if (name === "output") label = texts.tooltipOutput;
                if (name === "monthlyPrice") label = texts.tooltipMonthly;
                if (name === "minDeposit") label = texts.tooltipDeposit;
                return [`¥${value}`, label];
            }}
          />
          
          {showVolume && (
            <Bar dataKey="input" name="input" barSize={12} radius={[0, 4, 4, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-input-${index}`}
                  fill={entry.isOfficial ? "#f97316" : "#3b82f6"} // Orange for official, Blue for others
                  opacity={entry.isUnstable ? 0.3 : 1}
                />
              ))}
            </Bar>
          )}
          {showVolume && (
            <Bar dataKey="output" name="output" barSize={12} radius={[0, 4, 4, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-output-${index}`}
                  fill={entry.isOfficial ? "#ea580c" : "#22c55e"} // Dark Orange for official, Green for others
                  opacity={entry.isUnstable ? 0.3 : 1}
                />
              ))}
            </Bar>
          )}

          {showMonthly && (
             <Bar dataKey="monthlyPrice" name="monthlyPrice" barSize={12} radius={[0, 4, 4, 0]}>
               {data.map((entry, index) => (
                <Cell
                  key={`cell-monthly-${index}`}
                  fill={entry.isOfficial ? "#db2777" : "#a78bfa"} // Pink for official, Purple for others
                  opacity={entry.isUnstable ? 0.3 : 1}
                />
              ))}
            </Bar>
          )}

          {showDeposit && (
             <Bar dataKey="minDeposit" name="minDeposit" barSize={12} radius={[0, 4, 4, 0]}>
               {data.map((entry, index) => (
                <Cell
                  key={`cell-deposit-${index}`}
                  fill={entry.isOfficial ? "#9333ea" : "#f472b6"} // Purple for official, Pink for others
                  opacity={entry.isUnstable ? 0.3 : 1}
                />
              ))}
            </Bar>
          )}

        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
