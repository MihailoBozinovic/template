import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Calendar, Check, ChevronUp, Clock, Search, User, X } from 'lucide-react';
import { useSajt } from '../kontekst/Sajt.jsx';
import { cena, datumDugo, trajanje } from '../lib/format.js';
import { cenaJeOd, cenaZa, opcijeVozila, trajanjeZa } from '../lib/cene.js';
import IzborVozila, { procitajVozilo } from '../components/IzborVozila.jsx';
import { daniZaZakazivanje, danUNedelji, sadaUSalonu, dodajDane, terminiZaDan, uMinute } from '../lib/vreme.js';
import {
    dozvoljeniKorak, greskePodataka, imaCenuOd, linkKanala, posaljiZahtev, stilistiZa, sveUsluge, tekstPoruke,
    ukupnaCena, ukupnoTrajanje, vazeciStilista, vidljiviKoraci, normalizujTelefon,
} from '../lib/zakazivanje.js';
import { napraviIcs, preuzmiIcs } from '../lib/ics.js';
import { zabeleziDogadjaj } from '../lib/pristanak.js';
import { Dugme, Foto, Kontejner, Nadnaslov, Naslov, cx } from '../components/primitivi.jsx';
import ZaglavljeStranice from '../components/ZaglavljeStranice.jsx';
import { KontaktDugmad, useNaKlijentu } from '../components/delovi.jsx';
import { jeGrupna, terminiCasova } from '../lib/casovi.js';

/*
 * ZAKAZIVANJE — pravljeno prvo za telefon (tu se najviše zakazuje):
 *
 *  - kompaktno zaglavlje i traka napretka („Korak 2 od 5 · Frizer”) umesto
 *    velikog naslova stranice, pa usluge kreću u prvom ekranu;
 *  - usluge po kategorijama (čipovi), velika polja za dodir sa jasnim
 *    izborom (kvačica, okvir u boji teme);
 *  - frizer i vreme: dodir bira I prelazi na sledeći korak (kao u
 *    aplikacijama za rezervacije); prvi slobodan dan je već izabran, pa se
 *    vremena vide odmah;
 *  - lepljiva traka na dnu: šta je izabrano i koliko košta (dodir otvara
 *    pregled sa brisanjem), „Nazad” i veliko dugme sa tekstom koji kaže šta
 *    sledi („Izaberite vreme”, „Dalje · 2 usluge”…);
 *  - na desktopu ista logika sa šinom koraka i sažetkom sa strane.
 */

const NACRT = 'zakazivanje.nacrt.v1';
const PRAZNO = { usluge: [], stilista: null, datum: null, vreme: null, korak: 'usluga', podaci: { ime: '', telefon: '', email: '', napomena: '', saglasnost: false } };
const KANAL_IME = { whatsapp: 'WhatsApp', viber: 'Viber', email: 'e-mail' };
const AUTO_DALJE_MS = 260;

const ucitajNacrt = () => {
    try { return { ...PRAZNO, ...JSON.parse(sessionStorage.getItem(NACRT) || '{}') }; } catch { return PRAZNO; }
};

/* ── Spoljni sistem (nacin: 'link') ───────────────────────────────────── */
const ZakazivanjeLinkom = () => {
    const { salon, t } = useSajt();
    return (
        <>
            <ZaglavljeStranice nadnaslov={t.zakazivanje.nadnaslov} naslov={t.zakazivanje.linkNaslov} uvod={t.zakazivanje.linkTekst}>
                <div className="mt-8 space-y-8">
                    <Dugme href={salon.zakazivanje.link} target="_blank" rel="noopener noreferrer">{t.zakazivanje.linkDugme}</Dugme>
                    <div>
                        <p className="nadnaslov m-0 mb-3 opacity-70">{t.zakazivanje.iliKontakt}</p>
                        <KontaktDugmad />
                    </div>
                </div>
            </ZaglavljeStranice>
            <div className="pb-24" />
        </>
    );
};

/* ── Napredak: traka na telefonu, šina koraka na desktopu ─────────────── */
const Napredak = ({ koraci, korak, idiNa }) => {
    const { t } = useSajt();
    const i = koraci.indexOf(korak);
    return (
        <>
            <div className="md:hidden" aria-live="polite">
                <div className="flex items-baseline justify-between gap-3">
                    <p className="m-0 text-sm font-medium">{t.zakazivanje.koraci[korak]}</p>
                    <p className="nadnaslov m-0 opacity-70">{t.zakazivanje.korakOd(i + 1, koraci.length)}</p>
                </div>
                <div className="mt-2.5 flex gap-1" aria-hidden="true">
                    {koraci.map((k, n) => (
                        <span key={k} className="h-1 flex-1 rounded-full transition-colors duration-300" style={{ background: n <= i ? 'rgb(var(--c-brand))' : 'rgb(var(--c-linija) / .15)' }} />
                    ))}
                </div>
            </div>
            <ol className="m-0 hidden list-none gap-2 p-0 md:flex" aria-label={t.zakazivanje.korakOd(i + 1, koraci.length)}>
                {koraci.map((k, n) => (
                    <li key={k} className="flex-1">
                        <button
                            type="button"
                            disabled={n > i}
                            onClick={() => idiNa(k)}
                            aria-current={k === korak ? 'step' : undefined}
                            className={cx('nadnaslov flex w-full flex-col items-start gap-2 border-t-2 pt-3 text-left transition-opacity', n > i && 'opacity-70', n < i && 'hover:opacity-70')}
                            style={{ borderColor: n <= i ? 'rgb(var(--c-brand))' : 'rgb(var(--c-linija) / .2)' }}
                        >
                            <span className="tabular-nums">{n < i ? <Check size={13} className="inline" /> : String(n + 1).padStart(2, '0')}</span>
                            <span>{t.zakazivanje.koraci[k]}</span>
                        </button>
                    </li>
                ))}
            </ol>
        </>
    );
};

