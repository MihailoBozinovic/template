import React from 'react';
import { Check } from 'lucide-react';
import { useSajt } from '../kontekst/Sajt.jsx';
import { cena } from '../lib/format.js';
import { imaClanarine } from '../lib/casovi.js';
import { Kontejner, Naslov, Nadnaslov, Pojava, Sekcija, cx } from './primitivi.jsx';
import { KontaktDugmad } from './delovi.jsx';

/**
 * ČLANARINE I PAKETI (src/config/delatnosti/<id>.js → `clanarine`).
 *
 * Samo prikaz: kupuju se u studiju, pri prvom dolasku. Na časove se i dalje
 * prijavljuje kroz raspored, pa ova sekcija ne zakazuje ništa — vodi na
 * kontakt da se pita koji paket odgovara.
 */
export default function Clanarine({ className, bezZaglavlja = false }) {
    const { salon, t, tx, jezik } = useSajt();
    if (!imaClanarine(salon)) return null;
    const c = t.casovi;
    return (
        <Sekcija className={className} id="clanarine">
            <Kontejner>
                {!bezZaglavlja && (
                    <div className="max-w-2xl">
                        <Nadnaslov>{c.clanarineNadnaslov}</Nadnaslov>
                        <Naslov nivo={2} tekst={c.clanarineNaslov} className="mt-3" />
                        <p className="tekst-telo m-0 mt-4 opacity-75">{c.clanarineUvod}</p>
                    </div>
                )}
                <ul className={cx('m-0 grid list-none gap-5 p-0 sm:grid-cols-2 xl:grid-cols-4', !bezZaglavlja && 'mt-10 md:mt-14')}>
                    {salon.clanarine.map((k, i) => (
                        <Pojava as="li" key={k.id} i={i % 4}
                            className={cx('relative flex flex-col border p-6 md:p-7', k.istaknuto && 'shadow-lg')}
                            style={{ borderColor: k.istaknuto ? 'rgb(var(--c-ink))' : 'rgb(var(--c-linija) / .35)', background: k.istaknuto ? 'rgb(var(--c-povrsina))' : 'transparent', borderRadius: 'var(--radius-kartica, 0px)' }}>
                            {k.istaknuto && <span className="nadnaslov absolute -top-3 left-6 px-2 py-0.5" style={{ background: 'rgb(var(--c-ink))', color: 'rgb(var(--c-paper))' }}>{c.najpopularnije}</span>}
                            <h3 className="naslov naslov-3 m-0">{tx(k.naziv)}</h3>
                            <p className="m-0 mt-4 flex items-baseline gap-2">
                                <span className="text-3xl tabular-nums" style={{ fontFamily: 'var(--font-naslov)' }}>{cena(k.cena, jezik)}</span>
                                {k.period && <span className="text-sm opacity-70">{tx(k.period)}</span>}
                            </p>
                            {k.opis && <p className="m-0 mt-3 text-sm leading-relaxed opacity-75">{tx(k.opis)}</p>}
                            {k.stavke?.length > 0 && (
                                <ul className="m-0 mt-5 list-none space-y-2.5 p-0 text-sm">
                                    {k.stavke.map((s, j) => (
                                        <li key={j} className="flex items-start gap-2.5"><Check size={16} strokeWidth={1.75} className="mt-0.5 shrink-0 opacity-80" aria-hidden="true" /><span>{tx(s)}</span></li>
                                    ))}
                                </ul>
                            )}
                        </Pojava>
                    ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <p className="nadnaslov m-0 opacity-70">{c.pitajte}</p>
                    <KontaktDugmad />
                </div>
            </Kontejner>
        </Sekcija>
    );
}
