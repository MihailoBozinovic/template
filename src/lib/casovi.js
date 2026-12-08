/*
 * GRUPNI ČASOVI — raspored, termini časova i slobodna mesta.
 *
 * Individualni termin (šišanje, personalni trening) zauzima jednog radnika i
 * bira se iz mreže slobodnih vremena. Grupni čas je drugačiji: ima STALNO
 * vreme iz nedeljnog rasporeda, instruktora, salu i BROJ MESTA — klijent se
 * prijavljuje na čas, ne bira vreme.
 *
 * FORMAT U PREDLOŠKU DELATNOSTI (src/config/delatnosti/<id>.js)
 *
 *   usluga grupnog časa (u kategorijama, kao svaka usluga):
 *     { id: 'joga-flow', naziv: {…}, trajanje: 60, cena: 1500,
 *       grupni: true, kapacitet: 12, nivo: { sr: 'Svi nivoi', en: 'All levels' } }
 *
 *   raspored — nedeljni, jedan red = jedan čas koji se ponavlja:
 *     raspored: [
 *       { usluga: 'joga-flow', dani: ['pon', 'sre'], vreme: '18:00',
 *         instruktor: 'mila', sala: { sr: 'Velika sala', en: 'Main studio' } },
 *     ]
 *     `instruktor` je id iz `tim`; `kapacitet` može da se pregazi po redu.
 *
 *   članarine i paketi — prikaz na cenovniku (kupuju se u studiju):
 *     clanarine: [
 *       { id: 'mesecna', naziv: {…}, cena: 6500, period: { sr: 'mesečno', en: 'per month' },
 *         opis: {…}, stavke: [{…}, …], istaknuto: true },
 *     ]
 *
 * ZAUZETOST U DEMOU: sajt nema bazu, pa broj zauzetih mesta pravi `zauzetoDemo`
 * — determinističko (isti čas uvek isto), puniji kako se čas približava, a
 * poneki čas je pun. Kad se sajt poveže sa API-jem, ovde dolazi prava lista.
 */
import { danUNedelji, dodajDane, radnoVremeDana, sadaUSalonu, uMinute, uSate } from './vreme.js';

/** Da li usluga ide preko rasporeda (grupni čas). */
export const jeGrupna = (usluga) => Boolean(usluga?.grupni);

/** Da li salon ima raspored grupnih časova. */
export const imaCasove = (salon) => Array.isArray(salon?.raspored) && salon.raspored.length > 0;

/** Da li salon prodaje članarine/pakete. */
export const imaClanarine = (salon) => Array.isArray(salon?.clanarine) && salon.clanarine.length > 0;

/** Ključ jednog održavanja časa: usluga|datum|vreme. */
export const kljucCasa = (uslugaId, datum, vreme) => `${uslugaId}|${datum}|${vreme}`;

/* FNV-1a — mali, stabilan heš za demo zauzetost. */
const hes = (s) => {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) / 4294967295;
};

/**
 * Koliko je mesta zauzeto (demo). Čas za dva dana je pun do ~85%, za dve
 * nedelje ~30%; otprilike svaki deseti čas u narednih nekoliko dana je pun.
 */
export const zauzetoDemo = (kljuc, kapacitet, danaDo) => {
    const r = hes(kljuc);
    if (danaDo <= 4 && r > 0.9) return kapacitet;
    const osnova = Math.max(0.15, 0.85 - danaDo * 0.05);
    return Math.min(kapacitet, Math.max(0, Math.round(kapacitet * (osnova + (r - 0.5) * 0.5))));
};

/** Sve usluge salona po id-ju. */
const uslugePoId = (salon) => Object.fromEntries((salon.kategorije ?? []).flatMap((k) => k.usluge.map((u) => [u.id, { ...u, kategorija: k.id }])));

/**
 * Održavanja časova od `od` (datum, podrazumevano danas) narednih `dana`,
 * sortirano po datumu i vremenu. Preskaču se dani kad salon ne radi (neradni
 * dani iz salon.js) i časovi koji su danas već počeli.
 *
 *   → [{ kljuc, usluga, datum, dan, vreme, od, do, trajanje, instruktor,
 *        sala, kapacitet, zauzeto, slobodno, pun }]
 */
export const terminiCasova = (salon, { od, dana = 14, uslugaId = null, sada = new Date() } = {}) => {
    if (!imaCasove(salon)) return [];
    const { datum: danas, minut } = sadaUSalonu(sada);
    const pocetak = od ?? danas;
    const usluge = uslugePoId(salon);
    const tim = Object.fromEntries((salon.tim ?? []).map((r) => [r.id, r]));
    const rez = [];
    for (let i = 0; i < dana; i++) {
        const datum = dodajDane(pocetak, i);
        if (datum < danas) continue;
        if (!radnoVremeDana(datum, salon)) continue; // salon ne radi (neradni dan ili zatvoreno)
        const dan = danUNedelji(datum);
        for (const r of salon.raspored) {
            if (!r.dani?.includes(dan)) continue;
            if (uslugaId && r.usluga !== uslugaId) continue;
            const u = usluge[r.usluga];
            if (!u) continue;
            const pocMin = uMinute(r.vreme);
            if (datum === danas && pocMin <= minut) continue;
            const kapacitet = r.kapacitet ?? u.kapacitet ?? 10;
            const kljuc = kljucCasa(u.id, datum, r.vreme);
            const zauzeto = zauzetoDemo(kljuc, kapacitet, i + (datum > pocetak ? 0 : 0));
            rez.push({
                kljuc, usluga: u, datum, dan, vreme: r.vreme, od: pocMin, do: pocMin + u.trajanje, trajanje: u.trajanje,
                instruktor: tim[r.instruktor] ?? null, sala: r.sala ?? null,
                kapacitet, zauzeto, slobodno: kapacitet - zauzeto, pun: zauzeto >= kapacitet,
            });
        }
    }
    return rez.sort((a, b) => (a.datum === b.datum ? a.od - b.od : a.datum < b.datum ? -1 : 1));
};

/** Nedeljni raspored za prikaz: { pon: [{ vreme, usluga, instruktor, sala, kapacitet }], … }. */
export const nedeljniRaspored = (salon) => {
    if (!imaCasove(salon)) return {};
    const usluge = uslugePoId(salon);
    const tim = Object.fromEntries((salon.tim ?? []).map((r) => [r.id, r]));
    const rez = {};
    for (const r of salon.raspored) {
        const u = usluge[r.usluga];
        if (!u) continue;
        for (const dan of r.dani ?? []) {
            (rez[dan] ??= []).push({ vreme: r.vreme, od: uMinute(r.vreme), do: uSate(uMinute(r.vreme) + u.trajanje), usluga: u, instruktor: tim[r.instruktor] ?? null, sala: r.sala ?? null, kapacitet: r.kapacitet ?? u.kapacitet ?? 10 });
        }
    }
    for (const d of Object.values(rez)) d.sort((a, b) => a.od - b.od);
    return rez;
};

/**
 * Lista stranica za meni sa „Raspored časova” odmah posle cenovnika — samo kad
 * delatnost ima grupne časove. Teme pozivaju ovo nad svojom listom stranica.
 */
export const saRasporedom = (stavke, salon) => {
    if (!imaCasove(salon) || stavke.includes('raspored')) return stavke;
    const i = stavke.indexOf('cenovnik');
    return i === -1 ? ['raspored', ...stavke] : [...stavke.slice(0, i + 1), 'raspored', ...stavke.slice(i + 1)];
};
