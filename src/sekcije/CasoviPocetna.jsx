import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useSajt } from '../kontekst/Sajt.jsx';
import { datumDugo } from '../lib/format.js';
import { danUNedelji, sadaUSalonu, dodajDane } from '../lib/vreme.js';
import { imaCasove, terminiCasova } from '../lib/casovi.js';
import { Kontejner, LinkStrelica, Nadnaslov, Naslov, Pojava, Sekcija, cx } from '../components/primitivi.jsx';
import { useNaKlijentu } from '../components/delovi.jsx';

/**
 * GRUPNI ČASOVI NA POČETNOJ — sledećih nekoliko časova sa slobodnim mestima i
 * link na ceo raspored. Isto u svim temama (boje i fontovi dolaze iz teme);
 * prikazuje se samo kad delatnost ima raspored (src/lib/casovi.js).
 *
 * Lista zavisi od današnjeg dana, pa se iscrtava tek u browseru — gotov HTML
 * ima samo naslov i link, da se hidratacija ne razilazi sa prerenderom.
 */
export default function CasoviPocetna() {
    const { salon, t, tx, jezik, p } = useSajt();
    const naKlijentu = useNaKlijentu();
    const sledeci = useMemo(() => {
        if (!naKlijentu || !imaCasove(salon)) return [];
        return terminiCasova(salon, { dana: 7 }).filter((x) => !x.pun).slice(0, 6);
    }, [naKlijentu, salon]);
    if (!imaCasove(salon)) return null;
    const c = t.casovi;
    const { datum: danas } = naKlijentu ? sadaUSalonu() : { datum: '' };
    const dan = (d) => (d === danas ? t.opste.danas : d === dodajDane(danas, 1) ? t.opste.sutra : `${t.dani.kratko[danUNedelji(d)]} ${datumDugo(d, t, jezik)}`);

    return (
        <Sekcija>
            <Kontejner>
                <div className="flex flex-wrap items-end justify-between gap-6">
                    <div className="max-w-2xl">
                        <Nadnaslov>{c.nadnaslov}</Nadnaslov>
                        <Naslov nivo={2} tekst={c.naslov} className="mt-3" />
                        <p className="tekst-telo m-0 mt-4 opacity-75">{c.uvod}</p>
                    </div>
                    <LinkStrelica to={p('raspored')}>{c.pogledajRaspored}</LinkStrelica>
                </div>
                <ul className="m-0 mt-10 grid min-h-[8rem] list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
                    {sledeci.map((x, i) => (
                        <Pojava as="li" key={x.kljuc} i={i % 3}>
                            <Link to={`${p('zakazivanje')}?cas=${encodeURIComponent(x.kljuc)}`}
                                className="group flex h-full flex-col gap-3 border p-5 transition-colors hover:border-ink/50"
                                style={{ borderColor: 'rgb(var(--c-linija) / .3)', borderRadius: 'var(--radius-kartica, 0px)' }}>
                                <span className="flex items-baseline justify-between gap-3">
                                    <span className="text-3xl tabular-nums leading-none" style={{ fontFamily: 'var(--font-naslov)' }}>{x.vreme}</span>
                                    <span className="nadnaslov text-right text-[11px] opacity-70">{dan(x.datum)}</span>
                                </span>
                                <span className="block text-lg font-medium leading-snug">{tx(x.usluga.naziv)}</span>
                                <span className="mt-auto flex items-end justify-between gap-3 text-sm">
                                    <span className="min-w-0">
                                        <span className="block opacity-70">{x.instruktor?.ime}</span>
                                        <span className={cx('block', x.slobodno <= 2 ? 'font-medium' : 'opacity-70')}>{x.slobodno === 1 ? c.poslednje : c.mesta(x.slobodno)}</span>
                                    </span>
                                    <span className="cip shrink-0 !py-1.5 group-hover:border-ink">{c.prijaviSe}</span>
                                </span>
                            </Link>
                        </Pojava>
                    ))}
                </ul>
            </Kontejner>
        </Sekcija>
    );
}
