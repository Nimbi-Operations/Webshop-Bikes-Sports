// Kop, aankondiging en footer in de stijl Fietsen en sport (layout.header = 'sport', layout.footer = 'sport').
// Aankondiging: donkere regel die langzaam doorloopt (staat stil bij "minder beweging").
// Kop: witte plakkende balk met logo, breed zoekveld en rechts account en een winkelmandknop. Daaronder de
// hoofdcategorieën als knoppen; een categorie opent een paneel met links een grote titel, in het midden de
// subcategorieën en rechts de foto. Op de telefoon: logo, winkelmand en een menuknop die een lade van rechts opent
// met het zoekveld en het menu. De kop zet zijn hoogte in --sp-head, zodat de sorteerbalk eronder kan plakken.
// Footer: licht vlak met contact links en de kolommen met lijnen, onderaan betaalmethoden en de juridische regel.
// ThemeLink komt als prop binnen (Link), zodat dit bestand ShopChrome niet importeert. Opmaak: front/sportCss.js.

import React, { useEffect, useRef, useState } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { linkHref, safeImg } from './themeKit';
import { ProIcon } from './ProIcons';
import { returnCheckText } from '../levering';
import { SportFinderHost, openFinder } from './SportFinder';
import { imgAttrs } from './sportKit';
import { nieuw } from './vorm'; // vorige of nieuwe vorm van de winkel

/** true als het scherm smaller is dan px (volgt het draaien van de telefoon). */
export function useNarrow(px = 1024) {
  const q = `(max-width: ${px - 1}px)`;
  const get = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(q).matches;
  const [on, setOn] = useState(get);
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const m = window.matchMedia(q);
    const fn = () => setOn(m.matches);
    fn();
    if (m.addEventListener) m.addEventListener('change', fn); else m.addListener(fn);
    return () => { if (m.removeEventListener) m.removeEventListener('change', fn); else m.removeListener(fn); };
  }, [q]);
  return on;
}

// ── Aankondiging ─────────────────────────────────────────────────────────────
export function SportAnnouncement({ an, root, go, Link, onHide = null }) {
  const msgs = [{ text: an.text, link: an.link }, ...(an.more || [])].filter((m) => m?.text).slice(0, 4);
  if (!msgs.length) return null;
  const track = (hidden) => (
    <span className="shop-sport-ann-track" aria-hidden={hidden ? 'true' : undefined}>
      {msgs.map((m, i) => (
        <span key={i} className="shop-sport-ann-item">
          {m.link && linkHref(m.link) && !hidden ? <Link link={m.link} root={root} go={go}>{m.text}</Link> : m.text}
        </span>
      ))}
    </span>
  );
  return (
    <div role="region" aria-label={tNL("Aankondiging")} className="shop-sport-ann" style={{ background: an.background, color: an.color }}>
      <div className="shop-sport-ann-run">{track(false)}{track(true)}</div>
      {onHide && <button type="button" onClick={onHide} aria-label={tNL("Aankondiging sluiten")}><ProIcon name="close" size={14} /></button>}
    </div>
  );
}

