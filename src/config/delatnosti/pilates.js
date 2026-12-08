/*
 * PREDLOŽAK: PILATES STUDIO
 *
 * Mali studio sa dve vrste termina:
 *  - individualni časovi i dueti (reformer, kadilak, prostirka, procena) —
 *    bira se vreme iz mreže slobodnih termina, kao kod frizera;
 *  - male grupe (`grupni: true`, `kapacitet`) — stalni nedeljni `raspored`,
 *    klijent se prijavljuje na čas (vidi src/lib/casovi.js).
 *
 * Karakter studija ostaje isti: grupe su male (šest na reformerima, deset na
 * prostirci), a na grupu se dolazi posle probnog časa sa procenom. Paketi
 * (`clanarine`) su samo prikaz na cenovniku; kupuju se u studiju.
 *
 * Radna mesta su SPRAVE (reformer, kadilak) ili prostor u sali. Studio ima
 * svoj `tim` (instruktori) za pregled u biraču delatnosti.
 * Cene su okvirne (Beograd, 2026) i služe samo za demo.
 * Ruski prevod nije popunjen — tamo gde fali, prikazuje se srpski.
 */
const SPRAVE = { sr: 'Sala sa spravama', en: 'Equipment room' };
const PROSTIRKE = { sr: 'Sala za prostirke', en: 'Mat room' };

