/*
 * PREDLOŽAK: STUDIO ZA NOKTE (manikir, pedikir, nadogradnja)
 *
 * Usluge, cene, tekstovi, galerija i pitanja za tipičan studio za nokte.
 * Sve je podrazumevano — u src/config/salon.js svako polje može da se pregazi
 * istim imenom (najčešće `kategorije` sa pravim cenovnikom).
 *
 * Radna mesta su STOLOVI, ne stolice: `kategorije` su podeljene na ruke i
 * noge jer se u praksi zakazuju odvojeno i često jedno za drugim.
 *
 * Cene su okvirne (Beograd, 2026) i služe samo za demo.
 * Ruski prevod nije popunjen — tamo gde fali, prikazuje se srpski.
 */
export default {
    naziv: 'Studio Lak',
    kratkiNaziv: 'Lak',
    slogan: { sr: 'Studio za nokte', en: 'Nail studio' },
    opis: {
        sr: 'Studio za nokte u centru Beograda. Manikir, pedikir, nadogradnja i gel lak, sa sterilizacijom alata posle svake mušterije. Zakažite online za par minuta.',
        en: 'Nail studio in central Belgrade. Manicure, pedicure, extensions and gel polish, with tools sterilised after every client. Book online in a couple of minutes.',
    },

    kategorije: [
        {
            id: 'ruke',
            naziv: { sr: 'Manikir', en: 'Manicure' },
            opis: {
                sr: 'Od klasičnog sređivanja do gel laka koji izdrži tri nedelje.',
                en: 'From a classic tidy-up to gel polish that lasts three weeks.',
            },
            slika: '/slike/kategorija-ruke.webp',
            usluge: [
                { id: 'manikir-klasican', naziv: { sr: 'Klasičan manikir', en: 'Classic manicure' }, trajanje: 40, cena: 1200, za: ['zene', 'muskarci'] },
                { id: 'manikir-gel', naziv: { sr: 'Manikir sa gel lakom', en: 'Manicure with gel polish' }, trajanje: 75, cena: 2200, za: ['zene'] },
                { id: 'nadogradnja', naziv: { sr: 'Nadogradnja noktiju', en: 'Nail extensions' }, trajanje: 150, cena: 3800, cenaOd: true, za: ['zene'] },
                { id: 'korekcija', naziv: { sr: 'Korekcija nadogradnje', en: 'Infill' }, trajanje: 105, cena: 2800, za: ['zene'] },
                { id: 'skidanje', naziv: { sr: 'Skidanje gela ili laka', en: 'Gel or polish removal' }, trajanje: 30, cena: 800 },
                { id: 'muski-manikir', naziv: { sr: 'Muški manikir', en: 'Men’s manicure' }, trajanje: 40, cena: 1400, za: ['muskarci'] },
            ],
        },
        {
            id: 'noge',
            naziv: { sr: 'Pedikir', en: 'Pedicure' },
            opis: {
                sr: 'Medicinski i estetski pedikir, sa obradom koja se oseti istog dana.',
                en: 'Medical and cosmetic pedicure, with care you feel the same day.',
            },
            slika: '/slike/kategorija-noge.webp',
            usluge: [
                { id: 'pedikir-klasican', naziv: { sr: 'Klasičan pedikir', en: 'Classic pedicure' }, trajanje: 60, cena: 1900, za: ['zene', 'muskarci'] },
                { id: 'pedikir-medicinski', naziv: { sr: 'Medicinski pedikir', en: 'Medical pedicure' }, trajanje: 75, cena: 2600, za: ['zene', 'muskarci'] },
                { id: 'pedikir-gel', naziv: { sr: 'Pedikir sa gel lakom', en: 'Pedicure with gel polish' }, trajanje: 90, cena: 2900, za: ['zene'] },
                { id: 'urasli', naziv: { sr: 'Obrada uraslog nokta', en: 'Ingrown nail treatment' }, trajanje: 45, cena: 2200, cenaOd: true },
                { id: 'pete', naziv: { sr: 'Obrada ispucalih peta', en: 'Cracked heel treatment' }, trajanje: 40, cena: 1600 },
            ],
        },
        {
            id: 'nega',
            naziv: { sr: 'Nega i detalji', en: 'Care & detail' },
            opis: {
                sr: 'Parafin, masaža i crtež — sitnice zbog kojih se dolazi ponovo.',
                en: 'Paraffin, massage and nail art — the small things that bring people back.',
            },
            slika: '/slike/kategorija-nega-nokti.webp',
            usluge: [
                { id: 'parafin', naziv: { sr: 'Parafinska kupka', en: 'Paraffin bath' }, trajanje: 25, cena: 1100 },
                { id: 'masaza-ruku', naziv: { sr: 'Masaža ruku i podlaktica', en: 'Hand & forearm massage' }, trajanje: 20, cena: 900 },
                { id: 'crtez', naziv: { sr: 'Crtež i ukrasi', en: 'Nail art' }, trajanje: 20, cena: 300, cenaOd: true, za: ['zene'] },
                { id: 'francuski', naziv: { sr: 'Francuski nokti', en: 'French tips' }, trajanje: 25, cena: 600, za: ['zene'] },
                { id: 'deca-nokti', naziv: { sr: 'Dečiji manikir', en: 'Kids’ manicure' }, trajanje: 25, cena: 900, za: ['deca'] },
            ],
        },
    ],

    galerija: [
        { slika: '/slike/galerija-01.webp', kategorija: 'ruke', opis: { sr: 'Gel lak u nude tonu', en: 'Nude gel polish' } },
        { slika: '/slike/galerija-02.webp', kategorija: 'ruke', opis: { sr: 'Nadogradnja, bademasti oblik', en: 'Almond-shape extensions' } },
        { slika: '/slike/galerija-03.webp', kategorija: 'noge', opis: { sr: 'Pedikir sa gel lakom', en: 'Pedicure with gel polish' } },
        { slika: '/slike/galerija-04.webp', kategorija: '', opis: { sr: 'Radni sto', en: 'The work table' } },
        { slika: '/slike/galerija-05.webp', kategorija: 'nega', opis: { sr: 'Parafinska kupka', en: 'Paraffin bath' } },
        { slika: '/slike/galerija-06.webp', kategorija: 'ruke', opis: { sr: 'Francuski nokti', en: 'French tips' } },
        { slika: '/slike/galerija-07.webp', kategorija: '', opis: { sr: 'Sterilizacija alata', en: 'Tool sterilisation' } },
        { slika: '/slike/galerija-08.webp', kategorija: 'nega', opis: { sr: 'Crtež na noktima', en: 'Nail art' } },
    ],

    pocetna: {
        hero: {
            nadnaslov: { sr: 'Beograd · od 2019.', en: 'Belgrade · since 2019' },
            naslov: { sr: 'Nokti koji traju', en: 'Nails that last' },
            akcenat: { sr: 'do sledećeg termina', en: 'until the next visit' },
            uvod: {
                sr: 'Manikir, pedikir i nadogradnja bez žurbe. Alat se sterilizuje posle svake mušterije, a oblik biramo prema tome šta radite rukama — ne prema tome šta je u trendu.',
                en: 'Manicure, pedicure and extensions, unhurried. Tools are sterilised after every client, and we pick the shape around what you do with your hands — not around what is in fashion.',
            },
            slike: ['/slike/hero-1.webp', '/slike/hero-2.webp', '/slike/hero-3.webp'],
        },
        izjava: {
            sr: 'Nokat koji puca za pet dana nije loš lak — nego pogrešan oblik i preduga dužina za vaš posao. O tome razgovaramo pre nego što počnemo.',
            en: 'A nail that chips in five days is not bad polish — it is the wrong shape and too much length for your work. We talk about that before we start.',
        },
        brojevi: [
            { vrednost: 'godine', oznaka: { sr: 'godina rada', en: 'years in business' } },
            { vrednost: '3 nedelje', oznaka: { sr: 'prosečno traje gel lak', en: 'average gel polish wear' } },
            { vrednost: '4,9', oznaka: { sr: 'prosečna ocena na Google-u', en: 'average Google rating' } },
        ],
        zastoMi: [
            {
                naslov: { sr: 'Sterilizacija posle svake mušterije', en: 'Sterilised after every client' },
                tekst: { sr: 'Alat ide u autoklav, turpije su jednokratne. To se ne naplaćuje posebno i ne pregovara se o tome.', en: 'Tools go into the autoclave, files are single-use. It is not an extra charge and it is not negotiable.' },
            },
            {
                naslov: { sr: 'Oblik prema vašem poslu', en: 'Shape to suit your work' },
                tekst: { sr: 'Tastatura, rukavice ili vrt — dužina i oblik se biraju prema tome, pa nokat izdrži.', en: 'Keyboard, gloves or the garden — length and shape follow from that, so the nail survives.' },
            },
            {
                naslov: { sr: 'Termin koji ne kasni', en: 'An appointment that runs on time' },
                tekst: { sr: 'Jedan sto, jedna mušterija. Ne primamo dve odjednom da bismo stigli više.', en: 'One table, one client. We do not take two at once to fit more in.' },
            },
        ],
        poziv: {
            naslov: { sr: 'Slobodan termin je obično za dva dana', en: 'The next free slot is usually in two days' },
            tekst: { sr: 'Pogledajte šta je slobodno i rezervišite sami — potvrda stiže odmah.', en: 'See what is free and book it yourself — confirmation arrives straight away.' },
        },
    },

    oNama: {
        naslov: { sr: 'Dva stola i mnogo strpljenja', en: 'Two tables and a lot of patience' },
        tekst: [
            {
                sr: 'Studio Lak je otvoren 2019. godine, sa dva radna stola i pravilom koje se nije menjalo: koliko god termin traje, toliko traje — ne žurimo da bismo ubacili još nekoga.',
                en: 'Studio Lak opened in 2019 with two work tables and a rule that has not changed: an appointment takes as long as it takes — we do not rush to squeeze in one more.',
            },
            {
                sr: 'Radimo manikir, pedikir i nadogradnju, i podjednako ozbiljno shvatamo urasli nokat kao i crtež. Veliki deo mušterija dolazi zbog nogu, a ostaje zbog toga što ih niko ranije nije pitao čime se bave.',
                en: 'We do manicures, pedicures and extensions, and we take an ingrown nail as seriously as nail art. Many clients come for their feet and stay because nobody had asked them what they do for a living.',
            },
        ],
        slika: '/slike/o-nama.webp',
        vrednosti: [
            { naslov: { sr: 'Higijena pre svega', en: 'Hygiene first' }, tekst: { sr: 'Autoklav, jednokratne turpije i rukavice, evidencija sterilizacije.', en: 'Autoclave, single-use files and gloves, a sterilisation log.' } },
            { naslov: { sr: 'Iskreno o stanju', en: 'Honest about the state of things' }, tekst: { sr: 'Ako nokat treba da se odmori od gela, to ćemo vam reći, pa makar izgubili termin.', en: 'If a nail needs a break from gel we will say so, even if it costs us the booking.' } },
            { naslov: { sr: 'Cena pre početka', en: 'Price before we start' }, tekst: { sr: 'Nadogradnja i crtež se dogovaraju unapred — na kraju nema iznenađenja.', en: 'Extensions and art are agreed in advance — no surprises at the end.' } },
        ],
    },

    recenzije: {
        prosek: 4.9,
        broj: 142,
        izvor: 'Google',
        lista: [
            { ime: 'Milica S.', ocena: 5, tekst: { sr: 'Prvi put da mi neko kaže da mi je dužina prevelika za posao koji radim. Nokti traju tri nedelje bez pucanja.', en: 'The first time anyone told me my length was wrong for my job. Three weeks with no chips.' } },
            { ime: 'Jovana R.', ocena: 5, tekst: { sr: 'Medicinski pedikir posle godinu dana zapuštenosti. Bez bola i bez držanja lekcija.', en: 'A medical pedicure after a year of neglect. No pain and no lecture.' } },
            { ime: 'Nenad P.', ocena: 5, tekst: { sr: 'Nisam znao da muški manikir uopšte postoji. Sad dolazim svakih mesec dana.', en: 'I did not know a men’s manicure was a thing. Now I come every month.' } },
        ],
    },

    brendovi: ['OPI', 'CND', 'Kinetics', 'Gehwol'],

    poklonVaucer: {
        tekst: {
            sr: 'Vaučer za manikir ili pedikir, u iznosu koji vi birate. Stiže kao poruka sa kodom, a važi godinu dana.',
            en: 'A voucher for a manicure or pedicure, for an amount you choose. It arrives as a message with a code and is valid for a year.',
        },
    },

    pitanja: [
        {
            pitanje: { sr: 'Koliko traje gel lak?', en: 'How long does gel polish last?' },
            odgovor: { sr: 'Oko tri nedelje, zavisno od toga čime se bavite. Ako puca ranije, javite se — gledamo oblik i dužinu, ne lak.', en: 'About three weeks, depending on what you do. If it chips sooner, tell us — we look at shape and length, not at the polish.' },
        },
        {
            pitanje: { sr: 'Da li skidate tuđu nadogradnju?', en: 'Do you remove extensions done elsewhere?' },
            odgovor: { sr: 'Da. Zakažite „Skidanje gela ili laka” pa uslugu koju želite — ili samo skidanje, ako hoćete da nokat odmori.', en: 'Yes. Book “gel or polish removal” plus whatever you want next — or just the removal, if you want the nail to rest.' },
        },
        {
            pitanje: { sr: 'Da li radite medicinski pedikir?', en: 'Do you do medical pedicures?' },
            odgovor: { sr: 'Radimo urasle nokte, ispucale pete i zadebljanja. Gljivične infekcije ne lečimo — za to vas upućujemo dermatologu.', en: 'We treat ingrown nails, cracked heels and thickening. We do not treat fungal infections — for that we refer you to a dermatologist.' },
        },
        {
            pitanje: { sr: 'Mogu li manikir i pedikir u istom terminu?', en: 'Can I have a manicure and a pedicure in one visit?' },
            odgovor: { sr: 'Možete — izaberite obe usluge pri zakazivanju i sistem će spojiti vreme. Računajte na oko dva i po sata.', en: 'You can — pick both services when booking and the system will join the time. Allow about two and a half hours.' },
        },
        {
            pitanje: { sr: 'Dolazim sa detetom, da li je to u redu?', en: 'Is it alright if I bring a child?' },
            odgovor: { sr: 'Jeste. Imamo i dečiji manikir ako hoće i ono svoj termin — bez gela, samo sređivanje i providan lak.', en: 'It is. We also do a kids’ manicure if they want their own turn — no gel, just a tidy-up and clear polish.' },
        },
    ],

    placanje: ['gotovina', 'visa', 'mastercard', 'maestro', 'dinacard'],
};
