const LOCALE_PREFIX_PATTERN = /^\/(fr|en)(?=\/|$)/;


export function localizePath(locale: string, path: string) {
  if (!path || !path.startsWith("/")) {
    return path;
  }

  const normalizedPath = stripLocalePrefix(path);
  const prefix = locale.toLowerCase().startsWith("fr") ? "/fr" : "/en";
  return normalizedPath === "/" ? prefix : `${prefix}${normalizedPath}`;
}


export function stripLocalePrefix(path: string) {
  if (!path || !path.startsWith("/")) {
    return path;
  }

  const strippedPath = path.replace(LOCALE_PREFIX_PATTERN, "");
  return strippedPath || "/";
}


export function isExternalHref(href: string) {
  return /^(https?:|mailto:|tel:)/.test(href);
}
