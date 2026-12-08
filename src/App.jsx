import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { SajtProvider, useSajt } from './kontekst/Sajt.jsx';
import { jezikIzPutanje, kljucIzPutanje } from './i18n/jezici.js';
import { metaStranice, primeniMeta } from './lib/seo.js';
import { biracUkljucen } from './lib/tema.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { komponenteTeme } from './teme/registar.js';
import Kolacici from './components/Kolacici.jsx';
import BiracTema from './components/BiracTema.jsx';
import Pocetna from './stranice/Pocetna.jsx';
import Cenovnik from './stranice/Cenovnik.jsx';
import Raspored from './stranice/Raspored.jsx';
import Tim from './stranice/Tim.jsx';
import Galerija from './stranice/Galerija.jsx';
import ONama from './stranice/ONama.jsx';
import Zakazivanje from './stranice/Zakazivanje.jsx';
import Kontakt from './stranice/Kontakt.jsx';
import Pitanja from './stranice/Pitanja.jsx';
import Pravno from './stranice/Pravno.jsx';
import NijePronadjeno from './stranice/NijePronadjeno.jsx';

const STRANICE = {
    pocetna: Pocetna,
    cenovnik: Cenovnik,
    raspored: Raspored,
    tim: Tim,
    galerija: Galerija,
    oNama: ONama,
    zakazivanje: Zakazivanje,
    kontakt: Kontakt,
    pitanja: Pitanja,
    privatnost: () => <Pravno vrsta="privatnost" />,
    uslovi: () => <Pravno vrsta="uslovi" />,
    kolacici: () => <Pravno vrsta="kolacici" />,
};

/** Glatki skrol (Lenis) za teme koje ga traže — Salon 64 koristi isti. */
const useGlatkiSkrol = (ukljucen) => {
    useEffect(() => {
        if (!ukljucen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        let lenis;
        let rafId;
        let ugasen = false;
        import('lenis').then(({ default: Lenis }) => {
            if (ugasen) return;
            lenis = new Lenis({ duration: 1.15, easing: (x) => 1 - Math.pow(1 - x, 3.2), smoothWheel: true });
            const petlja = (vreme) => { lenis.raf(vreme); rafId = requestAnimationFrame(petlja); };
            rafId = requestAnimationFrame(petlja);
            window.__lenis = lenis;
        });
        return () => { ugasen = true; cancelAnimationFrame(rafId); lenis?.destroy(); window.__lenis = undefined; };
    }, [ukljucen]);
};

/** Header i footer teme, ako ih tema ima (src/teme/<id>/komponente.jsx). */
const TemaHeader = () => { const { tema } = useSajt(); const H = komponenteTeme(tema.id).Header ?? Header; return <H />; };
const TemaFooter = () => { const { tema } = useSajt(); const F = komponenteTeme(tema.id).Footer ?? Footer; return <F />; };

function Okvir() {
    const { pathname, hash } = useLocation();
    const { salon, tema, jezik } = useSajt();
    const kljuc = kljucIzPutanje(pathname);
    const Stranica = STRANICE[kljuc] ?? NijePronadjeno;
    const prvi = useRef(true);

    useGlatkiSkrol(tema.pokret.glatkiSkrol);

    /*
     * Meta podaci prate i DELATNOST, ne samo stranicu.
     *
     * U biraču se sadržaj menja bez promene adrese, pa bi naslov kartice i OG
     * kartica inače ostali na prethodnoj delatnosti — demo link poslat
     * klijentu za nokte imao bi u tabu naziv frizerskog salona.
     *
     * Odvojeno od skrola ispod namerno: `salon` u zavisnostima tog efekta
     * značio bi skok na vrh strane pri svakoj promeni delatnosti, a posetilac
     * tada gleda birač na dnu ekrana.
     */
    useEffect(() => {
        primeniMeta(metaStranice(kljuc, jezik, salon));
    }, [kljuc, jezik, salon]);

    // Na promenu stranice: vrh stranice (ili sidro), bez skoka pri prvom učitavanju.
    useEffect(() => {
        if (prvi.current) { prvi.current = false; return; }
        if (hash) {
            const el = document.getElementById(decodeURIComponent(hash.slice(1)));
            if (el) { window.__lenis ? window.__lenis.scrollTo(el, { offset: -140 }) : el.scrollIntoView({ behavior: 'smooth' }); return; }
        }
        window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0);
    }, [pathname, hash, kljuc, jezik]);

    return (
        <div className="flex min-h-screen flex-col">
            <TemaHeader />
            <main id="sadrzaj" key={pathname} className={tema.pokret.prelazStranice === 'fade' && !prvi.current ? 'prelaz-stranice flex-1' : 'flex-1'}>
                <Stranica />
            </main>
            <TemaFooter />
            <Kolacici />
            {biracUkljucen() && <BiracTema />}
        </div>
    );
}

export default function App({ tema, delatnost }) {
    const { pathname } = useLocation();
    return (
        <SajtProvider jezik={jezikIzPutanje(pathname)} tema={tema} delatnost={delatnost}>
            <Okvir />
        </SajtProvider>
    );
}
