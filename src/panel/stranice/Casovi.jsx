/*
 * GRUPNI ČASOVI — raspored nedelje, popunjenost i prijavljeni (fitness, joga,
 * pilates…). Raspored dolazi iz delatnosti (src/config/delatnosti/<id>.js →
 * `raspored`), a održavanja časova i prijave pravi demo generator.
 *
 * Instruktor (zaposleni) vidi samo svoje časove.
 */
import React, { useCallback, useMemo, useState } from 'react';
import { Ban, CalendarDays, ChevronLeft, ChevronRight, Gauge, Hourglass, UserCheck, UserMinus, UsersRound, UserX } from 'lucide-react';
import { usePanel, useIndeksi, imeKlijenta, useDozvole } from '../podaci/Skladiste.jsx';
import { DANI_KRATKO, danas as danasF, danUNedelji, datumSaDanomDugo, dodajDane, mnozina, opsegDana, pocetakNedelje, procenat, sadaMinut, uSate, vremeOdDo } from '../format.js';
import { Avatar, Dugme, Fioka, Kartica, Merac, MrezaPlocica, Prazno, Pretraga, StatPlocica, ZaglavljeStrane, Znacka, cx } from '../ui.jsx';

const STATUS = {
    prijavljen: { naziv: 'Prijavljen', ton: 'info' },
    dosao: { naziv: 'Došao', ton: 'ok' },
    'nije-dosao': { naziv: 'Nije došao', ton: 'greska' },
};

const oznakaNedelje = (od) => {
    const doD = dodajDane(od, 6);
    return `${Number(od.slice(8))}.${od.slice(5, 7) !== doD.slice(5, 7) ? od.slice(5, 7) + '.' : ''}–${Number(doD.slice(8))}.${doD.slice(5, 7)}.`;
};

