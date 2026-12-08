/*
 * Podaci sajta za panel — za delatnost koja se gleda u ovom browseru.
 *
 * Demo sajt bira delatnost u uglu (frizer, fitness, joga…), pa i panel mora da
 * pokaže tu istu: usluge, tim, raspored časova. Na pravom sajtu (demo: false)
 * pocetnaDelatnost() vraća delatnost iz salon.js i ovo je isto što i sajt.js.
 */
import { sastaviSalon } from '../config/sajt.js';
import { pocetnaDelatnost } from '../lib/tema.js';

export const salon = sastaviSalon(pocetnaDelatnost());
