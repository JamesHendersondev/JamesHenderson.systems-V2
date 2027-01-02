export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

const THEME_COLOR_LIGHT = "#f6f6f4";
const THEME_COLOR_DARK = "#080c14";

export const THEME_INIT_SCRIPT =
  "(()=>{try{const p=location.pathname;if(p==='/'||p==='/de'||p==='/de/'){document.documentElement.dataset.introLocking='1';setTimeout(()=>{delete document.documentElement.dataset.introLocking;},3000);}const q=new URLSearchParams(location.search).get('theme');const s=q==='dark'||q==='light'?q:localStorage.getItem('theme');const d=s==='dark'||s==='light'?s:'light';document.documentElement.dataset.theme=d;const m=document.querySelector('meta[name=\"theme-color\"]');if(m){m.setAttribute('content',d==='dark'?'#080c14':'#f6f6f4');}}catch{document.documentElement.dataset.theme='light';}})();";

export const readDocumentTheme = (): ThemeMode => {
  if (typeof document === "undefined") {
    return "light";
  }
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
};

const syncThemeColorMeta = (theme: ThemeMode): void => {
  if (typeof document === "undefined") {
    return;
  }
  const color = theme === "dark" ? THEME_COLOR_DARK : THEME_COLOR_LIGHT;
  const metas = document.querySelectorAll('meta[name="theme-color"]');
  if (metas.length === 0) {
    const meta = document.createElement("meta");
    meta.setAttribute("name", "theme-color");
    meta.setAttribute("content", color);
    document.head.appendChild(meta);
    return;
  }
  for (const meta of metas) {
    meta.removeAttribute("media");
    meta.setAttribute("content", color);
  }
};

export const applyDocumentTheme = (theme: ThemeMode): void => {
  if (typeof document === "undefined") {
    return;
  }
  document.documentElement.dataset.theme = theme;
  syncThemeColorMeta(theme);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage may be blocked in restricted browsing contexts; DOM attribute still applies.
  }
};
