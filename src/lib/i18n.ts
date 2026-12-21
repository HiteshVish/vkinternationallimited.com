export type SiteLocale = "en-HK" | "zh-HK";

export function localizedPath(path: string, locale: SiteLocale) {
  const unprefixedPath = path.replace(/^\/zh-hk(?=\/|$)/, "") || "/";
  if (locale === "en-HK") return unprefixedPath;
  return unprefixedPath === "/" ? "/zh-hk" : `/zh-hk${unprefixedPath}`;
}
