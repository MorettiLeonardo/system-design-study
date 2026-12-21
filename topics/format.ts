import type { Lang, Phrase, Unit } from './types.ts';

const LOCALE = { en: 'en-US', pt: 'pt-BR' };

function number(value: number, lang: Lang, digits = value < 10 ? 1 : 0): string {
  const compact = Math.abs(value) >= 10_000;
  return new Intl.NumberFormat(LOCALE[lang], {
    maximumFractionDigits: compact ? 1 : digits,
    notation: compact ? 'compact' : 'standard',
  }).format(value);
}

function scaled(value: number, lang: Lang, units: string[]): string {
  let index = 0;
  while (value >= 1000 && index < units.length - 1) {
    value /= 1000;
    index++;
  }
  return `${number(value, lang)} ${units[index]}`;
}

const FORMATS: Record<Unit, (value: number, lang: Lang) => string> = {
  count: (value, lang) => number(value, lang),
  rate: (value, lang) => `${number(value, lang)}/s`,
  ms: (value, lang) =>
    value >= 1000 ? `${number(value / 1000, lang, 1)} s` : `${number(value, lang)} ms`,
  seconds: (value, lang) => `${number(value, lang)} s`,
  percent: (value, lang) => `${number(value * 100, lang)}%`,
  bytes: (value, lang) => scaled(value, lang, ['B', 'KB', 'MB', 'GB', 'TB', 'PB']),
  bits: (value, lang) =>
    scaled(value, lang, ['bit/s', 'kbit/s', 'Mbit/s', 'Gbit/s', 'Tbit/s', 'Pbit/s']),
  days: (value, lang) => `${number(value, lang)} ${lang === 'pt' ? 'dias' : 'days'}`,
  x: (value, lang) => `${number(value, lang)}×`,
};

export const format = (value: number, unit: Unit, lang: Lang): string => FORMATS[unit](value, lang);

/** A number written the way each language writes it, for use inside a phrase. */
export const show = (value: number, unit: Unit = 'count'): Phrase => ({
  en: format(value, unit, 'en'),
  pt: format(value, unit, 'pt'),
});
