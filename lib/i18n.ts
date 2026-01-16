import en from "./locales/en.json";
import zh from "./locales/zh.json";

export type Locale = "en" | "zh";

const translations: Record<Locale, typeof en> = { en, zh };

export function getTranslation(locale: Locale) {
  return (key: string, params?: Record<string, string>): string => {
    const keys = key.split(".");
    let value: unknown = translations[locale];

    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = (value as Record<string, unknown>)[k];
      } else {
        return key;
      }
    }

    if (typeof value !== "string") return key;

    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        value = (value as string).replace(`{{${k}}}`, v);
      });
    }

    return value as string;
  };
}
