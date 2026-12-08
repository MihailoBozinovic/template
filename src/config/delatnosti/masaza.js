/*
 * PREDLOŽAK: MASAŽA I SPA
 *
 * Radna mesta su SOBE za tretmane (jedna je za dvoje), pa su termini duži i
 * po pravilu jedna usluga po dolasku. Grupnih časova nema — `raspored` se ne
 * navodi. Paketi masaža su samo prikaz na cenovniku; kupuju se u studiju.
 *
 * Masaža nije medicinska usluga: tekstovi nigde ne obećavaju lečenje, a za
 * akutnu povredu i upalu šalju kod lekara.
 *
 * Studio ima svoj `tim` (terapeuti). Cene su okvirne (Beograd, 2026) i služe
 * samo za demo. Ruski prevod nije popunjen — tamo gde fali, prikazuje se srpski.
 */
export default {
    naziv: 'Dodir — masaža i spa',
    kratkiNaziv: 'Dodir',
    slogan: { sr: 'Masaža i spa', en: 'Massage & spa' },
    opis: {
        sr: 'Studio za masažu u Beogradu. Relaks i sportska masaža, leđa i vrat, vruće kamenje, piling i rituali za dvoje. Zakažite termin online.',
        en: 'Massage studio in Belgrade. Relaxing and sports massage, back and neck, hot stones, body scrubs and rituals for two. Book online.',
    },

    kategorije: [
        {
            id: 'masaze',
            naziv: { sr: 'Masaže', en: 'Massages' },
            opis: {
                sr: 'Od laganog opuštanja do duboke masaže — pritisak birate vi.',
                en: 'From gentle relaxation to deep tissue — you choose the pressure.',
            },
            slika: '/slike/masaza-kat-1.webp',
            usluge: [
                { id: 'relaks-60', naziv: { sr: 'Relaks masaža — 60 min', en: 'Relaxing massage — 60 min' }, trajanje: 60, cena: 3800 },
                { id: 'relaks-90', naziv: { sr: 'Relaks masaža — 90 min', en: 'Relaxing massage — 90 min' }, trajanje: 90, cena: 5300 },
                { id: 'sportska', naziv: { sr: 'Sportska i duboka masaža', en: 'Sports & deep tissue massage' }, trajanje: 60, cena: 4500 },
                { id: 'ledja-vrat', naziv: { sr: 'Masaža leđa i vrata', en: 'Back & neck massage' }, trajanje: 30, cena: 2500, opis: { sr: 'Za ramena i vrat koji su ceo dan za računarom.', en: 'For shoulders and a neck that spend all day at a computer.' } },
                { id: 'aroma', naziv: { sr: 'Aroma masaža', en: 'Aromatherapy massage' }, trajanje: 60, cena: 4200 },
                { id: 'kamenje', naziv: { sr: 'Masaža vrućim kamenjem', en: 'Hot stone massage' }, trajanje: 75, cena: 5500 },
            ],
        },
        {
            id: 'rituali',
            naziv: { sr: 'Tretmani i rituali', en: 'Treatments & rituals' },
            opis: {
                sr: 'Piling, masaža i čaj posle — kad vam treba više od sata.',
                en: 'A scrub, a massage and tea afterwards — for when an hour is not enough.',
            },
            slika: '/slike/masaza-kat-2.webp',
            usluge: [
                { id: 'piling', naziv: { sr: 'Piling celog tela', en: 'Full-body scrub' }, trajanje: 45, cena: 3500 },
                { id: 'glava', naziv: { sr: 'Masaža glave, lica i vrata', en: 'Head, face & neck massage' }, trajanje: 30, cena: 2400 },
                { id: 'stopala', naziv: { sr: 'Masaža stopala', en: 'Foot massage' }, trajanje: 30, cena: 2200 },
                { id: 'ritual', naziv: { sr: 'Wellness ritual', en: 'Wellness ritual' }, trajanje: 105, cena: 7500, opis: { sr: 'Piling celog tela, aroma masaža od 60 minuta i čaj u sobi za odmor.', en: 'A full-body scrub, a 60-minute aromatherapy massage and tea in the relaxation room.' } },
            ],
        },
        {
            id: 'zadvoje',
            naziv: { sr: 'Za dvoje', en: 'For two' },
            opis: {
                sr: 'Ista soba, dva terapeuta, isto vreme.',
                en: 'One room, two therapists, at the same time.',
            },
            slika: '/slike/masaza-kat-3.webp',
            usluge: [
                { id: 'par-relaks', naziv: { sr: 'Relaks masaža za dvoje', en: 'Relaxing massage for two' }, trajanje: 60, cena: 7600, opis: { sr: 'Cena za oboje.', en: 'Price for both.' } },
                { id: 'par-ritual', naziv: { sr: 'Ritual za dvoje', en: 'Ritual for two' }, trajanje: 105, cena: 14500, opis: { sr: 'Piling, masaža i čaj — cena za oboje.', en: 'Scrub, massage and tea — price for both.' } },
            ],
        },
    ],

    tim: [
        {
            id: 'nevena', ime: 'Nevena Popović', slika: '/slike/masaza-tim-1.webp', instagram: '',
            uloga: { sr: 'Osnivač · terapeut masaže', en: 'Founder · massage therapist' },
            opis: { sr: 'Četrnaest godina iskustva. Duboka masaža i leđa — jako kad treba, nikad grubo.', en: 'Fourteen years of experience. Deep tissue and backs — firm when needed, never rough.' },
            usluge: ['masaze', 'rituali', 'zadvoje'], radniDani: [],
        },
        {
            id: 'dusan', ime: 'Dušan Mitrović', slika: '/slike/masaza-tim-2.webp', instagram: '',
            uloga: { sr: 'Terapeut · sportska masaža', en: 'Therapist · sports massage' },
            opis: { sr: 'Radi sa trkačima i rekreativcima pred trku i posle nje.', en: 'Works with runners and amateur athletes before and after a race.' },
            usluge: ['masaze', 'zadvoje'], radniDani: [],
        },
        {
            id: 'katarina', ime: 'Katarina Savić', slika: '/slike/masaza-tim-3.webp', instagram: '',
            uloga: { sr: 'Terapeut · rituali i aroma', en: 'Therapist · rituals & aromatherapy' },
            opis: { sr: 'Vruće kamenje, aroma i rituali. Ona je razlog zašto gosti zaspu na stolu.', en: 'Hot stones, aromatherapy and rituals. She is the reason guests fall asleep on the table.' },
            usluge: ['masaze', 'rituali', 'zadvoje'], radniDani: [],
        },
    ],

    clanarine: [
        {
            id: 'paket-5',
            naziv: { sr: '5 masaža od 60 minuta', en: '5 × 60-minute massages' },
            cena: 17000,
            period: { sr: 'važi 6 meseci', en: 'valid 6 months' },
            opis: { sr: 'Za redovnu masažu jednom mesečno.', en: 'For a regular massage once a month.' },
            stavke: [
                { sr: 'Relaks, sportska ili aroma masaža po izboru', en: 'Relaxing, sports or aromatherapy massage, your choice' },
                { sr: 'Može da ga koristi i neko drugi', en: 'Can be shared with someone else' },
                { sr: 'Termine zakazujete online, kao i obično', en: 'Book your appointments online as usual' },
            ],
            istaknuto: true,
        },
        {
            id: 'paket-ledja',
            naziv: { sr: '10 masaža leđa i vrata', en: '10 back & neck massages' },
            cena: 21000,
            period: { sr: 'važi 6 meseci', en: 'valid 6 months' },
            opis: { sr: 'Pola sata, svake druge nedelje — za one koji sede ceo dan.', en: 'Half an hour every other week — for people who sit all day.' },
            stavke: [
                { sr: 'Deset masaža leđa i vrata od 30 minuta', en: 'Ten 30-minute back & neck massages' },
                { sr: 'Isti terapeut svaki put, ako želite', en: 'The same therapist every time, if you like' },
            ],
        },
    ],

    galerija: [
        { slika: '/slike/masaza-galerija-01.webp', kategorija: 'masaze', opis: { sr: 'Relaks masaža', en: 'Relaxing massage' } },
        { slika: '/slike/masaza-galerija-02.webp', kategorija: 'masaze', opis: { sr: 'Vruće kamenje', en: 'Hot stones' } },
        { slika: '/slike/masaza-galerija-03.webp', kategorija: '', opis: { sr: 'Soba za tretmane', en: 'A treatment room' } },
        { slika: '/slike/masaza-galerija-04.webp', kategorija: 'rituali', opis: { sr: 'Ulja i piling', en: 'Oils and scrub' } },
        { slika: '/slike/masaza-galerija-05.webp', kategorija: 'zadvoje', opis: { sr: 'Soba za dvoje', en: 'The room for two' } },
        { slika: '/slike/masaza-galerija-06.webp', kategorija: 'rituali', opis: { sr: 'Čaj posle rituala', en: 'Tea after the ritual' } },
    ],

    pocetna: {
        hero: {
            nadnaslov: { sr: 'Beograd · od 2016.', en: 'Belgrade · since 2016' },
            naslov: { sr: 'Masaža koja se', en: 'Massage that is' },
            akcenat: { sr: 'ne žuri', en: 'never rushed' },
            uvod: {
                sr: 'Relaks i sportska masaža, vruće kamenje, piling i rituali za dvoje. Šezdeset minuta masaže znači šezdeset minuta na stolu — presvlačenje i čaj nisu uračunati.',
                en: 'Relaxing and sports massage, hot stones, scrubs and rituals for two. Sixty minutes of massage means sixty minutes on the table — changing and tea are not counted.',
            },
            slike: ['/slike/masaza-hero-1.webp', '/slike/masaza-hero-2.webp', '/slike/masaza-hero-3.webp'],
        },
        izjava: {
            sr: 'Pre svake masaže pitamo šta vas boli, šta ne volite i koliki pritisak želite. Pa onda pitamo opet, na pola.',
            en: 'Before every massage we ask what hurts, what you do not like and how much pressure you want. Then we ask again, halfway through.',
        },
        brojevi: [
            { vrednost: 'godine', oznaka: { sr: 'godina rada', en: 'years in business' } },
            { vrednost: '4', oznaka: { sr: 'sobe za tretmane', en: 'treatment rooms' } },
            { vrednost: '15 min', oznaka: { sr: 'između dva gosta', en: 'between two guests' } },
        ],
        zastoMi: [
            {
                naslov: { sr: 'Puno vreme na stolu', en: 'The full time on the table' },
                tekst: { sr: 'Masaža od sat vremena traje sat vremena. Dolazak, presvlačenje i čaj su van tog vremena.', en: 'An hour-long massage lasts an hour. Arriving, changing and tea are outside that time.' },
            },
            {
                naslov: { sr: 'Pritisak po vašoj meri', en: 'Pressure on your terms' },
                tekst: { sr: 'Duboka masaža ne mora da boli da bi delovala. Kažete jače ili slabije — i tako bude.', en: 'Deep tissue does not have to hurt to work. You say firmer or lighter — and that is how it goes.' },
            },
            {
                naslov: { sr: 'Terapeut koji vas pamti', en: 'A therapist who remembers you' },
                tekst: { sr: 'Možete uvek kod istog terapeuta, a on zna gde ste zategnuti i šta vam ne prija.', en: 'You can always see the same therapist, who knows where you are tight and what you do not like.' },
            },
        ],
        poziv: {
            naslov: { sr: 'Zakažite prvu masažu', en: 'Book your first massage' },
            tekst: { sr: 'Ako ne znate koju, izaberite relaks od 60 minuta — pritisak dogovaramo na licu mesta.', en: 'If you are not sure which, choose the 60-minute relaxing massage — we agree the pressure on the spot.' },
        },
    },

    oNama: {
        naslov: { sr: 'Četiri sobe, bez žurbe', en: 'Four rooms, no rush' },
        tekst: [
            {
                sr: 'Dodir radi od 2016. godine, u četiri sobe za tretmane, od kojih je jedna za dvoje. Između dva termina ostavljamo petnaest minuta — da se soba provetri i da ne izlazite dok sledeći gost čeka na vratima.',
                en: 'Dodir has been open since 2016, with four treatment rooms, one of them for two. We leave fifteen minutes between appointments — so the room can air and you never walk out past the next guest waiting at the door.',
            },
            {
                sr: 'Većina gostiju dolazi zbog vrata i leđa posle radne nedelje, ili zbog nogu posle trčanja. Masaža ne leči povredu i to ne obećavamo — ali dobro prija zategnutim mišićima i glavi koja ne može da se isključi.',
                en: 'Most guests come for their neck and back after a working week, or their legs after a run. Massage does not heal an injury and we do not promise that it will — but it does a lot of good for tight muscles and a head that will not switch off.',
            },
        ],
        slika: '/slike/masaza-o-nama.webp',
        vrednosti: [
            { naslov: { sr: 'Čisto i tiho', en: 'Clean and quiet' }, tekst: { sr: 'Sveži peškiri i posteljina za svakog gosta, telefoni ostaju u ormariću.', en: 'Fresh towels and linen for every guest; phones stay in the locker.' } },
            { naslov: { sr: 'Ulja bez iznenađenja', en: 'Oils without surprises' }, tekst: { sr: 'Pitamo za alergije pre tretmana. Ulje bez mirisa je uvek tu.', en: 'We ask about allergies before the treatment. An unscented oil is always available.' } },
            { naslov: { sr: 'Kažemo kad ne treba', en: 'We say when not to' }, tekst: { sr: 'Za akutnu povredu, upalu ili temperaturu — prvo lekar, pa masaža.', en: 'With an acute injury, inflammation or a fever — doctor first, massage later.' } },
        ],
    },

    recenzije: {
        prosek: 4.9,
        broj: 287,
        izvor: 'Google',
        lista: [
            { ime: 'Jovana K.', ocena: 5, tekst: { sr: 'Sportska masaža posle polumaratona. Jako, ali niko me nije mučio — za pritisak su pitali dvaput.', en: 'A sports massage after a half marathon. Firm, but nobody tortured me — they asked about the pressure twice.' } },
            { ime: 'Bojan M.', ocena: 5, tekst: { sr: 'Ritual za dvoje za godišnjicu. Skoro dva sata, ni minut žurbe.', en: 'The ritual for two for our anniversary. Almost two hours, not a minute rushed.' } },
            { ime: 'Ana P.', ocena: 5, tekst: { sr: 'Leđa i vrat svake druge nedelje. Konačno okrećem glavu levo bez stezanja.', en: 'Back and neck every other week. I can finally turn my head left without that tightness.' } },
        ],
    },

    brendovi: ['Comfort Zone', 'Thalgo', 'Weleda'],

    poklonVaucer: {
        tekst: {
            sr: 'Poklon vaučer za masažu ili ritual za dvoje. Stiže porukom sa kodom i važi godinu dana.',
            en: 'A gift voucher for a massage or a ritual for two. It arrives as a message with a code and is valid for a year.',
        },
    },

    pitanja: [
        {
            pitanje: { sr: 'Koju masažu da izaberem?', en: 'Which massage should I choose?' },
            odgovor: { sr: 'Za opuštanje — relaks ili aroma. Za zategnute mišiće posle treninga — sportska. Za vrat i ramena od sedenja — leđa i vrat. Ako niste sigurni, recite terapeutu na početku.', en: 'To unwind — relaxing or aromatherapy. For tight muscles after training — sports. For a neck and shoulders stiff from sitting — back and neck. If you are not sure, tell the therapist at the start.' },
        },
        {
            pitanje: { sr: 'Kada ne bi trebalo da dolazim na masažu?', en: 'When should I not come for a massage?' },
            odgovor: { sr: 'Sa temperaturom, svežom povredom ili upalom, kratko posle operacije i kod problema sa venama bez saglasnosti lekara. U trudnoći radimo prilagođenu masažu, posle prvog tromesečja i uz dogovor.', en: 'With a fever, a fresh injury or inflammation, shortly after surgery, or with vein problems without your doctor’s approval. During pregnancy we offer an adapted massage, after the first trimester and by arrangement.' },
        },
        {
            pitanje: { sr: 'Koliko se skidam za masažu?', en: 'How much do I undress?' },
            odgovor: { sr: 'Onoliko koliko vam je prijatno. Dobijate jednokratni donji veš, a pokriveno je sve osim dela koji se masira.', en: 'As much as you are comfortable with. You get disposable underwear, and everything except the area being massaged stays covered.' },
        },
        {
            pitanje: { sr: 'Koliko ranije da dođem?', en: 'How early should I arrive?' },
            odgovor: { sr: 'Deset minuta — da se presvučete i popijete čaj. Ako zakasnite, masaža se završava u zakazano vreme, da sledeći gost ne bi čekao.', en: 'Ten minutes — to change and have some tea. If you are late, the massage still ends at the booked time, so the next guest does not wait.' },
        },
        {
            pitanje: { sr: 'Kako funkcioniše paket masaža?', en: 'How do massage packages work?' },
            odgovor: { sr: 'Kupuje se u studiju i važi šest meseci. Termine zakazujete kao i obično, a paket može da koristi i neko drugi — na primer partner.', en: 'You buy it at the studio and it is valid for six months. You book as usual, and someone else — your partner, say — can use it too.' },
        },
    ],

    placanje: ['gotovina', 'visa', 'mastercard', 'maestro', 'dinacard'],
};
