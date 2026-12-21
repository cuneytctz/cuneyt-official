
export const siteUrl = "https://www.cuneyttanriverdi.com";

export const languagePaths = {
  tr: "",
  ru: "/ru",
  kz: "/kk",
  en: "/en",
} as const;

export type SiteLanguage = keyof typeof languagePaths;

export const htmlLanguages = {
  tr: "tr",
  ru: "ru",
  kz: "kk",
  en: "en",
} as const;

export function localizedPath(
  language: SiteLanguage,
  path = "/"
): string {
  const prefix = languagePaths[language];

  if (path === "/") {
    return prefix || "/";
  }

  return `${prefix}${path}`;
}

export function languageAlternates(path = "/") {
  return {
    tr: `${siteUrl}${localizedPath("tr", path)}`,
    ru: `${siteUrl}${localizedPath("ru", path)}`,
    kk: `${siteUrl}${localizedPath("kz", path)}`,
    en: `${siteUrl}${localizedPath("en", path)}`,
    "x-default": `${siteUrl}${localizedPath("tr", path)}`,
  };
}
