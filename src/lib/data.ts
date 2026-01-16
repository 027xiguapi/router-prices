import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ModelRates {
  input: number;
  output: number;
}

// Mock Data based on the user's image
export interface PriceData {
  name: string;
  monthlyPrice?: number; // CNY per month
  minDeposit?: number; // CNY
  isOfficial?: boolean;
  isUnstable?: boolean;
  prices: {
    [key: string]: ModelRates; // Dynamic keys for any model ID
  }
}

// Helper to generate mock rates for new models based on base multiplier
const createRates = (baseInput: number, baseOutput: number) => ({
  "general": { input: baseInput, output: baseOutput },
  "claude-code": { input: baseInput * 2, output: baseOutput * 3 },
  "codex": { input: baseInput * 5, output: baseOutput * 5 },
  "gemini": { input: baseInput * 1.5, output: baseOutput * 1.5 },
  
  // Claude 4.5 Series
  "claude-sonnet-4-5": { input: baseInput * 3, output: baseOutput * 10 },
  "claude-sonnet-4-5-20250929": { input: baseInput * 3, output: baseOutput * 10 },
  "claude-sonnet-4-5-20250929-thinking": { input: baseInput * 3, output: baseOutput * 10 },
  
  "claude-haiku-4-5": { input: baseInput * 0.5, output: baseOutput * 1 },
  "claude-haiku-4-5-20251001": { input: baseInput * 0.5, output: baseOutput * 1 },
  "claude-haiku-4-5-20251001-thinking": { input: baseInput * 0.5, output: baseOutput * 1 },
  
  "claude-opus-4-5": { input: baseInput * 10, output: baseOutput * 30 },
  "claude-opus-4-5-20251101": { input: baseInput * 10, output: baseOutput * 30 },
  "claude-opus-4-5-20251101-thinking": { input: baseInput * 10, output: baseOutput * 30 },
});

export const providers: PriceData[] = [
  { name: "DuckCoding", monthlyPrice: 29, minDeposit: 10, prices: createRates(1, 2) },
  { name: "IKunCode", monthlyPrice: 35, minDeposit: 10, prices: createRates(1.5, 3) },
  { name: "HongMaCC", monthlyPrice: 49, minDeposit: 20, prices: createRates(2, 4) },
  { name: "Privnode", monthlyPrice: 45, minDeposit: 20, prices: createRates(2, 4) },
  { name: "EasyChat", monthlyPrice: 40, minDeposit: 15, prices: createRates(2, 4) },
  { name: "Packy", monthlyPrice: 55, minDeposit: 30, prices: createRates(2.5, 5) },
  { name: "UUcode", monthlyPrice: 50, minDeposit: 25, prices: createRates(2.5, 5) },
  { name: "Cubence", monthlyPrice: 52, minDeposit: 20, prices: createRates(2.5, 5) },
  { name: "Right Code", monthlyPrice: 58, minDeposit: 50, prices: createRates(2.5, 5) },
  { name: "云雾", monthlyPrice: 60, minDeposit: 50, prices: createRates(3, 6) },
  { name: "柏拉图", monthlyPrice: 65, minDeposit: 50, prices: createRates(3.5, 7) },
  { name: "V-API", monthlyPrice: 70, minDeposit: 100, prices: createRates(4, 8) },
  { name: "钱多多", monthlyPrice: 88, minDeposit: 100, prices: createRates(5, 10) },
  { name: "AICodeMirror", monthlyPrice: 99, minDeposit: 100, prices: createRates(6, 12) },
  { name: "BEST AI", monthlyPrice: 120, minDeposit: 200, prices: createRates(7, 14) },
  { name: "CCfly", monthlyPrice: 19, minDeposit: 5, isUnstable: true, prices: createRates(1, 2) },
  { name: "官方", monthlyPrice: 145, minDeposit: 0, isOfficial: true, prices: createRates(10, 30) },
];
