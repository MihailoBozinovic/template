import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { sastaviSalon } from '../config/sajt.js';
import { recnikZa } from '../i18n/delatnosti.js';
import { putanja, tx } from '../i18n/jezici.js';
import { primeniTemu, zapamtiDelatnost, zapamtiPregled, zaId } from '../lib/tema.js';

const SajtKontekst = createContext(null);

/**
 * Podaci sajta za ceo drvored komponenata.
 *
 * `salon` se SASTAVLJA iz delatnosti, pa promena delatnosti u biraču menja
 * usluge, cene, tekstove i galeriju bez ponovnog učitavanja stranice —
 * isto kao što promena teme menja boje i fontove.
 */
export function SajtProvider({ jezik, tema: pocetna, delatnost: pocetnaDelatnost, children }) {
    const [tema, setTema] = useState(pocetna);
    const [delatnost, setDelatnost] = useState(pocetnaDelatnost);

    const postaviTemu = useCallback((id) => {
        const nova = zaId(id);
        primeniTemu(nova);
        zapamtiPregled(id);
        setTema(nova);
    }, []);

    const postaviDelatnost = useCallback((id) => {
        zapamtiDelatnost(id);
        setDelatnost(id);
    }, []);

    const salon = useMemo(() => sastaviSalon(delatnost), [delatnost]);

    const vrednost = useMemo(() => ({
        salon,
        jezik,
        t: recnikZa(jezik, salon),
        tx: (v) => tx(v, jezik),
        p: (kljuc) => putanja(kljuc, jezik),
        tema,
        postaviTemu,
        delatnost: salon.delatnost,
        postaviDelatnost,
    }), [salon, jezik, tema, postaviTemu, postaviDelatnost]);

    return <SajtKontekst.Provider value={vrednost}>{children}</SajtKontekst.Provider>;
}

export const useSajt = () => useContext(SajtKontekst);
