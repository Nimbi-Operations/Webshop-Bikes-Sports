// Keuzehulp van de stijl Fietsen en sport: een venster met drie vragen (soort fiets, budget, lengte) en daarna de
// fietsen die passen, met de framemaat die bij de lengte hoort. Eén host in de kop (SportHeader) luistert naar het
// venster-event nimbi:sport-finder, zodat de homepage, de categoriekop, de kaarten en de vaste knop hem kunnen openen
// zonder de API mee te geven. Gegevens: /categories en /products van de winkel (zelfde adres en kopregels als ShopPage).

import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { API_BASE_URL } from '../../../config.js';
import { shopSlug } from '../checkout/ui';
import { shopHeaders, safeImg, nodeSlug } from './themeKit';
import { ShopLook, productImg } from './proKit';
import { ProIcon } from './ProIcons';
import { productPath } from '../productPath';
import { BUDGETS, LENGTHS, frameFor, imgAttrs } from './sportKit';
import { Vanaf } from './geld';

const EVENT = 'nimbi:sport-finder';
/** Keuzehulp openen, eventueel met een soort al gekozen (pad van de categorie). */
export function openFinder(type = null) { window.dispatchEvent(new CustomEvent(EVENT, { detail: { type } })); }

async function storeGet(path) {
  const slug = shopSlug();
  const res = await fetch(`${API_BASE_URL}/api/store/${encodeURIComponent(slug)}${path}`, { headers: shopHeaders(slug) });
  const j = await res.json().catch(() => ({}));
  if (!res.ok || j.ok === false) throw new Error(tNL("Er ging iets mis."));
  return j.data;
}

/** De keuzes voor "soort": de subcategorieën van root (pad), anders van de eerste hoofdcategorie met subcategorieën. */
export function finderTypes(tree, root = '') {
  const list = Array.isArray(tree) ? tree : [];
  const find = (nodes) => { for (const n of nodes || []) { if (n.path === root) return n; const k = find(n.children); if (k) return k; } return null; };
  const base = (root && find(list)) || list.find((n) => (n.children || []).some((c) => !c.count || c.count > 0));
  return (base?.children || []).filter((c) => c?.path && (c.count == null || c.count > 0));
}

/** Modaal venster: telefoon over het hele scherm, groter scherm in het midden. Escape en de achtergrond sluiten. */
export function SportModal({ label, onClose, children, wide = false }) {
  const box = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    const html = document.documentElement; const was = html.style.overflow;
    html.style.overflow = 'hidden';
    const first = box.current?.querySelector('button, a, input, select');
    if (first) first.focus();
    const key = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); html.style.overflow = was; if (prev && prev.focus) prev.focus(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="shop-sport-modal" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={box} className={`shop-sport-modal-box${wide ? ' shop-sport-modal-box--wide' : ''}`} role="dialog" aria-modal="true" aria-label={label}>
        <button type="button" className="shop-sport-modal-x" onClick={onClose} aria-label={tNL("Sluiten")}><ProIcon name="close" size={18} /></button>
        {children}
      </div>
    </div>
  );
}

