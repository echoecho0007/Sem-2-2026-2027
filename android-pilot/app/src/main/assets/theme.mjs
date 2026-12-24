// Centralised system theme: follows the Android / browser appearance setting automatically.
// No in-app selector. The initial value is applied by the inline boot script in index.html
// (before any stylesheet paints) to avoid colour flashes; this module keeps it in sync.
export const THEME_COLORS={dark:{bg:'#060608',bar:'#060608'},light:{bg:'#FFFFFF',bar:'#FFFFFF'}};
export function currentTheme(){return document.documentElement.dataset.theme==='light'?'light':'dark'}
export function applyTheme(t){t=t==='light'?'light':'dark';const r=document.documentElement;if(r.dataset.theme===t)return t;
 const y=scrollY;r.dataset.theme=t;r.style.colorScheme=t;document.querySelector('meta[name=theme-color]')?.setAttribute('content',THEME_COLORS[t].bar);
 scrollTo(0,y);dispatchEvent(new CustomEvent('academic-theme',{detail:t}));return t}
export function installSystemTheme(){
 const mq=matchMedia('(prefers-color-scheme: light)');
 // Android pushes the system uiMode explicitly (WebView media queries can lag behind the app theme).
 window.__academicSystemTheme=t=>{window.__academicNativeTheme=t;applyTheme(t)};
 const sync=()=>{if(!window.__academicNativeTheme)applyTheme(mq.matches?'light':'dark')};
 mq.addEventListener?.('change',sync);sync();
 // Retire the old manual toggle value without deleting any other preference.
 for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(/:theme$/.test(k))localStorage.removeItem(k)}
}
