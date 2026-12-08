/*
 * SASTAVLJENI PODACI SAJTA = predložak delatnosti + izmene iz salon.js.
 *
 * Ovaj fajl se ne menja ručno. Sav kod čita `salon` odavde, nikad direktno iz
 * salon.js, pa uvek dobija kompletne podatke: ono što klijent nije popunio
 * dolazi iz predloška (src/config/delatnosti/).
 *
 * Pravila spajanja:
 *  - polje koje u salon.js ne postoji (ili je null) → iz predloška;
 *  - `pocetna`, `oNama`, `zakazivanje`, `recenzije`, `poklonVaucer` spajaju se
 *    po poljima, pa može da se pregazi samo `pocetna.hero.naslov`;
 *  - prazan niz ili prazan string NIJE „ne postoji” — sakriva sekciju.
 *
 * Pregled druge delatnosti u biraču (demo): sadržaj (naziv, usluge, tekstovi)
 * dolazi iz njenog predloška, a kontakt, adresa, radno vreme i firma ostaju
 * iz salon.js — tako se jedan isti salon vidi kao da radi drugi posao.
 */
import { salon as podesavanja } from './salon.js';
import { DELATNOSTI, PODRAZUMEVANA_DELATNOST } from './delatnosti/index.js';

export { DELATNOSTI };

/** Polja koja pripadaju delatnosti (pri pregledu druge ne važe izmene iz salon.js). */
const SADRZAJ = ['naziv', 'kratkiNaziv', 'slogan', 'opis', 'izborVozila', 'kategorije', 'galerija', 'pocetna', 'oNama', 'recenzije', 'brendovi', 'poklonVaucer', 'pitanja', 'placanje', 'raspored', 'clanarine'];
const PO_POLJIMA = ['pocetna', 'oNama', 'zakazivanje', 'recenzije', 'poklonVaucer', 'izborVozila'];

const jeObjekat = (v) => v && typeof v === 'object' && !Array.isArray(v);

const spoji = (osnova, izmene, dubina = 0) => {
    if (izmene == null) return osnova;
    if (!jeObjekat(osnova) || !jeObjekat(izmene)) return izmene;
    const rez = { ...osnova };
    for (const [k, v] of Object.entries(izmene)) {
        if (v == null) continue;
        // Tekst { sr, en, ru } se ne spaja po jezicima — zamenjuje se ceo.
        rez[k] = dubina < 2 && jeObjekat(v) && jeObjekat(osnova[k]) && !('sr' in v) ? spoji(osnova[k], v, dubina + 1) : v;
    }
    return rez;
};

export const idDelatnosti = (id) => (DELATNOSTI[id] ? id : PODRAZUMEVANA_DELATNOST);

/** Kompletni podaci sajta za delatnost (podrazumevano: onu iz salon.js). */
export const sastaviSalon = (delatnost = podesavanja.delatnost) => {
    const id = idDelatnosti(delatnost);
    const d = DELATNOSTI[id];
    const pregledDruge = id !== idDelatnosti(podesavanja.delatnost);
    // Tim pripada klijentu, ali predložak koji ima svoj tim (treneri, terapeuti)
    // pri pregledu druge delatnosti pokazuje njega — frizeri u fitnes demou ne idu.
    // Isto za radno vreme: teretana sa časom u 7h ne radi od 9h kao demo salon.
    const sadrzaj = [...SADRZAJ, ...['tim', 'radnoVreme'].filter((k) => d.predlozak[k])];
    const vlastito = pregledDruge
        ? Object.fromEntries(Object.entries(podesavanja).filter(([k]) => !sadrzaj.includes(k)))
        : podesavanja;

    const rez = { tim: [], obavestenje: {}, ...d.predlozak };
    for (const [k, v] of Object.entries(vlastito)) {
        if (v == null) continue;
        rez[k] = PO_POLJIMA.includes(k) ? spoji(d.predlozak[k] ?? {}, v) : v;
    }
    rez.delatnost = id;
    rez.delatnostInfo = { naziv: d.naziv, opis: d.opis, schema: d.schema };
    rez.firma = { ...rez.firma, sifraDelatnosti: rez.firma?.sifraDelatnosti || d.sifraDelatnosti };
    rez.kategorije = (rez.kategorije ?? []).map(normalizujKategoriju);
    return rez;
};

/*
 * Dva predloška, dva oblika opisa kategorije.
 *
 * Saloni su pisani sa jednim opisom (`opis: { sr, en }`), a auto-usluge sa
 * kratkom rečenicom (`kratko`) i NIZOM pasusa (`opis: [{ sr, en }, …]`).
 * Komponente prikazuju jedan red, pa bi niz objekata završio direktno u
 * React-u — što je tačno greška koja je oborila prvi build auto delatnosti:
 * „Objects are not valid as a React child (found: object with keys {sr, en})”.
 *
 * Normalizuje se ovde, na jednom mestu, i bez gubitka sadržaja: `opis` je
 * uvek jedan tekst za prikaz u redu, a puni niz pasusa ostaje u `opisi` za
 * komponentu koja ga bude htela.
 */
const normalizujKategoriju = (k) => {
    const nizOpisa = Array.isArray(k.opis) ? k.opis : null;
    return {
        ...k,
        usluge: k.usluge ?? [],
        opis: k.kratko ?? (nizOpisa ? nizOpisa[0] : k.opis),
        ...(nizOpisa ? { opisi: nizOpisa } : {}),
    };
};

/** Podaci sajta sa delatnošću iz salon.js — ono što ide u gotov sajt. */
export const salon = sastaviSalon();
