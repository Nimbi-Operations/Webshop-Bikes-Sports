// Homepage-secties en categoriekop in de stijl Fietsen en sport (Winkelinrichting > Homepage):
// - sport_hero: links een productcarrousel (foto, kerngetallen, prijs, knoppen; wisselt vanzelf, vegen op de telefoon),
//   rechts een wisselend beeld per categorie en de keuzehulp met de soorten fiets als regels;
// - sport_fab: vaste knop rechtsonder (keuzehulp of een link), verdwijnt zodra de footer in beeld komt.
// SportCategoryHead: donkere kop van een categoriepagina met foto, kruimelpad, grote titel, knoppen, aantallen en
// merken, en onderin de voordelen uit de homepage. Tekst van de winkelier als tekst (React escapet), links via
// ThemeLink/linkHref, beelden alleen via safeImg/productImg. Opmaak: front/sportCss.js.

import React, { useContext, useEffect, useRef, useState } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { ThemeLink } from './ShopChrome';
import { safeImg, nodeSlug } from './themeKit';
import { useLoad, useSourceProducts } from './storeData';
import { useAangeraakt } from './aangeraakt';
import { ShopLook, productImg, fmtCount, brandStats } from './proKit';
import { ProIcon } from './ProIcons';
import { productPath } from '../productPath';
import { productAlt } from '../legal/a11y';
import { shownAttributes, attrLabel, attrValue } from './ProProduct';
import { keySpecs, bikeType, imgAttrs } from './sportKit';
import { openFinder, finderTypes } from './SportFinder';
import { kies, nieuw, Blok } from './vorm'; // vorige of nieuwe vorm van de winkel
import { Vanaf } from './geld';
import { tShop } from './shopTexts';

export const SPORT_SECTIONS = ['sport_hero', 'sport_fab'];
const enc = encodeURIComponent;
const reduced = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const nav = (go, to) => (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); go(to); };

/** Tekst waarin een woord als "e-bike" niet op het streepje over twee regels breekt. */
function Heel({ t }) {
  return <span>{String(t || '').split(/(\b\w-\w+)/).map((x, i) => (i % 2 ? <span key={i} style={{ whiteSpace: 'nowrap' }}>{x}</span> : x))}</span>;
}
/** Index die elke ms verspringt over n items, tenzij gepauzeerd, n < 2 of de bezoeker minder beweging wil. */
function useRotate(n, ms, paused) {
  const [i, setI] = useState(0);
  const aangeraakt = useAangeraakt();
  useEffect(() => {
    if (n < 2 || paused || !aangeraakt || reduced()) return undefined;
    const t = setInterval(() => { if (!document.hidden) setI((x) => (x + 1) % n); }, ms);
    return () => clearInterval(t);
  }, [n, ms, paused, aangeraakt]);
  return [n ? i % n : 0, setI];
}

function HeroSlide({ api, p, active, badge, root, go, first, foto = true, onFoto }) {
  const { money } = useContext(ShopLook);
  const [d] = useLoad(api, active ? `pd|${p.ref}` : null, () => api(`/products/${enc(p.ref)}`));
  const attrs = d ? shownAttributes(d.attributes) : [];
  const specs = keySpecs(attrs, 4);
  const kind = bikeType(attrs, p.category);
  const img = productImg(p.image);
  const sale = !!(p.list_price && Number(p.list_price) > Number(p.price || 0));
  const off = sale ? Number(p.list_price) - Number(p.price) : 0;
  const to = productPath(p);
  return (
    <div className="shop-sport-slide" role="group" aria-roledescription={tNL("dia")} aria-hidden={active ? undefined : 'true'} ref={(el) => { if (el) el.inert = !active; }}>
      <a href={`${root}${to}`} onClick={nav(go, to)} className="shop-sport-slide-media" tabIndex={-1}>
        {img && foto && <img {...imgAttrs(img, '(min-width: 1024px) 40vw, 88vw')} onLoad={onFoto} onError={onFoto} width={1200} height={900} alt={productAlt(p)} loading={first ? 'eager' : 'lazy'} fetchpriority={first ? 'high' : undefined} />}
        <span className="shop-sport-badges">
          {badge && <span className="shop-sport-badge">{badge}</span>}
          {sale && <span className="shop-sport-deal">−{money(off)}</span>}
        </span>
      </a>
      <div className="shop-sport-slide-info">
        <p className="shop-sport-eyebrow"><span>{p.brand}</span>{kind && <span className="shop-sport-muted">{kies(kind, tShop(kind))}</span>}</p>
        <h2 className="shop-sport-display shop-sport-slide-h"><a href={`${root}${to}`} onClick={nav(go, to)}>{nieuw() ? <Heel t={p.title} /> : p.title}</a></h2>
        {specs.length > 0 && (
          <ul className="shop-sport-checks">
            {specs.map((x) => <li key={x.k}><ProIcon name="check" size={14} /><span>{attrLabel(x.k)}</span> <b>{attrValue(x.value)}</b></li>)}
          </ul>
        )}
        <div className="shop-sport-slide-price">
          <span className="shop-sport-display shop-sport-bigprice"><Vanaf p={p} />{money(p.price)}</span>
          {sale && <s className="shop-sport-old"><span className="shop-sr-only">{tNL("Oude prijs")} </span>{money(p.list_price)}</s>}
          {sale && <span className="shop-sport-chip shop-sport-chip--deal">{tNLt`${money(off)} korting`}</span>}
        </div>
        <p className={`shop-sport-stock${p.in_stock === false ? ' shop-sport-stock--out' : ''}`}><i aria-hidden="true" />{p.in_stock === false ? tNL("Uitverkocht") : tNL("Op voorraad")}</p>
        <div className="shop-sport-slide-btns">
          <a href={`${root}${to}`} onClick={nav(go, to)} className="shop-sport-btn">{tNL("Bekijk product")}</a>
          <button type="button" className="shop-sport-btn shop-sport-btn--ghost" onClick={() => openFinder(null)}>{tNL("Keuzehulp")}</button>
        </div>
      </div>
    </div>
  );
}