/** Kvačica za izabranu stavku. */
const Kvacica = ({ ukljucena, okrugla = true }) => (
    <span
        className={cx('flex h-6 w-6 shrink-0 items-center justify-center border transition-all duration-200', okrugla ? 'rounded-full' : 'rounded-md', ukljucena ? 'scale-100 border-brand bg-brand text-naBrand' : 'border-ink/25')}
        aria-hidden="true"
    >
        {ukljucena && <Check size={14} strokeWidth={2.5} />}
    </span>
);

export default function Zakazivanje() {
    const { salon, t, tx, jezik, p } = useSajt();
    if (salon.zakazivanje.nacin === 'link' && salon.zakazivanje.link) return <ZakazivanjeLinkom />;
    return <Carobnjak salon={salon} t={t} z={t.zakazivanje} tx={tx} jezik={jezik} p={p} />;
}

function Carobnjak({ salon, t, z, tx, jezik, p }) {
    const { search } = useLocation();
    const klijent = useNaKlijentu();
    const [s, setS] = useState(PRAZNO);
    const [greske, setGreske] = useState({});
    const [filterZa, setFilterZa] = useState('svi');
    const [kategorija, setKategorija] = useState('sve');
    const [upit, setUpit] = useState('');
    const [brojDana, setBrojDana] = useState(21);
    const [pregled, setPregled] = useState(false); // sažetak na telefonu (dodir na traku)
    const [slanje, setSlanje] = useState({ stanje: 'ne' }); // ne | salje | uspeh | greska
    const vrh = useRef(null);
    const ucitano = useRef(false);
    const tajmer = useRef(null);

    // Fiksna traka sa sažetkom na dnu (telefon/tablet) ne sme da prekrije kraj footera.
    useEffect(() => {
        document.documentElement.classList.add('ima-donju-traku');
        return () => document.documentElement.classList.remove('ima-donju-traku');
    }, []);

    // Nacrt iz sesije + ?usluga= / ?stilista= iz adrese (samo u browseru, posle hidratacije).
    useEffect(() => {
        const q = new URLSearchParams(search);
        const nacrt = ucitajNacrt();
        const usluga = q.get('usluga');
        const stilista = q.get('stilista');
        if (usluga && sveUsluge(salon).some((u) => u.id === usluga)) { nacrt.usluge = [usluga]; nacrt.korak = 'usluga'; nacrt.datum = null; nacrt.vreme = null; }
        if (stilista && salon.tim.some((r) => r.id === stilista)) nacrt.stilista = stilista;
        // ?cas=usluga|datum|vreme — prijava na grupni čas sa rasporeda: čas je izabran, ide se na podatke.
        const cas = q.get('cas');
        if (cas) {
            const [uId, d, v] = cas.split('|');
            if (terminiCasova(salon, { od: d, dana: 1, uslugaId: uId }).some((x) => x.vreme === v && !x.pun)) {
                Object.assign(nacrt, { usluge: [uId], datum: d, vreme: v, stilista: null, korak: 'podaci' });
            }
        }
        setS(nacrt);
        ucitano.current = true;
        return () => clearTimeout(tajmer.current);
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {
        if (!ucitano.current) return;
        try { sessionStorage.setItem(NACRT, JSON.stringify({ ...s, podaci: { ...s.podaci, saglasnost: false } })); } catch { /* */ }
    }, [s]);

    const sve = useMemo(() => sveUsluge(salon), [salon]);
    const izabrane = s.usluge.map((id) => sve.find((u) => u.id === id)).filter(Boolean);
    const stilisti = izabrane.length ? stilistiZa(izabrane, salon) : salon.tim;
    const stilistaId = izabrane.length ? vazeciStilista(s.stilista, stilisti) : s.stilista;
    // Grupni čas: vreme, instruktor i sala dolaze iz rasporeda — nema mreže vremena ni izbora frizera.
    const grupna = izabrane.length === 1 && jeGrupna(izabrane[0]);
    const casoviUsluge = useMemo(
        () => (klijent && grupna ? terminiCasova(salon, { uslugaId: izabrane[0].id, dana: salon.zakazivanje.danaUnapred ?? 30 }) : []),
        [klijent, grupna, salon, izabrane[0]?.id], // eslint-disable-line react-hooks/exhaustive-deps
    );
    const izabraniCas = grupna && s.datum && s.vreme ? casoviUsluge.find((x) => x.datum === s.datum && x.vreme === s.vreme) ?? null : null;
    const stilista = grupna ? (izabraniCas?.instruktor ?? null) : (salon.tim.find((r) => r.id === stilistaId) ?? null);
    const koraci = vidljiviKoraci(izabrane.length && !grupna ? stilisti.length : 0);
    const korak = dozvoljeniKorak(s.korak, { usluge: izabrane, datum: s.datum, vreme: s.vreme }, koraci);
    // Vozilo je izabrano još na cenovniku i pamti se za posetu; kod delatnosti
    // bez cena po vozilu ostaje null i ništa se ne menja.
    const [vozilo, setVozilo] = useState(procitajVozilo);
    const imaVozila = opcijeVozila(salon).length > 0;
    const minuta = ukupnoTrajanje(izabrane, vozilo, salon);
    const radnici = stilista ? [stilista] : stilisti;
    const kljucRadnika = radnici.map((r) => r.id).join();
    const maks = salon.zakazivanje.maksUsluga ?? 1;

    const dani = useMemo(() => (klijent ? daniZaZakazivanje(salon) : []), [klijent, salon]);
    // Slobodni termini po danu, jednom za sve prikazane dane (dan bez termina je onemogućen).
    const terminiPoDanu = useMemo(() => {
        if (!klijent || !minuta) return {};
        return Object.fromEntries(dani.map((d) => [d, terminiZaDan(d, salon, { trajanje: minuta, radnici })]));
    }, [klijent, minuta, dani, salon, kljucRadnika]); // eslint-disable-line react-hooks/exhaustive-deps
    const terminiDana = (s.datum && terminiPoDanu[s.datum]) || [];

    // Na koraku „Termin”: ako dan nije izabran (ili više nema termina), izaberi prvi slobodan — vremena se vide odmah.
    useEffect(() => {
        if (grupna || korak !== 'termin' || !klijent || !minuta) return;
        if (s.datum && terminiPoDanu[s.datum]?.length) return;
        const prvi = dani.find((d) => terminiPoDanu[d]?.length);
        if (prvi) setS((x) => ({ ...x, datum: prvi, vreme: null }));
    }, [korak, klijent, minuta, terminiPoDanu]); // eslint-disable-line react-hooks/exhaustive-deps

    // Izabrani termin koji više ne postoji (drugi frizer, duža usluga) se briše.
    useEffect(() => {
        if (grupna) return;
        if (s.vreme && s.datum && klijent && minuta && !terminiDana.includes(s.vreme)) setS((x) => ({ ...x, vreme: null }));
    }, [terminiPoDanu, s.datum]); // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {
        if (grupna && klijent && s.datum && s.vreme && casoviUsluge.length && !izabraniCas) setS((x) => ({ ...x, datum: null, vreme: null }));
    }, [grupna, klijent, casoviUsluge]); // eslint-disable-line react-hooks/exhaustive-deps

    const postavi = (izmena) => setS((x) => ({ ...x, ...izmena }));
    const naVrh = () => {
        const el = vrh.current;
        if (!el) return;
        const cilj = el.getBoundingClientRect().top + window.scrollY - 88;
        if (window.scrollY <= cilj + 4) return; // već se vidi
        if (window.__lenis) window.__lenis.scrollTo(cilj);
        else window.scrollTo({ top: cilj, behavior: 'smooth' });
    };
    const idiNa = (k) => {
        clearTimeout(tajmer.current);
        setPregled(false);
        postavi({ korak: k });
        requestAnimationFrame(naVrh);
    };
    const sledeciOd = (k) => koraci[koraci.indexOf(k) + 1];
    const sledeci = () => {
        if (korak === 'podaci') {
            const g = greskePodataka(s.podaci, z.greske);
            setGreske(g);
            if (Object.keys(g).length) {
                document.getElementById(`polje-${Object.keys(g)[0]}`)?.focus();
                return;
            }
        }
        const n = sledeciOd(korak);
        if (n) idiNa(n);
    };
    const nazad = () => { const n = koraci[koraci.indexOf(korak) - 1]; if (n) idiNa(n); };
    /** Izbor koji sam vodi dalje (frizer, vreme) — kratka pauza da se vidi kvačica. */
    const izaberiIDalje = (izmena, saKoraka) => {
        postavi(izmena);
        clearTimeout(tajmer.current);
        tajmer.current = setTimeout(() => { const n = sledeciOd(saKoraka); if (n) idiNa(n); }, AUTO_DALJE_MS);
    };

    const toggleUsluga = (u) => {
        const ima = s.usluge.includes(u.id);
        let nove = ima ? s.usluge.filter((x) => x !== u.id) : [...s.usluge, u.id];
        if (!ima && maks === 1) nove = [u.id];
        // Grupni čas ne ide u paru sa drugom uslugom (ni obrnuto) — prijava je za jedan čas.
        if (!ima && (jeGrupna(u) || izabrane.some(jeGrupna))) nove = [u.id];
        if (nove.length > maks) return;
        postavi({ usluge: nove, vreme: null, ...(jeGrupna(u) ? { datum: null, stilista: null } : {}) });
    };

    const nazivUsluge = (u) => tx(u.naziv);
    const cenaTekst = `${imaCenuOd(izabrane, vozilo) ? `${t.opste.od} ` : ''}${cena(ukupnaCena(izabrane, vozilo), jezik)}`;
    const datumTekst = s.datum ? `${t.dani.dugo[danUNedelji(s.datum)]}, ${datumDugo(s.datum, t, jezik)}` : '';
    const poruka = () => tekstPoruke({
        izabrane, stilista: stilista?.ime ?? null, datumTekst, vreme: s.vreme, podaci: s.podaci, nazivUsluge, cenaTekst, trajanjeTekst: trajanje(minuta, jezik),
    }, t) + (izabraniCas ? `\n${t.casovi.grupni}${izabraniCas.sala ? ` · ${tx(izabraniCas.sala)}` : ''}` : '');

    const posalji = async () => {
        const tekst = poruka();
        const kanal = salon.zakazivanje.kanal ?? {};
        const zahtev = {
            usluge: izabrane.map((u) => ({ id: u.id, naziv: nazivUsluge(u), trajanje: trajanjeZa(u, vozilo), cena: cenaZa(u, vozilo), cenaOd: cenaJeOd(u, vozilo) })),
            stilista: stilista ? { id: stilista.id, ime: stilista.ime } : null,
            datum: s.datum, vreme: s.vreme, trajanje: minuta, ukupno: ukupnaCena(izabrane, vozilo),
            ...(izabraniCas ? { grupniCas: { kljuc: izabraniCas.kljuc, sala: tx(izabraniCas.sala), kapacitet: izabraniCas.kapacitet } } : {}),
            ...(vozilo ? { vozilo } : {}),
            ime: s.podaci.ime.trim(), telefon: normalizujTelefon(s.podaci.telefon), email: s.podaci.email.trim() || null,
            napomena: s.podaci.napomena.trim() || null, jezik, saglasnost: true, poslato: new Date().toISOString(),
        };
        // Aplikacija za poruke se otvara ODMAH, u istom kliku — inače je browser blokira.
        if (kanal.tip !== 'webhook' || !kanal.url) {
            const url = linkKanala(kanal.tip, salon, tekst) ?? linkKanala('whatsapp', salon, tekst) ?? linkKanala('email', salon, tekst);
            if (url) {
                if (url.startsWith('https://')) window.open(url, '_blank', 'noopener');
                else window.location.href = url;
                zabeleziDogadjaj('zahtev_za_termin', { kanal: kanal.tip });
                setSlanje({ stanje: 'uspeh', kanal: true });
                window.scrollTo({ top: 0 });
            } else setSlanje({ stanje: 'greska' });
            return;
        }
        setSlanje({ stanje: 'salje' });
        const r = await posaljiZahtev(salon, zahtev, tekst);
        if (r.ok) {
            zabeleziDogadjaj('zahtev_za_termin', { kanal: 'webhook' });
            setSlanje({ stanje: 'uspeh' });
            window.scrollTo({ top: 0 });
        } else setSlanje({ stanje: 'greska' });
    };

    const kalendar = () => preuzmiIcs(napraviIcs({
        naslov: `${salon.naziv} — ${izabrane.map(nazivUsluge).join(', ')}`,
        opis: `${z.zahtevNapomena}\n${salon.kontakt.telefonPrikaz}`,
        lokacija: `${salon.lokacija.adresa}, ${tx(salon.lokacija.grad)}`,
        datum: s.datum, vreme: s.vreme, trajanje: minuta,
    }), `${salon.kratkiNaziv || 'termin'}-${s.datum}.ics`);

    const novo = () => {
        try { sessionStorage.removeItem(NACRT); } catch { /* */ }
        setS(PRAZNO);
        setSlanje({ stanje: 'ne' });
        setGreske({});
    };

    /* ── Uspeh ── */
    if (slanje.stanje === 'uspeh') {
        return (
            <Kontejner className="flex min-h-[80svh] max-w-3xl flex-col justify-center pb-24 pt-28 md:pt-36">
                <span className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand text-naBrand" style={{ animation: 'pin-pad .6s cubic-bezier(.22,1,.36,1) both' }}><Check size={26} /></span>
                <Naslov as="h1" nivo={1} tekst={z.uspehNaslov} animiraj={false} />
                <p className="tekst-uvod m-0 mt-6 opacity-80">{slanje.kanal ? z.uspehKanal : z.uspehTekst}</p>
                <div className="kartica mt-10 space-y-2 p-6 text-sm">
                    <p className="m-0 font-medium">{izabrane.map(nazivUsluge).join(', ')}</p>
                    <p className="m-0 opacity-75">{datumTekst} · {s.vreme} · {trajanje(minuta, jezik)}</p>
                    <p className="m-0 opacity-75">{stilista?.ime ?? z.biloKo}{izabraniCas?.sala ? ` · ${tx(izabraniCas.sala)}` : ''}</p>
                </div>
                <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
                    <Dugme onClick={kalendar} varijanta="sekundarno" strelica={false}><Calendar size={16} /> {z.dodajUKalendar}</Dugme>
                    <Dugme onClick={novo} varijanta="sekundarno" strelica={false}>{z.novo}</Dugme>
                </div>
                {slanje.kanal && <KontaktDugmad className="mt-8" tekst={poruka()} />}
            </Kontejner>
        );
    }

    const grupeZa = new Set(salon.kategorije.flatMap((k) => k.za ?? []));
    const upitMali = upit.trim().toLowerCase();
    const zaStilistu = s.stilista && !izabrane.length ? salon.tim.find((r) => r.id === s.stilista) : null;
    const kategorijeSaUslugama = salon.kategorije
        .map((k) => ({
            ...k,
            lista: k.usluge
                .map((u) => sve.find((x) => x.id === u.id))
                .filter((u) => filterZa === 'svi' || !u.za?.length || u.za.includes(filterZa))
                .filter((u) => !zaStilistu || stilistiZa([u], salon).some((r) => r.id === zaStilistu.id))
                .filter((u) => !upitMali || tx(u.naziv).toLowerCase().includes(upitMali) || tx(k.naziv).toLowerCase().includes(upitMali)),
        }))
        .filter((k) => k.lista.length);
    const prikazaneKategorije = upitMali || kategorija === 'sve' ? kategorijeSaUslugama : kategorijeSaUslugama.filter((k) => k.id === kategorija);
    const { datum: danasISO } = klijent ? sadaUSalonu() : { datum: '' };
    const oznakaDana = (d) => (d === danasISO ? t.opste.danas : d === dodajDane(danasISO, 1) ? t.opste.sutra : t.dani.kratko[danUNedelji(d)]);

    /* ── Sadržaj koraka ── */
    const sadrzaj = {
        usluga: (
            <div>
                <h2 className="naslov naslov-3 m-0 md:naslov-2">{z.uslugaNaslov}</h2>
                <p className="m-0 mt-2 text-sm opacity-70">{z.uslugaNapomena(maks)}</p>
                {zaStilistu && (
                    <p className="m-0 mt-4">
                        <span className="cip" aria-pressed="true"><User size={14} /> {zaStilistu.ime}
                            <button type="button" onClick={() => postavi({ stilista: null })} aria-label={t.opste.zatvori} className="-mr-1 ml-1 p-1"><X size={14} /></button>
                        </span>
                    </p>
                )}

                <label className="relative mt-5 block">
                    <span className="sr-only">{z.pretraga}</span>
                    <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50" aria-hidden="true" />
                    <input type="search" value={upit} onChange={(e) => setUpit(e.target.value)} placeholder={z.pretraga} className="polje !pl-11" enterKeyHint="search" />
                </label>

                {grupeZa.size > 1 && (
                    <div className="mt-3 grid grid-cols-4 gap-1 rounded-full p-1" style={{ background: 'rgb(var(--c-mist))' }} role="group" aria-label={t.cenovnik.zaKoga}>
                        {['svi', ...['zene', 'muskarci', 'deca'].filter((g) => grupeZa.has(g))].map((g) => (
                            <button
                                key={g}
                                type="button"
                                aria-pressed={filterZa === g}
                                onClick={() => { setFilterZa(g); setKategorija('sve'); }}
                                className={cx('rounded-full px-2 py-2 text-sm transition-colors', filterZa === g ? 'bg-povrsina font-medium shadow-sm' : 'opacity-70')}
                            >
                                {t.cenovnik[g]}
                            </button>
                        ))}
                    </div>
                )}

                {/* Kategorije — lepljive ispod headera, prevlače se vodoravno */}
                {!upitMali && kategorijeSaUslugama.length > 1 && (
                    <div className="sticky top-[76px] z-10 -mx-5 mt-4 bg-paper/95 px-5 py-2.5 backdrop-blur md:static md:mx-0 md:bg-transparent md:px-0 md:backdrop-blur-none">
                        <div className="skriven-skrol -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
                            {[{ id: 'sve', naziv: t.galerija.sve }, ...kategorijeSaUslugama].map((k) => {
                                const broj = k.id === 'sve' ? s.usluge.length : k.lista.filter((u) => s.usluge.includes(u.id)).length;
                                return (
                                    <button key={k.id} type="button" className="cip shrink-0" aria-pressed={kategorija === k.id} onClick={() => setKategorija(k.id)}>
                                        {tx(k.naziv)}
                                        {broj > 0 && k.id !== 'sve' && <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-[11px] text-naBrand">{broj}</span>}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Vozilo se bira pre usluga: kod auto-usluga cena i trajanje zavise
                    od njega, pa bez njega lista pokazuje samo „od”. Kod salona
                    `opcijeVozila` vrati prazno i ovde se ne iscrtava ništa. */}
                {imaVozila && (
                    <div className="mt-4">
                        <IzborVozila vozilo={vozilo} onIzbor={setVozilo} sviVozila={false} />
                    </div>
                )}

                <div className="mt-4 space-y-8">
                    {!prikazaneKategorije.length && <p className="m-0 py-8 text-center opacity-70">{t.cenovnik.prazno}</p>}
                    {prikazaneKategorije.map((k) => (
                        <section key={k.id} aria-label={tx(k.naziv)}>
                            {(kategorija === 'sve' || upitMali) && <h3 className="nadnaslov m-0 mb-3 opacity-70">{tx(k.naziv)}</h3>}
                            <ul className="m-0 grid list-none gap-2 p-0 lg:grid-cols-2">
                                {k.lista.map((u) => {
                                    const izabrana = s.usluge.includes(u.id);
                                    const puno = !izabrana && maks > 1 && s.usluge.length >= maks;
                                    return (
                                        <li key={u.id}>
                                            <button
                                                type="button"
                                                aria-pressed={izabrana}
                                                disabled={puno}
                                                onClick={() => toggleUsluga(u)}
                                                className={cx(
                                                    'kartica flex min-h-[72px] w-full items-center gap-4 px-4 py-3.5 text-left transition-all duration-200 active:scale-[.99] disabled:opacity-40',
                                                    izabrana ? '!border-brand shadow-[0_0_0_1px_rgb(var(--c-brand))]' : 'hover:!border-ink/35',
                                                )}
                                                style={izabrana ? { background: 'color-mix(in srgb, rgb(var(--c-brand)) 6%, rgb(var(--c-povrsina)))' } : undefined}
                                            >
                                                <span className="min-w-0 flex-1">
                                                    <span className="block font-medium leading-snug">{tx(u.naziv)}</span>
                                                    <span className="mt-1 flex flex-wrap items-center gap-x-2 text-sm opacity-65">
                                                        <span className="inline-flex items-center gap-1"><Clock size={13} aria-hidden="true" />{trajanje(u.trajanje, jezik)}</span>
                                                        <span aria-hidden="true">·</span>
                                                        <span className="tabular-nums">{cenaJeOd(u, vozilo) && `${t.opste.od} `}{cena(cenaZa(u, vozilo), jezik)}</span>
                                                        {jeGrupna(u) && <><span aria-hidden="true">·</span><span>{t.casovi.grupni} · {t.casovi.doOsoba(u.kapacitet ?? 10)}</span></>}
                                                    </span>
                                                    {jeGrupna(u) && izabrana && <span className="mt-1.5 block text-xs opacity-60">{t.casovi.samoJedan}</span>}
                                                </span>
                                                <Kvacica ukljucena={izabrana} okrugla={maks === 1} />
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        </section>
                    ))}
                </div>
            </div>
        ),

        stilista: (
            <div>
                <h2 className="naslov naslov-3 m-0 md:naslov-2">{z.stilistaNaslov}</h2>
                <ul className="m-0 mt-6 grid list-none gap-2 p-0 sm:grid-cols-2" role="radiogroup" aria-label={z.stilistaNaslov}>
                    {[null, ...stilisti].map((r) => {
                        const izabran = (r?.id ?? null) === stilistaId;
                        return (
                            <li key={r?.id ?? 'bilo-ko'}>
                                <button
                                    type="button"
                                    role="radio"
                                    aria-checked={izabran}
                                    onClick={() => izaberiIDalje({ stilista: r?.id ?? null, vreme: null }, 'stilista')}
                                    className={cx('kartica flex min-h-[80px] w-full items-center gap-4 p-3 pr-4 text-left transition-all duration-200 active:scale-[.99]', izabran ? '!border-brand shadow-[0_0_0_1px_rgb(var(--c-brand))]' : 'hover:!border-ink/35')}
                                >
                                    {r ? (
                                        <Foto src={r.slika} alt="" okvirKlasa="h-14 w-14 shrink-0 !rounded-full" sizes="56px" />
                                    ) : (
                                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full" style={{ background: 'rgb(var(--c-mist))' }}><User size={22} strokeWidth={1.25} /></span>
                                    )}
                                    <span className="min-w-0 flex-1">
                                        <span className="block font-medium">{r ? r.ime : z.biloKo}</span>
                                        <span className="block text-sm opacity-65">{r ? tx(r.uloga) : z.biloKoOpis}</span>
                                    </span>
                                    <Kvacica ukljucena={izabran} />
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        ),

        termin: grupna ? (
            <div>
                <h2 className="naslov naslov-3 m-0 md:naslov-2">{t.casovi.izaberiCas}</h2>
                <p className="m-0 mt-2 text-sm opacity-70">{nazivUsluge(izabrane[0])} · {trajanje(minuta, jezik)} · {t.casovi.doOsoba(izabrane[0].kapacitet ?? 10)}</p>
                {!klijent && <div className="h-40" />}
                {klijent && !casoviUsluge.length && <p className="m-0 mt-6 opacity-70">{z.nemaTermina}</p>}
                <div className="mt-6 space-y-6">
                    {[...new Set(casoviUsluge.map((x) => x.datum))].slice(0, Math.ceil(brojDana / 2)).map((d) => (
                        <section key={d} aria-label={`${t.dani.dugo[danUNedelji(d)]}, ${datumDugo(d, t, jezik)}`}>
                            <p className="nadnaslov m-0 mb-2.5 opacity-70">{oznakaDana(d)} · {datumDugo(d, t, jezik)}</p>
                            <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
                                {casoviUsluge.filter((x) => x.datum === d).map((x) => {
                                    const izabran = s.datum === x.datum && s.vreme === x.vreme;
                                    return (
                                        <li key={x.kljuc}>
                                            <button
                                                type="button"
                                                aria-pressed={izabran}
                                                disabled={x.pun}
                                                onClick={() => izaberiIDalje({ datum: x.datum, vreme: x.vreme }, 'termin')}
                                                className={cx('kartica flex w-full items-center gap-4 px-4 py-3.5 text-left transition-all duration-200 active:scale-[.99] disabled:cursor-not-allowed disabled:opacity-40', izabran ? '!border-brand shadow-[0_0_0_1px_rgb(var(--c-brand))]' : 'hover:!border-ink/35')}
                                            >
                                                <span className="w-14 shrink-0 text-xl tabular-nums">{x.vreme}</span>
                                                <span className="min-w-0 flex-1 text-sm">
                                                    <span className="block opacity-80">{x.instruktor?.ime}{x.sala ? ` · ${tx(x.sala)}` : ''}</span>
                                                    <span className="mt-0.5 block font-medium">{x.pun ? t.casovi.pun : x.slobodno === 1 ? t.casovi.poslednje : t.casovi.mesta(x.slobodno)}</span>
                                                </span>
                                                <Kvacica ukljucena={izabran} />
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        </section>
                    ))}
                    {klijent && new Set(casoviUsluge.map((x) => x.datum)).size > Math.ceil(brojDana / 2) && (
                        <button type="button" onClick={() => setBrojDana((b) => b + 14)} className="cip">{z.prikaziJos}</button>
                    )}
                </div>
            </div>
        ) : (
            <div>
                <h2 className="naslov naslov-3 m-0 md:naslov-2">{z.terminNaslov}</h2>
                <p className="m-0 mt-2 text-sm opacity-70">{trajanje(minuta, jezik)} · {stilista ? stilista.ime : z.biloKo}</p>

                {/* Dani — vodoravna traka; dan bez slobodnih termina je ugašen */}
                <div className="mt-6">
                    <p className="nadnaslov m-0 mb-3 opacity-70">{s.datum ? `${t.meseci[Number(s.datum.slice(5, 7)) - 1]} ${s.datum.slice(0, 4)}` : ' '}</p>
                    <div className="skriven-skrol -mx-5 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:scroll-px-0 md:px-0">
                        {!klijent && <div className="h-[76px]" />}
                        {dani.slice(0, brojDana).map((d) => {
                            const radi = (terminiPoDanu[d]?.length ?? 0) > 0;
                            const izabran = s.datum === d;
                            return (
                                <button
                                    key={d}
                                    type="button"
                                    disabled={!radi}
                                    aria-pressed={izabran}
                                    aria-label={`${t.dani.dugo[danUNedelji(d)]}, ${datumDugo(d, t, jezik)}`}
                                    onClick={() => postavi({ datum: d, vreme: null })}
                                    className={cx('flex w-[3.9rem] shrink-0 snap-start flex-col items-center gap-0.5 border py-2.5 transition-colors disabled:cursor-not-allowed disabled:opacity-30', izabran ? 'border-ink bg-ink text-paper' : 'hover:border-ink/50')}
                                    style={{ borderRadius: 'min(var(--r-kartica), 14px)', borderColor: izabran ? undefined : 'rgb(var(--c-linija) / .18)' }}
                                >
                                    <span className="text-[11px] uppercase tracking-wide opacity-75">{oznakaDana(d)}</span>
                                    <span className="text-xl font-medium tabular-nums leading-tight">{Number(d.slice(8))}</span>
                                </button>
                            );
                        })}
                        {brojDana < dani.length && (
                            <button type="button" onClick={() => setBrojDana((b) => b + 14)} className="w-[4.6rem] shrink-0 border border-dashed px-2 text-xs opacity-70 hover:opacity-100" style={{ borderRadius: 'min(var(--r-kartica), 14px)', borderColor: 'rgb(var(--c-linija) / .3)' }}>
                                {z.prikaziJos}
                            </button>
                        )}
                    </div>
                </div>

                {/* Vremena izabranog dana */}
                {s.datum && (
                    <div className="mt-7" key={s.datum} style={{ animation: 'ulaz-stranice .35s ease both' }}>
                        <p className="m-0 mb-4 font-medium">{datumTekst}</p>
                        {!terminiDana.length && <p className="m-0 opacity-70">{z.nemaTermina}</p>}
                        {[['jutro', 0, 720], ['popodne', 720, 1020], ['vece', 1020, 1440]].map(([ime, od, do_]) => {
                            const lista = terminiDana.filter((v) => uMinute(v) >= od && uMinute(v) < do_);
                            if (!lista.length) return null;
                            return (
                                <div key={ime} className="mb-6">
                                    <p className="nadnaslov m-0 mb-2.5 opacity-70">{z[ime]}</p>
                                    <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8">
                                        {lista.map((v) => (
                                            <button
                                                key={v}
                                                type="button"
                                                aria-pressed={s.vreme === v}
                                                onClick={() => izaberiIDalje({ vreme: v }, 'termin')}
                                                className={cx('h-12 border text-[15px] tabular-nums transition-colors active:scale-95', s.vreme === v ? 'border-ink bg-ink text-paper' : 'hover:border-ink/60')}
                                                style={{ borderRadius: 'min(var(--r-dugme), 10px)', borderColor: s.vreme === v ? undefined : 'rgb(var(--c-linija) / .18)' }}
                                            >
                                                {v}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        ),

        podaci: (
            <form noValidate onSubmit={(e) => { e.preventDefault(); sledeci(); }}>
                <h2 className="naslov naslov-3 m-0 md:naslov-2">{z.podaciNaslov}</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    {[
                        ['ime', z.ime, 'text', 'name', true, 'next'],
                        ['telefon', z.telefon, 'tel', 'tel', true, 'next'],
                        ['email', z.email, 'email', 'email', false, 'next'],
                    ].map(([k, oznaka, tip, ac, obavezno, enter]) => (
                        <label key={k} className={cx('block', k === 'email' && 'sm:col-span-2')}>
                            <span className="mb-2 block text-sm font-medium">{oznaka}{!obavezno && <span className="font-normal opacity-70"> · {z.opciono}</span>}</span>
                            <input
                                id={`polje-${k}`}
                                type={tip}
                                autoComplete={ac}
                                enterKeyHint={enter}
                                inputMode={tip === 'tel' ? 'tel' : tip === 'email' ? 'email' : undefined}
                                autoCapitalize={k === 'ime' ? 'words' : 'off'}
                                required={obavezno}
                                value={s.podaci[k]}
                                aria-invalid={Boolean(greske[k])}
                                aria-describedby={greske[k] ? `greska-${k}` : undefined}
                                onChange={(e) => { postavi({ podaci: { ...s.podaci, [k]: e.target.value } }); if (greske[k]) setGreske((g) => ({ ...g, [k]: undefined })); }}
                                className="polje h-12"
                            />
                            {greske[k] && <span id={`greska-${k}`} className="mt-1.5 block text-sm text-red-700">{greske[k]}</span>}
                        </label>
                    ))}
                    <label className="block sm:col-span-2">
                        <span className="mb-2 block text-sm font-medium">{z.napomena}<span className="font-normal opacity-70"> · {z.opciono}</span></span>
                        <textarea rows={3} maxLength={500} value={s.podaci.napomena} placeholder={z.napomenaPlaceholder} onChange={(e) => postavi({ podaci: { ...s.podaci, napomena: e.target.value } })} className="polje resize-y" />
                    </label>
                    <label className="flex cursor-pointer items-start gap-3 text-sm sm:col-span-2">
                        <input
                            id="polje-saglasnost"
                            type="checkbox"
                            checked={s.podaci.saglasnost}
                            aria-invalid={Boolean(greske.saglasnost)}
                            onChange={(e) => { postavi({ podaci: { ...s.podaci, saglasnost: e.target.checked } }); setGreske((g) => ({ ...g, saglasnost: undefined })); }}
                            className="mt-0.5 h-5 w-5 shrink-0 accent-[rgb(var(--c-brand))]"
                        />
                        <span className="leading-relaxed">{z.saglasnost} <Link to={p('privatnost')} target="_blank" className="podvucen">{z.politika}</Link>.
                            {greske.saglasnost && <span className="mt-1.5 block text-red-700">{greske.saglasnost}</span>}
                        </span>
                    </label>
                </div>
                <button type="submit" className="sr-only">{t.opste.dalje}</button>
            </form>
        ),

        potvrda: (
            <div>
                <h2 className="naslov naslov-3 m-0 md:naslov-2">{z.potvrdaNaslov}</h2>
                <dl className="kartica m-0 mt-6 divide-y p-0">
                    {[
                        ['usluga', z.poruka.usluge, izabrane.map(nazivUsluge).join(', ')],
                        ...(koraci.includes('stilista') ? [['stilista', z.poruka.stilista, stilista?.ime ?? z.biloKo]] : []),
                        ['termin', z.poruka.termin, `${datumTekst} · ${s.vreme}${izabraniCas ? ` · ${izabraniCas.instruktor?.ime ?? ''}${izabraniCas.sala ? `, ${tx(izabraniCas.sala)}` : ''}` : ''}`],
                        ['podaci', z.poruka.ime, `${s.podaci.ime} · ${s.podaci.telefon}${s.podaci.email ? ` · ${s.podaci.email}` : ''}`],
                    ].map(([k, oznaka, vrednost]) => (
                        <div key={k} className="flex items-start justify-between gap-4 p-4 md:p-5" style={{ borderColor: 'rgb(var(--c-linija) / .1)' }}>
                            <div className="min-w-0">
                                <dt className="nadnaslov opacity-70">{oznaka}</dt>
                                <dd className="m-0 mt-1.5 break-words">{vrednost}</dd>
                            </div>
                            <button type="button" onClick={() => idiNa(k)} className="shrink-0 p-1 text-sm underline underline-offset-4 opacity-70 hover:opacity-100">{z.izmeni}</button>
                        </div>
                    ))}
                    <div className="flex items-baseline justify-between gap-4 p-4 md:p-5" style={{ borderColor: 'rgb(var(--c-linija) / .1)' }}>
                        <dt className="font-medium">{z.ukupno} · {trajanje(minuta, jezik)}</dt>
                        <dd className="m-0 text-xl tabular-nums">{cenaTekst}</dd>
                    </div>
                </dl>
                <p className="m-0 mt-5 text-sm leading-relaxed opacity-75">{z.zahtevNapomena}</p>
                {slanje.stanje === 'greska' && (
                    <div className="mt-6 border p-5 text-sm" role="alert" style={{ borderColor: 'rgb(180 35 24 / .4)', borderRadius: 'var(--r-kartica)' }}>
                        <p className="m-0 mb-4 text-red-700">{z.greska}</p>
                        <KontaktDugmad tekst={poruka()} />
                    </div>
                )}
            </div>
        ),
    };

    /* ── Dugme „dalje”: tekst kaže šta sledi ── */
    const kanalTip = salon.zakazivanje.kanal?.tip;
    const dugmePosalji = kanalTip === 'webhook' && salon.zakazivanje.kanal?.url ? z.posalji : z.posaljiPreko(KANAL_IME[kanalTip] ?? 'WhatsApp');
    const moze = korak === 'usluga' ? izabrane.length > 0 : korak === 'termin' ? Boolean(s.datum && s.vreme) : true;
    const prvi = koraci.indexOf(korak) === 0;
    let natpis = t.opste.dalje;
    if (korak === 'usluga' && !izabrane.length) natpis = z.izaberiUslugu;
    else if (korak === 'termin' && !s.vreme) natpis = grupna ? t.casovi.izaberiCas : z.izaberiVreme;
    const glavnoDugme = korak === 'potvrda' ? (
        <Dugme onClick={posalji} disabled={slanje.stanje === 'salje'} className="w-full !px-4 lg:w-auto">{slanje.stanje === 'salje' ? z.saljem : dugmePosalji}</Dugme>
    ) : (
        <Dugme onClick={sledeci} disabled={!moze} strelica={moze} className="w-full !px-4 lg:w-auto">{natpis}</Dugme>
    );

    const sazetakStavke = (
        <>
            {!izabrane.length && <p className="m-0 text-sm opacity-70">—</p>}
            <ul className="m-0 list-none space-y-2.5 p-0 text-sm">
                {izabrane.map((u) => (
                    <li key={u.id} className="flex items-start justify-between gap-3">
                        <span className="min-w-0">{nazivUsluge(u)}<span className="block text-xs opacity-70">{trajanje(u.trajanje, jezik)}</span></span>
                        <span className="flex shrink-0 items-center gap-2">
                            <span className="whitespace-nowrap tabular-nums opacity-75">{cena(cenaZa(u, vozilo), jezik)}</span>
                            {korak === 'usluga' && (
                                <button type="button" onClick={() => toggleUsluga(u)} aria-label={`${t.opste.zatvori}: ${nazivUsluge(u)}`} className="-m-1 p-1 opacity-50 hover:opacity-100"><X size={14} /></button>
                            )}
                        </span>
                    </li>
                ))}
            </ul>
            {(stilista || s.vreme) && (
                <div className="mt-4 space-y-1 border-t pt-4 text-sm opacity-80" style={{ borderColor: 'rgb(var(--c-linija) / .1)' }}>
                    {stilista && <p className="m-0">{stilista.ime}</p>}
                    {s.datum && s.vreme && <p className="m-0">{datumTekst} · {s.vreme}</p>}
                </div>
            )}
        </>
    );

    return (
        <>
            {/* Kompaktno zaglavlje: na telefonu odmah ispod headera, bez velikog uvoda */}
            <Kontejner className="pt-[92px] md:pt-[140px]">
                <Nadnaslov className="mb-2 md:mb-4">{z.nadnaslov}</Nadnaslov>
                <Naslov as="h1" nivo={1} tekst={z.naslov} odmah className="!text-[clamp(1.9rem,7vw,4.2rem)]" />
                <p className="tekst-uvod m-0 mt-4 hidden max-w-2xl opacity-75 md:block">{z.uvod}</p>
            </Kontejner>

            <Kontejner className="pb-44 pt-6 md:pt-12 lg:pb-24">
                <div ref={vrh}>
                    <Napredak koraci={koraci} korak={korak} idiNa={idiNa} />
                </div>
                <div className="mt-6 grid gap-10 md:mt-10 lg:grid-cols-12">
                    <div key={korak} className="prelaz-stranice min-w-0 lg:col-span-8">{sadrzaj[korak]}</div>

                    {/* Desktop: sažetak sa strane */}
                    <aside className="hidden lg:col-span-4 lg:block">
                        <div className="kartica sticky top-28 p-6">
                            <p className="nadnaslov m-0 mb-4 opacity-70">{z.izabrano}</p>
                            {sazetakStavke}
                            <div className="mt-5 border-t pt-5" style={{ borderColor: 'rgb(var(--c-linija) / .1)' }}>
                                <div className="mb-4 flex items-baseline justify-between gap-3">
                                    <span className="text-sm opacity-70">{z.ukupno}{minuta ? ` · ${trajanje(minuta, jezik)}` : ''}</span>
                                    <span className="text-lg tabular-nums">{izabrane.length ? cenaTekst : '—'}</span>
                                </div>
                                <div className="flex gap-2">
                                    {!prvi && <button type="button" onClick={nazad} className="dugme dugme-sekundarno !px-3.5" aria-label={t.opste.nazad}><ArrowLeft size={18} /></button>}
                                    <div className="flex-1 [&>*]:w-full">{glavnoDugme}</div>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </Kontejner>

            {/* Telefon i tablet: lepljiva traka na dnu */}
            <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
                {pregled && izabrane.length > 0 && (
                    <>
                        <button type="button" className="fixed inset-0 -z-10 bg-black/30" aria-label={t.opste.zatvori} onClick={() => setPregled(false)} style={{ animation: 'ulaz-stranice .2s ease both' }} />
                        <div className="max-h-[50svh] overflow-y-auto border-t bg-povrsina px-5 pb-4 pt-5" style={{ borderColor: 'rgb(var(--c-linija) / .1)', animation: 'fade-up .3s cubic-bezier(.22,1,.36,1) both' }}>
                            <p className="nadnaslov m-0 mb-4 opacity-70">{z.izabrano}</p>
                            {sazetakStavke}
                        </div>
                    </>
                )}
                <div className="border-t bg-paper/95 px-4 pt-3 backdrop-blur-md" style={{ borderColor: 'rgb(var(--c-linija) / .12)', paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
                    {izabrane.length > 0 && <button
                        type="button"
                        onClick={() => setPregled((x) => !x)}
                        aria-expanded={pregled}
                        className="mb-3 flex w-full items-center justify-between gap-3 text-left disabled:cursor-default"
                    >
                        <span className="min-w-0 truncate text-sm">
                            <span className="font-medium">{izabrane.length === 1 ? nazivUsluge(izabrane[0]) : `${izabrane.length} × ${z.poruka.usluge.toLowerCase()}`}</span>
                            <span className="opacity-70"> · {trajanje(minuta, jezik)}{s.vreme ? ` · ${t.dani.kratko[danUNedelji(s.datum)]} ${s.vreme}` : ''}</span>
                        </span>
                        <span className="flex shrink-0 items-center gap-1.5 tabular-nums">
                            {cenaTekst}
                            <ChevronUp size={16} className={cx('transition-transform', !pregled && 'rotate-180')} aria-hidden="true" />
                        </span>
                    </button>}
                    <div className="flex gap-2">
                        {!prvi && (
                            <button type="button" onClick={nazad} className="dugme dugme-sekundarno !min-h-[3.25rem] !px-4" aria-label={t.opste.nazad}><ArrowLeft size={18} /></button>
                        )}
                        <div className="flex-1 [&>*]:!min-h-[3.25rem]">{glavnoDugme}</div>
                    </div>
                </div>
            </div>
        </>
    );
}
