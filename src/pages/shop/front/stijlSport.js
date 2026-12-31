// Alles van de stijl Sport dat de winkel gebruikt, in één apart bestand (laden via front/stijlen.js).
import { sportCss, sportVorm } from './sportCss';
import { nieuweVorm } from './vorm';

export { SportHeader, SportAnnouncement, SportFooter } from './SportChrome';
export { SportProductGrid } from './SportCards';
export { SportProductView } from './SportProduct';
export { SportCategoryHead, renderSportSection } from './SportSections';
export const css = (scope, layout) => sportCss(scope, nieuweVorm(layout)) + (nieuweVorm(layout) ? sportVorm(scope) : '');
export { keuzeNaam } from './sportKit';
