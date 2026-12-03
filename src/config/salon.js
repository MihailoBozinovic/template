/*
 * ═══════════════════════════════════════════════════════════════════════════
 *  PODACI SALONA — JEDINI FAJL KOJI SE MENJA ZA NOVOG KLIJENTA
 * ═══════════════════════════════════════════════════════════════════════════
 *
 *  Sve što sajt prikazuje — naziv, telefon, radno vreme, usluge i cene, tim,
 *  galerija, tekstovi, SEO, pravni podaci firme — čita se odavde i iz
 *  predloška izabrane delatnosti. Isti podaci idu u footer, kontakt,
 *  zakazivanje, strukturirane podatke za Google (JSON-LD), sitemap i pravne
 *  strane, pa nigde ne mogu da se raziđu.
 *
 *  KAKO RADI:
 *    1. izaberi `delatnost` — predložak (src/config/delatnosti/) donosi gotove
 *       usluge sa cenama, tekstove, galeriju i pitanja;
 *    2. popuni podatke ispod (kontakt, adresa, radno vreme, firma, tim);
 *    3. sve iz predloška što ne odgovara klijentu PREGAZI ovde, istim imenom
 *       polja — najčešće `kategorije` (pravi cenovnik) i `pocetna.hero`;
 *    4. stavi fotografije u public/slike/ (nazivi kao u predlošku);
 *    5. `npm run provera` — pokazuje šta je ostalo nepopunjeno;
 *    6. `npm run build` — gotov sajt je u dist/.
 *
 *  PREVODI: svako tekstualno polje može biti običan tekst (isti na svim
 *  jezicima) ili { sr: '…', en: '…', ru: '…' }. Kad prevod fali, prikazuje
 *  se srpski.
 *
 *  Dok je `demo: true`, sajt je zaključan za pretraživače (noindex), vidi se
 *  birač tema i delatnosti, a `npm run provera` ne prolazi. Prebaci na
 *  `false` tek kad su podaci pravi.
 *
 *  Prazan niz ili prazan string sakriva tu sekciju (bez recenzija nema bloka
 *  recenzija, bez TikTok-a nema ikonice itd.).
 */

