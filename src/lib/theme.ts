export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

export const THEME_INIT_SCRIPT =
  "(()=>{try{const q=new URLSearchParams(location.search).get('theme');const s=q==='dark'||q==='light'?q:localStorage.getItem('theme');const d=s==='dark'||s==='light'?s:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=d;}catch{document.documentElement.dataset.theme='light';}})();";

export const readDocumentTheme = (): ThemeMode => {
  if (typeof document === "undefined") {
    return "light";
  }
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
};

export const applyDocumentTheme = (theme: ThemeMode): void => {
  if (typeof document === "undefined") {
    return;
  }
  document.documentElement.dataset.theme = theme;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage may be blocked in restricted browsing contexts; DOM attribute still applies.
  }
};
