// Vaste CSS voor de stijl Fietsen en sport (layout 'sport': kop, kaart, productpagina, categoriekop, footer, de secties
// sport_hero en sport_fab, en de gewone secties voordelen, vragen en nieuwsbrief in deze opmaak). Alleen klassen met
// shop-sport-, plus regels voor gedeelde onderdelen (sectiekop, productrij, sorteerknoppen, voordelen, vragen,
// nieuwsbrief) die alleen gelden als de winkel deze stijl gebruikt (themeKit.js voegt deze CSS dan pas toe).
// Kleuren, letters en hoeken komen uit de themavariabelen (--shop-*); alleen de gele kortingskleur en het groen
// van de voorraadstip staan vast. Telefoon eerst: de basisregels zijn voor smalle schermen, de mediaregels voor breed.

import { BASE_PATH } from '../../../config.js';
import { vormWaarden } from './vormCss';

const wrap = 'max-width:var(--shop-max,1480px);margin-left:auto;margin-right:auto;padding-left:var(--sp-pad);padding-right:var(--sp-pad);box-sizing:border-box;';
const kopLetter = (nieuw) => (nieuw ? 'font-family:var(--shop-font-heading);font-weight:800;font-stretch:112%;letter-spacing:-.035em;line-height:.98;'
  : 'font-family:var(--shop-font-heading);font-weight:700;letter-spacing:-.035em;line-height:1.02;');
const mono = 'font-family:var(--sp-mono);text-transform:uppercase;letter-spacing:.12em;font-weight:500;'; // labels in de vorige vorm
const klein = 'font-weight:600;font-variant-numeric:tabular-nums;'; // kruimelpad, kopje bij een eigenschap, aantal
const bleed = 'width:100vw;margin-left:calc(50% - 50vw);margin-right:calc(50% - 50vw);';
const tap = 'min-height:44px;';
/** Gebruikt het thema iets van de stijl (kop, kaart, productpagina, categoriekop of footer)? */
export const usesSport = (layout = {}) => ['header', 'card_style', 'product_page', 'category_header', 'footer'].some((k) => layout?.[k] === 'sport');