export const salon = {
    demo: true,


    /*
     * Tema — jedna od: menhetn, palma, soho, istsajd, zaliv, holivud, hjuston,
     * volstrit, noar (opisi u src/config/teme.js i docs/TEME.md).
     * Najlakše: u `npm run dev` otvori birač tema i klikni „Postavi kao temu
     * sajta” — ova linija se sama prepiše.
     * Može i sa izmenama: tema: { osnova: 'soho', boje: { brand: '#9C6B3F' } }
     */
    tema: 'noar',


    // Jezici sajta. Prvi je glavni (na adresi /), ostali pod /en i /ru.
    jezici: ['sr', 'en', 'ru'],


    /*
     * Delatnost — predložak sadržaja (src/config/delatnosti/). Donosi usluge
     * sa cenama, tekstove, galeriju i pitanja; sve se može pregaziti ispod.
     *
     *   'frizer'     — frizerski salon, sa berbernicom ili bez (HairSalon)
     *   'berbernica' — samo muško: fade, britva, brada (BarberShop)
     *   'nokti'      — manikir, pedikir, nadogradnja (NailSalon)
     *   'kozmetika'  — lice, depilacija, obrve i trepavice (BeautySalon)
     *   'lepota'     — kosa + lice + nokti pod jednim krovom (BeautySalon)
     *   'pilates'    — individualni časovi i dueti (SportsActivityLocation)
     *
     * Birač u `npm run dev` ima i „Postavi kao delatnost sajta”.
     */
    delatnost: 'frizer',


    naziv: 'Atelje Makaze',

    // Kraći naziv za ikonicu aplikacije (do ~12 slova).
    kratkiNaziv: 'Makaze',


    // Puna adresa sajta, bez kose crte na kraju (canonical, sitemap, deljenje).
    domen: 'https://www.ateljemakaze.rs',

    osnovan: 2016,


    kontakt: {
        // E.164 za pozive (tel:) i kako se broj prikazuje.
        telefon: '+381601234567',
        telefonPrikaz: '060 123 4567',
        // Broj za WhatsApp i Viber, E.164 bez „+” (prazno = nema dugmeta).
        whatsapp: '381601234567',
        viber: '381601234567',
        email: 'zakazivanje@ateljemakaze.rs',
        instagram: 'https://www.instagram.com/ateljemakaze/',
        facebook: 'https://www.facebook.com/ateljemakaze',
        tiktok: '',
        // Link „Ostavite recenziju” na Google profilu (prazno = nema dugmeta).
        googleRecenzija: '',
    },


    lokacija: {
        adresa: 'Kneza Miloša 10',
        postanskiBroj: '11000',
        grad: { sr: 'Beograd', en: 'Belgrade', ru: 'Белград' },
        opstina: 'Savski venac',
        drzava: 'RS',
        // U Google Maps: desni klik na lokaciju → prve dve vrednosti.
        koordinate: { lat: 44.8084, lng: 20.4623 },
        // Link ka profilu na Google mapama (prazno = pravi se iz koordinata).
        googleMape: '',
        kakoDoNas: {
            sr: 'Parking zona 2 ispred salona, javna garaža na 200 m. Ulaz iz ulice, prizemlje.',
            en: 'Zone 2 street parking in front of the salon, public garage 200 m away. Street entrance, ground floor.',
            ru: 'Парковка зоны 2 перед салоном, общественный гараж в 200 м. Вход с улицы, первый этаж.',
        },
    },


    /*
     * Radno vreme po danima. null = ne radi. Zakazivanje nudi samo termine koji
     * se završavaju pre zatvaranja.
     */
    radnoVreme: {
        pon: ['09:00', '20:00'],
        uto: ['09:00', '20:00'],
        sre: ['09:00', '20:00'],
        cet: ['09:00', '20:00'],
        pet: ['09:00', '21:00'],
        sub: ['09:00', '17:00'],
        ned: null,
    },


    // Dani kad salon ne radi iako je inače radni dan (praznici, odmor).
    neradniDani: [
        { datum: '2026-12-31', opis: { sr: 'Doček Nove godine', en: 'New Year’s Eve', ru: 'Канун Нового года' } },
        { datum: '2027-01-01', opis: { sr: 'Nova godina', en: 'New Year', ru: 'Новый год' } },
        { datum: '2027-01-02', opis: { sr: 'Nova godina', en: 'New Year', ru: 'Новый год' } },
        { datum: '2027-01-07', opis: { sr: 'Božić', en: 'Orthodox Christmas', ru: 'Рождество' } },
    ],


    /*
     * Podaci privrednog društva / preduzetnika. Zakon o trgovini i Zakon o
     * elektronskoj trgovini traže da budu na sajtu — prikazuju se u footeru i
     * na pravnim stranama.
     */
    firma: {
        naziv: 'Atelje Makaze, Petar Petrović PR, Beograd',
        oblik: 'preduzetnik', // 'preduzetnik' | 'doo'
        adresa: 'Kneza Miloša 10, 11000 Beograd',
        pib: '000000000',
        maticniBroj: '00000000',
        sifraDelatnosti: '9602',
        pdvObveznik: false,
        // Kome se klijenti obraćaju za lične podatke i reklamacije.
        emailZaPodatke: 'zakazivanje@ateljemakaze.rs',
    },


    /*
     * ZAKAZIVANJE
     *
     *  nacin: 'zahtev' — klijent bira uslugu, frizera i termin, salon potvrđuje
     *                    (kao kod AllSeasons-a: online zahtev čeka odobrenje).
     *                    Zahtev stiže preko `kanal`.
     *         'link'   — dugme „Zakaži” vodi na spoljni sistem (SrediMe, Fresha…)
     *                    na adresi `link`; stranica /zakazivanje nudi taj link,
     *                    poziv i poruku.
     *
     *  kanal.tip: 'webhook'  — POST JSON na `kanal.url` (Formspree, Make, n8n,
     *                          Google Apps Script ili sopstveni API).
     *             'whatsapp' — otvara WhatsApp sa popunjenom porukom.
     *             'viber'    — otvara Viber sa popunjenom porukom.
     *             'email'    — otvara e-mail sa popunjenom porukom.
     *  Ako webhook ne uspe, odmah se nude WhatsApp/Viber/poziv — zahtev se nikad
     *  ne gubi u tišini.
     */
    zakazivanje: {
        nacin: 'zahtev',
        link: '',
        kanal: { tip: 'whatsapp', url: '' },
        korakMinuta: 15, // mreža termina
        najranijeSati: 2, // najraniji termin od sada
        danaUnapred: 30, // koliko dana unapred
        otkazivanjeSati: 24, // besplatno otkazivanje (piše u uslovima)
        maksUsluga: 3, // koliko usluga odjednom (šišanje + brada…)
    },


    /*
     * TIM
     *  usluge: id-jevi kategorija ili pojedinačnih usluga koje radi (prazno = sve).
     *  radniDani: dani kad radi ('pon', 'uto'…) — prazno = svi dani salona.
     */
    tim: [
        {
            id: 'jelena', ime: 'Jelena Marković', slika: '/slike/tim-1.webp', instagram: '',
            uloga: { sr: 'Osnivač · koloristkinja', en: 'Founder · colourist', ru: 'Основатель · колорист' },
            opis: { sr: 'Petnaest godina uz boju — balayage i prirodni plavi tonovi su joj potpis.', en: 'Fifteen years in colour — balayage and natural blondes are her signature.', ru: 'Пятнадцать лет в окрашивании — балаяж и натуральный блонд её визитная карточка.' },
            usluge: ['zensko', 'boja', 'nega'], radniDani: [],
        },
        {
            id: 'ana', ime: 'Ana Ilić', slika: '/slike/tim-2.webp', instagram: '',
            uloga: { sr: 'Frizerka · styling', en: 'Stylist', ru: 'Стилист' },
            opis: { sr: 'Šišanja koja rastu lepo i svečane frizure koje traju celu noć.', en: 'Cuts that grow out beautifully and occasion styles that last all night.', ru: 'Стрижки, которые красиво отрастают, и причёски, которые держатся всю ночь.' },
            usluge: ['zensko', 'nega', 'deca'], radniDani: ['uto', 'sre', 'cet', 'pet', 'sub'],
        },
        {
            id: 'marko', ime: 'Marko Stojanović', slika: '/slike/tim-3.webp', instagram: '',
            uloga: { sr: 'Berberin', en: 'Barber', ru: 'Барбер' },
            opis: { sr: 'Fade, klasični rezovi i brijanje britvom — bez žurbe, sa pažnjom.', en: 'Fades, classic cuts and razor shaves — unhurried and precise.', ru: 'Фейды, классика и бритьё опасной бритвой — без спешки и аккуратно.' },
            usluge: ['berbernica', 'deca', 'maska'], radniDani: [],
        },
        {
            id: 'nikola', ime: 'Nikola Đorđević', slika: '/slike/tim-4.webp', instagram: '',
            uloga: { sr: 'Berberin', en: 'Barber', ru: 'Барбер' },
            opis: { sr: 'Moderni muški rezovi i oblikovanje brade.', en: 'Modern men’s cuts and beard shaping.', ru: 'Современные мужские стрижки и оформление бороды.' },
            usluge: ['berbernica'], radniDani: ['pon', 'sre', 'pet', 'sub'],
        },
    ],


    // ANALITIKA — učitava se tek kad posetilac prihvati kolačiće. Prazno = nema.
    analitika: {
        ga4: '', // npr. 'G-XXXXXXXXXX'
        metaPixel: '', // npr. '1234567890'
    },


    seo: {
        // Slika za deljenje linka (1200×630) u public/.
        slikaZaDeljenje: '/og-slika.jpg',
        /*
         * Naslov i opis po stranici, po želji po jeziku; prazno = podrazumevani
         * tekst iz src/i18n. Ključevi: pocetna, cenovnik, tim, galerija, oNama,
         * zakazivanje, kontakt, pitanja.
         *   cenovnik: { naslov: { sr: '…', en: '…' }, opis: '…' }
         */
        stranice: {},
    },
};