function Finder({ start, go, root, onClose }) {
  const { money } = useContext(ShopLook);
  const [tree, setTree] = useState(null);
  const [step, setStep] = useState(start ? 1 : 0);
  const [type, setType] = useState(start || null);
  const [budget, setBudget] = useState(null);
  const [length, setLength] = useState(null);
  const [res, setRes] = useState(null);
  useEffect(() => { storeGet('/categories').then(setTree).catch(() => setTree([])); }, []);
  const types = finderTypes(tree);
  const typeNode = types.find((t) => t.path === type) || null;
  useEffect(() => {
    if (step !== 3 || !type) return;
    const b = BUDGETS()[budget ?? 0];
    const q = new URLSearchParams({ limit: '3', categories: type, ...(b?.[1] ? { min_price: String(b[1]) } : {}), ...(b?.[2] ? { max_price: String(b[2]) } : {}) });
    setRes(null);
    storeGet(`/products?${q}`).then((d) => setRes(d)).catch(() => setRes({ products: [], total: 0 }));
  }, [step, type, budget]);
  const steps = [tNL("Soort"), tNL("Budget"), tNL("Lengte"), tNL("Resultaat")];
  const img = safeImg(typeNode?.image) || safeImg(types[0]?.image);
  const lengthCm = length != null ? LENGTHS()[length][1] : null;
  const choose = (setter, v) => { setter(v); setStep((s) => s + 1); };
  const opt = (on, label, extra, onClick) => (
    <button key={label} type="button" className="shop-sport-opt" aria-pressed={on} onClick={onClick}>
      <span>{label}</span>{extra != null && <span className="shop-sport-mono">{extra}</span>}
    </button>
  );
  const goTo = (to) => { onClose(); go(to); };
  return (
    <SportModal label={tNL("Keuzehulp")} onClose={onClose} wide>
      <div className="shop-sport-finder">
        <div className="shop-sport-finder-media" aria-hidden="true">{img && <img {...imgAttrs(img, '45vw', 1280)} width={800} height={1000} alt="" />}<span className="shop-sport-mono">{typeNode?.name || tNL("Keuzehulp")}</span></div>
        <div className="shop-sport-finder-body">
          <p className="shop-sport-eyebrow">{tNL("Keuzehulp")}</p>
          <h2 className="shop-sport-display shop-sport-finder-h">{step < 3 ? tNL("Welke fiets past bij je?") : tNL("Dit past bij je.")}</h2>
          <ol className="shop-sport-steps" aria-label={tNL("Stappen")}>
            {steps.map((s, i) => (
              <li key={s} aria-current={i === step ? 'step' : undefined} data-done={i < step ? '1' : undefined}>
                {i < step ? <button type="button" onClick={() => setStep(i)}>{s}</button> : <span>{s}</span>}
              </li>
            ))}
          </ol>
          {step === 0 && (
            <div className="shop-sport-opts">
              {tree == null && <p className="shop-sport-muted">{tNL("Laden…")}</p>}
              {types.map((t) => opt(type === t.path, t.name, t.count ?? null, () => choose(setType, t.path)))}
            </div>
          )}
          {step === 1 && <div className="shop-sport-opts">{BUDGETS().map(([label], i) => opt(budget === i, label, null, () => choose(setBudget, i)))}</div>}
          {step === 2 && <div className="shop-sport-opts">{LENGTHS().map(([label], i) => opt(length === i, label, null, () => choose(setLength, i)))}</div>}
          {step === 3 && (
            <div className="shop-sport-matches" aria-live="polite">
              {res == null && <p className="shop-sport-muted">{tNL("Laden…")}</p>}
              {res && !(res.products || []).length && <p>{tNL("Geen fiets in dit budget. Kies een ander budget of bekijk alle modellen.")}</p>}
              {(res?.products || []).map((p) => {
                const frame = frameFor(lengthCm, p.sizes);
                const to = productPath(p);
                return (
                  <a key={p.ref} href={`${root}${to}`} className="shop-sport-match" onClick={(e) => { e.preventDefault(); goTo(to); }}>
                    <span className="shop-sport-match-img">{productImg(p.image) && <img {...imgAttrs(productImg(p.image), '96px', 320)} width={160} height={120} alt="" loading="lazy" />}</span>
                    <span className="shop-sport-match-text">
                      <span className="shop-sport-mono">{p.brand}</span>
                      <b>{p.title}</b>
                      <span><Vanaf p={p} />{money(p.price)}{frame ? <> <span className="shop-sport-chip">{tNLt`Framemaat ${frame}`}</span></> : null}</span>
                    </span>
                    <ProIcon name="arrow" size={16} />
                  </a>
                );
              })}
              {typeNode && <button type="button" className="shop-sport-btn shop-sport-btn--ink" onClick={() => goTo(`/categorie/${nodeSlug(typeNode)}`)}>{tNLt`Alle ${typeNode.name} bekijken`}</button>}
            </div>
          )}
        </div>
      </div>
    </SportModal>
  );
}

/** Host in de kop: opent de keuzehulp bij het event. */
export function SportFinderHost({ go, root = '' }) {
  const [open, setOpen] = useState(null);
  const onEvent = useCallback((e) => setOpen({ type: e.detail?.type || null, at: Date.now() }), []);
  useEffect(() => { window.addEventListener(EVENT, onEvent); return () => window.removeEventListener(EVENT, onEvent); }, [onEvent]);
  if (!open) return null;
  return <Finder key={open.at} start={open.type} go={go} root={root} onClose={() => setOpen(null)} />;
}