/** verder: de eerste foto staat er; pas dan de foto's van de andere dia's ophalen (op een trage verbinding zaten ze elkaar in de weg). */
function HeroCarousel({ api, s, root, go, verder, onEerste }) {
  const [items, ready] = useSourceProducts(api, s.source, s.limit || 5);
  const [hold, setHold] = useState(false);
  const [idx, setIdx] = useRotate(items.length, 6500, hold);
  const start = useRef(null);
  if (ready && !items.length) return null;
  if (!ready) return <section className="shop-sport-carousel" data-loading="1" aria-busy="true" aria-label={tNL("Uitgelicht")}><div className="shop-sport-slide"><span className="shop-sport-slide-media" /><span className="shop-sport-slide-info" /></div></section>;
  const n = items.length;
  const goto = (k) => setIdx(((k % n) + n) % n);
  return (
    <section className="shop-sport-carousel" aria-roledescription={tNL("carrousel")} aria-label={tNL("Uitgelicht")}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHold(true); }} onPointerLeave={(e) => { if (e.pointerType === 'mouse') setHold(false); }}
      onFocus={() => setHold(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHold(false); }}
      onPointerDown={(e) => { if (e.pointerType !== 'mouse') start.current = e.clientX; }}
      onPointerUp={(e) => { if (start.current == null) return; const dx = e.clientX - start.current; start.current = null; if (Math.abs(dx) > 50) { setHold(true); goto(idx + (dx < 0 ? 1 : -1)); } }}>
      <div className="shop-sport-track" style={{ transform: `translateX(${-idx * 100}%)` }}>
        {items.map((p, k) => <HeroSlide key={p.ref} api={api} p={p} active={k === idx} badge={s.badge} root={root} go={go} first={k === 0}
          foto={k === 0 || verder || k === idx} onFoto={k === 0 ? onEerste : undefined} />)}
      </div>
      {n > 1 && (
        <div className="shop-sport-carousel-nav">
          <button type="button" className="shop-sport-roundbtn" onClick={() => { setHold(true); goto(idx - 1); }} aria-label={tNL("Vorige")}><ProIcon name="left" size={18} /></button>
          <span className="shop-sport-dots">{items.map((p, k) => <button key={p.ref} type="button" aria-label={tNLt`Dia ${k + 1} van ${n}`} aria-current={k === idx ? 'true' : undefined} onClick={() => { setHold(true); goto(k); }} />)}</span>
          <button type="button" className="shop-sport-roundbtn" onClick={() => { setHold(true); goto(idx + 1); }} aria-label={tNL("Volgende")}><ProIcon name="right" size={18} /></button>
        </div>
      )}
    </section>
  );
}

