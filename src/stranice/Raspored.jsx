import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, User } from 'lucide-react';
import { useSajt } from '../kontekst/Sajt.jsx';
import { DANI_REDOM, danUNedelji, dodajDane, radnoVremeDana, sadaUSalonu, uSate } from '../lib/vreme.js';
import { trajanje } from '../lib/format.js';
import { imaCasove, nedeljniRaspored, terminiCasova } from '../lib/casovi.js';
import { Dugme, Kontejner, Pojava, Sekcija, cx } from '../components/primitivi.jsx';
import { useNaKlijentu } from '../components/delovi.jsx';
import ZaglavljeStranice from '../components/ZaglavljeStranice.jsx';
import Clanarine from '../components/Clanarine.jsx';

/*
 * RASPORED ČASOVA — grupni časovi sa slobodnim mestima i prijavom.
 *
 * Gotov (prerenderovan) HTML ne sme da zavisi od današnjeg dana, pa pre
 * hidratacije stoji nedeljni raspored po danima u nedelji; tek u browseru
 * dolaze datumi i slobodna mesta (useNaKlijentu).
 */

const Mesta = ({ cas, c }) => {
    if (cas.pun) return <span className="nadnaslov opacity-60">{c.pun}</span>;
    const tesno = cas.slobodno <= 2;
    return <span className={cx('nadnaslov', !tesno && 'opacity-70')} style={tesno ? { color: 'rgb(var(--c-akcenat, var(--c-ink)))' } : undefined}>{cas.slobodno === 1 ? c.poslednje : c.mesta(cas.slobodno)}</span>;
};

/** Jedan čas — kartica u koloni dana (desktop) ili red u listi (telefon). */
const Cas = ({ cas, datirano, i }) => {
    const { t, tx, jezik, p } = useSajt();
    const c = t.casovi;
    const u = cas.usluga;
    const link = datirano ? `${p('zakazivanje')}?cas=${encodeURIComponent(cas.kljuc)}` : `${p('zakazivanje')}?usluga=${u.id}`;
    return (
        <Pojava i={i % 4} className={cx('flex flex-col gap-2 border p-4', cas.pun && 'opacity-60')} style={{ borderColor: 'rgb(var(--c-linija) / .3)', borderRadius: 'var(--radius-kartica, 0px)' }}>
            <div className="flex items-baseline justify-between gap-3">
                <span className="text-xl tabular-nums" style={{ fontFamily: 'var(--font-naslov)' }}>{cas.vreme}</span>
                <span className="text-xs tabular-nums opacity-60">{cas.do ? (typeof cas.do === 'number' ? uSate(cas.do) : cas.do) : ''}</span>
            </div>
            <h3 className="m-0 text-base font-medium leading-snug" style={{ fontFamily: 'var(--font-tekst)' }}>{tx(u.naziv)}</h3>
            {u.nivo && <p className="m-0 text-xs opacity-70">{tx(u.nivo)}</p>}
            <ul className="m-0 list-none space-y-1 p-0 text-xs opacity-75">
                {cas.instruktor && <li className="flex items-center gap-1.5"><User size={12} aria-hidden="true" />{cas.instruktor.ime}</li>}
                {cas.sala && <li className="flex items-center gap-1.5"><MapPin size={12} aria-hidden="true" />{tx(cas.sala)}</li>}
                <li className="flex items-center gap-1.5"><Clock size={12} aria-hidden="true" />{trajanje(u.trajanje, jezik)} · {c.doOsoba(cas.kapacitet)}</li>
            </ul>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-2">
                {datirano ? <Mesta cas={cas} c={c} /> : <span />}
                {cas.pun ? null : <Link to={link} className="cip !py-1.5">{c.prijaviSe}</Link>}
            </div>
        </Pojava>
    );
};