// ── Kop ──────────────────────────────────────────────────────────────────────
function SportMega({ item, Link, root, go, close }) {
  const kids = item.children || [];
  const deep = kids.some((k) => (k.children || []).length);
  const img = safeImg(item.image);
  return (
    <div className="shop-sport-mega" role="region" aria-label={item.label}>
      <div className="shop-sport-mega-in">
        <div className="shop-sport-mega-intro">
          <p className="shop-sport-eyebrow">{tNL("Categorie")}</p>
          <p className="shop-sport-display shop-sport-mega-title">{item.label}{!nieuw() && (".")}</p>
          {item.link && <Link link={item.link} root={root} go={go} onClick={close} className="shop-sport-underline">{tNLt`Alles in ${item.label}`}</Link>}
        </div>
        <div className="shop-sport-mega-cols" data-deep={deep ? '1' : undefined}>
          {deep ? kids.map((k) => (
            <div key={k.id || k.label}>
              <Link link={k.link} root={root} go={go} onClick={close} className="shop-sport-colhead">{k.label}</Link>
              <ul>{(k.children || []).map((g) => <li key={g.id || g.label}><Link link={g.link} root={root} go={go} onClick={close}>{g.label}</Link></li>)}</ul>
            </div>
          )) : (
            <div>
              <p className="shop-sport-colhead">{tNL("Kies een soort")}</p>
              <ul>{kids.map((k) => <li key={k.id || k.label}><Link link={k.link} root={root} go={go} onClick={close}>{k.label}<ProIcon name="right" size={14} /></Link></li>)}</ul>
            </div>
          )}
        </div>
        {img && (
          <Link link={item.link} root={root} go={go} onClick={close} className="shop-sport-mega-photo">
            <img {...imgAttrs(img, '360px', 960)} width={800} height={1000} alt="" loading="lazy" />
            <span className="shop-sport-pill">{tNL("Bekijk")} {item.label}</span>
          </Link>
        )}
      </div>
    </div>
  );
}

function SportDrawerList({ items, Link, root, go, close, depth = 0 }) {
  return (
    <ul className={depth ? 'shop-sport-drawer-sub' : 'shop-sport-drawer-list'}>
      {items.map((it) => (
        <li key={it.id || it.label}>
          {(it.children || []).length ? (
            <details>
              <summary data-sale={it.highlight ? '1' : undefined}>{it.label}<ProIcon name="down" size={16} /></summary>
              {it.link && <Link link={it.link} root={root} go={go} onClick={close} className="shop-sport-drawer-all">{tNLt`Alles in ${it.label}`}</Link>}
              <SportDrawerList items={it.children} Link={Link} root={root} go={go} close={close} depth={depth + 1} />
            </details>
          ) : <Link link={it.link} root={root} go={go} onClick={close} className={it.highlight ? 'shop-sport-sale' : undefined}>{it.label}<ProIcon name="right" size={16} /></Link>}
        </li>
      ))}
    </ul>
  );
}

const here = () => (typeof window === 'undefined' ? '' : decodeURIComponent(window.location.pathname));
const isActive = (link) => { const h = linkHref(link); return !!h && h !== '/' && !h.includes('?') && (here().endsWith(h) || here().includes(`${h}/`)); };

/**
 * Kop. search: het zoekveld uit ShopPage, tools: verlanglijst, account en winkelwagen (pictogrammen met aantal).
 * menu: items uit useMenuItems (groot categoriemenu: de hoofdcategorieën met hun subcategorieën).
 */
