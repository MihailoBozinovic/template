/*
 * PREDLOŽAK: FITNES I PERSONALNI TRENING
 *
 * Dve vrste termina u istom studiju:
 *  - personalni trening i savetovanje o ishrani — individualni termin, bira se
 *    iz mreže slobodnih vremena kao kod frizera;
 *  - grupni časovi — `grupni: true` i `kapacitet`, stalno vreme iz `raspored`,
 *    klijent se prijavljuje na čas (vidi src/lib/casovi.js).
 *
 * Studio ima svoj `tim` (treneri) — pri pregledu u biraču delatnosti prikazuje
 * se on, a ne frizeri iz salon.js. Članarine i paketi su samo prikaz na
 * cenovniku; kupuju se u studiju.
 *
 * Cene su okvirne (Beograd, 2026) i služe samo za demo.
 * Ruski prevod nije popunjen — tamo gde fali, prikazuje se srpski.
 */
const VELIKA = { sr: 'Velika sala', en: 'Main floor' };
const MALA = { sr: 'Mala sala', en: 'Studio room' };

export default {
    /*
     * Radno vreme studija sa jutarnjim časovima. Važi u pregledu ove
     * delatnosti (demo); pravi klijent upisuje svoje u salon.js.
     */
    radnoVreme: { pon: ['07:00', '21:00'], uto: ['07:00', '21:00'], sre: ['07:00', '21:00'], cet: ['07:00', '21:00'], pet: ['07:00', '21:00'], sub: ['09:00', '14:00'], ned: null },

    naziv: 'Forma Studio',
    kratkiNaziv: 'Forma',
    slogan: { sr: 'Studio za trening', en: 'Training studio' },
    opis: {
        sr: 'Studio za trening u Beogradu. Personalni trening, grupni časovi do 14 ljudi i savetovanje o ishrani. Zakažite trening ili se prijavite na čas online.',
        en: 'Training studio in Belgrade. Personal training, group classes of up to 14 and nutrition coaching. Book a session or join a class online.',
    },

    kategorije: [
        {
            id: 'personalni',
            naziv: { sr: 'Personalni trening', en: 'Personal training' },
            opis: {
                sr: 'Jedan na jedan ili udvoje, po planu koji počinje procenom.',
                en: 'One-to-one or in a pair, to a plan that starts with an assessment.',
            },
            slika: '/slike/fitness-kat-1.webp',
            usluge: [
                { id: 'procena', naziv: { sr: 'Procena i plan treninga', en: 'Assessment & training plan' }, trajanje: 75, cena: 3000, opis: { sr: 'Merenje, test pokretljivosti i plan za prvih osam nedelja.', en: 'Measurements, a mobility test and a plan for the first eight weeks.' } },
                { id: 'pt-60', naziv: { sr: 'Personalni trening — 60 min', en: 'Personal training — 60 min' }, trajanje: 60, cena: 3500 },
                { id: 'pt-45', naziv: { sr: 'Personalni trening — 45 min', en: 'Personal training — 45 min' }, trajanje: 45, cena: 2800 },
                { id: 'pt-duet', naziv: { sr: 'Trening u duetu', en: 'Duet training' }, trajanje: 60, cena: 2400, opis: { sr: 'Cena po osobi, dolazite udvoje.', en: 'Price per person, you come as a pair.' } },
            ],
        },
        {
            id: 'grupni',
            naziv: { sr: 'Grupni časovi', en: 'Group classes' },
            opis: {
                sr: 'Stalni raspored, ograničen broj mesta i trener koji ispravlja tehniku.',
                en: 'A fixed timetable, limited places and a coach who corrects technique.',
            },
            slika: '/slike/fitness-kat-2.webp',
            usluge: [
                { id: 'funkcionalni', naziv: { sr: 'Funkcionalni trening', en: 'Functional training' }, trajanje: 60, cena: 1200, grupni: true, kapacitet: 12, nivo: { sr: 'Svi nivoi', en: 'All levels' } },
                { id: 'hiit', naziv: { sr: 'HIIT', en: 'HIIT' }, trajanje: 45, cena: 1200, grupni: true, kapacitet: 14, nivo: { sr: 'Srednji i napredni', en: 'Intermediate & advanced' } },
                { id: 'snaga-zene', naziv: { sr: 'Snaga za žene', en: 'Strength for women' }, trajanje: 60, cena: 1300, grupni: true, kapacitet: 10, nivo: { sr: 'Svi nivoi', en: 'All levels' }, za: ['zene'] },
                { id: 'osnove-snage', naziv: { sr: 'Osnove snage', en: 'Strength foundations' }, trajanje: 60, cena: 1300, grupni: true, kapacitet: 8, nivo: { sr: 'Početni', en: 'Beginner' }, opis: { sr: 'Čučanj, mrtvo dizanje i potisak — tehnika pre težine.', en: 'Squat, deadlift and press — technique before load.' } },
                { id: 'mobilnost', naziv: { sr: 'Mobilnost i istezanje', en: 'Mobility & stretching' }, trajanje: 50, cena: 1000, grupni: true, kapacitet: 12, nivo: { sr: 'Svi nivoi', en: 'All levels' } },
            ],
        },
        {
            id: 'ishrana',
            naziv: { sr: 'Ishrana i merenje', en: 'Nutrition & measurement' },
            opis: {
                sr: 'Navike i obroci koji se uklapaju u vaš dan, a ne dijeta za dve nedelje.',
                en: 'Habits and meals that fit your day, not a two-week diet.',
            },
            slika: '/slike/fitness-kat-3.webp',
            usluge: [
                { id: 'ishrana', naziv: { sr: 'Savetovanje o ishrani', en: 'Nutrition coaching' }, trajanje: 60, cena: 4000, opis: { sr: 'Razgovor, merenje i plan obroka prema vašem danu i cilju.', en: 'A conversation, measurements and a meal plan built around your day and goal.' } },
                { id: 'ishrana-kontrola', naziv: { sr: 'Kontrola i korekcija plana', en: 'Plan review & adjustment' }, trajanje: 30, cena: 2000 },
                { id: 'merenje', naziv: { sr: 'Merenje sastava tela', en: 'Body composition scan' }, trajanje: 20, cena: 1200 },
            ],
        },
    ],

    tim: [
        {
            id: 'luka', ime: 'Luka Pavlović', slika: '/slike/fitness-tim-1.webp', instagram: '',
            uloga: { sr: 'Osnivač · personalni trener', en: 'Founder · personal trainer' },
            opis: { sr: 'Dvanaest godina u treningu snage. Počinje od tehnike i ne dodaje teg dok pokret ne izgleda kako treba.', en: 'Twelve years in strength training. He starts with technique and adds no load until the movement looks right.' },
            usluge: ['personalni', 'grupni'], radniDani: [],
        },
        {
            id: 'milica', ime: 'Milica Janković', slika: '/slike/fitness-tim-2.webp', instagram: '',
            uloga: { sr: 'Trenerka · snaga i mobilnost', en: 'Coach · strength & mobility' },
            opis: { sr: 'Vodi Snagu za žene i Mobilnost. Specijalnost: povratak treningu posle pauze i posle porođaja.', en: 'Runs Strength for Women and Mobility. Her speciality: getting back to training after a break or after pregnancy.' },
            usluge: ['personalni', 'grupni'], radniDani: [],
        },
        {
            id: 'stefan', ime: 'Stefan Ristić', slika: '/slike/fitness-tim-3.webp', instagram: '',
            uloga: { sr: 'Trener · savetnik za ishranu', en: 'Coach · nutrition' },
            opis: { sr: 'HIIT i funkcionalni trening, a posle časa plan obroka koji može da se ispoštuje i radnim danom.', en: 'HIIT and functional training — and after class, a meal plan you can actually keep on a working day.' },
            usluge: ['grupni', 'ishrana'], radniDani: [],
        },
    ],

    raspored: [
        { usluga: 'funkcionalni', dani: ['pon', 'sre', 'pet'], vreme: '07:00', instruktor: 'luka', sala: VELIKA },
        { usluga: 'hiit', dani: ['uto', 'cet'], vreme: '07:00', instruktor: 'stefan', sala: VELIKA },
        { usluga: 'snaga-zene', dani: ['uto', 'cet'], vreme: '08:00', instruktor: 'milica', sala: MALA },
        { usluga: 'hiit', dani: ['pon', 'sre'], vreme: '18:00', instruktor: 'luka', sala: VELIKA },
        { usluga: 'snaga-zene', dani: ['pon', 'sre'], vreme: '19:00', instruktor: 'milica', sala: MALA },
        { usluga: 'funkcionalni', dani: ['uto', 'cet'], vreme: '19:00', instruktor: 'stefan', sala: VELIKA },
        { usluga: 'mobilnost', dani: ['pet'], vreme: '18:00', instruktor: 'milica', sala: MALA },
        { usluga: 'osnove-snage', dani: ['sub'], vreme: '09:00', instruktor: 'luka', sala: VELIKA },
        { usluga: 'mobilnost', dani: ['sub'], vreme: '10:30', instruktor: 'milica', sala: MALA },
    ],

    clanarine: [
        {
            id: 'probna',
            naziv: { sr: 'Probna nedelja', en: 'Trial week' },
            cena: 2500,
            period: { sr: 'važi 7 dana', en: 'valid 7 days' },
            opis: { sr: 'Za prvi dolazak — da vidite studio, trenere i raspored.', en: 'For your first visit — to see the studio, the coaches and the timetable.' },
            stavke: [
                { sr: 'Svi grupni časovi sedam dana', en: 'All group classes for seven days' },
                { sr: 'Merenje sastava tela na prvom dolasku', en: 'Body composition scan on your first visit' },
                { sr: 'Jednom po osobi', en: 'Once per person' },
            ],
        },
        {
            id: 'osam-dolazaka',
            naziv: { sr: '8 dolazaka', en: '8 visits' },
            cena: 7500,
            period: { sr: 'važi 30 dana', en: 'valid 30 days' },
            opis: { sr: 'Za one koji treniraju dvaput nedeljno.', en: 'For training twice a week.' },
            stavke: [
                { sr: 'Osam grupnih časova po izboru', en: 'Eight group classes of your choice' },
                { sr: 'Prijava na čas preko sajta', en: 'Book classes on the website' },
                { sr: 'Neiskorišćeni dolasci ne prelaze u naredni mesec', en: 'Unused visits do not roll over' },
            ],
        },
        {
            id: 'mesecna',
            naziv: { sr: 'Mesečna neograničena', en: 'Monthly unlimited' },
            cena: 9500,
            period: { sr: 'mesečno', en: 'per month' },
            opis: { sr: 'Najisplativije od tri treninga nedeljno naviše.', en: 'Best value from three sessions a week upwards.' },
            stavke: [
                { sr: 'Svi grupni časovi, bez ograničenja', en: 'All group classes, no limit' },
                { sr: 'Merenje sastava tela jednom mesečno', en: 'A body composition scan once a month' },
                { sr: 'Zamrzavanje do 14 dana zbog bolesti ili puta', en: 'Freeze for up to 14 days for illness or travel' },
            ],
            istaknuto: true,
        },
        {
            id: 'pt-10',
            naziv: { sr: '10 personalnih treninga', en: '10 personal training sessions' },
            cena: 32000,
            period: { sr: 'važi 90 dana', en: 'valid 90 days' },
            opis: { sr: 'Plan, praćenje i trener samo za vas.', en: 'A plan, progress tracking and a coach just for you.' },
            stavke: [
                { sr: 'Deset treninga od 60 minuta, jedan na jedan', en: 'Ten 60-minute one-to-one sessions' },
                { sr: 'Procena i plan na početku uključeni', en: 'Initial assessment and plan included' },
                { sr: 'Ponovno merenje posle šest nedelja', en: 'Re-measurement after six weeks' },
            ],
        },
    ],

    galerija: [
        { slika: '/slike/fitness-galerija-01.webp', kategorija: 'grupni', opis: { sr: 'Funkcionalni trening u sedam ujutru', en: 'Functional training at seven in the morning' } },
        { slika: '/slike/fitness-galerija-02.webp', kategorija: 'personalni', opis: { sr: 'Personalni trening — tehnika čučnja', en: 'Personal training — squat technique' } },
        { slika: '/slike/fitness-galerija-03.webp', kategorija: '', opis: { sr: 'Velika sala pre prvog časa', en: 'The main floor before the first class' } },
        { slika: '/slike/fitness-galerija-04.webp', kategorija: 'grupni', opis: { sr: 'Snaga za žene', en: 'Strength for women' } },
        { slika: '/slike/fitness-galerija-05.webp', kategorija: 'personalni', opis: { sr: 'Rad sa trenerom na spravi', en: 'Working with a coach on the rack' } },
        { slika: '/slike/fitness-galerija-06.webp', kategorija: 'grupni', opis: { sr: 'Mobilnost i istezanje', en: 'Mobility and stretching' } },
    ],

    pocetna: {
        hero: {
            nadnaslov: { sr: 'Beograd · od 2018.', en: 'Belgrade · since 2018' },
            naslov: { sr: 'Trening po planu,', en: 'Training to a plan,' },
            akcenat: { sr: 'ne po raspoloženju', en: 'not to a mood' },
            uvod: {
                sr: 'Personalni trening, grupni časovi do četrnaest ljudi i savetovanje o ishrani. Svako počinje merenjem i procenom — da bi za osam nedelja bilo sa čim da se poredi.',
                en: 'Personal training, group classes of up to fourteen and nutrition coaching. Everyone starts with measurements and an assessment — so that in eight weeks there is something to compare with.',
            },
            slike: ['/slike/fitness-hero-1.webp', '/slike/fitness-hero-2.webp', '/slike/fitness-hero-3.webp'],
        },
        izjava: {
            sr: 'Ne prodajemo godišnje članarine koje se plate u januaru i zaborave u martu. Mesec po mesec, a napredak se meri — ne procenjuje od oka.',
            en: 'We do not sell annual memberships that are paid in January and forgotten by March. Month by month, and progress is measured — not eyeballed.',
        },
        brojevi: [
            { vrednost: 'godine', oznaka: { sr: 'godina rada', en: 'years in business' } },
            { vrednost: '14', oznaka: { sr: 'najviše ljudi na času', en: 'people per class, at most' } },
            { vrednost: '3', oznaka: { sr: 'trenera', en: 'coaches' } },
        ],
        zastoMi: [
            {
                naslov: { sr: 'Merimo, ne nagađamo', en: 'We measure, we do not guess' },
                tekst: { sr: 'Procena na početku i merenje svakih šest nedelja. Brojevi kažu da li plan radi.', en: 'An assessment at the start and measurements every six weeks. The numbers say whether the plan works.' },
            },
            {
                naslov: { sr: 'Grupa u kojoj vas trener zna', en: 'A class where the coach knows you' },
                tekst: { sr: 'Najviše četrnaest ljudi, na Osnovama snage osam. Trener ispravlja tehniku, ne samo broji ponavljanja.', en: 'Fourteen people at most, eight in Strength Foundations. The coach corrects technique rather than just counting reps.' },
            },
            {
                naslov: { sr: 'Bez godišnjeg ugovora', en: 'No annual contract' },
                tekst: { sr: 'Mesečna karta ili paket dolazaka. Kad pauzirate, ne plaćate.', en: 'A monthly pass or a pack of visits. When you take a break, you do not pay.' },
            },
        ],
        poziv: {
            naslov: { sr: 'Počnite probnom nedeljom', en: 'Start with a trial week' },
            tekst: { sr: 'Sedam dana grupnih časova i merenje na prvom dolasku — posle toga znate da li vam odgovaramo.', en: 'Seven days of group classes and a scan on your first visit — after that you know whether we suit you.' },
        },
    },

    oNama: {
        naslov: { sr: 'Studio, a ne teretana', en: 'A studio, not a gym' },
        tekst: [
            {
                sr: 'Forma radi od 2018. godine u prostoru od 220 kvadrata — bez reda za spravu i bez traka okrenutih ka televizoru. Dve sale, deo za personalni trening i tri trenera koji znaju ime svakog člana.',
                en: 'Forma has been open since 2018 in 220 square metres — no queue for the rack and no treadmills facing a TV. Two rooms, a personal-training area and three coaches who know every member by name.',
            },
            {
                sr: 'Većina ljudi nam dođe posle godina pauze ili posle teretane u kojoj nisu znali šta rade. Zato prvi dolazak nije trening nego procena: kako se krećete, šta vas boli i koliko vremena realno imate. Plan se pravi prema tome, a ne prema slici sa interneta.',
                en: 'Most people come to us after years off, or after a gym where they never knew what they were doing. That is why the first visit is an assessment, not a workout: how you move, what hurts and how much time you realistically have. The plan is built on that, not on a picture from the internet.',
            },
        ],
        slika: '/slike/fitness-o-nama.webp',
        vrednosti: [
            { naslov: { sr: 'Tehnika pre težine', en: 'Technique before load' }, tekst: { sr: 'Teg se dodaje kad pokret izgleda kako treba, ne ranije.', en: 'Weight goes on when the movement looks right, not before.' } },
            { naslov: { sr: 'Iskreno o ishrani', en: 'Honest about nutrition' }, tekst: { sr: 'Savetujemo o navikama i obrocima. Ishranu kod bolesti određuje lekar.', en: 'We coach habits and meals. Diet for a medical condition is set by a doctor.' } },
            { naslov: { sr: 'Mesto vas čeka', en: 'Your place is held' }, tekst: { sr: 'Na čas se prijavljuje online — kad dođete, mesto je vaše.', en: 'You book a class online — when you arrive, the place is yours.' } },
        ],
    },

    recenzije: {
        prosek: 4.9,
        broj: 212,
        izvor: 'Google',
        lista: [
            { ime: 'Nemanja P.', ocena: 5, tekst: { sr: 'Posle dve godine u teretani prvi put radim čučanj kako treba. Za tri meseca devet kilograma manje.', en: 'After two years in a gym I am squatting properly for the first time. Nine kilos down in three months.' } },
            { ime: 'Jelena S.', ocena: 5, tekst: { sr: 'Snaga za žene mi je promenila odnos prema tegovima. Grupa je mala i trenerka vidi svaku od nas.', en: 'Strength for Women changed how I feel about weights. The group is small and the coach sees each of us.' } },
            { ime: 'Marko R.', ocena: 5, tekst: { sr: 'Funkcionalni u sedam je jedini trening koji mogu da uklopim. Uvek počne na vreme.', en: 'The seven o’clock functional class is the only training I can fit in. It always starts on time.' } },
        ],
    },

    brendovi: ['Technogym', 'Concept2', 'Eleiko', 'InBody'],

    poklonVaucer: {
        tekst: {
            sr: 'Poklon vaučer za probnu nedelju ili personalni trening. Stiže porukom sa kodom i važi godinu dana.',
            en: 'A gift voucher for a trial week or a personal training session. It arrives as a message with a code and is valid for a year.',
        },
    },

    pitanja: [
        {
            pitanje: { sr: 'Nikad nisam trenirao — mogu li u grupu?', en: 'I have never trained — can I join a class?' },
            odgovor: { sr: 'Možete. Za početak preporučujemo Osnove snage ili Mobilnost, a trener na svakom času daje lakšu varijantu vežbe.', en: 'You can. To start we recommend Strength Foundations or Mobility, and on every class the coach gives an easier version of each exercise.' },
        },
        {
            pitanje: { sr: 'Kako se prijavljujem na grupni čas?', en: 'How do I book a group class?' },
            odgovor: { sr: 'U rasporedu na sajtu izaberete čas i vidite koliko je mesta ostalo. Ako ne možete da dođete, otkažite na vreme — neko drugi čeka na mesto.', en: 'Pick a class on the timetable on the website and you will see how many places are left. If you cannot make it, cancel in time — someone else is waiting for the place.' },
        },
        {
            pitanje: { sr: 'Da li pravite plan ishrane?', en: 'Do you make meal plans?' },
            odgovor: { sr: 'Pravimo plan obroka prema vašem danu i cilju, bez zabranjenih namirnica. Kod dijabetesa, bolesti štitne žlezde i sličnog ishranu određuje lekar — mi pomažemo da se plan sprovede.', en: 'We build a meal plan around your day and goal, with no banned foods. For diabetes, thyroid conditions and the like, diet is set by a doctor — we help you stick to it.' },
        },
        {
            pitanje: { sr: 'Mogu li da zamrznem mesečnu kartu?', en: 'Can I freeze a monthly pass?' },
            odgovor: { sr: 'Do četrnaest dana, zbog bolesti ili puta. Javite se pre nego što pauzirate.', en: 'For up to fourteen days, for illness or travel. Let us know before you pause.' },
        },
        {
            pitanje: { sr: 'Šta da ponesem?', en: 'What should I bring?' },
            odgovor: { sr: 'Čiste patike za unutra, peškir i flašu za vodu. Svlačionice sa tuševima i ormarićima su tu.', en: 'Clean indoor trainers, a towel and a water bottle. Changing rooms with showers and lockers are here.' },
        },
    ],

    placanje: ['gotovina', 'visa', 'mastercard', 'maestro', 'dinacard'],
};
