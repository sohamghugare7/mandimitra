export type Lang = "en" | "te" | "hi";

export const LANGUAGES: Lang[] = ["en", "te", "hi"];

export const LANGUAGE_LABELS: Record<Lang, string> = {
  en: "EN",
  te: "తెలుగు",
  hi: "हिन्दी",
};

export const LANGUAGE_NAMES: Record<Lang, string> = {
  en: "English",
  te: "తెలుగు",
  hi: "हिन्दी",
};

export const SPEECH_LOCALE: Record<Lang, string> = {
  en: "en-IN",
  te: "te-IN",
  hi: "hi-IN",
};

export function isLang(value: string | null | undefined): value is Lang {
  return value === "en" || value === "te" || value === "hi";
}
