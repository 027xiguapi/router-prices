import { useState, useMemo } from "react";
import { TokenPriceChart, type ChartMode, type ChartDataPoint } from "@/components/TokenPriceChart";
import { providers } from "@/lib/data";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Home() {
  const { t } = useLanguage();
  
  // State for filters
  const [selectedModel, setSelectedModel] = useState<string>("claude-opus-4-5-20251101");
  const [priceMode, setPriceMode] = useState<ChartMode>("volume");
  const [hideUnstable, setHideUnstable] = useState(false);

  // Define model groups to match user image
  const modelGroups = [
    {
      label: "claude-sonnet-4-5",
      items: [
        "claude-sonnet-4-5",
        "claude-sonnet-4-5-20250929",
        "claude-sonnet-4-5-20250929-thinking"
      ]
    },
    {
      label: "claude-haiku-4-5",
      items: [
        "claude-haiku-4-5-20251001",
        "claude-haiku-4-5-20251001-thinking"
      ]
    },
    {
      label: "claude-opus-4-5",
      items: [
        "claude-opus-4-5-20251101",
        "claude-opus-4-5-20251101-thinking"
      ]
    },
    {
      label: "Other Models",
      items: [
        "claude-code",
        "general",
        "codex",
        "gemini"
      ]
    }
  ];

  // Filter logic
  const filteredData = useMemo(() => {
    // 1. Filter by Unstable
    let data = [...providers];
    if (hideUnstable) {
      data = data.filter((p) => !p.isUnstable);
    }

    // 2. Transform to ChartDataPoint
    const chartData: ChartDataPoint[] = data.map(p => {
        // Get rates for selected model, fallback to general if missing
        const rates = p.prices[selectedModel] || p.prices["general"]; 
        return {
            name: p.name,
            monthlyPrice: p.monthlyPrice,
            minDeposit: p.minDeposit,
            isOfficial: p.isOfficial,
            isUnstable: p.isUnstable,
            input: rates?.input || 0,
            output: rates?.output || 0
        };
    });

    // 3. Sort logic based on mode
    chartData.sort((a, b) => {
      // Always keep Official at bottom
      if (a.isOfficial) return 1;
      if (b.isOfficial) return -1;
      
      if (priceMode === "volume" || priceMode === "all") {
        // Sort by Input price ascending
        return a.input - b.input;
      } else if (priceMode === "monthly") {
        // Sort by Monthly price ascending
        const pa = a.monthlyPrice ?? Infinity;
        const pb = b.monthlyPrice ?? Infinity;
        return pa - pb;
      } else if (priceMode === "deposit") {
        // Sort by Deposit ascending
        const pa = a.minDeposit ?? Infinity;
        const pb = b.minDeposit ?? Infinity;
        return pa - pb;
      }
      return 0;
    });

    return chartData;
  }, [hideUnstable, priceMode, selectedModel]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 py-8 md:px-8 md:py-12 space-y-6">
        
        {/* Header */}
        <header className="flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{t("title")}</h1>
          <LanguageSwitcher />
        </header>

        {/* Filter Bar */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 bg-card/80 backdrop-blur-sm p-4 rounded-xl border shadow-sm">
          
          {/* Model Selector */}
          <Select value={selectedModel} onValueChange={setSelectedModel}>
            <SelectTrigger className="w-full lg:w-[260px]">
              <SelectValue placeholder={t("filters.select_model_placeholder")} />
            </SelectTrigger>
            <SelectContent>
              {modelGroups.map((group) => (
                <SelectGroup key={group.label}>
                  <SelectLabel className="text-muted-foreground font-medium text-xs uppercase tracking-wider px-2 py-1.5">
                    {group.label}
                  </SelectLabel>
                  {group.items.map((item) => (
                    <SelectItem key={item} value={item} className="cursor-pointer">
                      {item}
                    </SelectItem>
                  ))}
                </SelectGroup>
              ))}
            </SelectContent>
          </Select>

          <div className="hidden lg:block h-8 w-px bg-border" />

          {/* Price Mode Toggle */}
          <div className="flex items-center bg-muted/60 p-1 rounded-lg w-full lg:w-auto overflow-x-auto">
            {(["all", "volume", "monthly", "deposit"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setPriceMode(mode)}
                className={cn(
                  "flex-1 lg:flex-none px-4 py-2 text-sm font-medium rounded-md transition-all whitespace-nowrap",
                  priceMode === mode 
                    ? "bg-background text-foreground shadow-sm" 
                    : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                )}
              >
                {t(`filters.price_${mode}`)}
              </button>
            ))}
          </div>

          <div className="hidden lg:block h-8 w-px bg-border" />

          {/* Unstable Filter */}
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <Checkbox 
              id="unstable" 
              checked={hideUnstable}
              onCheckedChange={(checked) => setHideUnstable(checked as boolean)}
            />
            <span className="text-sm text-muted-foreground whitespace-nowrap">
              {t("filters.filter_unstable")}
            </span>
          </label>
        </div>

        {/* Chart Section */}
        <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
          <TokenPriceChart 
            data={filteredData} 
            mode={priceMode}
            texts={{
              title: t("chart.title", { model: selectedModel }),
              legendInput: t("chart.legend_input"),
              legendOutput: t("chart.legend_output"),
              legendMonthly: t("chart.legend_monthly"),
              legendDeposit: t("chart.legend_deposit"),
              tooltipInput: t("chart.tooltip_input"),
              tooltipOutput: t("chart.tooltip_output"),
              tooltipMonthly: t("chart.tooltip_monthly"),
              tooltipDeposit: t("chart.tooltip_deposit"),
              official: t("providers.official"),
            }}
          />
        </div>

        {/* Footer */}
        <footer className="text-center text-sm text-muted-foreground pt-8 pb-4 space-y-1">
          <p>{t("footer.disclaimer")}</p>
          <p className="text-xs opacity-70">{t("footer.last_updated")} {new Date().toLocaleDateString()}</p>
        </footer>

      </div>
    </div>
  );
}
