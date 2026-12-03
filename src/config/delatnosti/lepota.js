/*
 * PREDLOŽAK: SALON LEPOTE (frizer + kozmetika + nokti pod jednim krovom)
 *
 * Ovo je „kombinacija svega” — salon koji radi i kosu, i lice, i nokte.
 *
 * KATEGORIJE SE NE PREPISUJU. Sastavljaju se iz tri postojeća predloška, pa
 * usluga dodata u `nokti.js` istog trenutka postoji i ovde. Prepisivanje bi
 * značilo tri cenovnika koji se razilaze čim neko promeni jednu cenu — a
 * tačno to je greška koju ovaj šablon treba da spreči.
 *
 * Ista stvar važi i za galeriju i za brendove. Svoje su samo tekstovi: naslov,
 * „O nama” i pitanja, jer salon pod jednim krovom prodaje nešto što nijedan
 * od tri pojedinačna ne prodaje — da sve može u istom terminu.
 *
 * Radna mesta su mešovita: stolice, kreveti i stolovi. Sistem to već zna —
 * svaka usluga nosi svoju kategoriju, a `sposobnosti` radnika određuju ko šta
 * radi.
 *
 * Cene su okvirne (Beograd, 2026) i služe samo za demo.
 * Ruski prevod nije popunjen — tamo gde fali, prikazuje se srpski.
 */
import frizer from './frizer.js';
import kozmetika from './kozmetika.js';
import nokti from './nokti.js';

/** Kategorije iz predloška, sa prefiksom da se id-jevi ne sudare. */
const uzmi = (predlozak, prefiks, idovi) =>
    predlozak.kategorije
        .filter((k) => idovi.includes(k.id))
        .map((k) => ({ ...k, id: `${prefiks}-${k.id}` }));

