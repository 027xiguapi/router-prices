"use client";

import { useState, useMemo } from "react";
import { TokenPriceChart, type ChartMode, type ChartDataPoint, type StackMode } from "@/components/TokenPriceChart";
import { PriceTable } from "@/components/PriceTable";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { providers } from "@/lib/data";
import { getTranslation, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const modelGroups = [
  { label: "claude-sonnet-4-5", items: ["claude-sonnet-4-5", "claude-sonnet-4-5-20250929", "claude-sonnet-4-5-20250929-thinking"] },
  { label: "claude-haiku-4-5", items: ["claude-haiku-4-5-20251001", "claude-haiku-4-5-20251001-thinking"] },
  { label: "claude-opus-4-5", items: ["claude-opus-4-5-20251101", "claude-opus-4-5-20251101-thinking"] },
  { label: "Other Models", items: ["claude-code", "general", "codex", "gemini"] },
];

export default function Home() {
  const [locale, setLocale] = useState<Locale>("en");
  const [selectedModel, setSelectedModel] = useState("claude-opus-4-5-20251101");
  const [priceMode, setPriceMode] = useState<ChartMode>("volume");
  const [stackMode, setStackMode] = useState<StackMode>("grouped");
  const [hideUnstable, setHideUnstable] = useState(false);

  const t = getTranslation(locale);

  const filteredData = useMemo(() => {
    let data = hideUnstable ? providers.filter((p) => !p.isUnstable) : [...providers];

    const chartData: ChartDataPoint[] = data.map((p) => {
      const rates = p.prices[selectedModel] || p.prices["general"];
      return {
        name: p.name,
        monthlyPrice: p.monthlyPrice,
        minDeposit: p.minDeposit,
        isOfficial: p.isOfficial,
        isUnstable: p.isUnstable,
        input: rates?.input || 0,
        output: rates?.output || 0,
      };
    });

    chartData.sort((a, b) => {
      if (a.isOfficial) return 1;
      if (b.isOfficial) return -1;
      if (priceMode === "volume" || priceMode === "all") return a.input - b.input;
      if (priceMode === "monthly") return (a.monthlyPrice ?? Infinity) - (b.monthlyPrice ?? Infinity);
      if (priceMode === "deposit") return (a.minDeposit ?? Infinity) - (b.minDeposit ?? Infinity);
      return 0;
    });

    return chartData;
  }, [hideUnstable, priceMode, selectedModel]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <header className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold text-gray-800">{t("title")}</h1>
          <LanguageSwitcher onLanguageChange={setLocale} />
        </header>

        <div className="flex flex-wrap items-center gap-3 mb-4 bg-white p-3 rounded-lg border shadow-sm">
          <Select value={selectedModel} onValueChange={setSelectedModel}>
            <SelectTrigger className="w-[240px] h-9 text-sm">
              <SelectValue placeholder={t("filters.select_model_placeholder")} />
            </SelectTrigger>
            <SelectContent>
              {modelGroups.map((group) => (
                <SelectGroup key={group.label}>
                  <SelectLabel className="text-xs text-gray-500 uppercase">{group.label}</SelectLabel>
                  {group.items.map((item) => (
                    <SelectItem key={item} value={item} className="text-sm">{item}</SelectItem>
                  ))}
                </SelectGroup>
              ))}
            </SelectContent>
          </Select>

          <div className="h-6 w-px bg-gray-200" />

          <div className="flex items-center bg-gray-100 p-0.5 rounded">
            {(["all", "volume", "monthly", "deposit"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setPriceMode(mode)}
                className={cn(
                  "px-3 py-1.5 text-sm rounded transition-all",
                  priceMode === mode
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                )}
              >
                {t(`filters.price_${mode}`)}
              </button>
            ))}
          </div>

          <div className="h-6 w-px bg-gray-200" />

          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox checked={hideUnstable} onCheckedChange={(c) => setHideUnstable(c as boolean)} />
            <span className="text-sm text-gray-600">{t("filters.filter_unstable")}</span>
          </label>

          {(priceMode === "volume" || priceMode === "all") && (
            <>
              <div className="h-6 w-px bg-gray-200" />
              <div className="flex items-center bg-gray-100 p-0.5 rounded">
                <button
                  onClick={() => setStackMode("grouped")}
                  className={cn(
                    "px-3 py-1.5 text-sm rounded transition-all",
                    stackMode === "grouped" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
                  )}
                >
                  {t("filters.grouped")}
                </button>
                <button
                  onClick={() => setStackMode("stacked")}
                  className={cn(
                    "px-3 py-1.5 text-sm rounded transition-all",
                    stackMode === "stacked" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
                  )}
                >
                  {t("filters.stacked")}
                </button>
              </div>
            </>
          )}
        </div>

        <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
          <TokenPriceChart
            data={filteredData}
            mode={priceMode}
            stackMode={stackMode}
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

        <PriceTable
          data={filteredData}
          texts={{
            provider: t("table.provider"),
            inputPrice: t("table.inputPrice"),
            outputPrice: t("table.outputPrice"),
            monthlyPrice: t("table.monthlyPrice"),
            minDeposit: t("table.minDeposit"),
            official: t("providers.official"),
          }}
        />

        <footer className="text-center text-xs text-gray-500 mt-6">
          <p>{t("footer.disclaimer")}</p>
          <p className="mt-1">{t("footer.last_updated")} {new Date().toLocaleDateString()}</p>
        </footer>
      </div>
    </div>
  );
}
