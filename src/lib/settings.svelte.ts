import type { Lang, Phrase } from '../../topics/types.ts';

type Theme = 'light' | 'dark';

const root = document.documentElement;

function remember(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage is blocked. The choice still applies until the page is closed.
  }
}

/** The starting values come from the inline script in index.html. */
class Settings {
  #lang = $state<Lang>(root.lang === 'pt' ? 'pt' : 'en');
  #theme = $state<Theme>(root.dataset.theme === 'dark' ? 'dark' : 'light');

  get lang(): Lang {
    return this.#lang;
  }
  set lang(value: Lang) {
    this.#lang = value;
    root.lang = value;
    remember('lang', value);
  }

  get theme(): Theme {
    return this.#theme;
  }
  set theme(value: Theme) {
    this.#theme = value;
    root.dataset.theme = value;
    remember('theme', value);
  }
}

export const settings = new Settings();

/** The text in the current language. */
export const t = (phrase: Phrase): string => phrase[settings.lang];
