/*
 * PREDLOŽAK: PILATES I JOGA STUDIO
 *
 * VAŽNO — ŠTA OVAJ PREDLOŽAK NAMERNO NE RADI
 *
 * Sistem za sada zna samo termin sa JEDNIM mestom: individualni čas, duet ili
 * mali termin na spravi. Grupni čas sa kapacitetom (deset mesta u sali) i
 * članarine odnosno paketi dolazaka NE POSTOJE, pa ih ovaj predložak nigde ne
 * obećava. Cenovnik je zato po času, a ne po mesečnoj karti.
 *
 * Kad grupni termini budu gotovi, ovde se dodaje `kapacitet` na uslugu i
 * kategorija „Grupni časovi” — do tada studio koji prodaje mesečne karte nije
 * dobar klijent za ovaj šablon i to treba reći na prvom sastanku.
 *
 * Radna mesta su SPRAVE (reformer, kadilak) ili prostor u sali.
 * Cene su okvirne (Beograd, 2026) i služe samo za demo.
 * Ruski prevod nije popunjen — tamo gde fali, prikazuje se srpski.
 */
export default {
    naziv: 'Studio Osa',
    kratkiNaziv: 'Osa',
    slogan: { sr: 'Pilates i joga studio', en: 'Pilates & yoga studio' },
    opis: {
        sr: 'Pilates studio u Beogradu. Individualni časovi i dueti na reformeru, joga jedan na jedan i procena držanja. Zakažite termin online.',
        en: 'Pilates studio in Belgrade. One-to-one and duet reformer sessions, private yoga and posture assessment. Book online.',
    },

    kategorije: [
        {
            id: 'reformer',
            naziv: { sr: 'Pilates na spravama', en: 'Equipment pilates' },
            opis: {
                sr: 'Reformer i kadilak, jedan na jedan ili udvoje — najbrži put do ispravnog pokreta.',
                en: 'Reformer and cadillac, one-to-one or in a pair — the fastest route to a correct movement.',
            },
            slika: '/slike/kategorija-reformer.webp',
            usluge: [
                { id: 'reformer-1', naziv: { sr: 'Reformer — individualni čas', en: 'Reformer — one-to-one' }, trajanje: 55, cena: 3500 },
                { id: 'reformer-2', naziv: { sr: 'Reformer — duet', en: 'Reformer — duet' }, trajanje: 55, cena: 2300, opis: { sr: 'Cena po osobi, dolazite udvoje.', en: 'Price per person, you come as a pair.' } },
                { id: 'kadilak', naziv: { sr: 'Kadilak — individualni čas', en: 'Cadillac — one-to-one' }, trajanje: 55, cena: 3800 },
                { id: 'probni', naziv: { sr: 'Probni čas sa procenom', en: 'Trial session with assessment' }, trajanje: 70, cena: 2500 },
            ],
        },
        {
            id: 'prostirka',
            naziv: { sr: 'Pilates na prostirci i joga', en: 'Mat pilates & yoga' },
            opis: {
                sr: 'Bez sprava, u sali — disanje, stabilnost i pokretljivost.',
                en: 'No equipment, in the studio — breathing, stability and mobility.',
            },
            slika: '/slike/kategorija-prostirka.webp',
            usluge: [
                { id: 'mat-1', naziv: { sr: 'Pilates na prostirci — individualno', en: 'Mat pilates — one-to-one' }, trajanje: 55, cena: 2800 },
                { id: 'joga-1', naziv: { sr: 'Joga — jedan na jedan', en: 'Yoga — one-to-one' }, trajanje: 60, cena: 2800 },
                { id: 'disanje', naziv: { sr: 'Disanje i opuštanje', en: 'Breathwork & relaxation' }, trajanje: 45, cena: 2200 },
                { id: 'trudnice', naziv: { sr: 'Pilates za trudnice', en: 'Prenatal pilates' }, trajanje: 55, cena: 3000, za: ['zene'] },
            ],
        },
        {
            id: 'procena',
            naziv: { sr: 'Procena i oporavak', en: 'Assessment & recovery' },
            opis: {
                sr: 'Šta vas tačno boli i zašto — pre nego što počnemo da vežbamo.',
                en: 'What exactly hurts and why — before we start training.',
            },
            slika: '/slike/kategorija-procena.webp',
            usluge: [
                { id: 'drzanje', naziv: { sr: 'Procena držanja tela', en: 'Posture assessment' }, trajanje: 50, cena: 3000 },
                { id: 'ledja', naziv: { sr: 'Program za bol u leđima', en: 'Back-pain programme' }, trajanje: 55, cena: 3500 },
                { id: 'posle-porodjaja', naziv: { sr: 'Oporavak posle porođaja', en: 'Postnatal recovery' }, trajanje: 55, cena: 3200, za: ['zene'] },
                { id: 'kontrola', naziv: { sr: 'Kontrolni čas', en: 'Follow-up session' }, trajanje: 30, cena: 1800 },
            ],
        },
    ],

    galerija: [
        { slika: '/slike/galerija-01.webp', kategorija: 'reformer', opis: { sr: 'Reformer u jutarnjem svetlu', en: 'Reformer in the morning light' } },
        { slika: '/slike/galerija-02.webp', kategorija: 'prostirka', opis: { sr: 'Sala za prostirke', en: 'The mat room' } },
        { slika: '/slike/galerija-03.webp', kategorija: 'reformer', opis: { sr: 'Rad na kadilaku', en: 'Working on the cadillac' } },
        { slika: '/slike/galerija-04.webp', kategorija: '', opis: { sr: 'Garderoba', en: 'The changing room' } },
        { slika: '/slike/galerija-05.webp', kategorija: 'procena', opis: { sr: 'Procena držanja', en: 'Posture assessment' } },
        { slika: '/slike/galerija-06.webp', kategorija: 'prostirka', opis: { sr: 'Disanje i opuštanje', en: 'Breathwork' } },
    ],

    pocetna: {
        hero: {
            nadnaslov: { sr: 'Beograd · od 2020.', en: 'Belgrade · since 2020' },
            naslov: { sr: 'Pokret koji vas', en: 'Movement that' },
            akcenat: { sr: 'ne boli sutra', en: 'does not hurt tomorrow' },
            uvod: {
                sr: 'Individualni časovi i dueti, najviše dvoje u terminu. Počinjemo procenom držanja, a ne planom vežbi — jer isti bol u leđima kod dvoje ljudi ima dva različita uzroka.',
                en: 'One-to-one sessions and duets, never more than two people at a time. We start with a posture assessment rather than a training plan — because the same back pain has two different causes in two different people.',
            },
            slike: ['/slike/hero-1.webp', '/slike/hero-2.webp', '/slike/hero-3.webp'],
        },
        izjava: {
            sr: 'Ne prodajemo mesečne karte i ne brojimo dolaske. Dolazite kad vam odgovara, a mi pamtimo dokle smo stigli prošli put.',
            en: 'We do not sell monthly passes and we do not count visits. You come when it suits you, and we remember where we left off.',
        },
        brojevi: [
            { vrednost: 'godine', oznaka: { sr: 'godina rada', en: 'years in business' } },
            { vrednost: '2', oznaka: { sr: 'najviše ljudi u terminu', en: 'people per session, at most' } },
            { vrednost: '55 min', oznaka: { sr: 'traje čas', en: 'per session' } },
        ],
        zastoMi: [
            {
                naslov: { sr: 'Najviše dvoje u terminu', en: 'Two people at most' },
                tekst: { sr: 'Instruktor vidi svaki pokret. Grupnih časova od deset ljudi kod nas nema, namerno.', en: 'The instructor sees every movement. We deliberately do not run classes of ten.' },
            },
            {
                naslov: { sr: 'Prvo procena, pa vežba', en: 'Assessment first, exercise second' },
                tekst: { sr: 'Probni čas uključuje procenu držanja. Bez nje je svaki plan nagađanje.', en: 'The trial session includes a posture assessment. Without it any plan is guesswork.' },
            },
            {
                naslov: { sr: 'Plaćate čas, ne članarinu', en: 'You pay per session, not a membership' },
                tekst: { sr: 'Bez ugovora i bez mesečne obaveze. Ako pauzirate, ništa ne propada.', en: 'No contract and no monthly commitment. If you pause, nothing is lost.' },
            },
        ],
        poziv: {
            naslov: { sr: 'Počnite probnim časom', en: 'Start with a trial session' },
            tekst: { sr: 'Sedamdeset minuta sa procenom držanja — posle toga znamo šta ima smisla.', en: 'Seventy minutes with a posture assessment — after that we know what makes sense.' },
        },
    },

    oNama: {
        naslov: { sr: 'Mali studio, dva reformera', en: 'A small studio, two reformers' },
        tekst: [
            {
                sr: 'Studio Osa radi od 2020. godine sa dva reformera, jednim kadilakom i salom za prostirke. Namerno nismo rasli u teretanu: ono što radimo traži da instruktor gleda jednog čoveka, a ne salu.',
                en: 'Studio Osa has been open since 2020 with two reformers, one cadillac and a mat room. We deliberately did not grow into a gym: what we do requires an instructor watching one person, not a room.',
            },
            {
                sr: 'Većina ljudi nam dođe zbog leđa ili vrata, posle godina sedenja. Prvi čas je zato procena, a ne vežbanje — tek kad vidimo kako stojite i dišete, ima smisla praviti plan.',
                en: 'Most people come to us because of their back or neck, after years of sitting. That is why the first session is an assessment rather than a workout — a plan only makes sense once we have seen how you stand and breathe.',
            },
        ],
        slika: '/slike/o-nama.webp',
        vrednosti: [
            { naslov: { sr: 'Jedan čovek, jedan instruktor', en: 'One person, one instructor' }, tekst: { sr: 'Najviše dvoje u terminu, i to samo kad dolaze zajedno.', en: 'Two at most, and only when they come together.' } },
            { naslov: { sr: 'Bez članarina', en: 'No memberships' }, tekst: { sr: 'Plaća se čas koji ste došli. Nema paketa koji ističu.', en: 'You pay for the session you attended. No packages that expire.' } },
            { naslov: { sr: 'Kažemo kad nismo pravi', en: 'We say when we are not the right place' }, tekst: { sr: 'Za akutnu povredu šaljemo kod fizijatra, pa vas čekamo posle.', en: 'For an acute injury we send you to a physician and wait for you afterwards.' } },
        ],
    },

    recenzije: {
        prosek: 5.0,
        broj: 64,
        izvor: 'Google',
        lista: [
            { ime: 'Ivana M.', ocena: 5, tekst: { sr: 'Posle tri meseca sedim ceo dan bez bola u krstima. Nikad mi niko nije objasnio disanje kao ovde.', en: 'After three months I sit all day with no lower-back pain. Nobody had ever explained breathing to me like this.' } },
            { ime: 'Dragan K.', ocena: 5, tekst: { sr: 'Išao sam na grupni pilates godinu dana bez efekta. Ovde instruktor vidi šta radim pogrešno.', en: 'I did group pilates for a year with no effect. Here the instructor sees what I am doing wrong.' } },
            { ime: 'Tamara V.', ocena: 5, tekst: { sr: 'Oporavak posle porođaja, bez pritiska i bez poređenja sa nekim u sali.', en: 'Postnatal recovery, with no pressure and nobody in the room to compare myself to.' } },
        ],
    },

    brendovi: ['Balanced Body', 'Merrithew', 'Manduka'],

    poklonVaucer: {
        tekst: {
            sr: 'Poklon vaučer za probni čas sa procenom držanja. Stiže porukom sa kodom i važi godinu dana.',
            en: 'A gift voucher for a trial session with a posture assessment. It arrives as a message with a code and is valid for a year.',
        },
    },

    pitanja: [
        {
            pitanje: { sr: 'Imate li grupne časove?', en: 'Do you run group classes?' },
            odgovor: { sr: 'Nemamo. Radimo individualno i u duetu, najviše dvoje u terminu — zato što instruktor tada stvarno vidi svaki pokret.', en: 'We do not. We work one-to-one and in duets, two people at most — because that is when the instructor genuinely sees every movement.' },
        },
        {
            pitanje: { sr: 'Prodajete li mesečne karte?', en: 'Do you sell monthly passes?' },
            odgovor: { sr: 'Ne. Plaća se čas na koji ste došli, bez ugovora i bez paketa koji ističu.', en: 'No. You pay for the session you attended — no contract and no packages that expire.' },
        },
        {
            pitanje: { sr: 'Nikad nisam vežbao pilates, mogu li da dođem?', en: 'I have never done pilates — can I come?' },
            odgovor: { sr: 'Upravo tako i treba. Zakažite probni čas sa procenom; na njemu ne vežbate do iznemoglosti nego gledamo kako se krećete.', en: 'That is exactly how it should start. Book a trial session with an assessment; you will not be worked to exhaustion, we will look at how you move.' },
        },
        {
            pitanje: { sr: 'Boli me krsta — da li je pilates dobra ideja?', en: 'My lower back hurts — is pilates a good idea?' },
            odgovor: { sr: 'Najčešće jeste, ali ne uvek. Ako je bol skorašnji i jak, prvo kod lekara; ako je hroničan i vezan za sedenje, počinjemo procenom.', en: 'Usually yes, but not always. If the pain is recent and sharp, see a doctor first; if it is chronic and linked to sitting, we start with an assessment.' },
        },
        {
            pitanje: { sr: 'Šta da obučem i da li nosim nešto?', en: 'What should I wear and do I bring anything?' },
            odgovor: { sr: 'Pripijena garderoba u kojoj se vidi pokret i čarape sa gumicom. Prostirke i rekvizite imamo.', en: 'Close-fitting clothes so movement is visible, and grip socks. Mats and props are here.' },
        },
    ],

    placanje: ['gotovina', 'visa', 'mastercard', 'maestro', 'dinacard'],
};