export default {
    naziv: 'Salon Jedno',
    kratkiNaziv: 'Jedno',
    slogan: { sr: 'Salon lepote', en: 'Beauty salon' },
    opis: {
        sr: 'Salon lepote u Beogradu: kosa, lice i nokti na jednom mestu. Šišanje i boja, tretmani lica, manikir i pedikir — sve u istom terminu. Zakažite online.',
        en: 'Beauty salon in Belgrade: hair, face and nails in one place. Cuts and colour, facials, manicure and pedicure — all in one visit. Book online.',
    },

    // Kosa iz frizera, lice i depilacija iz kozmetike, nokti iz studija za nokte.
    kategorije: [
        ...uzmi(frizer, 'kosa', ['zensko', 'boja', 'berbernica', 'nega']),
        ...uzmi(kozmetika, 'lice', ['lice', 'depilacija', 'pogled']),
        ...uzmi(nokti, 'nokti', ['ruke', 'noge']),
    ],

    galerija: [
        ...frizer.galerija.slice(0, 3).map((g) => ({ ...g, kategorija: g.kategorija ? `kosa-${g.kategorija}` : '' })),
        ...kozmetika.galerija.slice(0, 3).map((g) => ({ ...g, kategorija: g.kategorija ? `lice-${g.kategorija}` : '' })),
        ...nokti.galerija.slice(0, 3).map((g) => ({ ...g, kategorija: g.kategorija ? `nokti-${g.kategorija}` : '' })),
    ],

    pocetna: {
        hero: {
            nadnaslov: { sr: 'Beograd · od 2014.', en: 'Belgrade · since 2014' },
            naslov: { sr: 'Kosa, lice i nokti', en: 'Hair, face and nails' },
            akcenat: { sr: 'u istom terminu', en: 'in a single visit' },
            uvod: {
                sr: 'Salon u kojem ne morate da planirate tri odlaska u tri dana. Boja se nanosi, pa dok deluje radimo nokte — izlazite gotovi, a ne na pola.',
                en: 'A salon where you do not have to plan three trips on three days. Colour goes on, and while it develops we do your nails — you leave finished, not half-done.',
            },
            slike: ['/slike/lepota-hero-1.webp', '/slike/lepota-hero-2.webp', '/slike/lepota-hero-3.webp'],
        },
        izjava: {
            sr: 'Najveća ušteda nije u ceni nego u vremenu. Dva sata kod nas zamenjuju tri popodneva po gradu.',
            en: 'The real saving is not the price, it is the time. Two hours here replace three afternoons across town.',
        },
        brojevi: [
            { vrednost: 'godine', oznaka: { sr: 'godina rada', en: 'years in business' } },
            { vrednost: '3', oznaka: { sr: 'usluge u jednom terminu', en: 'services in one visit' } },
            { vrednost: '4,9', oznaka: { sr: 'prosečna ocena na Google-u', en: 'average Google rating' } },
        ],
        zastoMi: [
            {
                naslov: { sr: 'Sve u istom terminu', en: 'Everything in one visit' },
                tekst: { sr: 'Izaberite više usluga pri zakazivanju — sistem spaja vreme i raspoređuje ljude.', en: 'Pick several services when booking — the system joins the time and allocates the people.' },
            },
            {
                naslov: { sr: 'Vreme dok boja deluje nije izgubljeno', en: 'The time colour develops is not wasted' },
                tekst: { sr: 'Dok boja radi, radi se manikir. Zato dva sata ovde vrede kao pola dana drugde.', en: 'While the colour works, the manicure happens. That is why two hours here are worth half a day elsewhere.' },
            },
            {
                naslov: { sr: 'Jedan karton za sve', en: 'One record for everything' },
                tekst: { sr: 'Formula boje, alergije i šta je rađeno na licu — na jednom mestu, kod koga god sednete.', en: 'Colour formula, allergies and what was done to your skin — in one place, whoever you sit with.' },
            },
        ],
        poziv: {
            naslov: { sr: 'Zakažite dve usluge odjednom', en: 'Book two services at once' },
            tekst: { sr: 'Pri zakazivanju izaberite sve što vam treba — vreme se spaja samo.', en: 'Pick everything you need when booking — the time is joined automatically.' },
        },
    },

    oNama: {
        naslov: { sr: 'Jedan krov umesto tri adrese', en: 'One roof instead of three addresses' },
        tekst: [
            {
                sr: 'Salon Jedno je otvoren 2014. godine kao frizerski salon, a kozmetika i nokti su došli zato što su iste mušterije stalno pitale gde da idu posle. Umesto da preporučujemo, zaposlili smo ljude.',
                en: 'Salon Jedno opened in 2014 as a hair salon; skincare and nails followed because the same clients kept asking where to go next. Instead of recommending, we hired.',
            },
            {
                sr: 'Danas radi devetoro ljudi u tri dela salona, ali karton je jedan. Koloristkinja vidi da ste prošle nedelje bili na pilingu, a kozmetičarka vidi na šta ste alergični — i niko ništa ne prepisuje iz sveske.',
                en: 'Today nine people work across three parts of the salon, but there is one record. The colourist sees you had a peel last week, the therapist sees what you are allergic to — and nobody copies anything out of a notebook.',
            },
        ],
        slika: '/slike/lepota-hero-2.webp',
        vrednosti: [
            { naslov: { sr: 'Vreme pre cene', en: 'Time before price' }, tekst: { sr: 'Spajamo usluge da biste izašli gotovi iz jednog dolaska.', en: 'We combine services so one visit leaves you finished.' } },
            { naslov: { sr: 'Jedan karton', en: 'One record' }, tekst: { sr: 'Boja, koža i nokti u istoj istoriji, sa alergijama na vrhu.', en: 'Hair, skin and nails in one history, with allergies at the top.' } },
            { naslov: { sr: 'Specijalista za svaki deo', en: 'A specialist for each part' }, tekst: { sr: 'Niko ne radi sve. Frizer je frizer, kozmetičarka je kozmetičarka.', en: 'Nobody does everything. A stylist is a stylist, a therapist is a therapist.' } },
        ],
    },

    recenzije: {
        prosek: 4.9,
        broj: 263,
        izvor: 'Google',
        lista: [
            { ime: 'Jelena P.', ocena: 5, tekst: { sr: 'Boja i nokti u istom terminu, gotova za dva i po sata. Ranije su mi za to trebala dva popodneva.', en: 'Colour and nails in one visit, done in two and a half hours. It used to take me two afternoons.' } },
            { ime: 'Nataša R.', ocena: 5, tekst: { sr: 'Kozmetičarka je znala da sam alergična a da je nisam podsetila. To nigde drugde nisam videla.', en: 'The therapist knew about my allergy without me reminding her. I have not seen that anywhere else.' } },
            { ime: 'Dušan M.', ocena: 5, tekst: { sr: 'Dolazim na šišanje i bradu, žena na kosu i nokte — zakazujemo jedno za drugim.', en: 'I come for a cut and beard, my wife for hair and nails — we book back to back.' } },
        ],
    },

    brendovi: [...new Set([...frizer.brendovi, ...kozmetika.brendovi, ...nokti.brendovi])],

    poklonVaucer: {
        tekst: {
            sr: 'Poklon vaučer u iznosu koji birate — važi za sve: kosu, lice i nokte. Stiže porukom sa kodom i traje godinu dana.',
            en: 'A gift voucher for an amount you choose — valid across hair, face and nails. It arrives as a message with a code and lasts a year.',
        },
    },

    pitanja: [
        {
            pitanje: { sr: 'Mogu li da zakažem više usluga odjednom?', en: 'Can I book several services at once?' },
            odgovor: { sr: 'Možete i to je poenta. Izaberite ih pri zakazivanju, a sistem spaja vreme i gleda ko je slobodan za svaku.', en: 'You can, and that is the point. Pick them when booking and the system joins the time and checks who is free for each.' },
        },
        {
            pitanje: { sr: 'Radi li sve jedna osoba?', en: 'Does one person do everything?' },
            odgovor: { sr: 'Ne. Kosu radi frizer, lice kozmetičarka, nokte manikirka — svako svoje. Karton je zajednički, ljudi nisu.', en: 'No. A stylist does hair, a therapist does skin, a nail technician does nails. The record is shared, the people are not.' },
        },
        {
            pitanje: { sr: 'Šta ako jedna usluga kasni?', en: 'What if one service runs late?' },
            odgovor: { sr: 'Vidimo to u kalendaru i javimo vam pre nego što dođete, da ne čekate u salonu.', en: 'We see it in the calendar and tell you before you set off, so you do not wait in the salon.' },
        },
        {
            pitanje: { sr: 'Da li je skuplje nego u tri odvojena salona?', en: 'Is it more expensive than three separate salons?' },
            odgovor: { sr: 'Nije — cene su iste kao da dolazite samo po jednu uslugu. Razlika je u tome što ne gubite dva popodneva.', en: 'No — prices are the same as coming for a single service. The difference is two afternoons you do not lose.' },
        },
    ],

    placanje: ['gotovina', 'visa', 'mastercard', 'maestro', 'dinacard'],
};
