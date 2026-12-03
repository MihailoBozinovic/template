/*
 * PREDLOŽAK: BERBERNICA
 *
 * Za berbernicu bez ženskog dela salona. Ako klijent radi i jedno i drugo,
 * uzmite delatnost 'frizer' (tamo je berbernica jedna od kategorija) ili
 * 'lepota' ako ima i kozmetiku i nokte.
 *
 * Google tip je BarberShop, što je razlika koju pretraga stvarno koristi —
 * „barbershop u blizini” i „frizer u blizini” nisu isti upit.
 *
 * Cene su okvirne (Beograd, 2026) i služe samo za demo.
 * Ruski prevod nije popunjen — tamo gde fali, prikazuje se srpski.
 */
export default {
    naziv: 'Brijač i Sin',
    kratkiNaziv: 'Brijač',
    slogan: { sr: 'Berbernica', en: 'Barbershop' },
    opis: {
        sr: 'Berbernica u centru Beograda. Šišanje makazama i mašinicom, fade, brijanje britvom i nega brade. Zakažite termin online za par minuta.',
        en: 'Barbershop in central Belgrade. Scissor and clipper cuts, fades, razor shaves and beard care. Book online in a couple of minutes.',
    },

    kategorije: [
        {
            id: 'sisanje',
            naziv: { sr: 'Šišanje', en: 'Haircuts' },
            opis: {
                sr: 'Od klasičnog reza do fade-a koji lepo raste tri nedelje.',
                en: 'From a classic cut to a fade that grows out well for three weeks.',
            },
            slika: '/slike/kategorija-sisanje.webp',
            usluge: [
                { id: 'klasicno', naziv: { sr: 'Klasično šišanje', en: 'Classic cut' }, trajanje: 40, cena: 1400, za: ['muskarci'] },
                { id: 'fade', naziv: { sr: 'Fade', en: 'Fade' }, trajanje: 50, cena: 1800, za: ['muskarci'] },
                { id: 'makaze', naziv: { sr: 'Šišanje samo makazama', en: 'Scissor-only cut' }, trajanje: 55, cena: 2000, za: ['muskarci'] },
                { id: 'masinica', naziv: { sr: 'Šišanje mašinicom, jedna dužina', en: 'Clipper cut, one length' }, trajanje: 20, cena: 900, za: ['muskarci'] },
                { id: 'decije', naziv: { sr: 'Dečije šišanje', en: 'Kids’ cut' }, trajanje: 30, cena: 1100, za: ['deca'] },
                { id: 'penzioneri', naziv: { sr: 'Šišanje za penzionere', en: 'Pensioners’ cut' }, trajanje: 30, cena: 900, za: ['muskarci'] },
            ],
        },
        {
            id: 'brada',
            naziv: { sr: 'Brada i brijanje', en: 'Beard & shaving' },
            opis: {
                sr: 'Britva, vruć peškir i oblik koji prati liniju vilice.',
                en: 'A razor, a hot towel and a shape that follows the jawline.',
            },
            slika: '/slike/kategorija-brada.webp',
            usluge: [
                { id: 'brijanje', naziv: { sr: 'Brijanje britvom', en: 'Razor shave' }, trajanje: 40, cena: 1600, za: ['muskarci'] },
                { id: 'oblikovanje', naziv: { sr: 'Oblikovanje brade', en: 'Beard shaping' }, trajanje: 30, cena: 1200, za: ['muskarci'] },
                { id: 'sisanje-brada', naziv: { sr: 'Šišanje i brada', en: 'Cut & beard' }, trajanje: 70, cena: 2500, za: ['muskarci'] },
                { id: 'vrat', naziv: { sr: 'Sređivanje vrata i linija', en: 'Neck & line tidy-up' }, trajanje: 15, cena: 600, za: ['muskarci'] },
            ],
        },
        {
            id: 'nega-m',
            naziv: { sr: 'Nega', en: 'Care' },
            opis: {
                sr: 'Sitnice koje se primete tek kad ih nema.',
                en: 'The small things you only notice when they are missing.',
            },
            slika: '/slike/kategorija-nega-m.webp',
            usluge: [
                { id: 'pranje', naziv: { sr: 'Pranje i masaža glave', en: 'Wash & scalp massage' }, trajanje: 20, cena: 700 },
                { id: 'maska', naziv: { sr: 'Maska za lice', en: 'Face mask' }, trajanje: 25, cena: 1200, za: ['muskarci'] },
                { id: 'sede', naziv: { sr: 'Prekrivanje sedih', en: 'Grey coverage' }, trajanje: 45, cena: 2200, za: ['muskarci'] },
                { id: 'obrve-m', naziv: { sr: 'Sređivanje obrva', en: 'Brow tidy-up' }, trajanje: 15, cena: 600, za: ['muskarci'] },
            ],
        },
    ],

    galerija: [
        { slika: '/slike/berbernica-galerija-01.webp', kategorija: 'sisanje', opis: { sr: 'Fade sa prelazom na nulu', en: 'Skin fade' } },
        { slika: '/slike/berbernica-galerija-02.webp', kategorija: 'brada', opis: { sr: 'Brijanje britvom', en: 'Razor shave' } },
        { slika: '/slike/berbernica-galerija-03.webp', kategorija: 'sisanje', opis: { sr: 'Klasičan rez makazama', en: 'Classic scissor cut' } },
        { slika: '/slike/berbernica-galerija-04.webp', kategorija: '', opis: { sr: 'Stolica i ogledalo', en: 'The chair and the mirror' } },
        { slika: '/slike/berbernica-galerija-05.webp', kategorija: 'brada', opis: { sr: 'Oblikovanje brade', en: 'Beard shaping' } },
        { slika: '/slike/berbernica-galerija-06.webp', kategorija: '', opis: { sr: 'Alat', en: 'The tools' } },
    ],

    pocetna: {
        hero: {
            nadnaslov: { sr: 'Beograd · od 2017.', en: 'Belgrade · since 2017' },
            naslov: { sr: 'Rez koji lepo', en: 'A cut that grows' },
            akcenat: { sr: 'raste tri nedelje', en: 'out well for three weeks' },
            uvod: {
                sr: 'Berbernica bez muzike na sav glas i bez žurbe. Šišanje, brijanje britvom i nega brade — sa istim berberinom svaki put, ako tako hoćete.',
                en: 'A barbershop with no blaring music and no rush. Cuts, razor shaves and beard care — with the same barber every time, if that is what you want.',
            },
            slike: ['/slike/berbernica-hero-1.webp', '/slike/berbernica-hero-2.webp', '/slike/berbernica-hero-3.webp'],
        },
        izjava: {
            sr: 'Dobar rez se ne vidi na dan šišanja nego treće nedelje, kad počne da raste. Zato pitamo koliko često dolazite pre nego što uzmemo makaze.',
            en: 'A good cut shows in the third week, when it starts growing out — not on the day. That is why we ask how often you come before we pick up the scissors.',
        },
        brojevi: [
            { vrednost: 'godine', oznaka: { sr: 'godina rada', en: 'years in business' } },
            { vrednost: '4', oznaka: { sr: 'berberske stolice', en: 'barber chairs' } },
            { vrednost: '4,8', oznaka: { sr: 'prosečna ocena na Google-u', en: 'average Google rating' } },
        ],
        zastoMi: [
            {
                naslov: { sr: 'Isti berberin svaki put', en: 'The same barber every time' },
                tekst: { sr: 'Pri zakazivanju birate čovek, ne samo termin. Ko vas je šišao prošli put, zna šta radi sledeći.', en: 'You book a person, not just a slot. Whoever cut your hair last time knows what comes next.' },
            },
            {
                naslov: { sr: 'Termin koji ne kasni', en: 'An appointment that runs on time' },
                tekst: { sr: 'Zakazano je zakazano. Bez reda i bez čekanja na stolici kod vrata.', en: 'Booked is booked. No queue and no waiting on the chair by the door.' },
            },
            {
                naslov: { sr: 'Britva, ne mašinica', en: 'A razor, not a trimmer' },
                tekst: { sr: 'Brijanje radimo britvom i vrućim peškirom, kako treba — traje četrdeset minuta.', en: 'Shaves are done with a razor and a hot towel, properly — it takes forty minutes.' },
            },
        ],
        poziv: {
            naslov: { sr: 'Slobodno je i danas posle pet', en: 'There is a slot today after five' },
            tekst: { sr: 'Pogledajte termine i rezervišite sami — potvrda stiže odmah.', en: 'Look at the slots and book it yourself — confirmation arrives straight away.' },
        },
    },

    oNama: {
        naslov: { sr: 'Četiri stolice i jedno pravilo', en: 'Four chairs and one rule' },
        tekst: [
            {
                sr: 'Brijač i Sin radi od 2017. godine, u lokalu koji je pre toga trideset godina bio ista takva berbernica. Zadržali smo stolice, ogledala i pravilo da se ne žuri.',
                en: 'Brijač i Sin has been open since 2017, in a shop that had been the same kind of barbershop for thirty years before that. We kept the chairs, the mirrors and the rule that nobody rushes.',
            },
            {
                sr: 'Radimo klasične rezove i fade podjednako, i ne pravimo se da je jedno ozbiljnije od drugog. Ko dolazi svake tri nedelje dobija isti rez; ko dolazi dvaput godišnje dobija nešto što izdrži.',
                en: 'We do classic cuts and fades equally, and we do not pretend one is more serious than the other. Come every three weeks and you get the same cut; come twice a year and you get something that survives.',
            },
        ],
        slika: '/slike/berbernica-o-nama.webp',
        vrednosti: [
            { naslov: { sr: 'Bez žurbe', en: 'No rush' }, tekst: { sr: 'Četrdeset minuta po čoveku, koliko god ljudi čekalo.', en: 'Forty minutes per person, however many are waiting.' } },
            { naslov: { sr: 'Cena na vratima', en: 'Prices on the door' }, tekst: { sr: 'Cenovnik je isti za sve i stoji i na sajtu i u lokalu.', en: 'One price list for everyone, on the site and on the wall.' } },
            { naslov: { sr: 'Deca su dobrodošla', en: 'Children welcome' }, tekst: { sr: 'Imamo dasku za stolicu i strpljenje za prvo šišanje.', en: 'We have a booster board and the patience for a first haircut.' } },
        ],
    },

    recenzije: {
        prosek: 4.8,
        broj: 231,
        izvor: 'Google',
        lista: [
            { ime: 'Vladimir T.', ocena: 5, tekst: { sr: 'Prvi berberin koji me je pitao koliko često dolazim pre nego što je počeo. Razlika se vidi treće nedelje.', en: 'The first barber who asked how often I come before he started. The difference shows in the third week.' } },
            { ime: 'Aleksa J.', ocena: 5, tekst: { sr: 'Brijanje britvom i vruć peškir — nisam znao da to još neko radi kako treba.', en: 'A razor shave and a hot towel — I did not know anyone still did it properly.' } },
            { ime: 'Miloš D.', ocena: 4, tekst: { sr: 'Zakazujem online i uđem na minut. Jedina zamerka: subotom je teško naći termin.', en: 'I book online and walk straight in. One complaint: Saturdays are hard to get.' } },
        ],
    },

    brendovi: ['American Crew', 'Proraso', 'Wahl', 'Reuzel'],

    poklonVaucer: {
        tekst: {
            sr: 'Poklon vaučer za šišanje i bradu. Stiže porukom sa kodom i važi godinu dana.',
            en: 'A gift voucher for a cut and beard. It arrives as a message with a code and is valid for a year.',
        },
    },

    pitanja: [
        {
            pitanje: { sr: 'Mogu li da dođem bez zakazivanja?', en: 'Can I come without booking?' },
            odgovor: { sr: 'Možete, ali prednost ima zakazan termin. Na sajtu se vidi prvo slobodno vreme, pa je obično brže zakazati.', en: 'You can, but booked appointments come first. The site shows the next free slot, so booking is usually quicker.' },
        },
        {
            pitanje: { sr: 'Šišate li decu?', en: 'Do you cut children’s hair?' },
            odgovor: { sr: 'Šišamo, od treće godine. Imamo dasku za stolicu i ne žurimo ako prvi put ide teško.', en: 'We do, from age three. We have a booster board and we do not rush if the first time is hard.' },
        },
        {
            pitanje: { sr: 'Koliko traje brijanje britvom?', en: 'How long does a razor shave take?' },
            odgovor: { sr: 'Četrdeset minuta, sa vrućim peškirom pre i hladnim posle. Kraće od toga nije brijanje nego skidanje dlaka.', en: 'Forty minutes, with a hot towel before and a cold one after. Anything shorter is hair removal, not a shave.' },
        },
        {
            pitanje: { sr: 'Mogu li da biram berberina?', en: 'Can I choose my barber?' },
            odgovor: { sr: 'Možete, pri zakazivanju. Ako vam je svejedno, izaberite „Bilo ko” i dobićete prvi slobodan termin.', en: 'You can, when booking. If you do not mind, pick “anyone” and you will get the first free slot.' },
        },
    ],

    placanje: ['gotovina', 'visa', 'mastercard', 'maestro', 'dinacard'],
};
