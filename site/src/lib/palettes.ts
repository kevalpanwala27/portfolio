import { paletteData } from "./palettes.generated";

/**
 * The site's base colour comes in ten versions. Every colour of the base family is a CSS variable
 * (`--kv-primary`, `--kv-ink` and so on); the accent colours (yellow, coral, mint and the rest) never change.
 *
 * A short script in <head> picks one before the first paint:
 * - a fresh open or a reload gets a random colour, never the one shown last time;
 * - moving between pages of the site, or going back and forward, keeps the colour;
 * - `?colour=navy` in the address shows one colour on purpose;
 * - `localStorage["kv-colour-pin"]` holds one colour for this browser (the tests use it).
 * With JavaScript off the page uses the first palette.
 */
export const palettes = paletteData;
export const paletteNames: string[] = palettes.map((palette) => palette.name);
export const defaultPalette = palettes[0];

function declarations(vars: Record<string, string>): string {
  return Object.entries(vars).map(([key, value]) => `--kv-${key}:${value}`).join(";");
}

/** `:root` holds the default palette; `html[data-kv-colour="..."]` holds each of the others. */
export const paletteCss: string = [
  `:root{${declarations(defaultPalette.vars)}}`,
  ...palettes.slice(1).map((palette) => `html[data-kv-colour="${palette.name}"]{${declarations(palette.vars)}}`),
].join("");

/**
 * The footer names the colour of this visit. All ten names are in the markup; these rules show the one that
 * matches. With JavaScript off there is no attribute: the first name shows and the "reload" hint does not.
 */
export const paletteLabelCss: string = [
  ".kv-colour-name{display:none}",
  `${[`html:not([data-kv-colour]) .kv-colour-name[data-colour="${defaultPalette.name}"]`, ...palettes.map((palette) => `html[data-kv-colour="${palette.name}"] .kv-colour-name[data-colour="${palette.name}"]`)].join(",")}{display:inline}`,
  "html:not([data-kv-colour]) .kv-colour-hint{display:none}",
].join("");

const themeColours = JSON.stringify(Object.fromEntries(palettes.map((palette) => [palette.name, palette.vars.primary])));

/** Runs in <head>, before anything is drawn, so the page never flashes the default colour first. */
export const paletteScript: string = `(function(){var c=${themeColours},n=Object.keys(c),k,s=function(v){return n.indexOf(v)>=0};
try{var q=new URLSearchParams(location.search).get("colour"),p=localStorage.getItem("kv-colour-pin"),h=sessionStorage.getItem("kv-colour"),e=performance.getEntriesByType("navigation")[0],t=e?e.type:"navigate",i=document.referrer.indexOf(location.origin+"/")===0;
if(s(q))k=q;else if(s(p))k=p;else if(s(h)&&(t==="back_forward"||(t==="navigate"&&i)))k=h;
else{var l=localStorage.getItem("kv-colour-last"),o=n.filter(function(v){return v!==l});k=o[Math.floor(Math.random()*o.length)]}
sessionStorage.setItem("kv-colour",k);localStorage.setItem("kv-colour-last",k)}catch(x){k=k||n[Math.floor(Math.random()*n.length)]}
document.documentElement.setAttribute("data-kv-colour",k);
document.addEventListener("DOMContentLoaded",function(){var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",c[k])})})();`;
