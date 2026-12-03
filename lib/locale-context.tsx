"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { translations, type Locale, type Translations } from "./translations";

// The saved choice lives in localStorage. Reading it as an external store keeps the server
// render and the first client render on "nl", then switches to the saved locale.
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

const getSavedLocale = (): Locale => (localStorage.getItem("locale") === "en" ? "en" : "nl");
const getServerLocale = (): Locale => "nl";

function setLocale(l: Locale) {
  localStorage.setItem("locale", l);
  listeners.forEach((notify) => notify());
}

type LocaleContextValue = {
  locale: Locale;
  t: Translations;
  setLocale: (l: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue>({
  locale: "nl",
  t: translations.nl,
  setLocale: () => {},
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSavedLocale, getServerLocale);

  // Keep <html lang> in sync for screen readers and translation tools.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LocaleContext.Provider value={{ locale, t: translations[locale], setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export const useLocale = () => useContext(LocaleContext);