export function sportCss(s, nieuw = false) {
  const display = kopLetter(nieuw);
  const W = '@media (min-width:1024px)';
  const M = '@media (min-width:700px)';
  return [
    ...(nieuw ? [`${s}{--sp-pad:clamp(16px,3vw,32px);--sp-ink:var(--shop-text);--sp-sub:var(--shop-muted);--sp-line:var(--shop-border);--sp-soft:var(--shop-surface);`
      + `--sp-soft2:color-mix(in srgb,var(--shop-primary) 6%,var(--shop-surface));--sp-deal:#ffc400;--sp-good:#0b7a43;--sp-r:min(var(--shop-radius,0px),4px);`
      + `--sp-ease:cubic-bezier(.2,.7,.2,1)}`, `@font-face{font-family:'Archivo';src:url(${BASE_PATH}/fonts/archivo/archivo-var-latin.woff2) format('woff2');font-weight:100 900;font-stretch:62% 125%;font-display:swap}`] : [`${s}{--sp-pad:clamp(16px,3vw,32px);--sp-ink:var(--shop-text);--sp-sub:var(--shop-muted);--sp-line:var(--shop-border);--sp-soft:var(--shop-surface);`
      + `--sp-soft2:color-mix(in srgb,var(--shop-primary) 6%,var(--shop-surface));--sp-deal:#ffc400;--sp-good:#0b7a43;--sp-r:24px;`
      + `--sp-mono:ui-monospace,'JetBrains Mono','SFMono-Regular',Menlo,Consolas,monospace;--sp-ease:cubic-bezier(.2,.7,.2,1)}`]),
    `${s} .shop-sport-display{${display}}`,
    ...(nieuw ? [`${s} .shop-sport-eyebrow{${klein}font-size:13px;color:var(--shop-primary);margin:0 0 8px;display:flex;gap:10px;flex-wrap:wrap;align-items:center}`] : [`${s} .shop-sport-eyebrow{${mono}font-size:11px;color:var(--shop-primary);margin:0 0 8px;display:flex;gap:10px;flex-wrap:wrap;align-items:center}`]),
    `${s} .shop-sport-eyebrow--line::before{content:"";width:28px;height:1px;background:currentColor}`,
    ...(nieuw ? [`${s} .shop-sport-mono{${klein}font-size:13px}`] : [`${s} .shop-sport-mono{${mono}font-size:11px}`]),
    `${s} .shop-sport-muted{color:var(--sp-sub)}`,
    ...(nieuw ? [`${s} .shop-sport-small{font-size:13px;color:var(--sp-sub);line-height:1.5;margin:8px 0 0}`, `${s} .shop-sport-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 9px;border-radius:var(--sp-r);background:var(--sp-soft2);color:var(--shop-primary);font-size:13px;font-weight:600;white-space:nowrap}`] : [`${s} .shop-sport-small{font-size:12.5px;color:var(--sp-sub);line-height:1.5;margin:8px 0 0}`, `${s} .shop-sport-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 9px;border-radius:999px;background:var(--sp-soft2);color:var(--shop-primary);font-size:12px;font-weight:600;white-space:nowrap}`]),
    `${s} .shop-sport-chip--deal{background:var(--sp-deal);color:#0b1120}`,
    `${s} .shop-sport-badges{position:absolute;top:14px;left:14px;z-index:2;display:flex;gap:6px;flex-wrap:wrap}`,
    ...(nieuw ? [`${s} .shop-sport-badge{padding:5px 10px;border-radius:var(--sp-r);background:var(--sp-ink);color:#fff;font-size:13px;font-weight:600}`, `${s} .shop-sport-deal{padding:5px 10px;border-radius:var(--sp-r);background:var(--sp-deal);color:#0b1120;font-size:13px;font-weight:700}`, `${s} .shop-sport-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;${tap}padding:0 20px;border-radius:var(--sp-r);border:0;`
      + `background:var(--shop-primary);color:var(--shop-button-text);font:inherit;font-size:15px;font-weight:600;text-decoration:none;cursor:pointer;transition:background .2s,box-shadow .2s}`] : [`${s} .shop-sport-badge{padding:5px 10px;border-radius:999px;background:var(--sp-ink);color:#fff;font-size:12px;font-weight:600}`, `${s} .shop-sport-deal{padding:5px 10px;border-radius:8px;background:var(--sp-deal);color:#0b1120;font-size:12px;font-weight:700}`, `${s} .shop-sport-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;${tap}padding:0 20px;border-radius:var(--shop-radius,12px);border:0;`
      + `background:var(--shop-primary);color:var(--shop-button-text);font:inherit;font-size:15px;font-weight:600;text-decoration:none;cursor:pointer;transition:background .2s,box-shadow .2s}`]),
    `${s} .shop-sport-btn:hover{background:color-mix(in srgb,var(--shop-primary) 82%,#000)}`,
    `${s} .shop-sport-btn:disabled{opacity:.45;cursor:not-allowed}`,
    `${s} .shop-sport-btn--ghost{background:var(--shop-bg,#fff);color:var(--sp-ink);box-shadow:inset 0 0 0 1px var(--sp-line)}`,
    `${s} .shop-sport-btn--ghost:hover{background:var(--sp-soft);box-shadow:inset 0 0 0 1px var(--sp-ink)}`,
    `${s} .shop-sport-btn--ink{background:var(--sp-ink);color:#fff}${s} .shop-sport-btn--ink:hover{background:color-mix(in srgb,var(--sp-ink) 80%,var(--shop-primary))}`,
    `${s} .shop-sport-btn--cart{background:var(--shop-accent);color:#fff}${s} .shop-sport-btn--cart:hover{background:color-mix(in srgb,var(--shop-accent) 85%,#000)}`,
    ...(nieuw ? [`${s} .shop-sport-pillbtn{display:inline-flex;align-items:center;gap:8px;${tap}padding:0 22px;border-radius:var(--sp-r);border:0;background:#fff;color:#0b1120;font:inherit;font-size:14.5px;font-weight:600;cursor:pointer;text-decoration:none}`] : [`${s} .shop-sport-pillbtn{display:inline-flex;align-items:center;gap:8px;${tap}padding:0 22px;border-radius:999px;border:0;background:#fff;color:#0b1120;font:inherit;font-size:14.5px;font-weight:600;cursor:pointer;text-decoration:none}`]),
    `${s} .shop-sport-pillbtn--ghost{background:transparent;color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.45)}`,
    ...(nieuw ? [`${s} .shop-sport-roundbtn{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:var(--sp-r);border:0;background:#fff;color:var(--sp-ink);box-shadow:0 0 0 1px var(--sp-line);cursor:pointer}`] : [`${s} .shop-sport-roundbtn{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:999px;border:0;background:#fff;color:var(--sp-ink);box-shadow:0 0 0 1px var(--sp-line),0 4px 14px rgba(11,17,32,.08);cursor:pointer}`]),
    `${s} .shop-sport-roundbtn:hover{box-shadow:0 0 0 1px var(--sp-ink)}`,
    `${s} .shop-sport-underline{display:inline-flex;align-items:center;gap:6px;${tap}background:none;border:0;padding:0;color:var(--sp-ink);font:inherit;font-size:14px;font-weight:600;cursor:pointer;text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}`,
    `${s} .shop-sport-colhead{display:block;margin:0 0 6px;padding-bottom:10px;border-bottom:2px solid var(--sp-ink);font-size:14px;font-weight:700;color:var(--sp-ink);text-decoration:none}`,
    ...(nieuw ? [`${s} .shop-sport-stock{display:inline-flex;align-items:center;gap:7px;font-size:13px;font-weight:600;color:var(--sp-good);margin:0}`, `${s} .shop-sport-stock i{width:7px;height:7px;border-radius:50%;background:currentColor}`] : [`${s} .shop-sport-stock{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:var(--sp-good);margin:0}`, `${s} .shop-sport-stock i{width:7px;height:7px;border-radius:50%;background:currentColor;box-shadow:0 0 0 3px color-mix(in srgb,currentColor 20%,transparent)}`]),
    `${s} .shop-sport-stock--out{color:var(--sp-sub)}`,
    `${s} .shop-sport-old{color:var(--sp-sub);font-size:14px;font-weight:400}`,
    `${s} .shop-sport-price--sale{color:var(--shop-primary)}`,
    ...(nieuw ? [`${s} .shop-sport-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;${klein}font-size:13px;color:var(--sp-sub);margin:0 0 18px}`] : [`${s} .shop-sport-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;${mono}font-size:11px;color:var(--sp-sub);margin:0 0 18px}`]),
    `${s} .shop-sport-crumbs a{color:inherit;text-decoration:none;display:inline-flex;align-items:center;min-height:24px}${s} .shop-sport-crumbs a:hover{color:var(--sp-ink)}`,
    `${s} .shop-sport-msg{margin-top:10px;font-size:14px}${s} .shop-sport-msg a{color:var(--sp-ink);font-weight:600}`,

    // ── Gedeelde onderdelen in deze stijl ───────────────────────────────────
    `${s} main{min-height:100vh}`,
    `${s} h2.shop-title{${display}font-size:clamp(26px,3vw,40px)}`,
    `${s} .shop-home-all{padding-top:32px}`,
    ...(nieuw ? [`${s} .shop-btn.shop-btn{border-radius:var(--sp-r);font-weight:600}`] : [`${s} .shop-btn.shop-btn{border-radius:var(--shop-radius,12px);font-weight:600}`]),
    `${s} main section:has(.shop-carousel-track){max-width:var(--shop-max,1480px)!important;padding-left:var(--sp-pad)!important;padding-right:var(--sp-pad)!important}`,
    ...(nieuw ? [`${s} .shop-carousel-btn{width:44px;height:44px;border-radius:var(--sp-r)}`] : [`${s} .shop-carousel-btn{width:44px;height:44px;border-radius:999px}`]),
    `${s} .shop-carousel-track>div{gap:16px!important}`,

    // ── Aankondiging ────────────────────────────────────────────────────────
    ...(nieuw ? [`${s} .shop-sport-ann{position:relative;display:flex;align-items:center;overflow:hidden;font-size:13px;font-weight:500;min-height:34px}`] : [`${s} .shop-sport-ann{position:relative;display:flex;align-items:center;overflow:hidden;font-size:12px;font-weight:500;min-height:34px}`]),
    `${s} .shop-sport-ann-run{display:flex;width:max-content;animation:shop-sport-marquee 60s linear infinite}`,
    `${s} .shop-sport-ann:hover .shop-sport-ann-run{animation-play-state:paused}`,
    `${s} .shop-sport-ann-track{display:flex;flex:none}`,
    `${s} .shop-sport-ann-item{display:inline-flex;align-items:center;gap:10px;padding:0 28px;white-space:nowrap}`,
    ...(nieuw ? [] : [`${s} .shop-sport-ann-item::after{content:"";width:4px;height:4px;border-radius:50%;background:currentColor;opacity:.5;margin-left:28px}`]),
    `${s} .shop-sport-ann a{color:inherit;text-decoration:underline;text-underline-offset:3px;display:inline-flex;align-items:center;min-height:34px}`,
    `@media (max-width:1023px){${s} .shop-sport-ann,${s} .shop-sport-ann a{min-height:44px}}`,
    `${s} .shop-sport-ann>button{position:absolute;right:4px;background:inherit;border:0;color:inherit;cursor:pointer;width:32px;height:32px;display:grid;place-items:center}`,
    `@keyframes shop-sport-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`,
    `@media (prefers-reduced-motion:reduce){${s} .shop-sport-ann-run{animation:none}${s} .shop-sport-ann-track[aria-hidden]{display:none}}`,

    // ── Kop ─────────────────────────────────────────────────────────────────
    `${s} .shop-sport-header{position:relative;z-index:30;background:var(--shop-bg,#fff);color:var(--sp-ink);border-bottom:1px solid var(--sp-line)}`,
    `${s} .shop-sport-header[data-sticky]{position:sticky;top:0}`,
    `${s} .shop-sport-top{${wrap}display:flex;align-items:center;gap:10px;min-height:64px}`,
    `${s} .shop-sport-logo{display:flex;align-items:center;gap:10px;color:inherit;text-decoration:none;flex:0 1 auto;min-width:0;margin-right:auto;min-height:44px}`,
    `${s} .shop-sport-logo span{${display}font-size:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`,
    `${M}{${s} .shop-sport-logo span{font-size:22px}}`,
    `${s} .shop-sport-logo img{display:block;width:auto}`,
    `${s} .shop-sport-search{flex:1 1 auto;max-width:760px;margin:0 auto}`,
    ...(nieuw ? [`${s} .shop-sport-search input,${s} .shop-sport-drawer-search input{width:100%;min-height:46px;border-radius:var(--sp-r)!important;border:0!important;background:var(--sp-soft)!important;box-shadow:inset 0 0 0 1px var(--sp-line);font-size:16px!important;padding-left:16px!important}`] : [`${s} .shop-sport-search input,${s} .shop-sport-drawer-search input{width:100%;min-height:46px;border-radius:12px!important;border:0!important;background:var(--sp-soft)!important;box-shadow:inset 0 0 0 1px var(--sp-line);font-size:16px!important;padding-left:16px!important}`]),
    `${s} .shop-sport-search input:focus,${s} .shop-sport-drawer-search input:focus{box-shadow:inset 0 0 0 2px var(--shop-primary);outline:none}`,
    `${s} .shop-sport-tools{flex:none}${s} .shop-sport-tools nav{display:flex;align-items:center;gap:8px}`,
    // Telefoon: alleen winkelwagen en menu in de kop; favorieten en account staan dan in de lade.
    `@media (max-width:699px){${s} .shop-sport-tools nav a[href$="/verlanglijst"],${s} .shop-sport-tools nav a[href$="/account"]{display:none!important}}`,
    `${M}{${s} .shop-sport-drawer-tool{display:none!important}}`,
    `${s} .shop-sport-tools a{color:var(--sp-ink)}`,
    ...(nieuw ? [`${s} .shop-sport-tools a:not([href$="/winkelwagen"]){display:inline-grid!important;place-items:center;width:44px!important;height:44px!important;border-radius:var(--sp-r);box-shadow:inset 0 0 0 1px var(--sp-line)}`, `${s} .shop-sport-tools a[href$="/winkelwagen"]{display:inline-flex;align-items:center;gap:8px;width:auto!important;min-width:44px;height:44px!important;box-sizing:border-box;justify-content:center;padding:0 12px;border-radius:var(--sp-r);box-shadow:inset 0 0 0 1px var(--sp-line);font-size:13.5px;font-weight:600;text-decoration:none}`] : [`${s} .shop-sport-tools a:not([href$="/winkelwagen"]){display:inline-grid!important;place-items:center;width:44px!important;height:44px!important;border-radius:999px;box-shadow:inset 0 0 0 1px var(--sp-line)}`, `${s} .shop-sport-tools a[href$="/winkelwagen"]{display:inline-flex;align-items:center;gap:8px;width:auto!important;min-width:44px;height:44px!important;box-sizing:border-box;justify-content:center;padding:0 12px;border-radius:10px;box-shadow:inset 0 0 0 1px var(--sp-line);font-size:13.5px;font-weight:600;text-decoration:none}`]),
    `${s} .shop-sport-tools a:hover{box-shadow:inset 0 0 0 1px var(--sp-ink)}`,
    `${M}{${s} .shop-sport-tools a[href$="/winkelwagen"]::after{content:attr(title);order:-1}}`,
    ...(nieuw ? [`${s} .shop-sport-burger{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:var(--sp-r);border:0;background:var(--sp-ink);color:#fff;cursor:pointer;flex:none}`] : [`${s} .shop-sport-burger{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:10px;border:0;background:var(--sp-ink);color:#fff;cursor:pointer;flex:none}`]),
    `${s} .shop-sport-nav{border-top:1px solid var(--sp-line)}`,
    `${s} .shop-sport-nav ul{${wrap}list-style:none;margin:0 auto;display:flex;align-items:center;gap:4px;min-height:52px;flex-wrap:wrap}`,
    ...(nieuw ? [`${s} .shop-sport-chipnav{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 14px;border-radius:var(--sp-r);border:0;background:none;color:var(--sp-ink);font:inherit;font-size:13.5px;font-weight:600;text-decoration:none;cursor:pointer}`] : [`${s} .shop-sport-chipnav{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 14px;border-radius:9px;border:0;background:none;color:var(--sp-ink);font:inherit;font-size:13.5px;font-weight:600;text-decoration:none;cursor:pointer}`]),
    `${s} .shop-sport-chipnav:hover,${s} .shop-sport-chipnav[aria-expanded="true"]{background:var(--sp-soft2)}`,
    `${s} .shop-sport-chipnav.is-on{background:var(--shop-primary);color:var(--shop-button-text)}`,
    `${s} .shop-sport-navsep{width:1px;height:20px;background:var(--sp-line);margin:0 8px}`,
    `${s} .shop-sport-navlink{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 10px;border:0;background:none;color:var(--sp-ink);font:inherit;font-size:13.5px;font-weight:600;text-decoration:none;cursor:pointer}`,
    `${s} .shop-sport-navlink:hover{text-decoration:underline;text-underline-offset:4px}`,
    `${s} .shop-sport-sale{color:var(--shop-primary)!important}`,
    `${s} .shop-sport-navend{margin-left:auto}`,
    `${s} .shop-sport-mega{position:absolute;left:0;right:0;top:100%;background:var(--shop-bg,#fff);border-top:1px solid var(--sp-line);border-bottom:1px solid var(--sp-line);box-shadow:0 24px 40px -24px rgba(11,17,32,.25)}`,
    `${s} .shop-sport-mega-in{${wrap}display:grid;grid-template-columns:4fr 5fr 3fr;gap:40px;padding-top:36px;padding-bottom:40px}`,
    `${s} .shop-sport-mega-title{font-size:48px;margin:0 0 18px}`,
    `${s} .shop-sport-mega-cols{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:28px}`,
    `${s} .shop-sport-mega-cols ul{list-style:none;margin:0;padding:0}`,
    `${s} .shop-sport-mega-cols li a{display:flex;align-items:center;justify-content:space-between;min-height:40px;border-bottom:1px solid var(--sp-line);color:var(--sp-ink);text-decoration:none;font-size:14px}`,
    `${s} .shop-sport-mega-cols li a:hover{color:var(--shop-primary)}`,
    `${s} .shop-sport-mega-photo{position:relative;display:block;border-radius:var(--sp-r);overflow:hidden;aspect-ratio:4/5;background:var(--sp-soft)}`,
    `${s} .shop-sport-mega-photo img{width:100%;height:100%;object-fit:cover;display:block}`,
    ...(nieuw ? [`${s} .shop-sport-pill{position:absolute;left:14px;bottom:14px;padding:9px 14px;border-radius:var(--sp-r);background:#fff;color:#0b1120;font-size:13px;font-weight:600}`] : [`${s} .shop-sport-pill{position:absolute;left:14px;bottom:14px;padding:9px 14px;border-radius:999px;background:#fff;color:#0b1120;font-size:13px;font-weight:600}`]),
    `${s} .shop-sport-drawer-wrap{position:fixed;inset:0;z-index:60;background:rgba(11,17,32,.45)}`,
    `${s} .shop-sport-drawer{position:absolute;top:0;right:0;bottom:0;width:min(92vw,420px);background:var(--shop-bg,#fff);color:var(--sp-ink);overflow-y:auto;padding:12px 20px 32px;box-sizing:border-box;animation:shop-sport-in-right .25s var(--sp-ease)}`,
    `@keyframes shop-sport-in-right{from{transform:translateX(30px);opacity:0}to{transform:none;opacity:1}}`,
    `${s} .shop-sport-drawer-head{display:flex;align-items:center;justify-content:space-between;min-height:56px}`,
    `${s} .shop-sport-drawer-head .shop-sport-display{font-size:26px}`,
    `${s} .shop-sport-drawer-search{margin:8px 0 12px}`,
    `${s} .shop-sport-drawer-list,${s} .shop-sport-drawer-sub{list-style:none;margin:0;padding:0}`,
    `${s} .shop-sport-drawer-sub{padding:0 0 8px 12px}`,
    `${s} .shop-sport-drawer-list>li{border-bottom:1px solid var(--sp-line)}`,
    `${s} .shop-sport-drawer a,${s} .shop-sport-drawer summary{display:flex;align-items:center;justify-content:space-between;min-height:52px;font-size:15px;font-weight:600;color:var(--sp-ink);text-decoration:none;cursor:pointer;list-style:none}`,
    `${s} .shop-sport-drawer summary::-webkit-details-marker{display:none}`,
    `${s} .shop-sport-drawer details[open]>summary svg{transform:rotate(180deg)}`,
    `${s} .shop-sport-drawer-sub a{min-height:44px;font-weight:500;font-size:14.5px}`,
    `${s} .shop-sport-drawer-all{color:var(--shop-primary)!important}`,
    `${s} .shop-sport-drawer-foot{margin-top:18px}`,
    `${s} .shop-sport-drawer-foot .shop-sport-navlink{padding:0;min-height:44px;font-size:15px}`,
    `${W}{${s} .shop-sport-top{min-height:76px;gap:24px}${s} .shop-sport-logo{margin-right:0;min-width:160px}${s} .shop-sport-logo span{font-size:24px}}`,

    // ── Home: carrousel met keuzehulp ───────────────────────────────────────
    ...(nieuw ? [`${s} .shop-sport-herowrap{background:var(--sp-soft);margin-bottom:clamp(32px,4vw,56px)}`] : [`${s} .shop-sport-herowrap{background:radial-gradient(1200px 500px at 20% 0%,color-mix(in srgb,var(--shop-primary) 6%,transparent),transparent 70%)}`]),
    `${s} .shop-sport-hero{${wrap}display:grid;gap:16px;padding-top:12px;padding-bottom:16px}`,
    `${s} .shop-sport-carousel{position:relative;overflow:hidden;border-radius:var(--sp-r);background:var(--sp-soft);box-shadow:inset 0 0 0 1px var(--sp-line);touch-action:pan-y}`,
    `${s} .shop-sport-track{display:flex;transition:transform .6s var(--sp-ease)}`,
    `${s} .shop-sport-slide{flex:0 0 100%;display:grid;min-width:0}`,
    `${s} .shop-sport-slide-media{position:relative;display:block;aspect-ratio:4/3;background:#fff;overflow:hidden}`,
    `${s} .shop-sport-slide-media img{width:100%;height:100%;object-fit:cover;display:block}`,
    `${s} .shop-sport-slide-info{padding:20px 20px 76px;display:flex;flex-direction:column;gap:12px}`,
    `${s} .shop-sport-slide-info .shop-sport-eyebrow{margin:0}`,
    `${s} .shop-sport-slide-h{font-size:clamp(28px,3.4vw,40px);margin:0}`,
    `${s} .shop-sport-slide-h a{color:inherit;text-decoration:none;display:inline-flex;align-items:center;min-height:44px}`,
    `${s} .shop-sport-checks{list-style:none;margin:0;padding:0;display:grid;gap:8px;font-size:13.5px}`,
    `${s} .shop-sport-checks li{display:flex;gap:8px;align-items:baseline}`,
    `${s} .shop-sport-checks svg{color:var(--sp-good);flex:none;align-self:center}`,
    `${s} .shop-sport-checks span{color:var(--sp-sub)}`,
    `${s} .shop-sport-slide-price{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-top:4px}`,
    `${s} .shop-sport-bigprice{font-size:clamp(30px,3.2vw,40px);color:var(--shop-primary)}`,
    `${s} .shop-sport-slide-btns{display:grid;grid-template-columns:2fr 1fr;gap:8px;margin-top:4px}`,
    `@media (max-width:1023px){${s} .shop-sport-slide-info{min-height:430px;box-sizing:border-box}}`,
    `${s} .shop-sport-carousel-nav{position:absolute;left:16px;right:16px;bottom:16px;display:flex;align-items:center;gap:10px;z-index:3}`,
    `${s} .shop-sport-dots{display:flex;gap:2px;margin:0 auto}`,
    `${s} .shop-sport-dots button{width:28px;height:28px;border:0;background:none;padding:0;cursor:pointer;display:grid;place-items:center}`,
    ...(nieuw ? [`${s} .shop-sport-dots button::before{content:"";width:8px;height:8px;border-radius:var(--sp-r);background:var(--sp-line);transition:width .3s}`] : [`${s} .shop-sport-dots button::before{content:"";width:8px;height:8px;border-radius:99px;background:var(--sp-line);transition:width .3s}`]),
    `${s} .shop-sport-dots button[aria-current]::before{width:22px;background:var(--sp-ink)}`,
    `${s} .shop-sport-aside{display:grid;gap:16px}`,
    `${s} .shop-sport-showcase{position:relative;border-radius:var(--sp-r);overflow:hidden;min-height:240px;background:var(--sp-ink)}`,
    `${s} .shop-sport-showcase-slide{position:absolute;inset:0;isolation:isolate;display:flex;flex-direction:column;justify-content:flex-end;gap:6px;padding:20px;color:#fff;text-decoration:none;opacity:0;transition:opacity .8s;pointer-events:none}`,
    `${s} .shop-sport-showcase-slide[data-on]{opacity:1;pointer-events:auto}`,
    `${s} .shop-sport-showcase-slide img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}`,
    `${s} .shop-sport-showcase-slide::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,transparent 35%,rgba(11,17,32,.78))}`,
    `${s} .shop-sport-showcase .shop-sport-chip{position:absolute;top:16px;left:16px;background:#fff;color:#0b1120}`,
    `${s} .shop-sport-showcase-name{font-size:clamp(30px,3vw,44px)}`,
    `${s} .shop-sport-showcase-go{display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:600}`,
    `${s} .shop-sport-findercard{border-radius:var(--sp-r);background:#fff;box-shadow:inset 0 0 0 1px var(--sp-line);padding:20px;display:flex;flex-direction:column;gap:10px}`,
    `${s} .shop-sport-findercard-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}`,
    `${s} .shop-sport-findercard h3{font-size:26px;margin:0}`,
    `${s} .shop-sport-findercard ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}`,
    ...(nieuw ? [`${s} .shop-sport-findercard li button{display:flex;width:100%;justify-content:space-between;align-items:center;min-height:56px;border:0;border-radius:var(--sp-r);box-shadow:inset 0 0 0 1px var(--sp-line);background:var(--sp-soft);color:var(--sp-ink);cursor:pointer;padding:0 14px}`] : [`${s} .shop-sport-findercard li button{display:flex;width:100%;justify-content:space-between;align-items:center;min-height:56px;border:0;border-radius:12px;box-shadow:inset 0 0 0 1px var(--sp-line);background:var(--sp-soft);color:var(--sp-ink);cursor:pointer;padding:0 14px}`]),
    `${s} .shop-sport-findercard li button:hover{color:var(--shop-primary);box-shadow:inset 0 0 0 1px var(--shop-primary)}`,
    `${M}{${s} .shop-sport-aside{grid-template-columns:1fr 1fr}}`,
    `${W}{${s} .shop-sport-hero[data-aside]{grid-template-columns:8fr 4fr}`
      + `${s} .shop-sport-carousel{min-height:clamp(540px,calc(100dvh - 220px),620px)}`
      + `${s} .shop-sport-track,${s} .shop-sport-slide{height:100%}`
      + `${s} .shop-sport-slide{grid-template-columns:3fr 2fr}`
      + `${s} .shop-sport-slide-media{aspect-ratio:auto;height:100%}`
      + `${s} .shop-sport-slide-info{border-left:1px solid var(--sp-line);padding:32px 28px;justify-content:center;background:var(--sp-soft)}`
      + `${s} .shop-sport-carousel-nav{left:20px;right:auto;width:calc(60% - 40px)}`
      + `${s} .shop-sport-aside{grid-template-columns:1fr;grid-template-rows:3fr 5fr}`
      + `${s} .shop-sport-showcase{min-height:0}}`,

    // ── Voordelen, vragen, nieuwsbrief (gewone secties) ─────────────────────
    `${s} .shop-pro-usp{border-top:1px solid var(--sp-line);border-bottom:1px solid var(--sp-line);background:var(--shop-bg,#fff)}`,
    `${s} .shop-pro-usp ul{${wrap}list-style:none;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:16px 20px;padding-top:18px;padding-bottom:18px}`,
    `${s} .shop-pro-usp li{display:flex;gap:12px;align-items:center}`,
    ...(nieuw ? [`${s} .shop-pro-usp-icon{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:var(--sp-r);background:var(--sp-soft2);color:var(--shop-primary)}`, `${s} .shop-pro-usp b{display:block;font-size:13.5px;font-weight:600}${s} .shop-pro-usp small{display:block;font-size:13px;color:var(--sp-sub)}`] : [`${s} .shop-pro-usp-icon{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:999px;background:var(--sp-soft2);color:var(--shop-primary)}`, `${s} .shop-pro-usp b{display:block;font-size:13.5px;font-weight:600}${s} .shop-pro-usp small{display:block;font-size:12px;color:var(--sp-sub)}`]),
    `${W}{${s} .shop-pro-usp ul{grid-template-columns:repeat(var(--n,4),1fr)}}`,
    `${s} .shop-pro-faq{${wrap}display:grid;gap:28px;padding-top:clamp(48px,7vw,96px);padding-bottom:clamp(48px,7vw,96px)}`,
    ...(nieuw ? [`${s} .shop-pro-eyebrow{${klein}font-size:13px;color:var(--shop-primary);margin:0 0 10px}`] : [`${s} .shop-pro-eyebrow{${mono}font-size:11px;color:var(--shop-primary);margin:0 0 10px}`]),
    `${s} .shop-pro-faq-title{${display}font-size:clamp(32px,4vw,44px);margin:0 0 12px}`,
    `${s} .shop-pro-faq-intro p{color:var(--sp-sub)}`,
    `${s} .shop-pro-faq-list{border-top:2px solid var(--sp-ink)}`,
    `${s} .shop-pro-faq-item{border-bottom:1px solid var(--sp-line)}`,
    `${s} .shop-pro-faq-item h3{margin:0}`,
    `${s} .shop-pro-faq-q{display:flex;width:100%;align-items:center;justify-content:space-between;gap:16px;min-height:64px;padding:16px 0;border:0;background:none;color:var(--sp-ink);text-align:left;cursor:pointer;${display}font-size:clamp(17px,1.6vw,20px);letter-spacing:-.02em}`,
    ...(nieuw ? [`${s} .shop-pro-faq-tag{${klein}font-size:13px;color:var(--sp-sub);flex:none}`] : [`${s} .shop-pro-faq-tag{${mono}font-size:11px;color:var(--sp-sub);flex:none}`]),
    `${s} .shop-pro-faq-a{padding:0 0 20px;color:var(--sp-sub);line-height:1.65;max-width:68ch;font-size:15px}`,
    `${W}{${s} .shop-pro-faq{grid-template-columns:4fr 8fr;gap:48px}${s} .shop-pro-faq-intro{position:sticky;top:calc(var(--sp-head,0px) + 24px);align-self:start}}`,
    `${s} .shop-pro-news{background:var(--sp-ink);color:#fff;padding:56px 0}`,
    `${s} .shop-pro-news-inner{${wrap}display:grid;gap:24px;align-items:center}`,
    `${s} .shop-pro-news-title{${display}font-size:clamp(30px,4.4vw,48px);margin:0 0 10px;color:#fff}`,
    `${s} .shop-pro-news p{color:rgba(255,255,255,.7)}`,
    `${s} .shop-pro-news-field{display:flex;gap:8px;flex-wrap:wrap}`,
    ...(nieuw ? [`${s} .shop-pro-news-field input{flex:1 1 220px;min-height:48px;border-radius:var(--sp-r);border:0;padding:0 20px;font-size:16px!important;background:#fff;color:#0b1120}`, `${s} .shop-pro-news-field button{min-height:48px;padding:0 24px;border-radius:var(--sp-r);border:0;background:var(--shop-primary);color:var(--shop-button-text);font:inherit;font-weight:600;cursor:pointer}`] : [`${s} .shop-pro-news-field input{flex:1 1 220px;min-height:48px;border-radius:999px;border:0;padding:0 20px;font-size:16px!important;background:#fff;color:#0b1120}`, `${s} .shop-pro-news-field button{min-height:48px;padding:0 24px;border-radius:999px;border:0;background:var(--shop-primary);color:var(--shop-button-text);font:inherit;font-weight:600;cursor:pointer}`]),
    `${s} .shop-pro-consent{display:flex;gap:8px;align-items:flex-start;font-size:13px;color:rgba(255,255,255,.75);margin-top:12px}`,
    `${s} .shop-pro-consent input{width:24px;height:24px;flex:none;margin:0}`,
    `${W}{${s} .shop-pro-news-inner{grid-template-columns:1fr 1fr;gap:48px}}`,

    // ── Vaste knop ──────────────────────────────────────────────────────────
    `${s} .shop-sport-fab{position:fixed;right:16px;bottom:16px;z-index:25;transition:opacity .2s,transform .2s}`,
    `${s} .shop-sport-fab[data-hide]{opacity:0;transform:translateY(12px);pointer-events:none}`,
    ...(nieuw ? [`${s} .shop-sport-fab a,${s} .shop-sport-fab button{display:inline-flex;align-items:center;min-height:48px;padding:0 18px;border-radius:var(--sp-r);border:0;background:var(--sp-ink);color:#fff;font:inherit;font-size:14px;font-weight:600;text-decoration:none;cursor:pointer}`] : [`${s} .shop-sport-fab a,${s} .shop-sport-fab button{display:inline-flex;align-items:center;min-height:48px;padding:0 18px;border-radius:10px;border:0;background:var(--sp-ink);color:#fff;font:inherit;font-size:14px;font-weight:600;text-decoration:none;cursor:pointer;box-shadow:0 10px 30px rgba(11,17,32,.25)}`]),

    // ── Kaart en rooster ────────────────────────────────────────────────────
    `${s} .shop-sport-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}`,
    ...(nieuw ? [`@media (max-width:699px){${s} .shop-sport-grid .shop-sport-specs,${s} .shop-sport-grid .shop-sport-card-look,${s} .shop-sport-grid .shop-sport-arrowbtn{display:none}`
      + `${s} .shop-sport-grid .shop-sport-card{border-radius:var(--sp-r)}${s} .shop-sport-grid .shop-sport-card-body{padding:12px;gap:4px}`
      + `${s} .shop-sport-grid .shop-sport-card-title{font-size:14px}${s} .shop-sport-grid .shop-sport-price{font-size:18px}${s} .shop-sport-grid .shop-sport-badges{top:8px;left:8px}`
      + `${s} .shop-sport-grid .shop-sport-breaker{grid-column:1/-1}}`] : [`@media (max-width:699px){${s} .shop-sport-grid .shop-sport-specs,${s} .shop-sport-grid .shop-sport-card-look,${s} .shop-sport-grid .shop-sport-arrowbtn{display:none}`
      + `${s} .shop-sport-grid .shop-sport-card{border-radius:16px}${s} .shop-sport-grid .shop-sport-card-body{padding:12px;gap:4px}`
      + `${s} .shop-sport-grid .shop-sport-card-title{font-size:14px}${s} .shop-sport-grid .shop-sport-price{font-size:18px}${s} .shop-sport-grid .shop-sport-badges{top:8px;left:8px}`
      + `${s} .shop-sport-grid .shop-sport-breaker{grid-column:1/-1}}`]),
    `${M}{${s} .shop-sport-grid{grid-template-columns:repeat(2,1fr);gap:16px}}`,
    `@media (min-width:1180px){${s} .shop-sport-grid{grid-template-columns:repeat(var(--shop-cols,3),1fr)}${s} .shop-sport-grid--4{grid-template-columns:repeat(4,1fr)}}`,
    `${s} .shop-sport-card{position:relative;display:flex;flex-direction:column;border-radius:var(--sp-r);background:#fff;box-shadow:inset 0 0 0 1px var(--sp-line);color:var(--sp-ink);text-decoration:none;overflow:hidden;transition:box-shadow .25s,transform .25s var(--sp-ease)}`,
    `${s} .shop-sport-card:hover{box-shadow:inset 0 0 0 1px var(--sp-ink),0 18px 40px -24px rgba(11,17,32,.35)}`,
    `${s} .shop-sport-card-media{position:relative;aspect-ratio:4/3;background:var(--sp-soft);overflow:hidden}`,
    `${s} .shop-sport-card-media img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s var(--sp-ease)}`,
    `${s} .shop-sport-card:hover .shop-sport-card-media img{transform:scale(1.03)}`,
    ...(nieuw ? [`${s} .shop-sport-card-look{position:absolute;right:14px;bottom:14px;padding:8px 14px;border-radius:var(--sp-r);background:#fff;font-size:13px;font-weight:600;opacity:0;transform:translateY(6px);transition:opacity .2s,transform .2s}`] : [`${s} .shop-sport-card-look{position:absolute;right:14px;bottom:14px;padding:8px 14px;border-radius:999px;background:#fff;font-size:13px;font-weight:600;opacity:0;transform:translateY(6px);transition:opacity .2s,transform .2s}`]),
    `${s} .shop-sport-card:hover .shop-sport-card-look{opacity:1;transform:none}`,
    `${s} .shop-sport-card-body{display:flex;flex-direction:column;gap:6px;padding:18px 18px 18px;flex:1}`,
    `${s} .shop-sport-card-brand{margin:0}`,
    `${s} .shop-sport-card-title{font-size:16px;font-weight:700;letter-spacing:-.01em;line-height:1.3}`,
    `${s} .shop-sport-specs{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0 4px}${nieuw ? `${s} .shop-sport-spec:last-child:nth-child(odd){grid-column:1/-1}` : ''}`,
    ...(nieuw ? [`${s} .shop-sport-spec{display:flex;flex-direction:column;gap:2px;padding:8px 10px;border-radius:var(--sp-r);background:var(--sp-soft);box-shadow:inset 0 0 0 1px var(--sp-line);min-width:0}`, `${s} .shop-sport-spec span{${klein}font-size:13px;color:var(--sp-sub)}`, `${s} .shop-sport-spec b{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`] : [`${s} .shop-sport-spec{display:flex;flex-direction:column;gap:2px;padding:8px 10px;border-radius:10px;background:var(--sp-soft);box-shadow:inset 0 0 0 1px var(--sp-line);min-width:0}`, `${s} .shop-sport-spec span{${mono}font-size:12px;letter-spacing:.08em;color:var(--sp-sub)}`, `${s} .shop-sport-spec b{font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`]),
    `${s} .shop-sport-card-foot{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;margin-top:auto;padding-top:10px}`,
    `${s} .shop-sport-card-buy{display:flex;flex-direction:column;gap:6px}`,
    `${s} .shop-sport-card-prices{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}`,
    `${s} .shop-sport-price{${display}font-size:24px;letter-spacing:-.03em}`,
    ...(nieuw ? [`${s} .shop-sport-from{font-size:13px;color:var(--sp-sub)}`, `${s} .shop-sport-arrowbtn{display:grid;place-items:center;width:44px;height:44px;border-radius:var(--sp-r);background:var(--sp-ink);color:#fff;flex:none;transition:background .2s}`] : [`${s} .shop-sport-from{font-size:12px;color:var(--sp-sub)}`, `${s} .shop-sport-arrowbtn{display:grid;place-items:center;width:44px;height:44px;border-radius:999px;background:var(--sp-ink);color:#fff;flex:none;transition:background .2s}`]),
    `${s} .shop-sport-card:hover .shop-sport-arrowbtn{background:var(--shop-primary)}`,
    `${s} .shop-sport-card[data-out] .shop-sport-card-media img{opacity:.6}`,
    `${s} .shop-sport-breaker{display:flex;flex-direction:column;justify-content:flex-end;gap:10px;min-height:320px;padding:24px;border-radius:var(--sp-r);color:#fff;`
      + `background:radial-gradient(500px 300px at 100% 0%,color-mix(in srgb,var(--shop-primary) 70%,transparent),transparent 70%),var(--sp-ink)}`,
    `${s} .shop-sport-breaker .shop-sport-eyebrow{color:rgba(255,255,255,.75)}`,
    `${s} .shop-sport-breaker-h{font-size:clamp(28px,2.6vw,36px);margin:0}`,
    `${s} .shop-sport-breaker p{margin:0;color:rgba(255,255,255,.75);max-width:36ch}`,
    `${s} .shop-sport-breaker .shop-sport-pillbtn{align-self:flex-start;margin-top:8px}`,
    // Sorteerknoppen boven het overzicht: plakken onder de kop.
    `@media (max-height:500px){${s} .shop-pro-sortbar.shop-pro-sortbar{position:static}}`,
    `${s} .shop-pro-sortbar{position:sticky;top:var(--sp-head,0px);z-index:5;display:flex;align-items:center;gap:6px;overflow-x:auto;scrollbar-width:none;padding:10px 0;margin-bottom:14px;background:var(--shop-bg,#fff);border-bottom:1px solid var(--sp-line)}`,
    ...(nieuw ? [`${s} .shop-pro-sortlabel{${klein}font-size:13px;color:var(--sp-sub);margin-right:6px}`, `${s} .shop-pro-sort{flex:none;min-height:40px;padding:0 14px;border-radius:var(--sp-r);border:0;background:var(--sp-soft);box-shadow:inset 0 0 0 1px var(--sp-line);color:var(--sp-ink);font:inherit;font-size:13.5px;font-weight:600;cursor:pointer}`] : [`${s} .shop-pro-sortlabel{${mono}font-size:11px;color:var(--sp-sub);margin-right:6px}`, `${s} .shop-pro-sort{flex:none;min-height:40px;padding:0 14px;border-radius:999px;border:0;background:var(--sp-soft);box-shadow:inset 0 0 0 1px var(--sp-line);color:var(--sp-ink);font:inherit;font-size:13.5px;font-weight:600;cursor:pointer}`]),
    `${s} .shop-pro-sort[aria-pressed="true"]{background:var(--sp-ink);color:#fff;box-shadow:none}`,
    ...(nieuw ? [`${s} .shop-pro-total{margin-left:auto;flex:none;${klein}font-size:13px;color:var(--sp-sub)}`, `${s}:has(.shop-sport-cathero){overflow-x:clip}${s} main:has(.shop-sport-cathero.shop-sport-cathero){padding-top:0!important}`, `${s} .shop-sport-cathero{${bleed}position:relative;isolation:isolate;overflow:hidden;background:var(--sp-ink);color:#fff;margin-top:-1px;margin-bottom:24px;display:flex;flex-direction:column;justify-content:flex-end;min-height:220px}`] : [`${s} .shop-pro-total{margin-left:auto;flex:none;${mono}font-size:11px;color:var(--sp-sub)}`, `${s}:has(.shop-sport-cathero){overflow-x:clip}`, `${s} .shop-sport-cathero{${bleed}position:relative;isolation:isolate;overflow:hidden;background:var(--sp-ink);color:#fff;margin-top:-1px;margin-bottom:24px;display:flex;flex-direction:column;justify-content:flex-end;min-height:420px}`]),
    // Telefoon: inhoud bovenaan en voordelen onderaan, zodat een kortere titel of kruimelpad na het laden de kop niet verschuift.
    `@media (max-width:1023px){${s} .shop-sport-cathero{justify-content:space-between}}`,
    `@media (max-width:699px){${s} .shop-sport-cathero.shop-sport-cathero{min-height:${nieuw ? 176 : 236}px;margin-bottom:14px}${s} .shop-sport-cathero-usps.shop-sport-cathero-usps{display:none}${s} .shop-sport-cathero .shop-sport-cathero-in{padding-top:14px;padding-bottom:18px}${s} .shop-sport-cathero .shop-sport-cathero-h{font-size:clamp(40px,12vw,56px);margin-bottom:${nieuw ? 0 : 16}px}${s} .shop-sport-cathero .shop-sport-crumbs{margin-bottom:8px}${s} .shop-sport-cathero-btns{flex-wrap:nowrap}${s} .shop-sport-cathero-btns .shop-sport-pillbtn{padding-left:15px;padding-right:15px;font-size:14px;min-width:0}}`,
    `${s} .shop-lijst-balk{position:sticky;top:var(--sp-head,0px);z-index:5;padding:6px 0;background:var(--shop-bg,#fff)}@media (max-height:500px){${s} .shop-lijst-balk{position:static}}`,
    `${s} .shop-sport-cathero-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}`,
    `${s} .shop-sport-cathero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(11,17,32,.88),rgba(11,17,32,.45) 60%,rgba(11,17,32,.2)),linear-gradient(0deg,rgba(11,17,32,.7),transparent 45%)}`,
    `${s} .shop-sport-cathero-in{${wrap}width:100%;display:grid;gap:28px;padding-top:40px;padding-bottom:28px}`,
    `${s} .shop-sport-cathero .shop-sport-crumbs{color:rgba(255,255,255,.7)}${s} .shop-sport-cathero .shop-sport-crumbs a:hover{color:#fff}`,
    `${s} .shop-sport-cathero .shop-sport-eyebrow{color:rgba(255,255,255,.8)}`,
    ...(nieuw ? [`${s} .shop-sport-cathero-h{font-size:clamp(40px,5vw,72px);margin:0;line-height:.95;overflow-wrap:anywhere}${s} .shop-sport-cathero-btns:not(:empty){margin-top:18px}${s} .shop-sport-cathero-stats ul{display:grid;grid-template-columns:1fr 1fr;gap:0 24px}`] : [`${s} .shop-sport-cathero-h{font-size:clamp(48px,8vw,120px);margin:0 0 24px;line-height:.92;overflow-wrap:anywhere}`]),
    `${s} .shop-sport-cathero-btns{display:flex;gap:10px;flex-wrap:wrap}`,
    `${s} .shop-sport-cathero-stats{display:none;gap:18px;align-content:end}${W}{${s} .shop-sport-cathero-stats{display:grid}}`,
    `${s} .shop-sport-cathero-stats>div{border-top:1px solid rgba(255,255,255,.25);padding-top:12px}`,
    `${s} .shop-sport-cathero-stats .shop-sport-eyebrow{margin-bottom:4px}`,
    ...(nieuw ? [] : [`${s} .shop-sport-cathero-stats b{font-size:40px}`]),
    `${s} .shop-sport-cathero-stats ul{list-style:none;margin:0;padding:0}`,
    `${s} .shop-sport-cathero-stats li{display:flex;justify-content:space-between;align-items:center;min-height:36px;border-bottom:1px solid rgba(255,255,255,.12)}`,
    `${s} .shop-sport-cathero-stats li button{background:none;border:0;color:#fff;font:inherit;font-size:14px;cursor:pointer;padding:0;min-height:36px}`,
    `${s} .shop-sport-cathero-usps{${wrap}width:100%;list-style:none;margin:0 auto;display:flex;flex-wrap:wrap;gap:8px 28px;padding-top:14px;padding-bottom:16px;border-top:1px solid rgba(255,255,255,.18);font-size:13px;color:rgba(255,255,255,.85)}`,
    `${s} .shop-sport-cathero-usps li{display:flex;align-items:center;gap:8px}`,
    ...(nieuw ? [`${W}{${s} .shop-sport-cathero-in{grid-template-columns:7fr 4fr;gap:48px;align-items:end;padding-top:24px}}`] : [`${s} .shop-sport-cathero-usps svg{color:#4ade80}`, `${W}{${s} .shop-sport-cathero{min-height:clamp(460px,calc(100dvh - 160px),720px)}${s} .shop-sport-cathero-in{grid-template-columns:8fr 3fr;gap:48px;padding-top:64px}}`]),

    // ── Productpagina ───────────────────────────────────────────────────────
    `${s} .shop-sport-pdp-page{padding-bottom:84px}`,
    `${s} .shop-sport-crumbs--pdp{margin-top:4px}`,
    `${s} .shop-sport-pdp{display:grid;gap:24px}`,
    `${s} .shop-sport-gallery{min-width:0}`,
    `${s} .shop-sport-stage{position:relative;aspect-ratio:4/3;border-radius:var(--sp-r);overflow:hidden;background:var(--sp-soft);box-shadow:inset 0 0 0 1px var(--sp-line);touch-action:pan-y}`,
    `${s} .shop-sport-stage img{width:100%;height:100%;object-fit:cover;display:block}`,
    `${s} .shop-sport-stage .shop-sport-roundbtn{position:absolute;top:50%;transform:translateY(-50%);z-index:2}`,
    `${s} .shop-sport-stage-prev{left:12px}${s} .shop-sport-stage-next{right:12px}`,
    `${s} .shop-sport-thumbs{display:flex;gap:8px;overflow-x:auto;padding:10px 2px 2px;scrollbar-width:none}`,
    ...(nieuw ? [`${s} .shop-sport-thumbs>button,${s} .shop-sport-thumbvideo{flex:none;width:64px;height:48px;border-radius:var(--sp-r);overflow:hidden;border:0;padding:0;background:var(--sp-soft);box-shadow:inset 0 0 0 1px var(--sp-line);cursor:pointer}`] : [`${s} .shop-sport-thumbs>button,${s} .shop-sport-thumbvideo{flex:none;width:64px;height:48px;border-radius:10px;overflow:hidden;border:0;padding:0;background:var(--sp-soft);box-shadow:inset 0 0 0 1px var(--sp-line);cursor:pointer}`]),
    `${s} .shop-sport-thumbs img{width:100%;height:100%;object-fit:cover;display:block}`,
    `${s} .shop-sport-thumbs>button[aria-current]{box-shadow:0 0 0 2px var(--sp-ink)}`,
    `${s} .shop-sport-buy{display:flex;flex-direction:column;gap:14px;min-width:0}`,
    `${s} .shop-sport-brandlink{text-decoration:none;margin:0;min-height:44px}`,
    `${s} .shop-sport-h1{font-size:clamp(28px,2.6vw,34px);margin:0}`,
    `${s} .shop-sport-sub{margin:-8px 0 0;font-size:14px}`,
    `${s} .shop-sport-benefits{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px}`,
    `${s} .shop-sport-benefits li{display:flex;align-items:center;gap:6px}${s} .shop-sport-benefits svg{color:var(--sp-good)}`,
    `${s} .shop-sport-keyspecs{display:grid;grid-template-columns:repeat(2,1fr);gap:0;margin:0;border-top:1px solid var(--sp-line);border-bottom:1px solid var(--sp-line)}`,
    `${s} .shop-sport-keyspecs div{padding:10px 12px 10px 0}`,
    ...(nieuw ? [`${s} .shop-sport-keyspecs dt{${klein}font-size:13px;color:var(--sp-sub)}`] : [`${s} .shop-sport-keyspecs dt{${mono}font-size:12px;letter-spacing:.08em;color:var(--sp-sub)}`]),
    `${s} .shop-sport-keyspecs dd{margin:2px 0 0;font-size:13px;font-weight:600}`,
    `${s} .shop-sport-label{display:flex;justify-content:space-between;align-items:center;font-size:13.5px;font-weight:700;margin:0 0 8px}`,
    `${s} .shop-sport-choose{display:flex;flex-direction:column;gap:4px}`,
    `${s} .shop-sport-sizes{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px}`,
    ...(nieuw ? [`${s} .shop-sport-size{min-width:64px;${tap}padding:0 14px;border-radius:var(--sp-r);border:0;background:#fff;box-shadow:inset 0 0 0 1px var(--sp-line);color:var(--sp-ink);font:inherit;font-size:14px;font-weight:600;cursor:pointer}`] : [`${s} .shop-sport-size{min-width:64px;${tap}padding:0 14px;border-radius:10px;border:0;background:#fff;box-shadow:inset 0 0 0 1px var(--sp-line);color:var(--sp-ink);font:inherit;font-size:14px;font-weight:600;cursor:pointer}`]),
    `${s} .shop-sport-size:hover:not(:disabled){box-shadow:inset 0 0 0 1px var(--sp-ink)}`,
    `${s} .shop-sport-size[aria-pressed="true"]{background:var(--sp-ink);color:#fff;box-shadow:none}`,
    `${s} .shop-sport-size:disabled{color:var(--sp-sub);text-decoration:line-through;cursor:not-allowed;background:var(--sp-soft)}`,
    `${s} .shop-sport-configrow{display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:space-between}`,
    `${s} .shop-sport-pricebox{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-top:4px}`,
    `${s} .shop-sport-pricerow{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}`,
    `${s} .shop-sport-pdp-price{font-size:34px;color:var(--shop-primary)}`,
    ...(nieuw ? [`${s} .shop-sport-seg{display:inline-flex;padding:3px;border-radius:var(--sp-r);background:var(--sp-soft);box-shadow:inset 0 0 0 1px var(--sp-line);gap:2px}`, `${s} .shop-sport-seg button{min-height:38px;padding:0 12px;border-radius:var(--sp-r);border:0;background:none;color:var(--sp-sub);font:inherit;font-size:13px;font-weight:600;cursor:pointer}`] : [`${s} .shop-sport-seg{display:inline-flex;padding:3px;border-radius:12px;background:var(--sp-soft);box-shadow:inset 0 0 0 1px var(--sp-line);gap:2px}`, `${s} .shop-sport-seg button{min-height:38px;padding:0 12px;border-radius:9px;border:0;background:none;color:var(--sp-sub);font:inherit;font-size:13px;font-weight:600;cursor:pointer}`]),
    `${s} .shop-sport-seg button[aria-pressed="true"]{background:#fff;color:var(--sp-ink);box-shadow:0 1px 3px rgba(11,17,32,.12)}`,
    ...(nieuw ? [`${s} .shop-sport-seg--small button{min-height:32px;font-size:13px}`] : [`${s} .shop-sport-seg--small button{min-height:32px;font-size:12px}`]),
    `${s} .shop-sport-seg--wrap{flex-wrap:wrap;margin-bottom:12px}`,
    ...(nieuw ? [`${s} .shop-sport-lease{border-radius:var(--sp-r);box-shadow:inset 0 0 0 1px var(--sp-line);padding:14px 16px;display:flex;flex-direction:column;gap:10px;font-size:14px}`] : [`${s} .shop-sport-lease{border-radius:16px;box-shadow:inset 0 0 0 1px var(--sp-line);padding:14px 16px;display:flex;flex-direction:column;gap:10px;font-size:14px}`]),
    `${s} .shop-sport-lease-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}`,
    `${s} .shop-sport-lease .shop-sport-small{margin:0}`,
    `${s} .shop-sport-addrow{display:flex;gap:8px}`,
    ...(nieuw ? [`${s} .shop-sport-addrow select{min-height:52px;width:76px;border-radius:var(--sp-r);border:0;box-shadow:inset 0 0 0 1px var(--sp-line);background:#fff;font-size:16px;padding:0 10px}`] : [`${s} .shop-sport-addrow select{min-height:52px;width:76px;border-radius:12px;border:0;box-shadow:inset 0 0 0 1px var(--sp-line);background:#fff;font-size:16px;padding:0 10px}`]),
    `${s} .shop-sport-addrow .shop-sport-btn{flex:1;min-height:52px;font-size:16px}`,
    `${s} .shop-sport-trust{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:10px}`,
    ...(nieuw ? [`${s} .shop-sport-trust li{display:flex;gap:10px;align-items:flex-start;font-size:13px}`] : [`${s} .shop-sport-trust li{display:flex;gap:10px;align-items:flex-start;font-size:12.5px}`]),
    `${s} .shop-sport-trust li>span:last-child{display:flex;flex-direction:column;gap:1px}${s} .shop-sport-trust b{font-size:13px}${s} .shop-sport-trust li>span:last-child>span{color:var(--sp-sub)}`,
    ...(nieuw ? [`${s} .shop-sport-trust-icon{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:var(--sp-r);background:var(--sp-soft2);color:var(--shop-primary)}`] : [`${s} .shop-sport-trust-icon{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:9px;background:var(--sp-soft2);color:var(--shop-primary)}`]),
    `${s} .shop-sport-secondary{display:flex;gap:16px;flex-wrap:wrap}`,
    `${s} .shop-sport-textbtn{display:inline-flex;align-items:center;gap:6px;min-height:44px;background:none;border:0;padding:0;color:var(--sp-ink);font:inherit;font-size:14px;font-weight:600;cursor:pointer;text-decoration:underline;text-underline-offset:4px}`,
    `${s} .shop-sport-merchant{font-size:13px;color:var(--sp-sub)}`,
    `${s} .shop-sport-dossier{display:grid;gap:24px;margin-top:clamp(48px,6vw,88px);padding-top:28px;border-top:2px solid var(--sp-ink)}`,
    `${s} .shop-sport-dossier-head h2{font-size:clamp(32px,3.6vw,44px);margin:0}`,
    `${s} .shop-sport-dossier-body{display:grid;gap:32px}`,
    `${s} .shop-sport-desc{white-space:pre-line;line-height:1.7;color:color-mix(in srgb,var(--sp-ink) 85%,transparent);max-width:68ch;font-size:15px}`,
    `${s} .shop-sport-spectable{display:grid;grid-template-columns:1fr;margin:0}`,
    `${s} .shop-sport-spectable div{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px solid var(--sp-line);font-size:14px}`,
    `${s} .shop-sport-spectable dt{color:var(--sp-sub)}${s} .shop-sport-spectable dd{margin:0;font-weight:600;text-align:right}`,
    `${s} .shop-sport-band{margin-top:clamp(48px,6vw,80px)}`,
    `${s} .shop-sport-bandhead{border-bottom:2px solid var(--sp-ink);padding-bottom:12px;margin-bottom:18px}`,
    `${s} .shop-sport-bandhead h2{font-size:clamp(28px,3vw,36px);margin:0}`,
    `${s} .shop-sport-recent{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,1fr);gap:12px}`,
    `${s} .shop-sport-recent a{display:flex;flex-direction:column;gap:6px;color:var(--sp-ink);text-decoration:none;font-size:13px}`,
    ...(nieuw ? [`${s} .shop-sport-recent-img{aspect-ratio:1;border-radius:var(--sp-r);overflow:hidden;background:var(--sp-soft);box-shadow:inset 0 0 0 1px var(--sp-line)}`] : [`${s} .shop-sport-recent-img{aspect-ratio:1;border-radius:16px;overflow:hidden;background:var(--sp-soft);box-shadow:inset 0 0 0 1px var(--sp-line)}`]),
    `${s} .shop-sport-recent-img img{width:100%;height:100%;object-fit:cover;display:block}`,
    `${s} .shop-sport-recent-title{font-weight:600;line-height:1.3}${s} .shop-sport-recent-price{color:var(--sp-sub)}`,
    `${s} .shop-sport-stickybuy{position:fixed;left:0;right:0;bottom:0;z-index:40;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px var(--sp-pad) calc(10px + env(safe-area-inset-bottom));background:var(--shop-bg,#fff);border-top:1px solid var(--sp-line);box-shadow:0 -10px 30px -18px rgba(11,17,32,.3)}`,
    ...(nieuw ? [`${s} .shop-sport-stickybuy[hidden]{display:none}${s}:has(.shop-sport-stickybuy:not([hidden])) .shop-hulpknop{bottom:104px}`] : [`${s} .shop-sport-stickybuy[hidden]{display:none}`]),
    `${s} .shop-sport-stickybuy-title{display:flex;align-items:center;gap:10px;min-width:0}`,
    ...(nieuw ? [`${s} .shop-sport-stickybuy-title img{width:56px;height:42px;border-radius:var(--sp-r);object-fit:cover;display:none}`] : [`${s} .shop-sport-stickybuy-title img{width:56px;height:42px;border-radius:8px;object-fit:cover;display:none}`]),
    `${s} .shop-sport-stickybuy-title>span{display:flex;flex-direction:column;min-width:0;font-size:13px}`,
    `${s} .shop-sport-stickybuy-title b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:none}`,
    `${s} .shop-sport-stickybuy-title>span>span{${display}font-size:22px}`,
    `${s} .shop-sport-stickybuy .shop-sport-btn{min-height:48px}`,
    `${M}{${s} .shop-sport-stickybuy-title img,${s} .shop-sport-stickybuy-title b{display:block}${s} .shop-sport-recent{grid-template-columns:repeat(3,1fr)}}`,
    ...(nieuw ? [`${W}{${s} .shop-sport-pdp{grid-template-columns:8fr 4fr;gap:40px;align-items:start}`
      + `${s} .shop-sport-gallery{position:sticky;top:calc(var(--sp-head,0px) + 16px)}`
      + `${s} .shop-sport-stage{aspect-ratio:auto;height:clamp(420px,calc(100dvh - 225px),760px)}`
      + `${s} .shop-sport-thumbs{position:absolute;left:50%;transform:translateX(-50%);bottom:14px;max-width:calc(100% - 140px);padding:6px;border-radius:var(--sp-r);background:rgba(255,255,255,.92);box-shadow:0 0 0 1px var(--sp-line)}`
      + `${s} .shop-sport-gallery{position:sticky}${s} .shop-sport-gallery>.shop-sport-thumbs{position:absolute}`
      + `${s} .shop-sport-dossier{grid-template-columns:4fr 8fr;gap:48px}${s} .shop-sport-dossier-head{position:sticky;top:calc(var(--sp-head,0px) + 24px);align-self:start}`
      + `${s} .shop-sport-dossier-body{grid-template-columns:1fr 1fr}${s} .shop-sport-recent{grid-template-columns:repeat(6,1fr)}}`] : [`${W}{${s} .shop-sport-pdp{grid-template-columns:8fr 4fr;gap:40px;align-items:start}`
      + `${s} .shop-sport-gallery{position:sticky;top:calc(var(--sp-head,0px) + 16px)}`
      + `${s} .shop-sport-stage{aspect-ratio:auto;height:clamp(420px,calc(100dvh - 225px),760px)}`
      + `${s} .shop-sport-thumbs{position:absolute;left:50%;transform:translateX(-50%);bottom:14px;max-width:calc(100% - 140px);padding:6px;border-radius:14px;background:rgba(255,255,255,.92);box-shadow:0 0 0 1px var(--sp-line)}`
      + `${s} .shop-sport-gallery{position:sticky}${s} .shop-sport-gallery>.shop-sport-thumbs{position:absolute}`
      + `${s} .shop-sport-dossier{grid-template-columns:4fr 8fr;gap:48px}${s} .shop-sport-dossier-head{position:sticky;top:calc(var(--sp-head,0px) + 24px);align-self:start}`
      + `${s} .shop-sport-dossier-body{grid-template-columns:1fr 1fr}${s} .shop-sport-recent{grid-template-columns:repeat(6,1fr)}}`]),

    // ── Vensters: keuzehulp, configurator, toegevoegd ───────────────────────
    `${s} .shop-sport-modal{position:fixed;inset:0;z-index:80;background:rgba(11,17,32,.55);display:flex;align-items:stretch;justify-content:center;animation:shop-sport-fade .2s}`,
    `@keyframes shop-sport-fade{from{opacity:0}to{opacity:1}}`,
    `${s} .shop-sport-modal-box{position:relative;width:100%;max-height:100dvh;overflow-y:auto;background:var(--shop-bg,#fff);color:var(--sp-ink);box-sizing:border-box;animation:shop-sport-up .3s var(--sp-ease)}`,
    `@keyframes shop-sport-up{from{transform:translateY(16px);opacity:.6}to{transform:none;opacity:1}}`,
    ...(nieuw ? [`${s} .shop-sport-modal-x{position:absolute;top:12px;right:12px;z-index:3;display:grid;place-items:center;width:44px;height:44px;border-radius:var(--sp-r);border:0;background:#fff;box-shadow:0 0 0 1px var(--sp-line);cursor:pointer;color:var(--sp-ink)}`, `${M}{${s} .shop-sport-modal{align-items:center;padding:24px}${s} .shop-sport-modal-box{max-width:640px;max-height:calc(100dvh - 48px);border-radius:var(--sp-r)}${s} .shop-sport-modal-box--wide{max-width:1000px}}`] : [`${s} .shop-sport-modal-x{position:absolute;top:12px;right:12px;z-index:3;display:grid;place-items:center;width:44px;height:44px;border-radius:999px;border:0;background:#fff;box-shadow:0 0 0 1px var(--sp-line);cursor:pointer;color:var(--sp-ink)}`, `${M}{${s} .shop-sport-modal{align-items:center;padding:24px}${s} .shop-sport-modal-box{max-width:640px;max-height:calc(100dvh - 48px);border-radius:24px}${s} .shop-sport-modal-box--wide{max-width:1000px}}`]),
    `@media (prefers-reduced-motion:reduce){${s} .shop-sport-modal,${s} .shop-sport-modal-box,${s} .shop-sport-drawer{animation:none}${s} .shop-sport-track,${s} .shop-sport-showcase-slide{transition:none}}`,
    `${s} .shop-sport-finder,${s} .shop-sport-added{display:grid}`,
    `${s} .shop-sport-finder-media,${s} .shop-sport-added-media{position:relative;min-height:160px;background:var(--sp-ink);color:#fff;overflow:hidden}`,
    `${s} .shop-sport-finder-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.85}`,
    ...(nieuw ? [`${s} .shop-sport-finder-media .shop-sport-mono{position:absolute;left:16px;bottom:14px;padding:6px 10px;border-radius:var(--sp-r);background:#fff;color:#0b1120}`] : [`${s} .shop-sport-finder-media .shop-sport-mono{position:absolute;left:16px;bottom:14px;padding:6px 10px;border-radius:999px;background:#fff;color:#0b1120}`]),
    `${s} .shop-sport-finder-body,${s} .shop-sport-added-body,${s} .shop-sport-config{padding:24px 20px 28px}`,
    `${s} .shop-sport-finder-h,${s} .shop-sport-config-h{font-size:clamp(30px,3.6vw,44px);margin:0 0 16px;padding-right:44px}`,
    `${s} .shop-sport-steps{list-style:none;margin:0 0 18px;padding:0;display:flex;gap:6px;flex-wrap:wrap;counter-reset:st}`,
    `${s} .shop-sport-steps li{counter-increment:st;display:flex}`,
    ...(nieuw ? [`${s} .shop-sport-steps li>*{display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:0 10px;border-radius:var(--sp-r);border:0;background:var(--sp-soft);color:var(--sp-sub);font:inherit;font-size:13px;font-weight:600}`, `${s} .shop-sport-steps li>*::before{content:counter(st);font-size:13px}`] : [`${s} .shop-sport-steps li>*{display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:0 10px;border-radius:999px;border:0;background:var(--sp-soft);color:var(--sp-sub);font:inherit;font-size:12.5px;font-weight:600}`, `${s} .shop-sport-steps li>*::before{content:counter(st);font-family:var(--sp-mono);font-size:11px}`]),
    `${s} .shop-sport-steps li[aria-current]>*{background:var(--sp-ink);color:#fff}`,
    `${s} .shop-sport-steps li[data-done]>button{color:var(--sp-ink);cursor:pointer;box-shadow:inset 0 0 0 1px var(--sp-line);background:#fff}`,
    `${s} .shop-sport-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px}`,
    `${s} .shop-sport-opts--3{grid-template-columns:repeat(3,1fr)}`,
    ...(nieuw ? [`${s} .shop-sport-opt{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:4px;min-height:64px;padding:10px 14px;border-radius:var(--sp-r);border:0;background:#fff;box-shadow:inset 0 0 0 1px var(--sp-line);color:var(--sp-ink);font:inherit;font-size:15px;font-weight:600;text-align:left;cursor:pointer}`] : [`${s} .shop-sport-opt{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:4px;min-height:64px;padding:10px 14px;border-radius:14px;border:0;background:#fff;box-shadow:inset 0 0 0 1px var(--sp-line);color:var(--sp-ink);font:inherit;font-size:15px;font-weight:600;text-align:left;cursor:pointer}`]),
    `${s} .shop-sport-opt:hover:not(:disabled){box-shadow:inset 0 0 0 1px var(--sp-ink)}`,
    `${s} .shop-sport-opt[aria-pressed="true"]{background:var(--sp-ink);color:#fff;box-shadow:none}`,
    `${s} .shop-sport-opt[aria-pressed="true"] .shop-sport-mono,${s} .shop-sport-opt[aria-pressed="true"] .shop-sport-muted{color:rgba(255,255,255,.7)}`,
    `${s} .shop-sport-opt:disabled{opacity:.5;cursor:not-allowed}`,
    `${s} .shop-sport-opt .shop-sport-mono{color:var(--sp-sub)}`,
    `${s} .shop-sport-matches{display:flex;flex-direction:column;gap:10px}`,
    ...(nieuw ? [`${s} .shop-sport-match{display:flex;align-items:center;gap:12px;padding:8px;border-radius:var(--sp-r);box-shadow:inset 0 0 0 1px var(--sp-line);color:var(--sp-ink);text-decoration:none}`] : [`${s} .shop-sport-match{display:flex;align-items:center;gap:12px;padding:8px;border-radius:14px;box-shadow:inset 0 0 0 1px var(--sp-line);color:var(--sp-ink);text-decoration:none}`]),
    `${s} .shop-sport-match:hover{box-shadow:inset 0 0 0 1px var(--sp-ink)}`,
    ...(nieuw ? [`${s} .shop-sport-match-img{flex:none;width:88px;height:66px;border-radius:var(--sp-r);overflow:hidden;background:var(--sp-soft)}`] : [`${s} .shop-sport-match-img{flex:none;width:88px;height:66px;border-radius:10px;overflow:hidden;background:var(--sp-soft)}`]),
    `${s} .shop-sport-match-img img{width:100%;height:100%;object-fit:cover;display:block}`,
    `${s} .shop-sport-match-text{flex:1;display:flex;flex-direction:column;gap:2px;font-size:14px;min-width:0}`,
    `${s} .shop-sport-match-text .shop-sport-mono{color:var(--shop-primary)}`,
    `${s} .shop-sport-matches>.shop-sport-btn{margin-top:6px}`,
    `${s} .shop-sport-sum{margin:0 0 18px;border-top:2px solid var(--sp-ink)}`,
    `${s} .shop-sport-sum div{display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid var(--sp-line);font-size:14px}`,
    `${s} .shop-sport-sum dt{color:var(--sp-sub)}${s} .shop-sport-sum dd{margin:0;font-weight:600;text-align:right}${s} .shop-sport-sum dd.shop-sport-display{font-size:24px;color:var(--shop-primary)}`,
    `${s} .shop-sport-config-btns,${s} .shop-sport-added-btns{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}`,
    `${s} .shop-sport-config-btns .shop-sport-btn,${s} .shop-sport-added-btns .shop-sport-btn{flex:1 1 160px}`,
    `${s} .shop-sport-added-media{display:flex;flex-direction:column;gap:4px;padding:56px 20px 20px}`,
    ...(nieuw ? [`${s} .shop-sport-added-media img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:var(--sp-r);margin:4px 0 12px}`] : [`${s} .shop-sport-added-media img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:16px;margin:4px 0 12px}`]),
    `${s} .shop-sport-added-media .shop-sport-eyebrow{color:rgba(255,255,255,.7);margin:0}`,
    `${s} .shop-sport-added-media p{margin:0}`,
    `${s} .shop-sport-added-title{font-size:18px;font-weight:700}`,
    ...(nieuw ? [`${s} .shop-sport-added-pill{position:absolute;top:16px;left:20px;display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:var(--sp-r);background:var(--sp-good);color:#fff;font-size:13px;font-weight:700}`] : [`${s} .shop-sport-added-pill{position:absolute;top:16px;left:20px;display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:var(--sp-good);color:#fff;font-size:12.5px;font-weight:700}`]),
    `${s} .shop-sport-added-body h2{font-size:clamp(28px,3vw,38px);margin:0 0 8px;padding-right:44px}`,
    `${M}{${s} .shop-sport-finder,${s} .shop-sport-added{grid-template-columns:1.1fr 1fr;min-height:560px}${s} .shop-sport-added{grid-template-columns:1fr 1.1fr}`
      + `${s} .shop-sport-finder-body,${s} .shop-sport-added-body,${s} .shop-sport-config{padding:40px 36px}}`,
    `@media (max-width:699px){${s} .shop-sport-finder-media{display:none}${s} .shop-sport-opts--3{grid-template-columns:1fr 1fr}}`,

    // ── Footer ──────────────────────────────────────────────────────────────
    `${s} .shop-sport-footer{background:var(--shop-bg,#fff);color:var(--sp-ink);border-top:1px solid var(--sp-line);margin-top:clamp(48px,6vw,96px)}`,
    `${s} .shop-sport-footer-main{${wrap}display:grid;grid-template-columns:1fr;gap:32px;padding-top:56px;padding-bottom:40px}`,
    `${s} .shop-sport-footer-name{font-size:clamp(28px,3vw,40px);margin:0 0 12px}`,
    `${s} .shop-sport-footer-about dl{margin:16px 0 0}`,
    `${s} .shop-sport-footer-about dl div{display:flex;gap:16px;padding:10px 0;border-bottom:1px solid var(--sp-line);font-size:14px}`,
    ...(nieuw ? [`${s} .shop-sport-footer-about dt{width:110px;flex:none;${klein}font-size:13px;color:var(--sp-sub);padding-top:2px}`] : [`${s} .shop-sport-footer-about dt{width:110px;flex:none;${mono}font-size:11px;color:var(--sp-sub);padding-top:2px}`]),
    `${s} .shop-sport-footer-about dd{margin:0}${s} .shop-sport-footer a{color:inherit}${s} .shop-sport-footer-about dd a{display:inline-flex;align-items:center;min-height:44px;margin:-12px 0}`,
    `${s} .shop-sport-footer nav ul{list-style:none;margin:0;padding:0}`,
    `${s} .shop-sport-footer nav li a{display:flex;align-items:center;min-height:44px;border-bottom:1px solid var(--sp-line);text-decoration:none;font-size:14px}`,
    `${s} .shop-sport-footer nav li a:hover{color:var(--shop-primary)}`,
    `${s} .shop-sport-footer-bottom{${wrap}display:flex;flex-wrap:wrap;gap:14px 28px;align-items:center;justify-content:space-between;padding-top:20px;padding-bottom:28px;border-top:1px solid var(--sp-line)}`,
    `${s} .shop-sport-pay{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}`,
    ...(nieuw ? [`${s} .shop-sport-pay li{padding:5px 9px;border-radius:var(--sp-r);box-shadow:inset 0 0 0 1px var(--sp-line);font-size:13px;font-weight:600}`, `${s} .shop-sport-legal{display:flex;flex-wrap:wrap;align-items:center;gap:0 18px;${klein}font-size:13px;color:var(--sp-sub)}`] : [`${s} .shop-sport-pay li{padding:5px 9px;border-radius:7px;box-shadow:inset 0 0 0 1px var(--sp-line);font-size:12px;font-weight:600}`, `${s} .shop-sport-legal{display:flex;flex-wrap:wrap;align-items:center;gap:0 18px;${mono}font-size:11px;color:var(--sp-sub)}`]),
    `${s} .shop-sport-legal a,${s} .shop-sport-legal button{color:inherit;text-decoration:none;background:none;border:0;padding:0;font:inherit;letter-spacing:inherit;text-transform:inherit;cursor:pointer;min-height:44px;display:inline-flex;align-items:center}`,
    `${s} .shop-sport-legal a:hover,${s} .shop-sport-legal button:hover{color:var(--sp-ink)}`,
    `${M}{${s} .shop-sport-footer-main{grid-template-columns:repeat(2,1fr)}}`,
    `${W}{${s} .shop-sport-footer-main{grid-template-columns:4fr repeat(var(--n,4),2fr);gap:40px}}`,
    ...(nieuw ? [`@media (max-width:1023px){${s} .shop-sport-eyebrow,${s} .shop-sport-mono,${s} .shop-sport-crumbs,${s} .shop-sport-legal,${s} .shop-pro-eyebrow,${s} .shop-pro-faq-tag,${s} .shop-sport-footer-about dt,${s} .shop-pro-sortlabel,${s} .shop-pro-total,${s} .shop-sport-spec span,${s} .shop-sport-keyspecs dt{font-size:13px}`
      // Tikdoelen op telefoon en tablet
      + `${s} .shop-pro-sort,${s} .shop-sport-seg.shop-sport-seg button,${s} .shop-sport-cathero-stats li button{min-height:44px}${s} .shop-sport-dots{gap:0}${s} .shop-sport-dots button{width:min(44px,11vw);height:44px}}`, `@media (max-width:380px){${s} .shop-sport-btn{padding-inline:12px}}`] : [`@media (max-width:1023px){${s} .shop-sport-eyebrow,${s} .shop-sport-mono,${s} .shop-sport-crumbs,${s} .shop-sport-legal,${s} .shop-pro-eyebrow,${s} .shop-pro-faq-tag,${s} .shop-sport-footer-about dt,${s} .shop-pro-sortlabel,${s} .shop-pro-total,${s} .shop-sport-spec span,${s} .shop-sport-keyspecs dt{font-size:12px}}`]),
  ].join('\n');
}

