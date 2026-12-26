// Stijl Fietsen en sport (layout 'sport'): pure hulpjes zonder API en zonder DOM, los te testen (SportSections.test.jsx).
// Kerngetallen uit de kenmerken van de feed, framemaat bij een lichaamslengte, maten met een accukeuze uit elkaar
// halen, en een indicatie voor een fiets van de zaak.

import { tNL } from '../../../i18n/tNL';

/** Naam van de keuze op de productpagina: centimeters (al dan niet met een accu) zijn een framemaat. */
export const keuzeNaam = (maten) => {
  const lijst = (maten || []).map((x) => String(x || '').trim()).filter(Boolean);
  if (!lijst.length) return tNL("Uitvoering");
  return lijst.some((x) => /^\d{2}\s*cm\b/i.test(x) || splitSize(x).battery) ? tNL("Framemaat") : tNL("Maat");
};

const norm = (k) => String(k || '').toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
// Kenmerken die al elders op de kaart of pagina staan, of geen getal zijn.
const SKIP = ['fietstype', 'type', 'doelgroep', 'gender', 'merk', 'brand', 'kleur', 'color', 'maat', 'size'];

/** Hoogstens n korte kenmerken [{ k, value }] voor de specregel (volgorde van de feed). */
export function keySpecs(entries, n = 4) {
  const out = [];
  for (const [k, v] of entries || []) {
    const value = String(v ?? '').trim();
    if (!value || value.length > 26 || SKIP.includes(norm(k))) continue;
    out.push({ k, value });
    if (out.length >= n) break;
  }
  return out;
}

/** Soort fiets uit de kenmerken (Fietstype) of uit de laatste stap van de categorie. */
export function bikeType(attrs, category) {
  const hit = (attrs || []).find(([k]) => ['fietstype', 'type'].includes(norm(k)));
  if (hit && String(hit[1] || '').trim()) return String(hit[1]).trim();
  const parts = String(category || '').split('>').map((x) => x.trim()).filter(Boolean);
  return parts[parts.length - 1] || null;
}

/** "53 cm met 625 Wh" → { frame: '53 cm', battery: '625 Wh' }; zonder "met" alleen frame. */
export function splitSize(size) {
  const m = /^(.+?)\s+met\s+(.+)$/i.exec(String(size || '').trim());
  return m ? { frame: m[1], battery: m[2] } : { frame: String(size || '').trim(), battery: null };
}

/** Getal in centimeters uit een framemaat ("53 cm", "53"), of null. */
const frameCm = (s) => { const m = /^(\d{2})(?:\s*cm)?$/i.exec(String(s || '').trim()); return m ? Number(m[1]) : null; };

/**
 * Framemaat bij een lichaamslengte: de gangbare vuistregel voor een stadsfiets (binnenbeenlengte x 0,66, met een
 * gemiddelde binnenbeenlengte van 47% van de lengte). frames: de maten die het product heeft. Geeft de dichtstbijzijnde
 * maat terug, of null als de maten geen centimeters zijn.
 */
export function frameFor(lengthCm, frames) {
  const want = Number(lengthCm) * 0.47 * 0.66;
  const list = (frames || []).map((f) => [f, frameCm(f)]).filter(([, cm]) => cm);
  if (!want || !list.length) return null;
  return list.reduce((best, cur) => (Math.abs(cur[1] - want) < Math.abs(best[1] - want) ? cur : best))[0];
}

/** Lengtes in de keuzehulp: [label, middenwaarde in cm]. */
export const LENGTHS = () => [[tNL("Tot 1,65 m"), 160], [tNL("1,65 tot 1,75 m"), 170], [tNL("1,75 tot 1,85 m"), 180], [tNL("Vanaf 1,85 m"), 190]];
/** Budgetten in de keuzehulp: [label, min, max]. */
export const BUDGETS = () => [[tNL("Tot 1.000 euro"), 0, 1000], [tNL("1.000 tot 2.500 euro"), 1000, 2500], [tNL("2.500 tot 4.000 euro"), 2500, 4000], [tNL("Vanaf 4.000 euro"), 4000, 0]];

// Fiets van de zaak (2026): de werknemer betaalt belasting over 7% van de consumentenprijs per jaar (bijtelling).
export const LEASE_RATE = 0.07;
export const TAX_BRACKETS = [0.37, 0.495]; // ongeveer het middelste en het hoogste tarief
/** Netto kosten per maand voor de werknemer bij een fiets van de zaak, afgerond op hele euro's. */
export function leaseMonthly(price, tax = TAX_BRACKETS[0]) {
  const p = Number(price);
  if (!(p > 0)) return null;
  return Math.round((p * LEASE_RATE * tax) / 12);
}

/** Is dit een fiets (dan tonen we de keuzehulp-maat, configurator en fiets-van-de-zaak)? */
export function isBike(attrs, category, price) {
  if ((attrs || []).some(([k]) => norm(k) === 'fietstype')) return Number(price) >= 300;
  return /fiets|bike/i.test(String(category || '')) && Number(price) >= 300;
}

// Verkleinde foto's: de server levert /api/beeld/<breedte>/<sleutel> in deze vaste breedtes.
export const IMG_WIDTHS = [160, 320, 480, 640, 960, 1280, 1920];
const OWN_FILE = /^((?:https?:\/\/[^/\s]+)?)\/api\/files\/([A-Za-z0-9/_.-]+)$/;
/** src, srcSet en sizes voor een eigen foto (/api/files/...); een ander adres blijft zoals het is. */
export function imgAttrs(url, sizes, max = 1920) {
  if (!url) return {};
  const m = OWN_FILE.exec(String(url));
  if (!m) return { src: url };
  const ws = IMG_WIDTHS.filter((w) => w <= max);
  const at = (w) => `/api/beeld/${w}/${m[2]}`;
  return { src: at(ws.includes(640) ? 640 : ws[ws.length - 1]), srcSet: ws.map((w) => `${at(w)} ${w}w`).join(', '), sizes };
}
