// Productpagina in de stijl Fietsen en sport (layout.product_page = 'sport'). Alleen de weergave: de staat (product,
// variant, aantal, personalisatie) en de handelingen (in winkelwagen, nu kopen, valideren) komen uit Product in
// ShopPage, net als bij de stijl High-end (ProProduct.jsx).
// Links een grote galerij (8 van de 12 kolommen, plakt mee) met duimnagels, rechts het kooppaneel: merk, naam,
// voordelen, kerngetallen, framemaat (en accu als de maat "53 cm met 625 Wh" is), de knop Configureer (venster met
// framemaat, accu, kleur en overzicht), prijs met een schakelaar incl./excl. btw, een rekenhulp voor een fiets van de
// zaak en de groene knop In winkelwagen. Daaronder het technisch dossier, recent bekeken en ook bekeken. Onderaan
// plakt een koopbalk zodra de knop uit beeld is; na het toevoegen opent een venster met het product en de mand.
// Opmaak: front/sportCss.js.

import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { ProductExtras, Reviews, Questions, WidgetRows, MerchantScore } from '../ShopWidgets';
import { ProductVideo, VideoThumb, videoMode, SizeChart, Personalisation, PreorderNotice, swatchColor } from '../checkout/ProductPlus';
import { BuyNowButton, ExpressPayButtons } from '../checkout/ExpressButtons';
import { StoreAvailability } from '../omni/OmniStorefront';
import { ProductQuestionLink } from '../service/ShopService';
import { shopSlug } from '../checkout/ui';
import { CmsBlocks, BrandTeaser } from './CmsViews';
import { ShopLook, productImg } from './proKit';
import { toonPrijs } from './geld';
import { ProIcon } from './ProIcons';
import { useLoad } from './storeData';
import { merchantHidden } from '../merchantVisibility';
import { ColorwayChoice } from './ColorwayChoice';
import { tShop, winkelWoord } from './shopTexts';
import { deliveryText as estimateText, returnCheckText } from '../levering';
import { productAlt } from '../legal/a11y';
import { productPath } from '../productPath';
import { ReportLink } from '../legal/LegalPages';
import { SizeAdviceNote } from '../sizing/SizeAdvice';
import UgcGallery from './UgcGallery';
import ProductSafety from './ProductSafety';
import { shownAttributes, attrLabel, attrValue, deliveryText } from './ProProduct';
import { keySpecs, bikeType, splitSize, keuzeNaam, frameFor, isBike, leaseMonthly, TAX_BRACKETS, LENGTHS, imgAttrs } from './sportKit';
import { SportModal } from './SportFinder';
import { SportCard } from './SportCards';
import { kies, nieuw } from './vorm'; // vorige of nieuwe vorm van de winkel

const enc = encodeURIComponent;
function nav(go, to) { return (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); go(to); }; }
const pctLabel = (x) => `${String(Math.round(x * 1000) / 10).replace('.', ',')}%`;