function DetaljCasa({ cas, onClose }) {
    const { podaci, izmeni, obavesti, zapisi } = usePanel();
    const indeks = useIndeksi();
    const [trazi, setTrazi] = useState('');
    const u = indeks.usluga[cas.uslugaId];
    const inst = indeks.radnik[cas.instruktorId];
    const prosao = cas.datum < danasF() || (cas.datum === danasF() && cas.od <= sadaMinut());
    const slobodno = cas.kapacitet - cas.prijave.length;

    const ponudjeni = useMemo(() => {
        const q = trazi.trim().toLowerCase();
        if (q.length < 2) return [];
        const vec = new Set(cas.prijave.map((p) => p.klijentId));
        return podaci.klijenti.filter((k) => !vec.has(k.id) && `${k.ime} ${k.prezime} ${k.telefon.replace(/\s/g, '')}`.toLowerCase().includes(q.replace(/\s+/g, q.match(/\d/) ? '' : ' '))).slice(0, 5);
    }, [trazi, podaci.klijenti, cas.prijave]);

    const promeni = (fn, poruka, radnja) => {
        izmeni('casovi', cas.id, (c) => ({ prijave: fn(c.prijave) }));
        zapisi('termin', radnja, `${u?.naziv} · ${datumSaDanomDugo(cas.datum)} ${uSate(cas.od)}`);
        obavesti(poruka);
    };

    return (
        <Fioka otvoren onClose={onClose} naslov={u?.naziv ?? 'Čas'} podnaslov={`${datumSaDanomDugo(cas.datum)} · ${vremeOdDo(cas.od, cas.trajanje)}`}
            podnozje={!prosao && !cas.otkazan && (
                <Dugme varijanta="opasnoTiho" ikona={Ban} onClick={() => { izmeni('casovi', cas.id, { otkazan: true }); zapisi('termin', 'Otkazao čas', `${u?.naziv} · ${datumSaDanomDugo(cas.datum)}`); obavesti(`Čas je otkazan — ${cas.prijave.length} prijavljenih dobija SMS.`); onClose(); }}>
                    Otkaži čas
                </Dugme>
            )}>
            <div className="rounded-xl bg-p-meko/60 p-4">
                <div className="flex items-center gap-3">
                    <Avatar ime={inst?.ime} slika={inst?.slika} boja={inst?.boja} velicina={36} />
                    <div className="min-w-0"><div className="text-sm font-semibold">{inst?.ime ?? 'Instruktor'}</div><div className="text-[12.5px] text-p-tiho">{cas.sala || 'Sala'}</div></div>
                </div>
                <div className="mt-4 flex items-center gap-3">
                    <Merac vrednost={cas.prijave.length / cas.kapacitet} oznaka="Popunjenost časa" />
                    <span className="shrink-0 text-sm font-semibold tabularno">{cas.prijave.length}/{cas.kapacitet}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                    {cas.otkazan && <Znacka ton="greska">Otkazan</Znacka>}
                    {!cas.otkazan && (slobodno <= 0 ? <Znacka ton="upoz">Popunjeno</Znacka> : <Znacka ton="ok">{slobodno} {mnozina(slobodno, 'slobodno mesto', 'slobodna mesta', 'slobodnih mesta')}</Znacka>)}
                    {cas.cekanje > 0 && <Znacka ton="info">{cas.cekanje} na listi čekanja</Znacka>}
                </div>
            </div>

            {!prosao && !cas.otkazan && (
                <div className="relative mt-4">
                    <Pretraga vrednost={trazi} onChange={setTrazi} placeholder="Dodaj klijenta na čas…" />
                    {ponudjeni.length > 0 && (
                        <ul className="absolute inset-x-0 top-full z-10 mt-1 overflow-hidden rounded-xl border border-p-ivica bg-p-karta shadow-lg">
                            {ponudjeni.map((k) => (
                                <li key={k.id}>
                                    <button type="button" disabled={slobodno <= 0} onClick={() => { promeni((p) => [...p, { klijentId: k.id, clanarina: false, status: 'prijavljen' }], `${imeKlijenta(k)} je dodat na čas.`, 'Dodao na čas'); setTrazi(''); }}
                                        className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm hover:bg-p-meko disabled:opacity-50">
                                        <span>{imeKlijenta(k)}</span><span className="text-[12.5px] text-p-tiho">{k.telefon}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                    {slobodno <= 0 && <p className="mt-1.5 text-[12.5px] text-p-tiho">Čas je pun — novi klijent ide na listu čekanja.</p>}
                </div>
            )}

            <h3 className="mb-2 mt-5 text-[13px] font-semibold uppercase tracking-[.05em] text-p-tiho">Prijavljeni ({cas.prijave.length})</h3>
            {cas.prijave.length ? (
                <ul className="divide-y divide-p-ivica/60 rounded-xl border border-p-ivica">
                    {cas.prijave.map((p) => {
                        const k = indeks.klijent[p.klijentId];
                        const st = STATUS[p.status] ?? STATUS.prijavljen;
                        return (
                            <li key={p.klijentId} className="flex items-center gap-3 px-3 py-2.5">
                                <Avatar ime={imeKlijenta(k)} velicina={30} />
                                <div className="min-w-0 flex-1">
                                    <div className="truncate text-sm font-medium">{imeKlijenta(k)}</div>
                                    <div className="flex flex-wrap items-center gap-1.5 text-[12px] text-p-tiho">{k?.telefon}{p.clanarina && <Znacka ton="akc">članarina</Znacka>}</div>
                                </div>
                                {prosao || cas.datum === danasF() ? (
                                    <div className="flex shrink-0 gap-1">
                                        <Dugme varijanta={p.status === 'dosao' ? 'glavno' : 'obicno'} velicina="ikonaSm" ikona={UserCheck} aria-label="Došao" title="Došao"
                                            onClick={() => promeni((l) => l.map((x) => (x.klijentId === p.klijentId ? { ...x, status: 'dosao' } : x)), `${imeKlijenta(k)}: došao.`, 'Označio dolazak')} />
                                        <Dugme varijanta={p.status === 'nije-dosao' ? 'opasno' : 'obicno'} velicina="ikonaSm" ikona={UserX} aria-label="Nije došao" title="Nije došao"
                                            onClick={() => promeni((l) => l.map((x) => (x.klijentId === p.klijentId ? { ...x, status: 'nije-dosao' } : x)), `${imeKlijenta(k)}: nije došao.`, 'Označio nedolazak')} />
                                    </div>
                                ) : <Znacka ton={st.ton}>{st.naziv}</Znacka>}
                                {!prosao && !cas.otkazan && (
                                    <Dugme varijanta="tiho" velicina="ikonaSm" ikona={UserMinus} aria-label="Ukloni sa časa" title="Ukloni sa časa"
                                        onClick={() => promeni((l) => l.filter((x) => x.klijentId !== p.klijentId), `${imeKlijenta(k)} je uklonjen sa časa.`, 'Uklonio sa časa')} />
                                )}
                            </li>
                        );
                    })}
                </ul>
            ) : <Prazno ikona={UsersRound} naslov="Još nema prijava" />}
        </Fioka>
    );
}

export default function Casovi() {
    const { podaci } = usePanel();
    const indeks = useIndeksi();
    const { samoSvoje, radnikId } = useDozvole();
    const d0 = danasF();
    const [pocetak, setPocetak] = useState(() => pocetakNedelje(d0));
    const [dan, setDan] = useState(d0);
    const [otvorenId, setOtvorenId] = useState(null);
    const zatvori = useCallback(() => setOtvorenId(null), []);

    const casovi = useMemo(() => (podaci.casovi ?? []).filter((c) => !samoSvoje || c.instruktorId === radnikId), [podaci.casovi, samoSvoje, radnikId]);
    const dani = opsegDana(pocetak, dodajDane(pocetak, 6));
    const nedelja = casovi.filter((c) => c.datum >= dani[0] && c.datum <= dani[6] && !c.otkazan);
    const izabraniDan = dani.includes(dan) ? dan : dani[0];
    const danCasovi = casovi.filter((c) => c.datum === izabraniDan).sort((a, b) => a.od - b.od);
    const popunjenost = nedelja.length ? nedelja.reduce((s, c) => s + c.prijave.length / c.kapacitet, 0) / nedelja.length : 0;
    const danasPrijava = casovi.filter((c) => c.datum === d0 && !c.otkazan).reduce((s, c) => s + c.prijave.length, 0);
    const cekanje = casovi.filter((c) => c.datum >= d0).reduce((s, c) => s + (c.cekanje || 0), 0);
    const otvoren = casovi.find((c) => c.id === otvorenId);

    if (!(podaci.casovi ?? []).length) {
        return (
            <>
                <ZaglavljeStrane naslov="Grupni časovi" opis="Ova delatnost radi po individualnim terminima." />
                <Prazno ikona={UsersRound} naslov="Nema rasporeda časova" opis="Grupni časovi se uključuju kad delatnost ima raspored (fitness, joga, pilates…)." />
            </>
        );
    }

    return (
        <div className="flex flex-col gap-4">
            <ZaglavljeStrane naslov={samoSvoje ? 'Moji časovi' : 'Grupni časovi'} opis="Raspored nedelje, popunjenost i ko je prijavljen. Klik na čas otvara spisak — dolasci, dodavanje i uklanjanje." />
            <MrezaPlocica>
                <StatPlocica ikona={CalendarDays} oznaka="Časova ove nedelje" vrednost={nedelja.length} napomena={oznakaNedelje(dani[0])} />
                <StatPlocica ikona={Gauge} ton="info" oznaka="Prosečna popunjenost" vrednost={procenat(popunjenost)} napomena="prijavljeni / mesta" />
                <StatPlocica ikona={UsersRound} ton="ok" oznaka="Prijava danas" vrednost={danasPrijava} napomena={`${casovi.filter((c) => c.datum === d0 && !c.otkazan).length} časova danas`} />
                <StatPlocica ikona={Hourglass} ton="upoz" oznaka="Na listi čekanja" vrednost={cekanje} napomena="za pune časove" />
            </MrezaPlocica>

            <Kartica telo="p-0">
                <div className="flex flex-wrap items-center gap-2 border-b border-p-ivica/70 px-3 py-2.5 sm:px-5">
                    <Dugme velicina="ikonaSm" varijanta="tiho" ikona={ChevronLeft} aria-label="Prethodna nedelja" onClick={() => setPocetak((p) => dodajDane(p, -7))} />
                    <Dugme velicina="ikonaSm" varijanta="tiho" ikona={ChevronRight} aria-label="Sledeća nedelja" onClick={() => setPocetak((p) => dodajDane(p, 7))} />
                    <h2 className="text-[15px] font-semibold tabularno">{oznakaNedelje(dani[0])}</h2>
                    {pocetak !== pocetakNedelje(d0) && <Dugme velicina="sm" onClick={() => { setPocetak(pocetakNedelje(d0)); setDan(d0); }}>Ova nedelja</Dugme>}
                </div>
                <div className="grid grid-cols-7 gap-1 border-b border-p-ivica/70 p-2" role="tablist" aria-label="Dan">
                    {dani.map((d) => {
                        const n = casovi.filter((c) => c.datum === d && !c.otkazan);
                        return (
                            <button key={d} type="button" role="tab" aria-selected={d === izabraniDan} onClick={() => setDan(d)}
                                className={cx('flex flex-col items-center rounded-xl py-1.5 transition-colors', d === izabraniDan ? 'bg-p-akc text-p-naakc' : d === d0 ? 'bg-p-staza text-p-akc' : 'hover:bg-p-meko')}>
                                <span className={cx('text-[10.5px] font-semibold uppercase', d !== izabraniDan && 'text-p-tiho')}>{DANI_KRATKO[danUNedelji(d)]}</span>
                                <span className="text-[15px] font-semibold tabularno">{Number(d.slice(8))}</span>
                                <span className={cx('text-[10.5px] tabularno', d !== izabraniDan && 'text-p-tiho')}>{n.length ? `${n.length} ${mnozina(n.length, 'čas', 'časa', 'časova')}` : '—'}</span>
                            </button>
                        );
                    })}
                </div>
                <div className="px-4 pb-1 pt-3 text-[13px] text-p-tiho sm:px-5"><b className="font-semibold text-p-ink">{datumSaDanomDugo(izabraniDan)}</b></div>
                {danCasovi.length ? (
                    <ul className="divide-y divide-p-ivica/60">
                        {danCasovi.map((c) => {
                            const u = indeks.usluga[c.uslugaId];
                            const inst = indeks.radnik[c.instruktorId];
                            const z = c.prijave.length / c.kapacitet;
                            return (
                                <li key={c.id}>
                                    <button type="button" onClick={() => setOtvorenId(c.id)} className={cx('flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-p-meko/60 sm:gap-4 sm:px-5', c.otkazan && 'opacity-55')}>
                                        <span className="w-[52px] shrink-0 text-right"><span className="block text-sm font-semibold tabularno">{uSate(c.od)}</span><span className="block text-[11.5px] text-p-tiho tabularno">{c.trajanje} min</span></span>
                                        <span className="h-9 w-[3px] shrink-0 rounded-full" style={{ background: inst?.boja }} aria-hidden="true" />
                                        <span className="min-w-0 flex-1">
                                            <span className="block truncate text-sm font-medium">{u?.naziv}</span>
                                            <span className="block truncate text-[12.5px] text-p-tiho">{inst?.ime?.split(' ')[0]}{c.sala ? ` · ${c.sala}` : ''}</span>
                                            <span className="mt-1.5 flex items-center gap-2 sm:hidden"><Merac vrednost={z} oznaka="Popunjenost" /><span className="shrink-0 text-[12px] font-semibold tabularno">{c.prijave.length}/{c.kapacitet}</span></span>
                                        </span>
                                        <span className="hidden w-44 shrink-0 items-center gap-2 sm:flex"><Merac vrednost={z} ton={z >= 1 ? 'upoz' : 'graf'} oznaka="Popunjenost" /><span className="w-10 shrink-0 text-right text-[12.5px] font-semibold tabularno">{c.prijave.length}/{c.kapacitet}</span></span>
                                        {c.otkazan ? <Znacka ton="greska">Otkazan</Znacka> : z >= 1 ? <Znacka ton="upoz">Pun</Znacka> : null}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                ) : <Prazno ikona={CalendarDays} naslov="Ovog dana nema časova" />}
            </Kartica>

            {otvoren && <DetaljCasa cas={otvoren} onClose={zatvori} />}
        </div>
    );
}