function Showcase({ api, tree, root, go, verder = true }) {
  const list = (Array.isArray(tree) ? tree : []).flatMap((c) => [c, ...(c.children || [])]).filter((c) => safeImg(c.image) && (c.count == null || c.count > 0)).slice(0, 6);
  const [hold, setHold] = useState(false);
  const [i] = useRotate(list.length, 4500, hold);
  const { money } = useContext(ShopLook);
  const cur = list[i] || null;
  const [cheap] = useLoad(api, cur ? `from|${cur.path}` : null, () => api(`/products?limit=1&sort=price_asc&categories=${enc(cur.path)}`));
  const from = Number(cheap?.products?.[0]?.price) || null;
  if (!list.length) return null;
  return (
    <div className="shop-sport-showcase" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
      {list.map((c, k) => {
        const to = `/categorie/${nodeSlug(c)}`;
        return (
          <a key={c.path} href={`${root}${to}`} onClick={nav(go, to)} className="shop-sport-showcase-slide" aria-hidden={k === i ? undefined : 'true'} tabIndex={k === i ? undefined : -1} data-on={k === i ? '1' : undefined}>
            {verder && <img {...imgAttrs(safeImg(c.image), '(min-width: 1024px) 30vw, 100vw')} width={800} height={600} alt="" loading="lazy" />}
            <span className="shop-sport-chip">{c.count ? tNLt`${fmtCount(c.count)} modellen` : tNL("Categorie")}</span>
            <span className="shop-sport-display shop-sport-showcase-name">{kies(c.name, tShop(c.name))}</span>
            <span className="shop-sport-showcase-go">{k === i && from ? tNLt`Vanaf ${money(from)}` : tNL("Bekijk")} <ProIcon name="arrow" size={14} /></span>
          </a>
        );
      })}
    </div>
  );
}

function FinderCard({ tree, s }) {
  const types = finderTypes(tree, s.finder_category).slice(0, 4);
  if (!types.length) return null;
  return (
    <div className="shop-sport-findercard">
      <div className="shop-sport-findercard-head">
        <div>
          <p className="shop-sport-eyebrow">{tNL("Keuzehulp")}</p>
          <h3 className="shop-sport-display">{s.finder_title || tNL("Welke fiets zoek je?")}</h3>
        </div>
        <button type="button" className="shop-sport-underline" onClick={() => openFinder(null)}>{tNL("Start")} <ProIcon name="arrow" size={13} /></button>
      </div>
      <ul>
        {types.map((t) => (
          <li key={t.path}><button type="button" onClick={() => openFinder(t.path)}><span className="shop-sport-mono">{kies(t.name, tShop(t.name))}</span><span className="shop-sport-mono shop-sport-muted">{t.count ?? ''}</span></button></li>
        ))}
      </ul>
    </div>
  );
}

function SportHero({ api, s, root, go }) {
  const [tree] = useLoad(api, 'categories', () => api('/categories'));
  const aside = s.showcase !== 'off' || s.finder !== 'off';
  const [verder, setVerder] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVerder(true), 6000); return () => clearTimeout(t); }, []); // geen eerste foto: niet blijven wachten
  return (
    <div className="shop-sport-herowrap">
      <div className="shop-sport-hero" data-aside={aside ? '1' : undefined}>
        <HeroCarousel api={api} s={s} root={root} go={go} verder={verder} onEerste={() => setVerder(true)} />
        {aside && (
          <div className="shop-sport-aside">
            {s.showcase !== 'off' && <Showcase api={api} tree={tree} root={root} go={go} verder={verder} />}
            {s.finder !== 'off' && <FinderCard tree={tree} s={s} />}
          </div>
        )}
      </div>
    </div>
  );
}

const opTelefoon = () => typeof window.matchMedia === 'function' && window.matchMedia('(max-width: 699px)').matches;
const bovenaan = () => opTelefoon() && window.scrollY < window.innerHeight * 0.8;