export function SportHeader({ theme, shop, root, go, menu, search, tools, Link }) {
  const [open, setOpen] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const narrow = useNarrow(1024);
  const timer = useRef(null);
  const ref = useRef(null);
  const stop = () => { if (timer.current) { clearTimeout(timer.current); timer.current = null; } };
  const close = () => { stop(); setOpen(null); setDrawer(false); };
  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => stop, []);
  useEffect(() => {
    if (!open && !drawer) return undefined;
    const esc = (e) => { if (e.key === 'Escape') closeRef.current(); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open, drawer]);
  useEffect(() => {
    if (!drawer) return undefined;
    const html = document.documentElement; const was = html.style.overflow;
    html.style.overflow = 'hidden';
    return () => { html.style.overflow = was; };
  }, [drawer]);
  // Hoogte van de kop als variabele voor wat eronder plakt (sorteerbalk, koopbalk).
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const set = () => document.documentElement.style.setProperty('--sp-head', `${Math.round(el.getBoundingClientRect().height)}px`);
    const ro = new ResizeObserver(set); ro.observe(el); set();
    return () => ro.disconnect();
  }, []);
  useEffect(() => { if (!narrow) setDrawer(false); }, [narrow]);
  const enter = (e, id) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    stop();
    if (open === id) return;
    if (open || !id) setOpen(id); else timer.current = setTimeout(() => setOpen(id), 120);
  };
  const leave = (e) => { if (e.pointerType && e.pointerType !== 'mouse') return; stop(); timer.current = setTimeout(() => setOpen(null), 220); };
  const logo = safeImg(theme.brand.logo);
  const current = menu.find((it) => it.id === open && (it.children || []).length);
  const main = menu.filter((it) => !it.highlight);
  const extra = menu.filter((it) => it.highlight);
  const finder = <button type="button" className="shop-sport-navlink" onClick={() => { close(); openFinder(); }}>{tNL("Keuzehulp")} <ProIcon name="arrow" size={13} /></button>;
  return (
    <>
      <header ref={ref} className="shop-sport-header" data-sticky={theme.layout.sticky_header ? '1' : undefined} onPointerLeave={leave}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) { stop(); setOpen(null); } }}>
        <div className="shop-sport-top">
          <a href={root || '/'} className="shop-sport-logo" onClick={(e) => { e.preventDefault(); close(); go('/'); }}>
            {logo && <img data-shop-logo src={logo} alt={theme.brand.logo_alt || shop.name} style={{ height: Math.min(40, Number(theme.brand.logo_height) || 32) }} />}
            {(!logo || theme.brand.show_name) && <span>{shop.name}</span>}
          </a>
          {!narrow && <div className="shop-sport-search">{search}</div>}
          <div className="shop-sport-tools">{tools}</div>
          {narrow && menu.length > 0 && (
            <button type="button" className="shop-sport-burger" aria-expanded={drawer} aria-controls="shop-drawer" aria-label={drawer ? tNL("Menu sluiten") : tNL("Menu openen")}
              onClick={() => { setOpen(null); setDrawer((x) => !x); }}><ProIcon name={drawer ? 'close' : 'menu'} /></button>
          )}
        </div>
        {!narrow && menu.length > 0 && (
          <nav aria-label={tNL("Hoofdmenu")} className="shop-sport-nav">
            <ul>
              {main.map((it) => {
                const kids = (it.children || []).length > 0;
                return (
                  <li key={it.id || it.label} onPointerEnter={(e) => enter(e, kids ? it.id : null)}>
                    {kids ? (
                      <button type="button" className={`shop-sport-chipnav${isActive(it.link) ? ' is-on' : ''}`} aria-expanded={open === it.id}
                        onClick={() => { stop(); setOpen(open === it.id ? null : it.id); }}>{it.label}<ProIcon name="down" size={13} /></button>
                    ) : <Link link={it.link} root={root} go={go} onClick={close} className={`shop-sport-chipnav${isActive(it.link) ? ' is-on' : ''}`}>{it.label}</Link>}
                  </li>
                );
              })}
              {extra.length > 0 && <li className="shop-sport-navsep" aria-hidden="true" />}
              {extra.map((it) => <li key={it.id || it.label}><Link link={it.link} root={root} go={go} onClick={close} className="shop-sport-navlink shop-sport-sale">{it.label}</Link></li>)}
              <li className="shop-sport-navend">{finder}</li>
            </ul>
          </nav>
        )}
        {current && !narrow && <SportMega item={current} Link={Link} root={root} go={go} close={close} />}
      </header>
      {drawer && narrow && (
        <div className="shop-sport-drawer-wrap" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
          <nav id="shop-drawer" aria-label={tNL("Menu")} className="shop-sport-drawer">
            <div className="shop-sport-drawer-head">
              <span className="shop-sport-display">{tNL("Menu")}</span>
              <button type="button" className="shop-sport-burger" onClick={close} aria-label={tNL("Menu sluiten")}><ProIcon name="close" /></button>
            </div>
            <div className="shop-sport-drawer-search">{search}</div>
            <SportDrawerList items={menu} Link={Link} root={root} go={go} close={close} />
            <div className="shop-sport-drawer-foot">
              {finder}
              {/* Op de telefoon staan favorieten en account niet in de kop (te smal), dan hier. */}
              <a href={`${root}/verlanglijst`} className="shop-sport-navlink shop-sport-drawer-tool" onClick={(e) => { e.preventDefault(); close(); go('/verlanglijst'); }}>{tNL("Favorieten")}</a>
              <a href={`${root}/account`} className="shop-sport-navlink shop-sport-drawer-tool" onClick={(e) => { e.preventDefault(); close(); go('/account'); }}>{tNL("Mijn account")}</a>
            </div>
          </nav>
        </div>
      )}
      <SportFinderHost go={go} root={root} />
    </>
  );
}

