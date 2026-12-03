/*
 * PREDLOŽAK: KOZMETIČKI SALON (estetika, tretmani lica, depilacija)
 *
 * Radna mesta su KREVETI i kabine, pa su trajanja duža nego kod frizera i
 * češće se zakazuje jedna usluga po terminu.
 *
 * Kartoteka je ovde važnija nego u bilo kojoj drugoj delatnosti: tretmani se
 * rade u serijama, a šta je kojom prilikom korišćeno mora da se zna. To je i
 * glavni razlog zašto kozmetički salon prerasta aplikaciju za zakazivanje.
 *
 * Cene su okvirne (Beograd, 2026) i služe samo za demo.
 * Ruski prevod nije popunjen — tamo gde fali, prikazuje se srpski.
 */
export default {
    naziv: 'Kozmetički studio Tiha',
    kratkiNaziv: 'Tiha',
    slogan: { sr: 'Kozmetički studio', en: 'Beauty studio' },
    opis: {
        sr: 'Kozmetički studio u Beogradu. Tretmani lica, čišćenje, depilacija voskom, obrve i trepavice. Zakažite termin online za par minuta.',
        en: 'Beauty studio in Belgrade. Facials, deep cleansing, waxing, brows and lashes. Book online in a couple of minutes.',
    },

    kategorije: [
        {
            id: 'lice',
            naziv: { sr: 'Tretmani lica', en: 'Facials' },
            opis: {
                sr: 'Od osnovnog čišćenja do tretmana u seriji, uz plan između dolazaka.',
                en: 'From a basic cleanse to a course of treatments, with a plan between visits.',
            },
            slika: '/slike/kategorija-lice.webp',
            usluge: [
                { id: 'ciscenje', naziv: { sr: 'Dubinsko čišćenje lica', en: 'Deep cleansing facial' }, trajanje: 75, cena: 3500 },
                { id: 'hidratacija', naziv: { sr: 'Hidratacioni tretman', en: 'Hydrating facial' }, trajanje: 60, cena: 3200 },
                { id: 'piling', naziv: { sr: 'Hemijski piling', en: 'Chemical peel' }, trajanje: 50, cena: 4500, cenaOd: true },
                { id: 'mikroneedling', naziv: { sr: 'Mikroiglice', en: 'Microneedling' }, trajanje: 75, cena: 7000, cenaOd: true },
                { id: 'akne', naziv: { sr: 'Tretman problematične kože', en: 'Problem-skin treatment' }, trajanje: 70, cena: 3800 },
                { id: 'konsultacija', naziv: { sr: 'Konsultacija i analiza kože', en: 'Consultation & skin analysis' }, trajanje: 30, cena: 1500 },
            ],
        },
        {
            id: 'depilacija',
            naziv: { sr: 'Depilacija', en: 'Waxing' },
            opis: {
                sr: 'Topli vosak i šećerna pasta, sa smirivanjem kože posle.',
                en: 'Warm wax and sugaring, with skin soothing afterwards.',
            },
            slika: '/slike/kategorija-depilacija.webp',
            usluge: [
                { id: 'noge-cele', naziv: { sr: 'Cele noge', en: 'Full legs' }, trajanje: 45, cena: 2400, za: ['zene'] },
                { id: 'noge-pola', naziv: { sr: 'Pola nogu', en: 'Half legs' }, trajanje: 30, cena: 1500, za: ['zene'] },
                { id: 'pazuh', naziv: { sr: 'Pazuh', en: 'Underarms' }, trajanje: 15, cena: 900 },
                { id: 'bikini', naziv: { sr: 'Bikini zona', en: 'Bikini' }, trajanje: 30, cena: 2000, za: ['zene'] },
                { id: 'lice-depilacija', naziv: { sr: 'Lice', en: 'Face' }, trajanje: 20, cena: 1100 },
                { id: 'leda-m', naziv: { sr: 'Leđa i grudi', en: 'Back & chest' }, trajanje: 40, cena: 2600, za: ['muskarci'] },
            ],
        },
        {
            id: 'pogled',
            naziv: { sr: 'Obrve i trepavice', en: 'Brows & lashes' },
            opis: {
                sr: 'Oblik koji prati lice, a ne poslednji trend sa mreža.',
                en: 'A shape that follows the face rather than the latest trend.',
            },
            slika: '/slike/kategorija-pogled.webp',
            usluge: [
                { id: 'obrve', naziv: { sr: 'Oblikovanje obrva', en: 'Brow shaping' }, trajanje: 25, cena: 1200 },
                { id: 'obrve-boja', naziv: { sr: 'Oblikovanje i bojenje obrva', en: 'Brow shaping & tint' }, trajanje: 40, cena: 1900 },
                { id: 'laminacija', naziv: { sr: 'Laminacija obrva', en: 'Brow lamination' }, trajanje: 60, cena: 3200, za: ['zene'] },
                { id: 'lifting', naziv: { sr: 'Lifting trepavica', en: 'Lash lift' }, trajanje: 70, cena: 3500, za: ['zene'] },
                { id: 'trepavice', naziv: { sr: 'Nadogradnja trepavica', en: 'Lash extensions' }, trajanje: 120, cena: 4500, cenaOd: true, za: ['zene'] },
            ],
        },
    ],

    galerija: [
        { slika: '/slike/kozmetika-galerija-01.webp', kategorija: 'lice', opis: { sr: 'Tretman lica u toku', en: 'A facial in progress' } },
        { slika: '/slike/kozmetika-galerija-02.webp', kategorija: 'pogled', opis: { sr: 'Laminacija obrva', en: 'Brow lamination' } },
        { slika: '/slike/kozmetika-galerija-03.webp', kategorija: '', opis: { sr: 'Kabina', en: 'The treatment room' } },
        { slika: '/slike/kozmetika-galerija-04.webp', kategorija: 'lice', opis: { sr: 'Analiza kože', en: 'Skin analysis' } },
        { slika: '/slike/kozmetika-galerija-05.webp', kategorija: 'pogled', opis: { sr: 'Lifting trepavica', en: 'Lash lift' } },
        { slika: '/slike/kozmetika-galerija-06.webp', kategorija: '', opis: { sr: 'Preparati', en: 'The products' } },
    ],

    pocetna: {
        hero: {
            nadnaslov: { sr: 'Beograd · od 2015.', en: 'Belgrade · since 2015' },
            naslov: { sr: 'Koža se ne menja', en: 'Skin does not change' },
            akcenat: { sr: 'za jedan tretman', en: 'in a single treatment' },
            uvod: {
                sr: 'Tretmani lica, depilacija, obrve i trepavice. Počinjemo analizom kože i kažemo koliko dolazaka realno treba — i šta radite kod kuće između njih.',
                en: 'Facials, waxing, brows and lashes. We start with a skin analysis and tell you how many visits it realistically takes — and what you do at home in between.',
            },
            slike: ['/slike/kozmetika-hero-1.webp', '/slike/kozmetika-hero-2.webp', '/slike/kozmetika-hero-3.webp'],
        },
        izjava: {
            sr: 'Jedan tretman pred svadbu neće popraviti ono što se gradilo godinama. Radije ćemo vam to reći unapred nego da vam prodamo nadu.',
            en: 'One treatment before a wedding will not undo what took years to build. We would rather tell you that up front than sell you hope.',
        },
        brojevi: [
            { vrednost: 'godine', oznaka: { sr: 'godina rada', en: 'years in business' } },
            { vrednost: '3', oznaka: { sr: 'kabine', en: 'treatment rooms' } },
            { vrednost: '4,9', oznaka: { sr: 'prosečna ocena na Google-u', en: 'average Google rating' } },
        ],
        zastoMi: [
            {
                naslov: { sr: 'Analiza pre tretmana', en: 'Analysis before treatment' },
                tekst: { sr: 'Prvi dolazak je konsultacija. Bez nje je svaki plan nagađanje, a koža to plati.', en: 'The first visit is a consultation. Without it any plan is guesswork, and the skin pays for it.' },
            },
            {
                naslov: { sr: 'Karton koji pamti', en: 'A record that remembers' },
                tekst: { sr: 'Šta je korišćeno, u kojoj koncentraciji i kako je koža reagovala — svaki put.', en: 'What was used, at what strength and how the skin reacted — every time.' },
            },
            {
                naslov: { sr: 'Bez prodaje serije na silu', en: 'No hard sell on a course' },
                tekst: { sr: 'Ako je dovoljan jedan tretman, reći ćemo da je dovoljan jedan.', en: 'If one treatment is enough, we will say one is enough.' },
            },
        ],
        poziv: {
            naslov: { sr: 'Počnite konsultacijom', en: 'Start with a consultation' },
            tekst: { sr: 'Trideset minuta i analiza kože — posle toga znamo šta ima smisla i koliko košta.', en: 'Thirty minutes and a skin analysis — after that we know what makes sense and what it costs.' },
        },
    },

    oNama: {
        naslov: { sr: 'Tri kabine i jedan karton po klijentu', en: 'Three rooms and one record per client' },
        tekst: [
            {
                sr: 'Studio Tiha radi od 2015. godine. Ime nije slučajno: nema muzike, nema prodaje na kasi i nema razgovora o tome šta bi još moglo da se uradi dok ležite.',
                en: 'Studio Tiha has been open since 2015. The name is not an accident: no music, no upselling at the till and no talk about what else could be done while you are lying down.',
            },
            {
                sr: 'Tretmani lica se rade u serijama, pa vodimo karton za svakog klijenta — koji preparat, koja koncentracija, kako je koža reagovala. Zbog toga sledeći tretman počinje tamo gde je prošli stao, i kad prođe šest meseci.',
                en: 'Facials work in courses, so we keep a record for every client — which product, what strength, how the skin reacted. That is why the next treatment starts where the last one stopped, even six months later.',
            },
        ],
        slika: '/slike/kozmetika-o-nama.webp',
        vrednosti: [
            { naslov: { sr: 'Iskreno o rezultatu', en: 'Honest about the result' }, tekst: { sr: 'Kažemo šta tretman može, a šta traži dermatologa.', en: 'We say what a treatment can do and what needs a dermatologist.' } },
            { naslov: { sr: 'Zdravstveni podaci su poverljivi', en: 'Health data is confidential' }, tekst: { sr: 'Alergije i terapija stoje u kartonu, vidi ih samo ko radi tretman.', en: 'Allergies and medication live in the record, seen only by whoever does the treatment.' } },
            { naslov: { sr: 'Cena pre tretmana', en: 'Price before the treatment' }, tekst: { sr: 'Piling i mikroiglice zavise od površine — iznos se dogovara na konsultaciji.', en: 'Peels and microneedling depend on the area — the price is agreed at the consultation.' } },
        ],
    },

    recenzije: {
        prosek: 4.9,
        broj: 178,
        izvor: 'Google',
        lista: [
            { ime: 'Ana T.', ocena: 5, tekst: { sr: 'Rekli su mi da mi ne treba serija od šest tretmana nego tri. Prvi put da me neko odgovori od kupovine.', en: 'They told me I needed three treatments, not six. The first time anyone talked me out of spending more.' } },
            { ime: 'Marija L.', ocena: 5, tekst: { sr: 'Vode karton pa znaju šta mi je peklo prošli put. Ne moram da se setim sama.', en: 'They keep a record, so they know what stung last time. I do not have to remember it myself.' } },
            { ime: 'Sanja B.', ocena: 5, tekst: { sr: 'Depilacija bez drame i bez čekanja. Uđem u minut u koji sam zakazala.', en: 'Waxing with no drama and no waiting. I walk in at the minute I booked.' } },
        ],
    },

    brendovi: ['Dermalogica', 'Image Skincare', 'Lycon', 'Thuya'],

    poklonVaucer: {
        tekst: {
            sr: 'Poklon vaučer za tretman lica ili konsultaciju. Stiže porukom sa kodom i važi godinu dana.',
            en: 'A gift voucher for a facial or a consultation. It arrives as a message with a code and is valid for a year.',
        },
    },

    pitanja: [
        {
            pitanje: { sr: 'Koliko tretmana mi treba?', en: 'How many treatments do I need?' },
            odgovor: { sr: 'To se vidi tek na konsultaciji. Za većinu stanja je tri do šest u razmaku od tri nedelje, ali ima i onih kod kojih je dovoljan jedan.', en: 'That only shows at the consultation. For most conditions it is three to six, three weeks apart — but for some, one is enough.' },
        },
        {
            pitanje: { sr: 'Mogu li na tretman ako sam na terapiji?', en: 'Can I have a treatment if I am on medication?' },
            odgovor: { sr: 'Recite nam šta pijete pre zakazivanja. Neki lekovi za akne i kožu ne idu uz piling, pa ćemo predložiti drugo ili sačekati.', en: 'Tell us what you take before booking. Some acne and skin medications do not go with peels, so we will suggest something else or wait.' },
        },
        {
            pitanje: { sr: 'Da li depilacija voskom boli?', en: 'Does waxing hurt?' },
            odgovor: { sr: 'Prvi put najviše, posle sve manje. Koristimo topli vosak i smirujući gel posle, a pauze pravimo kad god zatreba.', en: 'The first time most, then less each time. We use warm wax and a soothing gel afterwards, and we pause whenever you need.' },
        },
        {
            pitanje: { sr: 'Koliko traju nadograđene trepavice?', en: 'How long do lash extensions last?' },
            odgovor: { sr: 'Tri do četiri nedelje, pa se radi popuna. Zakažite popunu na vreme — na praznoj osnovi se radi iznova i duže traje.', en: 'Three to four weeks, then a refill. Book the refill in time — starting from nothing takes longer.' },
        },
        {
            pitanje: { sr: 'Radite li tretmane za muškarce?', en: 'Do you treat men?' },
            odgovor: { sr: 'Radimo — čišćenje lica, depilacija leđa i grudi, obrve. Cenovnik je isti, filter „za koga” na cenovniku pokazuje šta je za koga.', en: 'We do — cleansing facials, back and chest waxing, brows. Same prices; the “for whom” filter on the price list shows what is for whom.' },
        },
    ],

    placanje: ['gotovina', 'visa', 'mastercard', 'maestro', 'dinacard'],
};