function SportFab({ s, root, go }) {
  const [hide, setHide] = useState(false);
  const [top, setTop] = useState(bovenaan);
  const [geweest, setGeweest] = useState(!top); // pas maken als hij voor het eerst nodig is: onzichtbaar meetekenen hield het eerste beeld op
  useEffect(() => {
    const foot = document.querySelector('footer');
    if (!foot || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => setHide(e.isIntersecting));
    io.observe(foot);
    return () => io.disconnect();
  }, []);
  // Telefoon: de knop pas tonen als de carrousel grotendeels voorbij is, anders ligt hij over de pijlen en stippen.
  useEffect(() => {
    if (!opTelefoon()) return undefined;
    const on = () => { const b = bovenaan(); setTop(b); if (!b) setGeweest(true); };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  if (!s.label || !geweest) return null;
  return (
    <div className="shop-sport-fab" data-hide={hide || top ? '1' : undefined}>
      {s.action === 'link' && s.link ? <ThemeLink link={s.link} root={root} go={go}>{s.label}</ThemeLink>
        : <button type="button" onClick={() => openFinder(null)}>{s.label}</button>}
    </div>
  );
}

/**
 * Kop van een categorie- of overzichtspagina. crumbs: [{ label, to }], path: de gekozen categorie (of null),
 * facets: facetten van het overzicht (merken), home: de homepagesecties (voor de voordelen onderin).
 */
export function SportCategoryHead({ title, crumbs, total, image = null, eyebrow = null, path = null, facets = null, home = null, onBrand = null, root = '', go }) {
  const img = safeImg(image);
  const brands = brandStats(facets, 4);
  const usp = (home || []).find((x) => x?.type === 'usp_bar' && x.enabled !== false);
  const usps = (usp?.settings?.items || []).map((x) => x?.text).filter(Boolean).slice(0, 4);
  const bikes = /fiets|bike/i.test(String(path || title || ''));
  const toResults = () => { const el = document.getElementById('shop-results'); if (el) el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' }); };
  return (
    <section className="shop-sport-cathero" data-img={img ? '1' : undefined}>
      {img && <img className="shop-sport-cathero-bg" {...imgAttrs(img, '100vw')} width={1600} height={900} alt="" />}
      <div className="shop-sport-cathero-in">
        <div className="shop-sport-cathero-main">
          {crumbs?.length > 1 && (
            <nav aria-label={tNL("Kruimelpad")} className="shop-sport-crumbs">
              {crumbs.slice(0, -1).map((c, i) => (
                <React.Fragment key={c.to}>
                  {i > 0 && <span aria-hidden="true">/</span>}
                  <a href={`${root}${c.to === '/' ? '' : c.to}` || '/'} onClick={nav(go, c.to)}>{c.label}</a>
                </React.Fragment>
              ))}
            </nav>
          )}
          {eyebrow && !nieuw() && <p className="shop-sport-eyebrow shop-sport-eyebrow--line">{eyebrow}</p>}
          <h1 className="shop-sport-display shop-sport-cathero-h">{title}</h1>
          <div className="shop-sport-cathero-btns">
            {!nieuw() && <button type="button" className="shop-sport-pillbtn" onClick={toResults}>{total != null ? tNLt`Bekijk ${fmtCount(total)} modellen` : tNL("Bekijk de modellen")}</button>}
            {bikes && <button type="button" className="shop-sport-pillbtn shop-sport-pillbtn--ghost" onClick={() => openFinder(path)}>{tNL("Keuzehulp")}</button>}
          </div>
        </div>
        {kies(total != null || brands.top.length > 0, brands.top.length > 0) && (
          <aside className="shop-sport-cathero-stats" aria-label={tNL("In deze categorie")}>
            <Blok>
              {nieuw() ? <><span className="shop-sport-eyebrow">{tNL("Merken")}</span><ul>{brands.top.map((b) => <li key={b.value}>{onBrand ? <button type="button" onClick={() => onBrand(b.value)}>{b.label}</button> : <span>{b.label}</span>}<span className="shop-sport-mono">{b.count}</span></li>)}</ul></> : <>{total != null && <div><span className="shop-sport-eyebrow">{tNL("Modellen")}</span><b className="shop-sport-display">{fmtCount(total)}</b></div>}{brands.top.length > 0 && (
              <div>
                <span className="shop-sport-eyebrow">{tNL("Merken")}</span>
                <ul>{brands.top.map((b) => <li key={b.value}>{onBrand ? <button type="button" onClick={() => onBrand(b.value)}>{b.label}</button> : <span>{b.label}</span>}<span className="shop-sport-mono">{b.count}</span></li>)}</ul>
              </div>
            )}</>}
            </Blok>
          </aside>
        )}
      </div>
      {!nieuw() && usps.length > 0 && <ul className="shop-sport-cathero-usps">{usps.map((u) => <li key={u}><ProIcon name="check" size={14} />{u}</li>)}</ul>}
    </section>
  );
}

/** Sectie van de stijl Fietsen en sport bij een type uit SPORT_SECTIONS (HomeSections.jsx), anders null. */
export function renderSportSection(sec, i, { api, root, go }) {
  const s = sec.settings || {};
  const k = sec.id || `${sec.type}-${i}`;
  switch (sec.type) {
    case 'sport_hero': return <SportHero key={k} api={api} s={s} root={root} go={go} />;
    case 'sport_fab': return <SportFab key={k} s={s} root={root} go={go} />;
    default: return null;
  }
}