// ── Footer ───────────────────────────────────────────────────────────────────
export function SportFooter({ f, shop, info, cols, legal, ct, socialCol, root, go, before = null, settings = null, Link, payLabel = {}, socialLabel = {} }) {
  const contact = [
    ct.email && [tNL("E-mail"), <a href={`mailto:${ct.email}`}>{ct.email}</a>],
    ct.phone && [tNL("Telefoon"), <a href={`tel:${String(ct.phone).replace(/[^0-9+]/g, '')}`}>{ct.phone}</a>],
    ct.hours && [tNL("Bereikbaar"), ct.hours],
    ct.address && [tNL("Adres"), <span style={{ whiteSpace: 'pre-line' }}>{ct.address}</span>],
  ].filter(Boolean);
  return (
    <footer className="shop-sport-footer">
      {before && <div className="shop-sport-footer-before">{before}</div>}
      <div className="shop-sport-footer-main" style={{ '--n': Math.max(1, cols.length + (socialCol ? 1 : 0)) }}>
        <div className="shop-sport-footer-about">
          <p className="shop-sport-eyebrow">{tNL("Klantenservice")}</p>
          <p className="shop-sport-display shop-sport-footer-name">{shop.name}{!nieuw() && (".")}</p>
          {f.about && <p className="shop-sport-muted">{f.about}</p>}
          {contact.length > 0 && <dl>{contact.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
        </div>
        {cols.map((c, i) => (
          <nav key={`${c.title}-${i}`} aria-label={c.title || tNL("Links")}>
            {c.title && <h2 className="shop-sport-colhead">{c.title}</h2>}
            <ul>{(c.links || []).map((l) => <li key={l.id || l.label}>{l.href ? <a href={l.href}>{l.label}</a> : <Link link={l.link} root={root} go={go}>{l.label}</Link>}</li>)}</ul>
          </nav>
        ))}
        {socialCol && (
          <nav aria-label={tNL("Volg ons")}>
            <h2 className="shop-sport-colhead">{tNL("Volg ons")}</h2>
            <ul>{f.social.map((s) => <li key={s.network}><a href={s.url} target="_blank" rel="noopener noreferrer">{socialLabel[s.network] || s.network}</a></li>)}</ul>
          </nav>
        )}
      </div>
      <div className="shop-sport-footer-bottom">
        {f.payment_icons?.length > 0 && <ul aria-label={tNL("Betaalmethoden")} className="shop-sport-pay">{f.payment_icons.map((p) => <li key={p}>{payLabel[p] || p}</li>)}</ul>}
        <div className="shop-sport-legal">
          <span>{f.copyright || `© ${new Date().getFullYear()} ${shop.name}`}</span>
          {ct.kvk && <span>{tNL("KvK")} {ct.kvk}</span>}
          {ct.vat && <span>{tNL("Btw")} {ct.vat}</span>}
          {legal.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          {(f.legal?.extra || []).map((l) => <Link key={l.id || l.label} link={l.link} root={root} go={go}>{l.label}</Link>)}
          {f.legal?.returns && returnCheckText(info) ? <span>{returnCheckText(info)}</span> : null}
          <button type="button" onClick={() => window.dispatchEvent(new Event('nimbi:cookie-settings'))}>{tNL("Cookie-instellingen")}</button>
          {f.social?.length > 0 && !socialCol && f.social.map((s) => <a key={s.network} href={s.url} target="_blank" rel="noopener noreferrer">{socialLabel[s.network] || s.network}</a>)}
        </div>
        {settings && <div role="group" aria-label={tNL("Land, taal en valuta")} className="shop-sport-footer-settings">{settings}</div>}
      </div>
    </footer>
  );
}
