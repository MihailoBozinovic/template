/*
 * DELATNOSTI — gotovi predlošci sadržaja po vrsti posla.
 *
 * Svaki predložak donosi usluge sa cenama, tekstove početne i „O nama”,
 * galeriju, pitanja i brendove. U src/config/salon.js se bira jednim redom
 * (`delatnost: 'frizer'`), a svako polje predloška može da se pregazi.
 *
 * `schema` je tip preduzeća za Google (schema.org). To nije kozmetika:
 * „barbershop u blizini” i „frizer u blizini” su različiti upiti i Google ih
 * razdvaja po ovom polju, pa berbernica koja se predstavi kao HairSalon gubi
 * pretragu po kojoj je traže.
 *
 * `sifraDelatnosti` je šifra iz APR-a; koristi se kad firma nema svoju
 * upisanu u salon.js.
 *
 * DODAVANJE NOVE DELATNOSTI
 *   1. napravi src/config/delatnosti/<ime>.js po uzoru na postojeće,
 *   2. dodaj ga ovde u DELATNOSTI,
 *   3. to je sve — birač, cenovnik, SEO i zakazivanje ga odmah vide.
 */
import frizer from './frizer.js';
import berbernica from './berbernica.js';
import kozmetika from './kozmetika.js';
import nokti from './nokti.js';
import lepota from './lepota.js';
import pilates from './pilates.js';
import perionica from './perionica.js';
import detailing from './detailing.js';
import tehnicki from './tehnicki.js';
import vulkanizer from './vulkanizer.js';
import autoServis from './servis.js';

export const DELATNOSTI = {
    frizer: {
        naziv: { sr: 'Frizerski salon', en: 'Hair salon', ru: 'Парикмахерская' },
        opis: {
            sr: 'Šišanje, boja, nega i styling — sa berbernicom ili bez nje',
            en: 'Cuts, colour, care and styling — with or without a barbershop',
            ru: 'Стрижки, окрашивание, уход и укладка',
        },
        schema: 'HairSalon',
        sifraDelatnosti: '9602',
        predlozak: frizer,
    },
    berbernica: {
        naziv: { sr: 'Berbernica', en: 'Barbershop', ru: 'Барбершоп' },
        opis: {
            sr: 'Muško šišanje, fade, brijanje britvom i nega brade',
            en: 'Men’s cuts, fades, razor shaves and beard care',
            ru: 'Мужские стрижки, фейды, бритьё и уход за бородой',
        },
        schema: 'BarberShop',
        sifraDelatnosti: '9602',
        predlozak: berbernica,
    },
    nokti: {
        naziv: { sr: 'Studio za nokte', en: 'Nail studio', ru: 'Ногтевая студия' },
        opis: {
            sr: 'Manikir, pedikir, nadogradnja i gel lak',
            en: 'Manicure, pedicure, extensions and gel polish',
            ru: 'Маникюр, педикюр, наращивание и гель-лак',
        },
        schema: 'NailSalon',
        sifraDelatnosti: '9602',
        predlozak: nokti,
    },
    kozmetika: {
        naziv: { sr: 'Kozmetički salon', en: 'Beauty studio', ru: 'Косметический салон' },
        opis: {
            sr: 'Tretmani lica, depilacija, obrve i trepavice',
            en: 'Facials, waxing, brows and lashes',
            ru: 'Уход за лицом, депиляция, брови и ресницы',
        },
        schema: 'BeautySalon',
        sifraDelatnosti: '9602',
        predlozak: kozmetika,
    },
    lepota: {
        naziv: { sr: 'Salon lepote', en: 'Beauty salon', ru: 'Салон красоты' },
        opis: {
            sr: 'Kosa, lice i nokti pod jednim krovom — sve u istom terminu',
            en: 'Hair, face and nails under one roof — all in one visit',
            ru: 'Волосы, лицо и ногти под одной крышей',
        },
        schema: 'BeautySalon',
        sifraDelatnosti: '9602',
        predlozak: lepota,
    },
    pilates: {
        /*
         * Pilates radi SAMO sa individualnim terminima i duetima. Grupni čas
         * sa kapacitetom i članarine ne postoje u sistemu — predložak ih zato
         * nigde ne pominje, a u prodaji se to kaže na prvom sastanku.
         */
        naziv: { sr: 'Pilates i joga studio', en: 'Pilates & yoga studio', ru: 'Студия пилатеса и йоги' },
        opis: {
            sr: 'Individualni časovi i dueti na spravama i prostirci',
            en: 'One-to-one and duet sessions, equipment and mat',
            ru: 'Индивидуальные и парные занятия',
        },
        schema: 'SportsActivityLocation',
        sifraDelatnosti: '9313',
        predlozak: pilates,
    },

    /*
     * AUTO-USLUGE
     *
     * Kod njih cena i trajanje zavise od veličine vozila, pa predlošci nose
     * `izborVozila` i cenu kao objekat ({ mali: 1300, suv: 1800 }). Sve ostalo
     * je isti sistem — radno mesto je boks umesto stolice.
     */
    perionica: {
        naziv: { sr: 'Perionica', en: 'Car wash', ru: 'Автомойка' },
        opis: {
            sr: 'Ručno pranje, enterijer i zaštita laka',
            en: 'Hand wash, interior and paint protection',
            ru: 'Ручная мойка, салон и защита лака',
        },
        schema: 'AutoWash',
        sifraDelatnosti: '4520',
        predlozak: perionica,
    },
    detailing: {
        naziv: { sr: 'Detailing studio', en: 'Detailing studio', ru: 'Детейлинг-студия' },
        opis: {
            sr: 'Korekcija laka, keramika, PPF folija',
            en: 'Paint correction, ceramic coating, PPF',
            ru: 'Полировка, керамика, плёнка PPF',
        },
        schema: 'AutoBodyShop',
        sifraDelatnosti: '4520',
        predlozak: detailing,
    },
    tehnicki: {
        naziv: { sr: 'Tehnički pregled', en: 'Vehicle inspection', ru: 'Техосмотр' },
        opis: {
            sr: 'Tehnički pregled i registracija vozila',
            en: 'Inspection and vehicle registration',
            ru: 'Техосмотр и регистрация',
        },
        schema: 'AutomotiveBusiness',
        sifraDelatnosti: '7120',
        predlozak: tehnicki,
    },
    vulkanizer: {
        naziv: { sr: 'Vulkanizer', en: 'Tyre shop', ru: 'Шиномонтаж' },
        opis: {
            sr: 'Gume, balansiranje, geometrija, hotel za gume',
            en: 'Tyres, balancing, alignment, tyre hotel',
            ru: 'Шины, балансировка, развал-схождение',
        },
        schema: 'TireShop',
        sifraDelatnosti: '4520',
        predlozak: vulkanizer,
    },
    autoServis: {
        naziv: { sr: 'Auto servis', en: 'Car service', ru: 'Автосервис' },
        opis: {
            sr: 'Održavanje, dijagnostika, kočnice, klima',
            en: 'Maintenance, diagnostics, brakes, air-con',
            ru: 'Обслуживание, диагностика, тормоза',
        },
        schema: 'AutoRepair',
        sifraDelatnosti: '4520',
        predlozak: autoServis,
    },
};

export const PODRAZUMEVANA_DELATNOST = 'frizer';