export default function Raspored() {
    const { salon, t, tx, p } = useSajt();
    const c = t.casovi;
    const naKlijentu = useNaKlijentu();
    const [nedelja, setNedelja] = useState(0); // 0 = narednih 7 dana, 1 = sledećih 7
    const [filter, setFilter] = useState('svi');
    const [izabraniDan, setIzabraniDan] = useState(null); // telefon

    const vrste = useMemo(() => {
        const n = nedeljniRaspored(salon);
        const m = new Map();
        Object.values(n).flat().forEach((x) => m.set(x.usluga.id, x.usluga));
        return [...m.values()];
    }, [salon]);

    // U browseru: datumi i slobodna mesta. Pre toga: nedeljni raspored (isti svake nedelje).
    const dani = useMemo(() => {
        if (!imaCasove(salon)) return [];
        if (!naKlijentu) {
            const n = nedeljniRaspored(salon);
            return DANI_REDOM.map((dan) => ({ kljuc: dan, dan, datum: null, radi: !!salon.radnoVreme?.[dan], casovi: n[dan] ?? [] }));
        }
        const { datum: danas } = sadaUSalonu();
        const od = dodajDane(danas, nedelja * 7);
        const sve = terminiCasova(salon, { od, dana: 7 });
        return Array.from({ length: 7 }, (_, i) => {
            const datum = dodajDane(od, i);
            return { kljuc: datum, dan: danUNedelji(datum), datum, radi: !!radnoVremeDana(datum, salon), casovi: sve.filter((x) => x.datum === datum) };
        });
    }, [salon, naKlijentu, nedelja]);

    if (!imaCasove(salon)) {
        return (
            <>
                <ZaglavljeStranice nadnaslov={c.nadnaslov} naslov={c.naslov} uvod={c.nemaRasporeda} />
                <Sekcija className="!pt-4"><Kontejner><Dugme to={p('zakazivanje')}>{t.nav.zakazi}</Dugme></Kontejner></Sekcija>
            </>
        );
    }

    const filtrirano = dani.map((d) => ({ ...d, casovi: d.casovi.filter((x) => filter === 'svi' || x.usluga.id === filter) }));
    const naslovDana = (d) => (d.datum ? `${t.dani.kratko[d.dan]} ${Number(d.datum.slice(8))}.` : t.dani.dugo[d.dan]);
    const aktivniDan = filtrirano.find((d) => d.kljuc === izabraniDan) ?? filtrirano.find((d) => d.casovi.length) ?? filtrirano[0];

    return (
        <>
            <ZaglavljeStranice nadnaslov={c.nadnaslov} naslov={c.naslov} uvod={c.uvod} />

            <Kontejner className="sticky top-[var(--header-h,76px)] z-20 -mt-2 bg-paper/90 py-3 backdrop-blur-md">
                <div className="skriven-skrol flex items-center gap-2 overflow-x-auto">
                    {naKlijentu && [0, 1].map((n) => (
                        <button key={n} type="button" className="cip shrink-0" aria-pressed={nedelja === n} onClick={() => { setNedelja(n); setIzabraniDan(null); }}>
                            {n === 0 ? c.ovaNedelja : c.sledecaNedelja}
                        </button>
                    ))}
                    {naKlijentu && <span className="mx-2 h-5 w-px shrink-0 bg-ink/20" aria-hidden="true" />}
                    <button type="button" className="cip shrink-0" aria-pressed={filter === 'svi'} onClick={() => setFilter('svi')}>{c.svi}</button>
                    {vrste.map((u) => (
                        <button key={u.id} type="button" className="cip shrink-0" aria-pressed={filter === u.id} onClick={() => setFilter(u.id)}>{tx(u.naziv)}</button>
                    ))}
                </div>
            </Kontejner>

            <Sekcija className="!pt-8">
                <Kontejner>
                    {/* Telefon i tablet: traka dana + časovi izabranog dana */}
                    <div className="xl:hidden">
                        <div className="grid grid-cols-7 gap-1" role="tablist" aria-label={c.nedeljni}>
                            {filtrirano.map((d) => (
                                <button key={d.kljuc} type="button" role="tab" aria-selected={d.kljuc === aktivniDan.kljuc} disabled={!d.radi}
                                    onClick={() => setIzabraniDan(d.kljuc)}
                                    className={cx('flex flex-col items-center gap-0.5 border py-2 text-center transition-colors disabled:opacity-30', d.kljuc === aktivniDan.kljuc ? 'bg-ink text-paper' : '')}
                                    style={{ borderColor: 'rgb(var(--c-linija) / .3)', borderRadius: 'var(--radius-kartica, 0px)' }}>
                                    <span className="nadnaslov text-[10px]">{t.dani.kratko[d.dan]}</span>
                                    {d.datum && <span className="text-base tabular-nums">{Number(d.datum.slice(8))}</span>}
                                    <span className="text-[10px] opacity-70">{d.radi ? d.casovi.length : '—'}</span>
                                </button>
                            ))}
                        </div>
                        <h2 className="nadnaslov m-0 mt-6 opacity-80">{aktivniDan.datum ? t.dani.dugo[aktivniDan.dan] + ` ${Number(aktivniDan.datum.slice(8))}.` : t.dani.dugo[aktivniDan.dan]}</h2>
                        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {aktivniDan.casovi.map((x, i) => <Cas key={x.kljuc ?? `${x.vreme}${x.usluga.id}`} cas={x} datirano={!!aktivniDan.datum} i={i} />)}
                            {!aktivniDan.casovi.length && <p className="m-0 opacity-70">{aktivniDan.radi ? c.nemaCasova : t.opste.neradi}</p>}
                        </div>
                    </div>

                    {/* Desktop: kolona po danu */}
                    <div className="hidden gap-3 xl:grid" style={{ gridTemplateColumns: `repeat(${filtrirano.filter((d) => d.radi).length}, minmax(0, 1fr))` }}>
                        {filtrirano.filter((d) => d.radi).map((d) => (
                            <div key={d.kljuc} className="min-w-0">
                                <h2 className="nadnaslov m-0 border-b pb-3" style={{ borderColor: 'rgb(var(--c-linija) / .5)' }}>{naslovDana(d)}</h2>
                                <div className="mt-3 space-y-3">
                                    {d.casovi.map((x, i) => <Cas key={x.kljuc ?? `${x.vreme}${x.usluga.id}`} cas={x} datirano={!!d.datum} i={i} />)}
                                    {!d.casovi.length && <p className="m-0 text-sm opacity-60">{c.nemaCasova}</p>}
                                </div>
                            </div>
                        ))}
                    </div>
                </Kontejner>
            </Sekcija>

            <Clanarine className="!pt-6" />
        </>
    );
}