// Binnenpagina's en rijen in de stijl Fietsen en sport (waarden voor front/vormCss.js): brede vette koppen met daaronder
// de drie lijnen van een wielerbaan. Dezelfde lijnen lopen over de bovenkant van het overzicht.
const BAAN = 'linear-gradient(var(--shop-text) 0 3px,#0000 3px 5px,var(--shop-primary) 5px 8px,#0000 8px 10px,var(--shop-accent) 10px 13px)';
export const sportVorm = (s) => vormWaarden(s, {
  rand: 'var(--sp-pad)', 'knop-hoek': 'var(--sp-r)', 'veld-hoek': 'var(--sp-r)', 'vlak-hoek': 'var(--sp-r)', 'bon-hoek': 'var(--sp-r)', 'merk-hoek': 'var(--sp-r)',
  kop: 'clamp(34px,5.2vw,76px)', 'kop-dik': 800, 'kop-spatie': '-.045em', 'kop-rek': '118%', 'kop-regel': 0.96, kop2: 'clamp(21px,1.9vw,26px)', 'kop2-dik': 800, 'kop2-spatie': '-.03em',
  'vlak-rand': '1px solid var(--shop-border)', 'veld-hoog': '50px', 'knop-hoog': '54px', 'knop-dik': 700, foto: 'var(--shop-surface)', 'foto-verh': '1', 'foto-lucht': '7%', kaart: '250px', mand: '100px',
  'merk-bg': 'var(--shop-text)', 'merk-tekst': 'var(--shop-bg)', 'merk-rand': 0,
})
  + `${s} .shop-kop::after{content:"";display:block;height:13px;margin-top:.34em;background:${BAAN}}`
  + `${s} .shop-twee .shop-bon{overflow:hidden;padding-top:calc(var(--v-bon-pad) + 13px)}${s} .shop-twee .shop-bon::before{content:"";position:absolute;inset:0 0 auto;height:13px;background:${BAAN}}${s} .shop-stap>.shop-kop2::before{color:var(--shop-primary)}`;
