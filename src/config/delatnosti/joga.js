/*
 * PREDLOŽAK: JOGA STUDIO
 *
 * Najveći deo posla su grupni časovi (`grupni: true`, `kapacitet`) sa stalnim
 * nedeljnim `raspored`-om — klijent se prijavljuje na čas, ne bira vreme.
 * Individualna joga i disanje su obični termini sa jednim instruktorom.
 *
 * Nedeljom nema časova: demo salon u salon.js nedeljom ne radi, a raspored
 * preskače neradne dane. Ako studio radi nedeljom, dodaje se `'ned'` u `dani`.
 *
 * Studio ima svoj `tim` (instruktori). Članarine su samo prikaz na cenovniku.
 * Cene su okvirne (Beograd, 2026) i služe samo za demo.
 * Ruski prevod nije popunjen — tamo gde fali, prikazuje se srpski.
 */
const VELIKA = { sr: 'Velika sala', en: 'Main room' };
const MALA = { sr: 'Mala sala', en: 'Small room' };

export default {
    /*
     * Radno vreme studija sa jutarnjim časovima. Važi u pregledu ove
     * delatnosti (demo); pravi klijent upisuje svoje u salon.js.
     */
    radnoVreme: { pon: ['07:30', '21:00'], uto: ['09:00', '21:00'], sre: ['07:30', '21:00'], cet: ['09:00', '21:00'], pet: ['07:30', '20:00'], sub: ['09:00', '13:00'], ned: null },

    naziv: 'Joga studio Prana',
    kratkiNaziv: 'Prana',
    slogan: { sr: 'Joga studio', en: 'Yoga studio' },
    opis: {
        sr: 'Joga studio u Beogradu. Hatha, vinyasa, yin, joga za početnike i za leđa, individualni časovi i disanje. Prijavite se na čas online.',
        en: 'Yoga studio in Belgrade. Hatha, vinyasa, yin, beginners and back-care yoga, private sessions and breathwork. Book a class online.',
    },

    kategorije: [
        {
            id: 'casovi',
            naziv: { sr: 'Grupni časovi', en: 'Group classes' },
            opis: {
                sr: 'Stalni raspored, do šesnaest prostirki u sali i instruktor koji stigne do svakoga.',
                en: 'A fixed timetable, up to sixteen mats in the room and a teacher who gets round to everyone.',
            },
            slika: '/slike/joga-kat-1.webp',
            usluge: [
                { id: 'hatha', naziv: { sr: 'Hatha joga', en: 'Hatha yoga' }, trajanje: 75, cena: 1300, grupni: true, kapacitet: 14, nivo: { sr: 'Svi nivoi', en: 'All levels' } },
                { id: 'vinyasa', naziv: { sr: 'Vinyasa flow', en: 'Vinyasa flow' }, trajanje: 60, cena: 1300, grupni: true, kapacitet: 16, nivo: { sr: 'Srednji', en: 'Intermediate' } },
                { id: 'yin', naziv: { sr: 'Yin joga', en: 'Yin yoga' }, trajanje: 75, cena: 1300, grupni: true, kapacitet: 14, nivo: { sr: 'Svi nivoi', en: 'All levels' } },
                { id: 'pocetnici', naziv: { sr: 'Joga za početnike', en: 'Yoga for beginners' }, trajanje: 60, cena: 1100, grupni: true, kapacitet: 12, nivo: { sr: 'Početni', en: 'Beginner' } },
                { id: 'jutarnja', naziv: { sr: 'Jutarnja joga', en: 'Morning yoga' }, trajanje: 45, cena: 1000, grupni: true, kapacitet: 12, nivo: { sr: 'Svi nivoi', en: 'All levels' } },
                { id: 'joga-ledja', naziv: { sr: 'Joga za leđa', en: 'Yoga for back care' }, trajanje: 60, cena: 1300, grupni: true, kapacitet: 12, nivo: { sr: 'Svi nivoi', en: 'All levels' }, opis: { sr: 'Za one koji sede ceo dan — pokretljivost kičme i kukova, bez naglih pokreta.', en: 'For people who sit all day — spine and hip mobility, no sudden movements.' } },
            ],
        },
        {
            id: 'individualno',
            naziv: { sr: 'Individualna joga', en: 'Private yoga' },
            opis: {
                sr: 'Jedan na jedan ili udvoje — praksa složena za vaše telo i vaš raspored.',
                en: 'One-to-one or in a pair — a practice built around your body and your schedule.',
            },
            slika: '/slike/joga-kat-2.webp',
            usluge: [
                { id: 'privatni', naziv: { sr: 'Privatni čas — jedan na jedan', en: 'Private session — one-to-one' }, trajanje: 60, cena: 3500 },
                { id: 'privatni-dvoje', naziv: { sr: 'Privatni čas za dvoje', en: 'Private session for two' }, trajanje: 60, cena: 2400, opis: { sr: 'Cena po osobi, dolazite udvoje.', en: 'Price per person, you come as a pair.' } },
                { id: 'prenatalna', naziv: { sr: 'Joga u trudnoći', en: 'Prenatal yoga' }, trajanje: 60, cena: 3500, za: ['zene'], opis: { sr: 'Individualno, uz saglasnost lekara.', en: 'One-to-one, with your doctor’s approval.' } },
            ],
        },
        {
            id: 'disanje',
            naziv: { sr: 'Meditacija i disanje', en: 'Meditation & breathwork' },
            opis: {
                sr: 'Tehnike koje možete da ponesete kući — za san, stres i koncentraciju.',
                en: 'Techniques you can take home — for sleep, stress and focus.',
            },
            slika: '/slike/joga-kat-3.webp',
            usluge: [
                { id: 'disanje-1', naziv: { sr: 'Tehnike disanja — individualno', en: 'Breathwork — one-to-one' }, trajanje: 45, cena: 2500 },
                { id: 'meditacija-1', naziv: { sr: 'Uvod u meditaciju', en: 'Introduction to meditation' }, trajanje: 45, cena: 2500 },
            ],
        },
    ],

    tim: [
        {
            id: 'sara', ime: 'Sara Nikolić', slika: '/slike/joga-tim-1.webp', instagram: '',
            uloga: { sr: 'Osnivač · hatha i yin', en: 'Founder · hatha & yin' },
            opis: { sr: 'Petnaest godina prakse, deset predavanja. Sporo, precizno i sa mnogo pažnje na dah.', en: 'Fifteen years of practice, ten of teaching. Slow, precise and very attentive to the breath.' },
            usluge: ['casovi', 'individualno', 'disanje'], radniDani: [],
        },
        {
            id: 'vuk', ime: 'Vuk Tomić', slika: '/slike/joga-tim-2.webp', instagram: '',
            uloga: { sr: 'Instruktor · vinyasa', en: 'Teacher · vinyasa' },
            opis: { sr: 'Bivši trkač — vinyasa koja greje i znoji, ali bez akrobacija radi akrobacija.', en: 'A former runner — vinyasa that warms you up and makes you sweat, without stunts for their own sake.' },
            usluge: ['casovi', 'individualno'], radniDani: [],
        },
        {
            id: 'jovana', ime: 'Jovana Lazić', slika: '/slike/joga-tim-3.webp', instagram: '',
            uloga: { sr: 'Instruktorka · početnici i leđa', en: 'Teacher · beginners & back care' },
            opis: { sr: 'Vodi časove za početnike i za leđa. Strpljivo objašnjava ono što se drugde podrazumeva.', en: 'Teaches the beginners and back-care classes. Patiently explains what other places take for granted.' },
            usluge: ['casovi', 'disanje'], radniDani: [],
        },
    ],

    raspored: [
        { usluga: 'jutarnja', dani: ['pon', 'sre', 'pet'], vreme: '07:30', instruktor: 'sara', sala: VELIKA },
        { usluga: 'hatha', dani: ['uto', 'cet'], vreme: '09:30', instruktor: 'sara', sala: VELIKA },
        { usluga: 'joga-ledja', dani: ['pon', 'sre'], vreme: '17:00', instruktor: 'jovana', sala: MALA },
        { usluga: 'pocetnici', dani: ['uto', 'cet'], vreme: '17:30', instruktor: 'jovana', sala: MALA },
        { usluga: 'vinyasa', dani: ['pon', 'sre', 'pet'], vreme: '18:00', instruktor: 'vuk', sala: VELIKA },
        { usluga: 'yin', dani: ['uto', 'cet'], vreme: '18:45', instruktor: 'sara', sala: VELIKA },
        { usluga: 'hatha', dani: ['sub'], vreme: '09:30', instruktor: 'vuk', sala: VELIKA },
        { usluga: 'pocetnici', dani: ['sub'], vreme: '11:15', instruktor: 'jovana', sala: MALA },
    ],

    clanarine: [
        {
            id: 'uvodni',
            naziv: { sr: 'Uvodni paket', en: 'Intro pack' },
            cena: 2900,
            period: { sr: 'važi 3 nedelje', en: 'valid 3 weeks' },
            opis: { sr: 'Za prvi susret sa jogom ili sa nama.', en: 'For your first time with yoga, or with us.' },
            stavke: [
                { sr: 'Tri časa po izboru', en: 'Three classes of your choice' },
                { sr: 'Preporuka: Joga za početnike', en: 'Recommended: Yoga for Beginners' },
                { sr: 'Jednom po osobi', en: 'Once per person' },
            ],
        },
        {
            id: 'cetiri',
            naziv: { sr: '4 dolaska', en: '4 classes' },
            cena: 4400,
            period: { sr: 'važi 30 dana', en: 'valid 30 days' },
            opis: { sr: 'Jednom nedeljno, bez obaveze.', en: 'Once a week, no commitment.' },
            stavke: [
                { sr: 'Četiri grupna časa po izboru', en: 'Four group classes of your choice' },
                { sr: 'Prostirka i rekviziti uključeni', en: 'Mat and props included' },
            ],
        },
        {
            id: 'osam',
            naziv: { sr: '8 dolazaka', en: '8 classes' },
            cena: 7600,
            period: { sr: 'važi 30 dana', en: 'valid 30 days' },
            opis: { sr: 'Dvaput nedeljno — ritam u kom se napredak oseti.', en: 'Twice a week — the rhythm where progress starts to show.' },
            stavke: [
                { sr: 'Osam grupnih časova po izboru', en: 'Eight group classes of your choice' },
                { sr: 'Prostirka i rekviziti uključeni', en: 'Mat and props included' },
            ],
        },
        {
            id: 'mesecna',
            naziv: { sr: 'Mesečna neograničena', en: 'Monthly unlimited' },
            cena: 8900,
            period: { sr: 'mesečno', en: 'per month' },
            opis: { sr: 'Za one koji dolaze tri puta nedeljno i više.', en: 'For three classes a week or more.' },
            stavke: [
                { sr: 'Svi grupni časovi, bez ograničenja', en: 'All group classes, no limit' },
                { sr: 'Zamrzavanje do 14 dana zbog bolesti ili puta', en: 'Freeze for up to 14 days for illness or travel' },
                { sr: '10% popusta na individualne časove', en: '10% off private sessions' },
            ],
            istaknuto: true,
        },
    ],

    galerija: [
        { slika: '/slike/joga-galerija-01.webp', kategorija: 'casovi', opis: { sr: 'Jutarnja joga u velikoj sali', en: 'Morning yoga in the main room' } },
        { slika: '/slike/joga-galerija-02.webp', kategorija: 'casovi', opis: { sr: 'Yin — položaji koji se drže', en: 'Yin — poses held for minutes' } },
        { slika: '/slike/joga-galerija-03.webp', kategorija: '', opis: { sr: 'Sala pre časa', en: 'The room before class' } },
        { slika: '/slike/joga-galerija-04.webp', kategorija: 'individualno', opis: { sr: 'Individualni čas — korekcija položaja', en: 'A private session — adjusting a pose' } },
        { slika: '/slike/joga-galerija-05.webp', kategorija: 'disanje', opis: { sr: 'Meditacija na kraju dana', en: 'Meditation at the end of the day' } },
        { slika: '/slike/joga-galerija-06.webp', kategorija: '', opis: { sr: 'Prostirke i blokovi', en: 'Mats and blocks' } },
    ],

    pocetna: {
        hero: {
            nadnaslov: { sr: 'Beograd · od 2017.', en: 'Belgrade · since 2017' },
            naslov: { sr: 'Joga koja počinje', en: 'Yoga that starts' },
            akcenat: { sr: 'od daha', en: 'with the breath' },
            uvod: {
                sr: 'Grupni časovi do šesnaest ljudi, posebni časovi za početnike i individualna joga. Bez akrobacija za mreže — položaj se prilagođava telu, a ne obrnuto.',
                en: 'Group classes of up to sixteen, dedicated beginners’ classes and private yoga. No stunts for social media — the pose adapts to the body, not the other way round.',
            },
            slike: ['/slike/joga-hero-1.webp', '/slike/joga-hero-2.webp', '/slike/joga-hero-3.webp'],
        },
        izjava: {
            sr: 'Niko ne mora da dohvati prste na nogama da bi bio dobar u jogi. Dovoljno je da dolazite i da dišete.',
            en: 'Nobody has to touch their toes to be good at yoga. It is enough to keep coming and keep breathing.',
        },
        brojevi: [
            { vrednost: 'godine', oznaka: { sr: 'godina rada', en: 'years in business' } },
            { vrednost: '16', oznaka: { sr: 'najviše ljudi na času', en: 'people per class, at most' } },
            { vrednost: '6', oznaka: { sr: 'vrsta časova', en: 'class styles' } },
        ],
        zastoMi: [
            {
                naslov: { sr: 'Počinjete od početka', en: 'You start at the start' },
                tekst: { sr: 'Poseban čas za početnike dvaput nedeljno i subotom. Niko vas ne gura u napredni flow prve nedelje.', en: 'A dedicated beginners’ class twice a week and on Saturdays. Nobody pushes you into an advanced flow in your first week.' },
            },
            {
                naslov: { sr: 'Instruktor dolazi do vas', en: 'The teacher comes to you' },
                tekst: { sr: 'Najviše šesnaest prostirki u sali, pa stigne da ispravi položaj i ponudi blok ili kaiš.', en: 'Sixteen mats at most, so there is time to adjust your pose and offer a block or a strap.' },
            },
            {
                naslov: { sr: 'Prostirka vas čeka', en: 'Your mat is waiting' },
                tekst: { sr: 'Prostirke, blokovi i ćebad su naši i čiste se posle svakog časa. Dođete u čemu vam je udobno.', en: 'Mats, blocks and blankets are ours and cleaned after every class. Just come in something comfortable.' },
            },
        ],
        poziv: {
            naslov: { sr: 'Počnite uvodnim paketom', en: 'Start with the intro pack' },
            tekst: { sr: 'Tri časa po nižoj ceni — dovoljno da osetite da li je joga za vas.', en: 'Three classes at a lower price — enough to feel whether yoga is for you.' },
        },
    },

    oNama: {
        naslov: { sr: 'Dve sale i mnogo tišine', en: 'Two rooms and plenty of quiet' },
        tekst: [
            {
                sr: 'Prana radi od 2017. godine, u dve sale sa drvenim podom i dnevnim svetlom. Velika prima šesnaest prostirki, mala dvanaest — više od toga ne stavljamo, jer bi joga postala aerobik.',
                en: 'Prana has been open since 2017, in two rooms with wooden floors and daylight. The large one takes sixteen mats, the small one twelve — we do not squeeze in more, or yoga would turn into aerobics.',
            },
            {
                sr: 'Dolaze nam ljudi koji ceo dan sede za računarom, trkači sa zategnutim nogama, budući roditelji i oni koji traže sat vremena bez telefona. Za svakog postoji čas, a ako niste sigurni koji, pitajte nas pre prvog dolaska.',
                en: 'We get people who sit at a computer all day, runners with tight legs, parents-to-be and people who simply want an hour without their phone. There is a class for each of them — and if you are not sure which, ask us before your first visit.',
            },
        ],
        slika: '/slike/joga-o-nama.webp',
        vrednosti: [
            { naslov: { sr: 'Bez poređenja', en: 'No comparing' }, tekst: { sr: 'Položaj se prilagođava vama. Blok i kaiš nisu varanje.', en: 'The pose adapts to you. A block or a strap is not cheating.' } },
            { naslov: { sr: 'Tačno na vreme', en: 'On time' }, tekst: { sr: 'Čas počinje i završava se u minut. Vrata se zatvaraju pet minuta posle početka.', en: 'Classes start and finish on the minute. The door closes five minutes after the start.' } },
            { naslov: { sr: 'Iskreno o zdravlju', en: 'Honest about health' }, tekst: { sr: 'Za akutni bol ili povredu prvo lekar. Joga dolazi posle.', en: 'For acute pain or an injury, see a doctor first. Yoga comes afterwards.' } },
        ],
    },

    recenzije: {
        prosek: 4.9,
        broj: 156,
        izvor: 'Google',
        lista: [
            { ime: 'Milena J.', ocena: 5, tekst: { sr: 'Krenula sam sa časovima za početnike i posle dva meseca prešla na vinyasu. Niko me nije požurivao.', en: 'I started with the beginners’ classes and moved to vinyasa after two months. Nobody rushed me.' } },
            { ime: 'Aleksandar D.', ocena: 5, tekst: { sr: 'Yin četvrtkom uveče je jedini sat u nedelji kad ne gledam u telefon.', en: 'Thursday evening yin is the only hour of the week when I do not look at my phone.' } },
            { ime: 'Ivana R.', ocena: 5, tekst: { sr: 'Joga za leđa posle godina sedenja na poslu. Bol nije nestao preko noći, ali posle šest nedelja je mnogo manji.', en: 'Back-care yoga after years of sitting at work. The pain did not vanish overnight, but after six weeks it is much less.' } },
        ],
    },

    brendovi: ['Manduka', 'Liforme'],

    poklonVaucer: {
        tekst: {
            sr: 'Poklon vaučer za uvodni paket ili individualni čas. Stiže porukom sa kodom i važi godinu dana.',
            en: 'A gift voucher for the intro pack or a private session. It arrives as a message with a code and is valid for a year.',
        },
    },

    pitanja: [
        {
            pitanje: { sr: 'Nikad nisam vežbao jogu — gde da počnem?', en: 'I have never done yoga — where do I start?' },
            odgovor: { sr: 'Na času Joga za početnike, najbolje uz uvodni paket. Ako ste ukočeni, tim bolje — zbog toga se i dolazi.', en: 'With Yoga for Beginners, ideally on the intro pack. If you are stiff, all the better — that is why people come.' },
        },
        {
            pitanje: { sr: 'Koja je razlika između hathe, vinyase i yina?', en: 'What is the difference between hatha, vinyasa and yin?' },
            odgovor: { sr: 'Hatha je sporija i zadržava se u položajima. Vinyasa ih povezuje sa dahom u tok, pa se više oznojite. Yin drži opuštene položaje po nekoliko minuta. Za početak — hatha ili čas za početnike.', en: 'Hatha is slower and holds the poses. Vinyasa links them with the breath into a flow, so you sweat more. Yin holds relaxed poses for several minutes. To start — hatha or the beginners’ class.' },
        },
        {
            pitanje: { sr: 'Kako se prijavljujem na čas?', en: 'How do I book a class?' },
            odgovor: { sr: 'U rasporedu na sajtu vidite koliko je mesta ostalo i prijavite se. Ako ne stižete, otkažite — mesto će dobiti neko drugi.', en: 'The timetable on the website shows how many places are left; book from there. If you cannot make it, cancel — someone else will get the place.' },
        },
        {
            pitanje: { sr: 'Treba li da ponesem prostirku?', en: 'Do I need to bring a mat?' },
            odgovor: { sr: 'Ne treba. Prostirke, blokovi, kaiševi i ćebad su u sali. Svoju možete da ponesete ako vam je draža.', en: 'No. Mats, blocks, straps and blankets are in the room. Bring your own if you prefer it.' },
        },
        {
            pitanje: { sr: 'Mogu li da vežbam u trudnoći?', en: 'Can I practise while pregnant?' },
            odgovor: { sr: 'Uz saglasnost lekara, na individualnim časovima joge u trudnoći. Na grupni čas u trudnoći dolazite samo uz dogovor sa instruktorom.', en: 'With your doctor’s approval, in private prenatal sessions. Join a group class during pregnancy only after agreeing it with the teacher.' },
        },
    ],

    placanje: ['gotovina', 'visa', 'mastercard', 'maestro', 'dinacard'],
};