// ── Recent bekeken (alleen in deze browser) ──────────────────────────────────
const recentKey = () => `nimbi-sport-recent-${shopSlug()}`;
function readRecent() { try { const v = JSON.parse(localStorage.getItem(recentKey()) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } }
function useRecent(p, price) {
  const [list, setList] = useState([]);
  useEffect(() => {
    const prev = readRecent().filter((x) => x && x.ref && x.ref !== p.ref);
    setList(prev.slice(0, 6));
    const me = { ref: p.ref, slug: p.slug || null, title: p.title, brand: p.brand || null, image: productImg((p.images || [])[0] || p.image) || null, price: price ?? null };
    try { localStorage.setItem(recentKey(), JSON.stringify([me, ...prev].slice(0, 12))); } catch { /* vol of uit: dan niet onthouden */ }
  }, [p.ref]); // eslint-disable-line react-hooks/exhaustive-deps
  return list;
}

function RecentlyViewed({ items, root, go, eur }) {
  if (!items.length) return null;
  return (
    <section className="shop-sport-band" aria-labelledby="shop-sport-recent">
      <div className="shop-sport-bandhead">
        <p className="shop-sport-eyebrow">{tNL("Persoonlijk")}</p>
        <h2 id="shop-sport-recent" className="shop-sport-display">{tNL("Recent bekeken.")}</h2>
      </div>
      <ul className="shop-sport-recent">
        {items.map((x) => {
          const to = productPath(x);
          return (
            <li key={x.ref}>
              <a href={`${root}${to}`} onClick={nav(go, to)}>
                <span className="shop-sport-recent-img">{productImg(x.image) && <img {...imgAttrs(productImg(x.image), '(min-width: 1024px) 18vw, 45vw', 640)} width={320} height={320} alt="" loading="lazy" />}</span>
                <span className="shop-sport-recent-title">{x.title}</span>
                {x.price != null && <span className="shop-sport-recent-price">{eur(x.price)}</span>}
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Similar({ api, p, root, go }) {
  const { money } = useContext(ShopLook);
  const cat = String(p.category || '');
  const [d] = useLoad(api, cat ? `sim|${cat}` : null, () => api(`/products?limit=5&categories=${enc(cat)}`));
  const items = (d?.products || []).filter((x) => x.ref !== p.ref).slice(0, 4);
  if (!items.length) return null;
  return (
    <section className="shop-sport-band" aria-labelledby="shop-sport-similar">
      <div className="shop-sport-bandhead">
        <p className="shop-sport-eyebrow">{tNL("Vergelijkbaar")}</p>
        <h2 id="shop-sport-similar" className="shop-sport-display">{tNL("Ook bekeken.")}</h2>
      </div>
      <div className="shop-sport-grid shop-sport-grid--4">{items.map((x, i) => <SportCard key={x.ref} p={x} i={i + 3} go={go} root={root} money={money} />)}</div>
    </section>
  );
}

// ── Galerij ──────────────────────────────────────────────────────────────────
function Gallery({ images, p, alt, badge, deal, video, showVideo, setShowVideo }) {
  const [cur, setCur] = useState(0);
  const start = useRef(null);
  useEffect(() => { setCur(0); }, [images.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps
  const n = images.length;
  const step = (d) => setCur((c) => ((c + d) % n + n) % n);
  return (
    <div className="shop-sport-gallery">
      {showVideo && video ? <ProductVideo video={video} start style={{ marginTop: 0 }} /> : (
        <div className="shop-sport-stage"
          onPointerDown={(e) => { if (e.pointerType !== 'mouse') start.current = e.clientX; }}
          onPointerUp={(e) => { if (start.current == null) return; const dx = e.clientX - start.current; start.current = null; if (Math.abs(dx) > 40 && n > 1) step(dx < 0 ? 1 : -1); }}>
          {images[cur] && <img {...imgAttrs(images[cur], '(min-width: 1024px) 55vw, 100vw')} width={1200} height={900} alt={cur === 0 ? alt : tNLt`${p.title}, foto ${cur + 1}`} fetchpriority={cur === 0 ? 'high' : undefined} />}
          {(badge || deal) && <span className="shop-sport-badges">{badge && <span className="shop-sport-badge">{badge}</span>}{deal && <span className="shop-sport-deal">{deal}</span>}</span>}
          {n > 1 && <>
            <button type="button" className="shop-sport-roundbtn shop-sport-stage-prev" onClick={() => step(-1)} aria-label={tNL("Vorige foto")}><ProIcon name="left" size={18} /></button>
            <button type="button" className="shop-sport-roundbtn shop-sport-stage-next" onClick={() => step(1)} aria-label={tNL("Volgende foto")}><ProIcon name="right" size={18} /></button>
          </>}
        </div>
      )}
      {(n > 1 || video) && (
        <div className="shop-sport-thumbs">
          {images.map((u, i) => (
            <button key={u} type="button" aria-label={tNLt`Foto ${i + 1} van ${n}`} aria-current={!showVideo && i === cur ? 'true' : undefined} onClick={() => { setShowVideo(false); setCur(i); }}>
              <img {...imgAttrs(u, '96px', 320)} width={160} height={120} alt="" loading="lazy" />
            </button>
          ))}
          {video && <VideoThumb video={video} className="shop-sport-thumbvideo" active={showVideo} onClick={() => setShowVideo(true)} />}
        </div>
      )}
    </div>
  );
}

// ── Fiets van de zaak ────────────────────────────────────────────────────────
function LeaseWidget({ price, eur }) {
  const [tax, setTax] = useState(0);
  const m = leaseMonthly(price, TAX_BRACKETS[tax]);
  if (m == null) return null;
  return (
    <div className="shop-sport-lease">
      <div className="shop-sport-lease-row">
        <span className="shop-sport-chip">{tNL("Fiets van de zaak")}</span>
        <span><b>{tNLt`Ongeveer ${eur(m)} per maand`}</b> <span className="shop-sport-muted">{tNL("netto")}</span></span>
      </div>
      <div className="shop-sport-lease-row">
        <span className="shop-sport-muted">{tNL("Jouw belastingtarief")}</span>
        <span className="shop-sport-seg" role="group" aria-label={tNL("Belastingtarief")}>
          {TAX_BRACKETS.map((t, i) => <button key={t} type="button" aria-pressed={tax === i} onClick={() => setTax(i)}>{pctLabel(t)}</button>)}
        </span>
      </div>
      <p className="shop-sport-small">{tNL("Indicatie: je betaalt belasting over 7% van de nieuwprijs per jaar. Vraag je werkgever naar de regeling.")}</p>
    </div>
  );
}

// ── Configurator ─────────────────────────────────────────────────────────────
function Configurator({ p, sizeVariants, variant, pick, colorways, colorway, pickColorway, dotOf, preorder, price, eur, onAdd, onClose }) {
  const split = sizeVariants.map((v) => ({ v, ...splitSize(v.size) }));
  const frames = [...new Set(split.map((x) => x.frame).filter(Boolean))];
  const batteries = [...new Set(split.map((x) => x.battery).filter(Boolean))];
  const steps = [frames.length > 1 && 'frame', batteries.length > 1 && 'battery', colorways.length > 1 && 'color', 'sum'].filter(Boolean);
  const [i, setI] = useState(0);
  const [len, setLen] = useState(null);
  const cur = variant ? splitSize(variant.size) : { frame: null, battery: null };
  const advice = len != null ? frameFor(LENGTHS()[len][1], frames) : null;
  const ok = (v) => v.in_stock || !!preorder;
  const choose = (frame, battery) => {
    const hit = split.find((x) => x.frame === frame && (!batteries.length || x.battery === battery) && ok(x.v))
      || split.find((x) => x.frame === frame && ok(x.v));
    if (hit) pick(hit.v);
  };
  const label = { frame: tNL("Framemaat"), battery: tNL("Accu"), color: tNL("Kleur"), sum: tNL("Overzicht") };
  const k = steps[i];
  return (
    <SportModal label={tNL("Configureer")} onClose={onClose}>
      <div className="shop-sport-config">
        <p className="shop-sport-eyebrow">{p.brand}</p>
        <h2 className="shop-sport-display shop-sport-config-h">{tNL("Stel je fiets samen.")}</h2>
        <ol className="shop-sport-steps" aria-label={tNL("Stappen")}>
          {steps.map((s, x) => <li key={s} aria-current={x === i ? 'step' : undefined} data-done={x < i ? '1' : undefined}>{x < i ? <button type="button" onClick={() => setI(x)}>{label[s]}</button> : <span>{label[s]}</span>}</li>)}
        </ol>
        {k === 'frame' && <>
          <p className="shop-sport-small">{tNL("Weet je je maat niet? Kies je lengte, dan geven we een advies.")}</p>
          <div className="shop-sport-seg shop-sport-seg--wrap" role="group" aria-label={tNL("Lengte")}>
            {LENGTHS().map(([l], x) => <button key={l} type="button" aria-pressed={len === x} onClick={() => setLen(x)}>{l}</button>)}
          </div>
          <div className="shop-sport-opts shop-sport-opts--3">
            {frames.map((f) => {
              const any = split.some((x) => x.frame === f && ok(x.v));
              return <button key={f} type="button" className="shop-sport-opt" disabled={!any} aria-pressed={cur.frame === f} onClick={() => choose(f, cur.battery || batteries[0])}>
                <span>{f}</span>{advice === f && <span className="shop-sport-chip">{tNL("Advies")}</span>}{!any && <span className="shop-sport-muted">{tNL("Uitverkocht")}</span>}</button>;
            })}
          </div>
        </>}
        {k === 'battery' && (
          <div className="shop-sport-opts">
            {batteries.map((b) => {
              const hit = split.find((x) => x.battery === b && x.frame === (cur.frame || frames[0]));
              return <button key={b} type="button" className="shop-sport-opt" disabled={hit && !ok(hit.v)} aria-pressed={cur.battery === b} onClick={() => choose(cur.frame || frames[0], b)}>
                <span>{b}</span>{hit && <span className="shop-sport-mono">{eur(hit.v.price)}</span>}</button>;
            })}
          </div>
        )}
        {k === 'color' && <ColorwayChoice colorways={colorways} value={colorway ?? null} onPick={pickColorway} dotOf={dotOf} />}
        {k === 'sum' && (
          <dl className="shop-sport-sum">
            <div><dt>{tNL("Model")}</dt><dd>{p.title}</dd></div>
            {cur.frame && <div><dt>{tNL("Framemaat")}</dt><dd>{cur.frame}</dd></div>}
            {cur.battery && <div><dt>{tNL("Accu")}</dt><dd>{cur.battery}</dd></div>}
            {colorways.length > 1 && <div><dt>{tNL("Kleur")}</dt><dd>{colorways.find((c) => c.key === colorway)?.label || ''}</dd></div>}
            <div><dt>{tNL("Totaal")}</dt><dd className="shop-sport-display">{eur(price)}</dd></div>
          </dl>
        )}
        <div className="shop-sport-config-btns">
          {i > 0 && <button type="button" className="shop-sport-btn shop-sport-btn--ghost" onClick={() => setI(i - 1)}>{tNL("Terug")}</button>}
          {k !== 'sum' ? <button type="button" className="shop-sport-btn shop-sport-btn--ink" disabled={k === 'frame' && !cur.frame} onClick={() => setI(i + 1)}>{tNL("Volgende")}</button>
            : <button type="button" className="shop-sport-btn shop-sport-btn--cart" disabled={!variant} onClick={() => { onClose(); onAdd(); }}>{winkelWoord("In winkelwagen")}</button>}
        </div>
      </div>
    </SportModal>
  );
}

// ── Toegevoegd ───────────────────────────────────────────────────────────────
function Added({ p, v, qty, img, eur, m, root, go, onClose }) {
  const size = v?.size || null;
  return (
    <SportModal label={tNL("Toegevoegd aan je winkelmand")} onClose={onClose} wide>
      <div className="shop-sport-added">
        <div className="shop-sport-added-media">
          <span className="shop-sport-added-pill"><ProIcon name="check" size={13} />{tNL("Toegevoegd")}</span>
          {img && <img {...imgAttrs(img, '(min-width: 700px) 45vw, 100vw', 960)} alt="" />}
          <p className="shop-sport-eyebrow">{p.brand}</p>
          <p className="shop-sport-added-title">{p.title}</p>
          <p>{eur(v?.price)}{size ? ` / ${size}` : ''}</p>
        </div>
        <div className="shop-sport-added-body">
          <h2 className="shop-sport-display">{tNL("In je winkelmand.")}</h2>
          {m?.free_shipping_from != null && Number(m.free_shipping_from) > 0 && <p className="shop-sport-muted">{tNLt`Gratis bezorgd vanaf ${eur(m.free_shipping_from)}`}</p>}
          <dl className="shop-sport-sum">
            <div><dt>{tNL("Product")}</dt><dd>{p.title}</dd></div>
            {size && <div><dt>{tNL("Maat")}</dt><dd>{size}</dd></div>}
            <div><dt>{tNL("Aantal")}</dt><dd>{qty}</dd></div>
            <div><dt>{tNL("Prijs")}</dt><dd>{eur((v?.price || 0) * qty)}</dd></div>
          </dl>
          <div className="shop-sport-added-btns">
            <a href={`${root}/afrekenen`} className="shop-sport-btn shop-sport-btn--ink" onClick={(e) => { nav(go, '/afrekenen')(e); onClose(); }}>{winkelWoord("Afrekenen")}</a>
            <a href={`${root}/winkelwagen`} className="shop-sport-btn shop-sport-btn--ghost" onClick={(e) => { nav(go, '/winkelwagen')(e); onClose(); }}>{tNL("Naar winkelmand")}</a>
            <button type="button" className="shop-sport-btn shop-sport-btn--ghost" onClick={onClose}>{tNL("Verder winkelen")}</button>
          </div>
        </div>
      </div>
    </SportModal>
  );
}

export function SportProductView(props) {
  const { p, variant, setVariant, qty, setQty, msg, err, setErr, ins, setIns, extras, plus = {}, pers, setPers, missing, preorder, add, ready, lineFor,
    api, go, token, wish, compare, wcfg, root = '', eur, swatchOf, textOnly, Err } = props;
  const colorways = Array.isArray(props.colorways) ? props.colorways : [];
  const pickColorway = props.pickColorway || (() => {});
  const sizeVariants = Array.isArray(props.sizeVariants) ? props.sizeVariants : p.variants;
  const base = props.baseVariant !== undefined ? props.baseVariant : p.variants[0];
  const { info } = useContext(ShopLook);
  const [showVideo, setShowVideo] = useState(false);
  const [incl, setIncl] = useState(true);
  const [config, setConfig] = useState(false);
  const [added, setAdded] = useState(null);
  const hasVideo = !!videoMode(extras?.video);
  const images = (Array.isArray(props.images) ? props.images : (p.images || [])).slice(0, 8);
  const { price, list, from } = toonPrijs(sizeVariants, variant, base); // nog niets gekozen en de prijzen verschillen: "vanaf"
  const onSale = list != null && price != null && Number(list) > Number(price) + 0.004;
  const desc = textOnly(p.description);
  const parts = String(p.category || '').split('>').map((x) => x.trim()).filter(Boolean);
  const m = p.merchant || {};
  const attrs = useMemo(() => shownAttributes(p.attributes), [p.attributes]);
  const specs = keySpecs(attrs, 4);
  const kind = bikeType(attrs, p.category);
  const bike = isBike(attrs, p.category, price);
  const recent = useRecent(p, price);
  const anyStock = sizeVariants.some((v) => v.in_stock);
  const estimate = anyStock ? estimateText(p.delivery) : null;
  const returnText = returnCheckText(info);
  const stockText = !variant ? (anyStock ? tNL("Op voorraad") : preorder ? tNL("Vooruitbestellen") : tNL("Uitverkocht"))
    : !variant.in_stock ? (preorder ? tNL("Vooruitbestellen") : tNL("Uitverkocht"))
      : variant.stock != null && variant.stock <= 5 ? tNLt`Nog ${variant.stock} op voorraad` : tNL("Op voorraad");
  const service = [
    { icon: 'truck', k: tNL("Bezorging"), v: estimate || (m.shipping_days ? deliveryText(m.shipping_days) : null) },
    { icon: 'box', k: tNL("Verzendkosten"), v: m.free_shipping_from != null ? (Number(m.free_shipping_from) === 0 ? tNL("Gratis verzending") : tNLt`Gratis vanaf ${eur(m.free_shipping_from)}`) : null },
    { icon: 'return', k: tNL("Retour"), v: returnText },
    { icon: 'check', k: tNL("Voorraad"), v: stockText },
  ].filter((x) => x.v);
  const split = sizeVariants.map((v) => ({ v, ...splitSize(v.size) }));
  const frames = [...new Set(split.map((x) => x.frame).filter(Boolean))];
  const batteries = [...new Set(split.map((x) => x.battery).filter(Boolean))];
  const sized = sizeVariants.filter((v) => v.size);
  const onlyOne = sizeVariants.length === 1 && !sizeVariants[0].size && !sizeVariants[0].color;
  const single = sizeVariants.length === 1;
  const eenKleur = new Set(sizeVariants.map((v) => v.color || '')).size === 1 && sizeVariants.every((v) => v.size); // één kleur: die hoeft niet bij elke maat
  const maxQty = Math.max(1, Math.min(10, variant && !variant.in_stock && preorder ? 10 : variant?.stock ?? 10));
  const pick = (v) => { setVariant(v); setErr(null); };
  const ok = (v) => v.in_stock || !!preorder;
  const cur = variant ? splitSize(variant.size) : { frame: null, battery: null };
  const pickPart = (frame, battery) => {
    const hit = split.find((x) => x.frame === frame && x.battery === battery && ok(x.v)) || split.find((x) => x.frame === frame && ok(x.v)) || split.find((x) => x.battery === battery && ok(x.v));
    if (hit) pick(hit.v);
  };
  // Een product met één uitvoering: die is meteen gekozen.
  useEffect(() => { if (single && !variant && ok(sizeVariants[0])) setVariant(sizeVariants[0]); }, [p.ref, single]); // eslint-disable-line react-hooks/exhaustive-deps
  const addRef = useRef(null); const sizesRef = useRef(null);
  const [bar, setBar] = useState(false);
  useEffect(() => {
    const el = addRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = (nieuw() ? new IntersectionObserver(([e]) => setBar(!e.isIntersecting && (window.innerWidth <= 900 || e.boundingClientRect.top < 0))) : new IntersectionObserver(([e]) => setBar(!e.isIntersecting))); // op een breed scherm pas als je de knop voorbij bent
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const needSize = sized.length > 0 && !variant?.size;
  const knoptekst = needSize ? (frames.length && sized.some((v) => /cm/.test(v.size)) ? tNL("Kies een framemaat") : tNL("Kies een maat")) : winkelWoord("In winkelwagen"); // op de koopknop en op de balk onderaan
  const onAdd = async () => {
    if (!ready()) { if (sizesRef.current) sizesRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    const v = variant;
    await add();
    setAdded({ v, qty, at: Date.now() });
  };
  const shown = incl ? price : (price != null ? Number(price) / 1.21 : null);
  const off = onSale ? Number(list) - Number(price) : 0;
  const alt = p.image_alt?.[images[0]] || productAlt(p, colorways.find((c) => c.key === props.colorway)?.label || null);
  const benefits = [anyStock ? tNL("Op voorraad") : null, estimate, returnText].filter(Boolean).slice(0, 3);
  const canConfigure = bike && (frames.length > 1 || batteries.length > 1 || colorways.length > 1);
  const dotOf = (c) => swatchColor(c, plus.swatches, swatchOf);
  return (
    <div className="shop-sport-pdp-page">
      <div className="shop-sport-stickybuy" hidden={!bar}>
        <span className="shop-sport-stickybuy-title">{images[0] && <img {...imgAttrs(images[0], '56px', 160)} width={112} height={84} alt="" />}<span><b>{p.title}</b><span>{nieuw() && (from && <small className="shop-vanaf">{tNL("vanaf")} </small>)}{eur(price)}</span></span></span>
        <button type="button" className="shop-sport-btn shop-sport-btn--cart" onClick={needSize ? () => sizesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }) : onAdd}>
          {knoptekst}
        </button>
      </div>
      <nav aria-label={tNL("Kruimelpad")} className="shop-sport-crumbs shop-sport-crumbs--pdp">
        <a href={root || '/'} onClick={nav(go, '/')}>{tNL("Home")}</a>
        {parts.map((part, i) => {
          const path = parts.slice(0, i + 1).join(' > ');
          return <React.Fragment key={path}><span aria-hidden="true">/</span><a href={`${root}/?categorie=${enc(path)}`} onClick={nav(go, `/?categorie=${enc(path)}`)}>{tShop(part)}</a></React.Fragment>;
        })}
      </nav>
      <div className="shop-sport-pdp">
        <Gallery images={images} p={p} alt={alt} badge={kind} deal={onSale ? `−${eur(off)}` : null} video={hasVideo ? extras.video : null} showVideo={showVideo} setShowVideo={setShowVideo} />
        <div className="shop-sport-buy">
          {p.brand && <a className="shop-sport-eyebrow shop-sport-brandlink" href={`${root}/?merk=${enc(p.brand)}`} onClick={nav(go, `/?merk=${enc(p.brand)}`)}>{p.brand}</a>}
          <h1 className="shop-sport-display shop-sport-h1">{p.title}</h1>
          {kind && <p className="shop-sport-muted shop-sport-sub">{kind}</p>}
          {benefits.length > 0 && <ul className="shop-sport-benefits">{benefits.map((b) => <li key={b}><ProIcon name="check" size={13} />{b}</li>)}</ul>}
          {specs.length > 0 && (
            <dl className="shop-sport-keyspecs">
              {specs.map((x) => <div key={x.k}><dt>{attrLabel(x.k)}</dt><dd>{attrValue(x.value)}</dd></div>)}
            </dl>
          )}
          {!canConfigure && <ColorwayChoice colorways={colorways} value={props.colorway ?? null} onPick={pickColorway} dotOf={dotOf} />}
          {!onlyOne && !single && (
            <div ref={sizesRef} className="shop-sport-choose">
              <div className="shop-sport-label"><span>{keuzeNaam(sized.map((v) => v.size))}</span><SizeChart chart={extras?.size_chart} /></div>
              {batteries.length > 0 ? <>
                <div className="shop-sport-sizes">
                  {frames.map((f) => {
                    const any = split.some((x) => x.frame === f && ok(x.v));
                    return <button key={f} type="button" className="shop-sport-size" disabled={!any} aria-pressed={cur.frame === f} onClick={() => pickPart(f, cur.battery || batteries[0])}>{f}{!any && <span className="shop-sr-only"> {tNL("Uitverkocht")}</span>}</button>;
                  })}
                </div>
                <div className="shop-sport-label"><span>{tNL("Accu")}</span></div>
                <div className="shop-sport-sizes">
                  {batteries.map((b) => <button key={b} type="button" className="shop-sport-size" aria-pressed={cur.battery === b} onClick={() => pickPart(cur.frame || frames[0], b)}>{b}</button>)}
                </div>
              </> : (
                <div className="shop-sport-sizes">
                  {sizeVariants.map((v) => {
                    const orderable = ok(v);
                    return (
                      <button key={v.sku_ref} type="button" className="shop-sport-size" disabled={!orderable} aria-pressed={variant?.sku_ref === v.sku_ref}
                        data-preorder={!v.in_stock && preorder ? '1' : undefined} title={!v.in_stock && preorder ? preorder.text : undefined} onClick={() => pick(v)}>
                        {[v.size, kies(colorways.length, colorways.length || eenKleur) ? null : v.color].filter(Boolean).join(' / ') || tNL("Standaard")}
                        {!orderable && <span className="shop-sr-only"> {tNL("Uitverkocht")}</span>}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          {canConfigure && (
            <div className="shop-sport-configrow">
              <ColorwayChoice colorways={colorways} value={props.colorway ?? null} onPick={pickColorway} dotOf={dotOf} />
              <button type="button" className="shop-sport-btn shop-sport-btn--ink" onClick={() => setConfig(true)}><ProIcon name="ruler" size={16} />{tNL("Configureer")}</button>
            </div>
          )}
          <SizeAdviceNote api={api} product={p} sizes={sizeVariants.map((v) => v.size).filter(Boolean)} token={token} selected={variant?.size || null} hideGuest={!!ins?.fit} go={go}
            onPick={(size) => { const v = sizeVariants.find((x) => x.size === size && ok(x)); if (v) pick(v); }} />
          <div className="shop-sport-pricebox">
            <div className="shop-sport-pricerow">
              <span className="shop-sport-display shop-sport-pdp-price">{nieuw() && (from && <small className="shop-vanaf">{tNL("vanaf")} </small>)}{eur(shown)}</span>
              {onSale && <s className="shop-sport-old"><span className="shop-sr-only">{tNL("Oude prijs")} </span>{eur(incl ? list : Number(list) / 1.21)}</s>}
              {onSale && <span className="shop-sport-chip shop-sport-chip--deal">{tNLt`${eur(off)} korting`}</span>}
            </div>
            <span className="shop-sport-seg shop-sport-seg--small" role="group" aria-label={tNL("Prijs tonen")}>
              <button type="button" aria-pressed={incl} onClick={() => setIncl(true)}>{tNL("Incl. btw")}</button>
              <button type="button" aria-pressed={!incl} onClick={() => setIncl(false)}>{tNL("Excl. btw")}</button>
            </span>
          </div>{!nieuw() && (bike && <LeaseWidget price={price} eur={eur} />)}
          <PreorderNotice preorder={preorder} variant={variant} />
          <StoreAvailability api={api} refId={p.ref} variant={variant} />
          <Personalisation fields={extras?.personalisation} values={pers} onChange={setPers} missing={missing} />
          {props.typeBox || null}
          <div ref={addRef} className="shop-sport-addrow">
            <select aria-label={tNL("Aantal")} value={qty} onChange={(e) => setQty(Number(e.target.value))}>
              {Array.from({ length: maxQty }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
            </select>
            <button type="button" className="shop-sport-btn shop-sport-btn--cart shop-sport-add" onClick={onAdd}><ProIcon name="bag" size={17} />{kies(tNL("In winkelwagen"), knoptekst)}</button>
          </div>
          <Err text={err} />
          {msg && !added && <div role="status" className="shop-sport-msg">{msg} <a href={`${root}/winkelwagen`} onClick={nav(go, '/winkelwagen')}>{tNL("Naar winkelwagen")}</a></div>}
          {nieuw() && (bike && <LeaseWidget price={price} eur={eur} />)}{/* onder de knop: die moet op een gewoon scherm meteen te zien zijn */}
          {service.length > 0 && (
            <ul className="shop-sport-trust">
              {service.map((x) => <li key={x.k}><span className="shop-sport-trust-icon"><ProIcon name={x.icon} size={16} /></span><span><b>{x.k}</b><span>{x.v}</span></span></li>)}
            </ul>
          )}
          {(plus.express?.buy_now || wish || compare) && (
            <div className="shop-sport-secondary">
              {plus.express?.buy_now && <BuyNowButton className="shop-sport-textbtn" api={api} go={go} line={lineFor} validate={ready} onError={setErr} />}
              {wish && <button type="button" className="shop-sport-textbtn" aria-pressed={wish.refs.includes(p.ref)} onClick={() => wish.toggle(p.ref)}>
                <ProIcon name="heart" size={16} />{wish.refs.includes(p.ref) ? tNL("Op je verlanglijst") : tNL("Op verlanglijst")}</button>}
              {compare && <button type="button" className="shop-sport-textbtn" aria-pressed={compare.refs.includes(p.ref)} onClick={() => compare.toggle(p.ref)}>
                {compare.refs.includes(p.ref) ? tNL("Niet vergelijken") : tNL("Vergelijken")}</button>}
            </div>
          )}
          {(plus.express?.apple_pay || plus.express?.google_pay) && <div><ExpressPayButtons api={api} go={go} plus={plus} token={token} root={root} express validate={ready}
            estimate={(price ?? 0) * qty} getCart={async () => { const c = await api('/cart', { method: 'POST', body: { lines: [lineFor()] } }); if (c.unavailable?.length || !c.quote?.parts?.length) throw new Error(tNL("Dit artikel is nu niet leverbaar.")); return c; }} /></div>}
          <ProductExtras api={api} refId={p.ref} variant={variant} product={p} go={go} onData={setIns} hideDelivery={!!estimate}
            icon={(name) => <ProIcon name={name} size={15} style={{ display: 'inline-block', verticalAlign: '-2px' }} />} />
          <ProductQuestionLink api={api} go={go} refId={p.ref} />
          {p.merchant && !merchantHidden() && <div className="shop-sport-merchant">{tNL("Verkocht en verzonden door")} <b>{p.merchant.name}</b>{wcfg?.reviews?.merchant_reviews !== false && <MerchantScore api={api} slug={p.merchant.slug} />}</div>}
          <ReportLink go={go} root={root} refId={p.ref} />
        </div>
      </div>
      {(desc || attrs.length > 0) && (
        <section className="shop-sport-dossier" aria-labelledby="shop-sport-dossier-h">
          <div className="shop-sport-dossier-head">
            <p className="shop-sport-eyebrow">{tNL("Specificaties")}</p>
            <h2 id="shop-sport-dossier-h" className="shop-sport-display">{tNL(kies("Technisch dossier.", "Technisch dossier"))}</h2>
          </div>
          <div className="shop-sport-dossier-body">
            {desc && <div><h3 className="shop-sport-colhead">{bike ? tNL("Over deze fiets") : tNL("Over dit product")}</h3><div className="shop-sport-desc">{desc}</div></div>}
            {attrs.length > 0 && <div><h3 className="shop-sport-colhead">{tNL("Specificaties")}</h3><dl className="shop-sport-spectable">{attrs.slice(0, 30).map(([k, v]) => <div key={k}><dt>{attrLabel(k)}</dt><dd>{attrValue(v)}</dd></div>)}</dl></div>}
            {p.brand && <BrandTeaser api={api} brand={p.brand} root={root} go={go} />}
            <CmsBlocks api={api} placement="product_info" brand={p.brand || null} category={p.category || null} root={root} go={go} />
            <ProductSafety safety={p.safety} />
          </div>
        </section>
      )}
      {!desc && !attrs.length && <CmsBlocks api={api} placement="product_info" brand={p.brand || null} category={p.category || null} root={root} go={go} style={{ marginTop: 32 }} />}
      {!desc && !attrs.length && p.safety && <div style={{ maxWidth: 720, marginTop: 24 }}><ProductSafety safety={p.safety} /></div>}
      <Reviews api={api} refId={p.ref} token={token} cfg={wcfg} summary={ins?.review_summary || null} />
      {wcfg?.ugc?.enabled && wcfg?.ugc?.product?.enabled !== false && <UgcGallery api={api} go={go} root={root} placement="product" refId={p.ref} />}
      {wcfg?.reviews?.questions !== false && <Questions api={api} refId={p.ref} />}
      <RecentlyViewed items={recent} root={root} go={go} eur={eur} />
      {/* De eigen rij alleen als de winkel zelf geen aanbevelingen heeft: anders staan er twee keer vergelijkbare fietsen. */}
      <WidgetRows api={api} page="product" refId={p.ref} go={go} token={token} fallback={<Similar api={api} p={p} root={root} go={go} />} />
      {config && <Configurator p={p} sizeVariants={sizeVariants} variant={variant} pick={pick} colorways={colorways} colorway={props.colorway} pickColorway={pickColorway} dotOf={dotOf}
        preorder={preorder} price={price} eur={eur} onAdd={onAdd} onClose={() => setConfig(false)} />}
      {added && !err && <Added p={p} v={added.v} qty={added.qty} img={images[0]} eur={eur} m={m} root={root} go={go} onClose={() => setAdded(null)} />}
    </div>
  );
}
