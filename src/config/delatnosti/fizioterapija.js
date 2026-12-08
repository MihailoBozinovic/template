/*
 * PREDLOŽAK: FIZIOTERAPIJA I REHABILITACIJA
 *
 * Individualni termini sa terapeutom (pregled, terapije, rehabilitacija) i
 * jedan mali grupni program — Škola zdrave kičme (`grupni: true`, kapacitet
 * 6) sa kratkim nedeljnim `raspored`-om.
 *
 * Ovo je zdravstvena delatnost: tekstovi namerno ne postavljaju dijagnoze i ne
 * obećavaju izlečenje. Uput nije potreban za privatni dolazak, a sveža povreda
 * ide prvo kod lekara — to stoji u pitanjima i to ne treba brisati.
 *
 * Studio ima svoj `tim` (terapeuti). Paketi su samo prikaz na cenovniku.
 * Cene su okvirne (Beograd, 2026, privatno) i služe samo za demo.
 * Ruski prevod nije popunjen — tamo gde fali, prikazuje se srpski.
 */
const SALA = { sr: 'Sala za vežbe', en: 'Exercise room' };

export default {
    naziv: 'Kinetik — fizioterapija',
    kratkiNaziv: 'Kinetik',
    slogan: { sr: 'Fizioterapija i rehabilitacija', en: 'Physiotherapy & rehabilitation' },
    opis: {
        sr: 'Privatna fizioterapija u Beogradu. Procena, manuelna terapija, vežbe, sportske povrede i rehabilitacija posle operacije. Zakažite pregled online.',
        en: 'Private physiotherapy in Belgrade. Assessment, manual therapy, exercise, sports injuries and post-surgery rehabilitation. Book online.',
    },

    kategorije: [
        {
            id: 'pregled',
            naziv: { sr: 'Pregled i procena', en: 'Assessment' },
            opis: {
                sr: 'Razgovor, testovi pokreta i plan sa okvirnim brojem dolazaka.',
                en: 'A conversation, movement tests and a plan with an estimated number of visits.',
            },
            slika: '/slike/fizioterapija-kat-1.webp',
            usluge: [
                { id: 'prvi-pregled', naziv: { sr: 'Prvi pregled i procena', en: 'Initial assessment' }, trajanje: 60, cena: 4000, opis: { sr: 'Uključuje prvu terapiju i vežbe za kod kuće.', en: 'Includes a first treatment and exercises for home.' } },
                { id: 'kontrola', naziv: { sr: 'Kontrolna procena', en: 'Follow-up assessment' }, trajanje: 30, cena: 2500 },
                { id: 'sport-test', naziv: { sr: 'Funkcionalni test za sportiste', en: 'Functional test for athletes' }, trajanje: 60, cena: 4500 },
            ],
        },
        {
            id: 'terapije',
            naziv: { sr: 'Terapije', en: 'Treatments' },
            opis: {
                sr: 'Terapeut ceo termin sa vama — ruke, vežbe i aparat kad ima smisla.',
                en: 'The therapist with you for the whole session — hands-on work, exercise and equipment where it makes sense.',
            },
            slika: '/slike/fizioterapija-kat-2.webp',
            usluge: [
                { id: 'manuelna', naziv: { sr: 'Manuelna terapija', en: 'Manual therapy' }, trajanje: 45, cena: 3800 },
                { id: 'kineziterapija', naziv: { sr: 'Kineziterapija — vežbe sa terapeutom', en: 'Exercise therapy with a therapist' }, trajanje: 45, cena: 3200 },
                { id: 'sportska-povreda', naziv: { sr: 'Terapija sportske povrede', en: 'Sports injury treatment' }, trajanje: 60, cena: 4200 },
                { id: 'aparati', naziv: { sr: 'Elektroterapija i ultrazvuk', en: 'Electrotherapy & ultrasound' }, trajanje: 30, cena: 2000 },
                { id: 'kombinovana', naziv: { sr: 'Kombinovana terapija', en: 'Combined treatment' }, trajanje: 60, cena: 4500, opis: { sr: 'Manuelna terapija, vežbe i aparat u jednom terminu.', en: 'Manual therapy, exercise and equipment in one session.' } },
            ],
        },
        {
            id: 'rehabilitacija',
            naziv: { sr: 'Rehabilitacija', en: 'Rehabilitation' },
            opis: {
                sr: 'Posle operacije ili povrede — po fazama, uz preporuke vašeg lekara.',
                en: 'After surgery or injury — in stages, following your doctor’s recommendations.',
            },
            slika: '/slike/fizioterapija-kat-3.webp',
            usluge: [
                { id: 'reh-koleno', naziv: { sr: 'Rehabilitacija posle operacije kolena', en: 'Rehabilitation after knee surgery' }, trajanje: 60, cena: 4200 },
                { id: 'reh-rame', naziv: { sr: 'Rehabilitacija posle operacije ramena', en: 'Rehabilitation after shoulder surgery' }, trajanje: 60, cena: 4200 },
                { id: 'reh-kuk', naziv: { sr: 'Rehabilitacija posle ugradnje proteze kuka', en: 'Rehabilitation after hip replacement' }, trajanje: 60, cena: 4200 },
                { id: 'povratak-sportu', naziv: { sr: 'Povratak sportu', en: 'Return to sport' }, trajanje: 60, cena: 4500 },
            ],
        },
        {
            id: 'skola',
            naziv: { sr: 'Škola zdrave kičme', en: 'Healthy Spine School' },
            opis: {
                sr: 'Mala grupa, terapeut i vežbe za držanje i stabilnost — kad akutni bol prođe.',
                en: 'A small group, a therapist and exercises for posture and stability — once acute pain has settled.',
            },
            slika: '/slike/fizioterapija-kat-1.webp',
            usluge: [
                { id: 'skola-kicme', naziv: { sr: 'Škola zdrave kičme', en: 'Healthy Spine School' }, trajanje: 60, cena: 1500, grupni: true, kapacitet: 6, nivo: { sr: 'Bez akutnog bola', en: 'No acute pain' }, opis: { sr: 'Pre prvog časa potreban je pregled.', en: 'An assessment is required before the first class.' } },
            ],
        },
    ],

    tim: [
        {
            id: 'ivan', ime: 'Ivan Kostić', slika: '/slike/fizioterapija-tim-1.webp', instagram: '',
            uloga: { sr: 'Osnivač · viši fizioterapeut', en: 'Founder · senior physiotherapist' },
            opis: { sr: 'Šesnaest godina rada, od toga deset u rehabilitaciji posle operacija kolena i ramena.', en: 'Sixteen years in practice, ten of them in rehabilitation after knee and shoulder surgery.' },
            usluge: ['pregled', 'terapije', 'rehabilitacija'], radniDani: [],
        },
        {
            id: 'teodora', ime: 'Teodora Marić', slika: '/slike/fizioterapija-tim-2.webp', instagram: '',
            uloga: { sr: 'Fizioterapeut · sportske povrede', en: 'Physiotherapist · sports injuries' },
            opis: { sr: 'Radi sa rekreativcima i klubovima — od prve terapije do povratka na teren.', en: 'Works with amateur athletes and clubs — from the first treatment to the return to play.' },
            usluge: ['pregled', 'terapije', 'rehabilitacija'], radniDani: [],
        },
        {
            id: 'nemanja', ime: 'Nemanja Vasić', slika: '/slike/fizioterapija-tim-3.webp', instagram: '',
            uloga: { sr: 'Fizioterapeut · kineziterapija', en: 'Physiotherapist · exercise therapy' },
            opis: { sr: 'Vodi Školu zdrave kičme. Veruje da se leđa oporavljaju pokretom, a ne mirovanjem.', en: 'Runs the Healthy Spine School. Believes backs recover through movement, not rest.' },
            usluge: ['terapije', 'skola'], radniDani: [],
        },
    ],

    raspored: [
        { usluga: 'skola-kicme', dani: ['uto', 'cet'], vreme: '18:00', instruktor: 'nemanja', sala: SALA },
        { usluga: 'skola-kicme', dani: ['sub'], vreme: '10:00', instruktor: 'nemanja', sala: SALA },
    ],

    clanarine: [
        {
            id: 'paket-10',
            naziv: { sr: 'Paket 10 terapija', en: '10-treatment package' },
            cena: 38000,
            period: { sr: 'važi 3 meseca', en: 'valid 3 months' },
            opis: { sr: 'Za plan dogovoren na prvom pregledu.', en: 'For the plan agreed at your initial assessment.' },
            stavke: [
                { sr: 'Deset kombinovanih terapija od 60 minuta', en: 'Ten 60-minute combined treatments' },
                { sr: 'Kontrolna procena na polovini uključena', en: 'A follow-up assessment halfway through included' },
                { sr: 'Pisani izveštaj za vašeg lekara na kraju', en: 'A written report for your doctor at the end' },
            ],
            istaknuto: true,
        },
        {
            id: 'skola-8',
            naziv: { sr: 'Škola zdrave kičme — 8 časova', en: 'Healthy Spine School — 8 classes' },
            cena: 10000,
            period: { sr: 'važi 6 nedelja', en: 'valid 6 weeks' },
            opis: { sr: 'Ceo ciklus, za one koji su završili terapije.', en: 'A full cycle, for those who have finished their treatments.' },
            stavke: [
                { sr: 'Osam grupnih časova, najviše šestoro u grupi', en: 'Eight group classes, six people at most' },
                { sr: 'Program vežbi za kod kuće', en: 'A home exercise programme' },
            ],
        },
    ],

    galerija: [
        { slika: '/slike/fizioterapija-galerija-01.webp', kategorija: 'terapije', opis: { sr: 'Manuelna terapija vrata', en: 'Manual therapy for the neck' } },
        { slika: '/slike/fizioterapija-galerija-02.webp', kategorija: 'rehabilitacija', opis: { sr: 'Vežbe posle operacije kolena', en: 'Exercises after knee surgery' } },
        { slika: '/slike/fizioterapija-galerija-03.webp', kategorija: '', opis: { sr: 'Sala za vežbe', en: 'The exercise room' } },
        { slika: '/slike/fizioterapija-galerija-04.webp', kategorija: 'pregled', opis: { sr: 'Procena pokreta ramena', en: 'Assessing shoulder movement' } },
        { slika: '/slike/fizioterapija-galerija-05.webp', kategorija: 'skola', opis: { sr: 'Škola zdrave kičme', en: 'Healthy Spine School' } },
        { slika: '/slike/fizioterapija-galerija-06.webp', kategorija: 'terapije', opis: { sr: 'Soba za terapiju', en: 'A treatment room' } },
    ],

    pocetna: {
        hero: {
            nadnaslov: { sr: 'Beograd · od 2019.', en: 'Belgrade · since 2019' },
            naslov: { sr: 'Terapija sa planom,', en: 'Therapy with a plan,' },
            akcenat: { sr: 'a ne na neodređeno', en: 'not open-ended' },
            uvod: {
                sr: 'Procena, manuelna terapija, vežbe i rehabilitacija posle povrede ili operacije. Na prvom pregledu dobijate plan sa okvirnim brojem dolazaka — i vežbe za kod kuće.',
                en: 'Assessment, manual therapy, exercise and rehabilitation after injury or surgery. At the first visit you get a plan with an estimated number of sessions — and exercises for home.',
            },
            slike: ['/slike/fizioterapija-hero-1.webp', '/slike/fizioterapija-hero-2.webp', '/slike/fizioterapija-hero-3.webp'],
        },
        izjava: {
            sr: 'Ne obećavamo da će bol nestati posle jednog dolaska. Obećavamo da ćete posle prvog znati šta radimo, zašto, i koliko će otprilike trajati.',
            en: 'We do not promise the pain will be gone after one visit. We promise that after the first one you will know what we are doing, why, and roughly how long it will take.',
        },
        brojevi: [
            { vrednost: 'godine', oznaka: { sr: 'godina rada', en: 'years in business' } },
            { vrednost: '1 : 1', oznaka: { sr: 'terapeut ceo termin sa vama', en: 'therapist with you all session' } },
            { vrednost: '6', oznaka: { sr: 'najviše ljudi u Školi kičme', en: 'people at most in Spine School' } },
        ],
        zastoMi: [
            {
                naslov: { sr: 'Jedan terapeut, ceo termin', en: 'One therapist, the whole session' },
                tekst: { sr: 'Ne ostavljamo vas na aparatu dok terapeut radi sa troje drugih. Vreme koje platite je vreme sa njim.', en: 'We do not leave you on a machine while the therapist sees three other people. The time you pay for is time with them.' },
            },
            {
                naslov: { sr: 'Vežbe, ne samo aparati', en: 'Exercise, not just machines' },
                tekst: { sr: 'Aparati pomažu da bol popusti, ali oporavak se gradi pokretom. Svaki plan ima vežbe za kod kuće.', en: 'Machines help the pain ease, but recovery is built through movement. Every plan includes exercises for home.' },
            },
            {
                naslov: { sr: 'U dogovoru sa lekarom', en: 'In step with your doctor' },
                tekst: { sr: 'Pratimo nalaz i preporuku vašeg ortopeda ili fizijatra. Kad nešto ne napreduje kako treba, šaljemo vas nazad na kontrolu.', en: 'We follow your orthopaedic surgeon’s or physiatrist’s findings and advice. When progress stalls, we send you back for a check-up.' },
            },
        ],
        poziv: {
            naslov: { sr: 'Počnite pregledom', en: 'Start with an assessment' },
            tekst: { sr: 'Šezdeset minuta: razgovor, testovi pokreta i prva terapija. Ponesite nalaze ako ih imate.', en: 'Sixty minutes: a conversation, movement tests and a first treatment. Bring any reports you have.' },
        },
    },

    oNama: {
        naslov: { sr: 'Najveća prostorija je sala za vežbe', en: 'The biggest room is the exercise room' },
        tekst: [
            {
                sr: 'Kinetik radi od 2019. godine: tri sobe za terapiju i sala za vežbe od šezdeset kvadrata. Sala je namerno najveća prostorija — posle povrede se najviše vremena provodi u pokretu, a ne na stolu.',
                en: 'Kinetik has been open since 2019: three treatment rooms and a sixty-square-metre exercise room. The exercise room is the largest on purpose — after an injury most of the time is spent moving, not lying on a table.',
            },
            {
                sr: 'Najčešće nam dolaze ljudi sa bolom u leđima i vratu, rekreativci posle povrede i pacijenti posle operacije kolena ili ramena. Uput nije potreban — dovoljno je da kažete šta vas muči i ponesete nalaze ako ih imate.',
                en: 'Most often we see people with back and neck pain, amateur athletes after an injury and patients after knee or shoulder surgery. No referral is needed — just tell us what is bothering you and bring any reports you have.',
            },
        ],
        slika: '/slike/fizioterapija-o-nama.webp',
        vrednosti: [
            { naslov: { sr: 'Plan sa krajem', en: 'A plan with an end' }, tekst: { sr: 'Broj dolazaka procenjujemo na početku i proveravamo usput.', en: 'We estimate the number of visits at the start and check it along the way.' } },
            { naslov: { sr: 'Iskreno o granicama', en: 'Honest about limits' }, tekst: { sr: 'Fizioterapija ne zamenjuje lekara. Kad je potreban pregled ili snimak, kažemo.', en: 'Physiotherapy does not replace a doctor. When you need an examination or a scan, we say so.' } },
            { naslov: { sr: 'Izveštaj za lekara', en: 'A report for your doctor' }, tekst: { sr: 'Na zahtev, pisani izveštaj posle serije terapija.', en: 'On request, a written report after a course of treatment.' } },
        ],
    },

    recenzije: {
        prosek: 4.9,
        broj: 143,
        izvor: 'Google',
        lista: [
            { ime: 'Stefan M.', ocena: 5, tekst: { sr: 'Posle operacije ukrštenih ligamenata vratio sam se fudbalu za osam meseci. Svaka faza mi je bila objašnjena.', en: 'After ACL surgery I was back playing football in eight months. Every stage was explained to me.' } },
            { ime: 'Gordana L.', ocena: 5, tekst: { sr: 'Vrat me je godinama bolio od rada za računarom. Pet terapija i vežbe koje stvarno radim — mnogo bolje.', en: 'My neck had hurt for years from computer work. Five treatments and exercises I actually do — much better.' } },
            { ime: 'Petar N.', ocena: 5, tekst: { sr: 'Škola zdrave kičme subotom: šestoro nas i terapeut koji ispravi svaki pokret.', en: 'Healthy Spine School on Saturdays: six of us and a therapist who corrects every movement.' } },
        ],
    },

    brendovi: ['BTL', 'Chattanooga', 'TheraBand'],

    poklonVaucer: {
        tekst: {
            sr: 'Poklon vaučer za pregled i procenu ili ciklus Škole zdrave kičme. Stiže porukom sa kodom i važi godinu dana.',
            en: 'A gift voucher for an assessment or a Healthy Spine School cycle. It arrives as a message with a code and is valid for a year.',
        },
    },

    pitanja: [
        {
            pitanje: { sr: 'Da li mi treba uput lekara?', en: 'Do I need a doctor’s referral?' },
            odgovor: { sr: 'Za privatni dolazak ne treba. Ako imate nalaz, snimak ili otpusnu listu, ponesite ih na prvi pregled — skraćuju put do pravog plana.', en: 'Not for a private visit. If you have reports, scans or a discharge summary, bring them to the first assessment — they shorten the way to the right plan.' },
        },
        {
            pitanje: { sr: 'Povredio sam se juče — da li da dođem odmah?', en: 'I was injured yesterday — should I come straight away?' },
            odgovor: { sr: 'Kod sveže povrede sa jakim bolom, otokom ili ako ne možete da opteretite nogu ili ruku — prvo lekar ili hitna služba. Kad lekar isključi prelom ili ozbiljnije oštećenje, mi preuzimamo oporavak.', en: 'With a fresh injury, severe pain, swelling, or if you cannot put weight on the leg or use the arm — see a doctor or A&E first. Once a doctor has ruled out a fracture or more serious damage, we take over the recovery.' },
        },
        {
            pitanje: { sr: 'Koliko terapija mi treba?', en: 'How many treatments will I need?' },
            odgovor: { sr: 'To kažemo posle prvog pregleda. Često je to između pet i deset dolazaka, posle operacije i duže — i to proveravamo usput.', en: 'We tell you after the first assessment. Often it is between five and ten visits, longer after surgery — and we check it as we go.' },
        },
        {
            pitanje: { sr: 'Radite li preko zdravstvenog osiguranja?', en: 'Do you work through state health insurance?' },
            odgovor: { sr: 'Ne, radimo privatno. Izdajemo račun i specifikaciju usluga — neka privatna osiguranja ih refundiraju, proverite uslove svog osiguranja.', en: 'No, we are private. We issue a receipt and an itemised statement — some private insurers reimburse them, so check your policy.' },
        },
        {
            pitanje: { sr: 'Šta je Škola zdrave kičme?', en: 'What is the Healthy Spine School?' },
            odgovor: { sr: 'Grupni čas za najviše šestoro, uz terapeuta: vežbe za stabilnost, pokretljivost i držanje. Namenjen je hroničnom bolu u leđima kad akutna faza prođe; pre prvog časa potreban je pregled.', en: 'A group class for six people at most, with a therapist: exercises for stability, mobility and posture. It is for chronic back pain once the acute phase has passed; an assessment is required before the first class.' },
        },
        {
            pitanje: { sr: 'Šta da obučem?', en: 'What should I wear?' },
            odgovor: { sr: 'Udobnu sportsku odeću i patike za unutra. Za terapiju kolena — šorc.', en: 'Comfortable sportswear and indoor trainers. For knee treatment — shorts.' },
        },
    ],

    placanje: ['gotovina', 'visa', 'mastercard', 'maestro', 'dinacard'],
};