export default {
    /*
     * Radno vreme studija sa jutarnjim časovima. Važi u pregledu ove
     * delatnosti (demo); pravi klijent upisuje svoje u salon.js.
     */
    radnoVreme: { pon: ['08:00', '21:00'], uto: ['08:00', '21:00'], sre: ['08:00', '21:00'], cet: ['08:00', '21:00'], pet: ['08:00', '20:00'], sub: ['09:00', '14:00'], ned: null },

    naziv: 'Studio Osa',
    kratkiNaziv: 'Osa',
    slogan: { sr: 'Pilates studio', en: 'Pilates studio' },
    opis: {
        sr: 'Pilates studio u Beogradu. Individualni časovi, dueti i male grupe na reformeru, mat pilates i procena držanja. Zakažite termin online.',
        en: 'Pilates studio in Belgrade. One-to-one, duet and small-group reformer classes, mat pilates and posture assessment. Book online.',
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
            id: 'grupe',
            naziv: { sr: 'Grupni časovi', en: 'Group classes' },
            opis: {
                sr: 'Male grupe po stalnom rasporedu. Na prvu grupu se dolazi posle probnog časa sa procenom.',
                en: 'Small groups on a fixed timetable. You join your first group after a trial session with an assessment.',
            },
            slika: '/slike/kategorija-reformer.webp',
            usluge: [
                { id: 'reformer-grupa', naziv: { sr: 'Reformer — mala grupa', en: 'Reformer — small group' }, trajanje: 55, cena: 1900, grupni: true, kapacitet: 6, nivo: { sr: 'Posle probnog časa', en: 'After a trial session' } },
                { id: 'mat-grupa', naziv: { sr: 'Pilates na prostirci — grupa', en: 'Mat pilates — group' }, trajanje: 55, cena: 1300, grupni: true, kapacitet: 10, nivo: { sr: 'Svi nivoi', en: 'All levels' } },
                { id: 'ledja-grupa', naziv: { sr: 'Pilates za leđa — grupa', en: 'Pilates for back care — group' }, trajanje: 55, cena: 1500, grupni: true, kapacitet: 8, nivo: { sr: 'Svi nivoi', en: 'All levels' }, opis: { sr: 'Za hroničan bol od sedenja, ne za svežu povredu.', en: 'For chronic pain from sitting, not for a fresh injury.' } },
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
            slika: '/slike/kategorija-prostirka.webp',
            usluge: [
                { id: 'drzanje', naziv: { sr: 'Procena držanja tela', en: 'Posture assessment' }, trajanje: 50, cena: 3000 },
                { id: 'ledja', naziv: { sr: 'Program za bol u leđima', en: 'Back-pain programme' }, trajanje: 55, cena: 3500 },
                { id: 'posle-porodjaja', naziv: { sr: 'Oporavak posle porođaja', en: 'Postnatal recovery' }, trajanje: 55, cena: 3200, za: ['zene'] },
                { id: 'kontrola', naziv: { sr: 'Kontrolni čas', en: 'Follow-up session' }, trajanje: 30, cena: 1800 },
            ],
        },
    ],

    tim: [
        {
            id: 'dunja', ime: 'Dunja Petrović', slika: '/slike/pilates-tim-1.webp', instagram: '',
            uloga: { sr: 'Osnivač · instruktorka na spravama', en: 'Founder · equipment instructor' },
            opis: { sr: 'Dvanaest godina na reformeru. Vidi pomeren kuk iz drugog kraja sale.', en: 'Twelve years on the reformer. She spots a shifted hip from across the room.' },
            usluge: ['reformer', 'grupe', 'procena'], radniDani: [],
        },
        {
            id: 'mina', ime: 'Mina Stanković', slika: '/slike/pilates-tim-2.webp', instagram: '',
            uloga: { sr: 'Instruktorka · prostirka i trudnice', en: 'Instructor · mat & prenatal' },
            opis: { sr: 'Vodi grupe na prostirci, pilates za trudnice i oporavak posle porođaja.', en: 'Runs the mat groups, prenatal pilates and postnatal recovery.' },
            usluge: ['prostirka', 'grupe', 'procena'], radniDani: [],
        },
        {
            id: 'filip', ime: 'Filip Kovač', slika: '/slike/pilates-tim-3.webp', instagram: '',
            uloga: { sr: 'Instruktor · leđa i procena', en: 'Instructor · back care & assessment' },
            opis: { sr: 'Kineziterapeut po struci. Radi procene držanja i vodi pilates za leđa.', en: 'An exercise therapist by training. He does the posture assessments and runs pilates for back care.' },
            usluge: ['reformer', 'grupe', 'procena'], radniDani: [],
        },
    ],

    raspored: [
        { usluga: 'reformer-grupa', dani: ['pon', 'sre'], vreme: '08:00', instruktor: 'dunja', sala: SPRAVE },
        { usluga: 'ledja-grupa', dani: ['uto', 'cet'], vreme: '09:30', instruktor: 'filip', sala: PROSTIRKE },
        { usluga: 'reformer-grupa', dani: ['uto', 'cet'], vreme: '18:00', instruktor: 'dunja', sala: SPRAVE },
        { usluga: 'mat-grupa', dani: ['pon', 'sre'], vreme: '19:00', instruktor: 'mina', sala: PROSTIRKE },
        { usluga: 'mat-grupa', dani: ['pet'], vreme: '18:00', instruktor: 'mina', sala: PROSTIRKE },
        { usluga: 'reformer-grupa', dani: ['sub'], vreme: '10:00', instruktor: 'filip', sala: SPRAVE },
    ],

    clanarine: [
        {
            id: 'grupe-8',
            naziv: { sr: '8 grupnih časova', en: '8 group classes' },
            cena: 12800,
            period: { sr: 'važi 45 dana', en: 'valid 45 days' },
            opis: { sr: 'Dvaput nedeljno, bilo koja grupa.', en: 'Twice a week, any group.' },
            stavke: [
                { sr: 'Reformer, prostirka ili leđa — po izboru', en: 'Reformer, mat or back care — your choice' },
                { sr: 'Prijava na čas preko sajta', en: 'Book classes on the website' },
                { sr: 'Zamrzava se zbog bolesti ili puta', en: 'Can be frozen for illness or travel' },
            ],
        },
        {
            id: 'mesecna',
            naziv: { sr: 'Mesečna za grupe', en: 'Monthly group pass' },
            cena: 16500,
            period: { sr: 'mesečno', en: 'per month' },
            opis: { sr: 'Za one koji dolaze tri puta nedeljno i više.', en: 'For three classes a week or more.' },
            stavke: [
                { sr: 'Svi grupni časovi, jedan dnevno', en: 'All group classes, one a day' },
                { sr: 'Kontrolni čas jednom mesečno', en: 'A follow-up session once a month' },
                { sr: 'Zamrzavanje do 14 dana', en: 'Freeze for up to 14 days' },
            ],
            istaknuto: true,
        },
        {
            id: 'individualni-5',
            naziv: { sr: '5 individualnih časova', en: '5 one-to-one sessions' },
            cena: 16000,
            period: { sr: 'važi 60 dana', en: 'valid 60 days' },
            opis: { sr: 'Reformer ili prostirka, jedan na jedan.', en: 'Reformer or mat, one-to-one.' },
            stavke: [
                { sr: 'Pet časova od 55 minuta sa instruktorom', en: 'Five 55-minute sessions with an instructor' },
                { sr: 'Plan prema proceni držanja', en: 'A plan based on your posture assessment' },
                { sr: 'Zamrzava se zbog bolesti ili puta', en: 'Can be frozen for illness or travel' },
            ],
        },
    ],

    galerija: [
        { slika: '/slike/pilates-galerija-01.webp', kategorija: 'reformer', opis: { sr: 'Reformer u jutarnjem svetlu', en: 'Reformer in the morning light' } },
        { slika: '/slike/pilates-galerija-02.webp', kategorija: 'prostirka', opis: { sr: 'Sala za prostirke', en: 'The mat room' } },
        { slika: '/slike/pilates-galerija-03.webp', kategorija: 'prostirka', opis: { sr: 'Vežba na prostirci', en: 'Working on the mat' } },
        { slika: '/slike/pilates-galerija-04.webp', kategorija: '', opis: { sr: 'Studio pred prvi čas', en: 'The studio before the first session' } },
        { slika: '/slike/pilates-galerija-05.webp', kategorija: 'prostirka', opis: { sr: 'Vežba za stabilnost trupa', en: 'Core stability work' } },
    ],

    pocetna: {
        hero: {
            nadnaslov: { sr: 'Beograd · od 2020.', en: 'Belgrade · since 2020' },
            naslov: { sr: 'Pokret koji vas', en: 'Movement that' },
            akcenat: { sr: 'ne boli sutra', en: 'does not hurt tomorrow' },
            uvod: {
                sr: 'Individualni časovi, dueti i male grupe — najviše šest ljudi na reformerima. Počinjemo procenom držanja, a ne planom vežbi — jer isti bol u leđima kod dvoje ljudi ima dva različita uzroka.',
                en: 'One-to-one sessions, duets and small groups — never more than six on the reformers. We start with a posture assessment rather than a training plan — because the same back pain has two different causes in two different people.',
            },
            slike: ['/slike/pilates-hero-1.webp', '/slike/pilates-hero-2.webp', '/slike/pilates-hero-3.webp'],
        },
        izjava: {
            sr: 'Grupa kod nas nije jeftinija zamena za individualni čas, nego njen nastavak: dolazite posle procene, a instruktor zna vaše ime i vaša leđa.',
            en: 'A group here is not a cheaper substitute for a one-to-one session but what comes after it: you join after an assessment, and the instructor knows your name and your back.',
        },
        brojevi: [
            { vrednost: 'godine', oznaka: { sr: 'godina rada', en: 'years in business' } },
            { vrednost: '6', oznaka: { sr: 'najviše ljudi na reformerima', en: 'people on the reformers, at most' } },
            { vrednost: '55 min', oznaka: { sr: 'traje čas', en: 'per session' } },
        ],
        zastoMi: [
            {
                naslov: { sr: 'Male grupe, ne sale', en: 'Small groups, not crowds' },
                tekst: { sr: 'Šest ljudi na reformerima, deset na prostirci. Instruktor stigne do svakoga — i ispravi.', en: 'Six on the reformers, ten on the mat. The instructor gets round to everyone — and corrects them.' },
            },
            {
                naslov: { sr: 'Prvo procena, pa vežba', en: 'Assessment first, exercise second' },
                tekst: { sr: 'Probni čas uključuje procenu držanja. Bez nje je svaki plan nagađanje.', en: 'The trial session includes a posture assessment. Without it any plan is guesswork.' },
            },
            {
                naslov: { sr: 'Paketi bez zamki', en: 'Packages without catches' },
                tekst: { sr: 'Bez ugovora i bez godišnje obaveze. Ako se razbolite ili otputujete, paket se zamrzava.', en: 'No contract and no annual commitment. If you fall ill or travel, your package is frozen.' },
            },
        ],
        poziv: {
            naslov: { sr: 'Počnite probnim časom', en: 'Start with a trial session' },
            tekst: { sr: 'Sedamdeset minuta sa procenom držanja — posle toga znamo šta ima smisla.', en: 'Seventy minutes with a posture assessment — after that we know what makes sense.' },
        },
    },

    oNama: {
        naslov: { sr: 'Mali studio, male grupe', en: 'A small studio, small groups' },
        tekst: [
            {
                sr: 'Studio Osa radi od 2020. godine. Počeli smo sa dva reformera i samo individualnim časovima; danas imamo šest reformera, kadilak i salu za prostirke. Grupe smo uveli, ali nismo rasli u teretanu: na reformerima nikad više od šestoro, jer instruktor mora da vidi svakoga.',
                en: 'Studio Osa has been open since 2020. We started with two reformers and one-to-one sessions only; today we have six reformers, a cadillac and a mat room. We added groups, but did not grow into a gym: never more than six on the reformers, because the instructor has to see everyone.',
            },
            {
                sr: 'Većina ljudi nam dođe zbog leđa ili vrata, posle godina sedenja. Prvi čas je zato procena, a ne vežbanje — tek kad vidimo kako stojite i dišete, ima smisla praviti plan.',
                en: 'Most people come to us because of their back or neck, after years of sitting. That is why the first session is an assessment rather than a workout — a plan only makes sense once we have seen how you stand and breathe.',
            },
        ],
        slika: '/slike/pilates-o-nama.webp',
        vrednosti: [
            { naslov: { sr: 'Mala grupa ili jedan na jedan', en: 'A small group or one-to-one' }, tekst: { sr: 'Šest na reformerima, deset na prostirci — a individualno kad vam to treba.', en: 'Six on the reformers, ten on the mat — and one-to-one when that is what you need.' } },
            { naslov: { sr: 'Paketi koji ne propadaju', en: 'Packages that do not go to waste' }, tekst: { sr: 'Bolest ili put? Paket se zamrzava, ne ističe.', en: 'Ill or away? The package is frozen, not lost.' } },
            { naslov: { sr: 'Kažemo kad nismo pravi', en: 'We say when we are not the right place' }, tekst: { sr: 'Za akutnu povredu šaljemo kod fizijatra, pa vas čekamo posle.', en: 'For an acute injury we send you to a physician and wait for you afterwards.' } },
        ],
    },

    recenzije: {
        prosek: 5.0,
        broj: 64,
        izvor: 'Google',
        lista: [
            { ime: 'Ivana M.', ocena: 5, tekst: { sr: 'Posle tri meseca sedim ceo dan bez bola u krstima. Nikad mi niko nije objasnio disanje kao ovde.', en: 'After three months I sit all day with no lower-back pain. Nobody had ever explained breathing to me like this.' } },
            { ime: 'Dragan K.', ocena: 5, tekst: { sr: 'Godinu dana sam išao na pilates u sali od dvadeset ljudi, bez efekta. Ovde i u grupi instruktor vidi šta radim pogrešno.', en: 'I did pilates in a room of twenty for a year with no effect. Here, even in a group, the instructor sees what I am doing wrong.' } },
            { ime: 'Tamara V.', ocena: 5, tekst: { sr: 'Oporavak posle porođaja, bez pritiska i bez poređenja sa nekim u sali.', en: 'Postnatal recovery, with no pressure and nobody in the room to compare myself to.' } },
        ],
    },

    brendovi: ['Balanced Body', 'Merrithew', 'Manduka'],

    poklonVaucer: {
        tekst: {
            sr: 'Poklon vaučer za probni čas sa procenom držanja — posle njega može na grupu. Stiže porukom sa kodom i važi godinu dana.',
            en: 'A gift voucher for a trial session with a posture assessment — after which the groups are open. It arrives as a message with a code and is valid for a year.',
        },
    },

    pitanja: [
        {
            pitanje: { sr: 'Imate li grupne časove?', en: 'Do you run group classes?' },
            odgovor: { sr: 'Imamo, male: reformer do šest ljudi, prostirka do deset i pilates za leđa do osam. Pre prve grupe dolazite na probni čas sa procenom, da instruktor zna s čim radi.', en: 'We do, and they are small: reformer up to six, mat up to ten and back care up to eight. Before your first group you come for a trial session with an assessment, so the instructor knows what they are working with.' },
        },
        {
            pitanje: { sr: 'Imate li pakete i mesečne karte?', en: 'Do you have packages and monthly passes?' },
            odgovor: { sr: 'Imamo: 8 grupnih časova, mesečnu kartu za grupe i 5 individualnih časova. Kupuju se u studiju, a paket se zamrzava ako se razbolite ili otputujete. Može i pojedinačno, bez paketa.', en: 'We do: 8 group classes, a monthly group pass and 5 one-to-one sessions. You buy them at the studio, and a package is frozen if you fall ill or travel. Single sessions are fine too.' },
        },
        {
            pitanje: { sr: 'Kako se prijavljujem na grupni čas?', en: 'How do I book a group class?' },
            odgovor: { sr: 'U rasporedu na sajtu izaberete čas i vidite koliko je mesta ostalo. Ako ne možete da dođete, otkažite na vreme — u maloj grupi svako mesto se čeka.', en: 'Pick a class on the timetable on the website and you will see how many places are left. If you cannot make it, cancel in time — in a small group every place is wanted.' },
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
