import { TIMEZONE } from "./config";

export type Lang = "pt" | "en";

const LOCALE: Record<Lang, string> = { pt: "pt-BR", en: "en-GB" };

export function formatTime(iso: string | null | undefined, lang: Lang): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(LOCALE[lang], {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIMEZONE,
  }).format(date);
}

export function formatDateTime(iso: string | null | undefined, lang: Lang): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(LOCALE[lang], {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIMEZONE,
  }).format(date);
}

export function formatLongDate(iso: string | Date, lang: Lang): string {
  const date = typeof iso === "string" ? new Date(iso) : iso;
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(LOCALE[lang], {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: TIMEZONE,
  }).format(date);
}

export function formatWeekday(iso: string, lang: Lang, long = false): string {
  const date = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(LOCALE[lang], {
    weekday: long ? "long" : "short",
    timeZone: TIMEZONE,
  }).format(date);
}

export function formatDayMonth(iso: string, lang: Lang): string {
  const date = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(LOCALE[lang], {
    day: "2-digit",
    month: "2-digit",
    timeZone: TIMEZONE,
  }).format(date);
}

export function relativeAge(iso: string | null | undefined, lang: Lang): string {
  if (!iso) return lang === "pt" ? "sem registro" : "no record";
  const diff = Date.now() - new Date(iso).getTime();
  if (Number.isNaN(diff)) return "—";
  const minutes = Math.round(diff / 60000);
  if (minutes < 1) return lang === "pt" ? "agora" : "just now";
  if (minutes < 60) return lang === "pt" ? `há ${minutes} min` : `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return lang === "pt" ? `há ${hours} h` : `${hours} h ago`;
  const days = Math.round(hours / 24);
  return lang === "pt" ? `há ${days} d` : `${days} d ago`;
}

export function numberOrDash(
  value: number | null | undefined,
  digits = 0,
  suffix = "",
): string {
  if (value == null || Number.isNaN(value)) return "—";
  return `${value.toFixed(digits)}${suffix}`;
}

export function hourLabel(iso: string, lang: Lang): string {
  return formatTime(iso, lang);
}

export function localHourOfDay(iso: string): number {
  return Number(iso.slice(11, 13));
}
