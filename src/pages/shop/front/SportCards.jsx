// Productkaarten in de stijl Fietsen en sport (layout.card_style = 'sport'): ronde kaart met een rand, foto 4:3 op een
// lichte ondergrond, labels op de foto (nieuw of soort, en het kortingsbedrag), merk, naam, specvakjes (soort, maat,
// kleur), onderaan de prijs, de voorraad en een rond pijlknopje. In een overzicht met fietsen staat na de zesde kaart
// een donker blok dat de keuzehulp opent. Zelfde rooster als de andere kaarten (--shop-grid), zodat de productrij
// (.shop-carousel-track) er ook mee werkt. Opmaak: front/sportCss.js.

import React, { useContext } from 'react';
import { tNL } from '../../../i18n/tNL';
import { ShopLook, cardBadges, sizeRange, productImg } from './proKit';
import { imgAttrs } from './sportKit';
import { nieuw } from './vorm'; // vorige of nieuwe vorm van de winkel
import { ProIcon } from './ProIcons';
import { productPath } from '../productPath';
import { productAlt } from '../legal/a11y';
import { openFinder } from './SportFinder';

const lastPart = (c) => String(c || '').split('>').map((x) => x.trim()).filter(Boolean).pop() || null;
const isBikeList = (items) => (items || []).some((p) => /fiets|bike/i.test(String(p?.category || '')));

/** De specvakjes van een kaart: [label, waarde], hoogstens drie. */
export function cardSpecs(p) {
  const out = [];
  const kind = lastPart(p.category);
  if (kind) out.push([tNL("Soort"), kind]);
  const sizes = [...new Set((p.sizes || []).map((s) => String(s || '').trim()).filter(Boolean))];
  if (sizes.length > 1) out.push([tNL("Maten"), sizeRange(sizes)]);
  else if (sizes.length === 1) out.push([tNL("Maat"), sizes[0]]);
  const colors = [...new Set((p.colors || []).filter(Boolean))];
  if (colors.length > 1) out.push([tNL("Kleuren"), String(colors.length)]);
  else if (colors.length === 1) out.push([tNL("Kleur"), colors[0]]);
  return out.slice(0, 3);
}

export function SportCard({ p, i = 0, go, onPick = null, root = '', money }) {
  const img = productImg(p.image);
  const to = productPath(p);
  const sale = !!(p.list_price && Number(p.list_price) > Number(p.price || 0));
  const off = sale ? Number(p.list_price) - Number(p.price) : 0;
  const out = p.in_stock === false;
  const tag = cardBadges(p).find((b) => b.kind === 'new' || b.kind === 'bestseller') || null;
  const specs = cardSpecs(p);
  return (
    <a href={`${root}${to}`} className="shop-sport-card" data-out={out ? '1' : undefined}
      onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); if (onPick) onPick(p, i); go(to); }}>
      <div className="shop-sport-card-media">
        {img && <img {...imgAttrs(img, '(min-width: 1180px) 30vw, 50vw')} width={800} height={600} alt={productAlt(p)} loading={i < 3 ? 'eager' : 'lazy'} />}
        {(tag || sale) && (
          <span className="shop-sport-badges">
            {tag && <span className="shop-sport-badge">{tag.label}</span>}
            {sale && <span className="shop-sport-deal"><span className="shop-sr-only">{tNL("Korting")} </span>−{money(off)}</span>}
          </span>
        )}
        <span className="shop-sport-card-look" aria-hidden="true">{tNL("Bekijk")}</span>
      </div>
      <div className="shop-sport-card-body">
        {p.brand && <span className="shop-sport-eyebrow shop-sport-card-brand">{p.brand}</span>}
        <span className="shop-sport-card-title">{p.title}</span>
        {specs.length > 0 && (
          <span className="shop-sport-specs">
            {specs.map(([k, v]) => <span key={k} className="shop-sport-spec"><span>{k}</span><b>{v}</b></span>)}
          </span>
        )}
        <span className="shop-sport-card-foot">
          <span className="shop-sport-card-buy">
            <span className="shop-sport-card-prices">
              {Number(p.price_max) > Number(p.price) + 0.004 && <span className="shop-sport-from">{tNL("vanaf")}</span>}
              <span className={`shop-sport-price${sale ? ' shop-sport-price--sale' : ''}`}>{money(p.price)}</span>
              {sale && <s className="shop-sport-old"><span className="shop-sr-only">{tNL("Oude prijs")} </span>{money(p.list_price)}</s>}
            </span>
            <span className={`shop-sport-stock${out ? ' shop-sport-stock--out' : ''}`}><i aria-hidden="true" />{out ? tNL("Uitverkocht") : tNL("Op voorraad")}</span>
          </span>
          <span className="shop-sport-arrowbtn" aria-hidden="true"><ProIcon name="arrow" size={16} /></span>
        </span>
      </div>
    </a>
  );
}

function Breaker() {
  return (
    <div className="shop-sport-breaker">
      <p className="shop-sport-eyebrow">{tNL("Keuzehulp")}</p>
      <p className="shop-sport-display shop-sport-breaker-h">{tNL("Twijfel je tussen twee modellen?")}</p>
      <p>{tNL("Drie vragen, daarna zie je welke fietsen passen en welke framemaat bij je lengte hoort.")}</p>
      <button type="button" className="shop-sport-pillbtn" onClick={() => openFinder()}>{tNL("Start de keuzehulp")} <ProIcon name="arrow" size={14} /></button>
    </div>
  );
}

/** Rooster met kaarten (zelfde props als ProductGrid in ShopPage). */
export function SportProductGrid({ items, go, onPick = null, rij = false }) {
  const { root = '', money } = useContext(ShopLook);
  const list = items || [];
  const breakAt = list.length > 6 && isBikeList(list) && !(rij && nieuw()) ? 6 : -1; // rij: schuifrij op de homepage, daar is de kaart te smal
  return (
    <div className="shop-sport-grid">
      {list.map((p, i) => (
        <React.Fragment key={p.ref}>
          {i === breakAt && <Breaker />}
          <SportCard p={p} i={i} go={go} onPick={onPick} root={root} money={money} />
        </React.Fragment>
      ))}
    </div>
  );
}
