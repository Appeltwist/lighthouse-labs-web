"use client";

import { usePathname, useSearchParams } from "next/navigation";

import { localizePath, stripLocalePrefix } from "@/lib/locale-path";


type LocaleSwitchProps = {
  currentLocale: string;
  locales: string[];
};


export function LocaleSwitch({
  currentLocale,
  locales,
}: LocaleSwitchProps) {
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const basePath = stripLocalePrefix(pathname) || "/";
  const currentLanguage = currentLocale.toLowerCase().startsWith("fr") ? "fr" : "en";
  const supportedLocales = Array.from(new Set(locales))
    .map((locale) => (locale.toLowerCase().startsWith("fr") ? "fr" : "en"))
    .filter((locale, index, items) => items.indexOf(locale) === index);

  if (supportedLocales.length < 2) {
    return null;
  }

  const search = searchParams?.toString();

  return (
    <div aria-label="Language switcher" className="locale-switch">
      {supportedLocales.map((locale) => {
        const href = `${localizePath(locale, basePath)}${search ? `?${search}` : ""}`;
        const isActive = locale === currentLanguage;

        return (
          <a
            aria-current={isActive ? "page" : undefined}
            className={`locale-switch__link${isActive ? " is-active" : ""}`}
            href={href}
            hrefLang={locale}
            key={locale}
            lang={locale}
          >
            {locale.toUpperCase()}
          </a>
        );
      })}
    </div>
  );
}
