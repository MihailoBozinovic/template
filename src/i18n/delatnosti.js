/*
 * REČI PO DELATNOSTI
 *
 * Tekstovi interfejsa (sr.js, en.js, ru.js) su pisani za frizerski salon:
 * „Izaberite frizera”, „Ljudi iza makaza”, „šišanje, farbanje” u SEO opisu.
 * Na sajtu teretane ili joga studija to bi izgledalo kao greška, pa svaka
 * delatnost ovde kaže kako se zove osoba koja radi i mesto, a `recnikZa`
 * od toga gradi zamene za te tekstove.
 *
 * Frizer i berbernica nemaju unos — za njih važe tekstovi kakvi jesu.
 * Predložak (src/config/delatnosti/<id>.js) može da doda i svoje izmene kroz
 * `tekstovi: { sr: {…}, en: {…} }` — one idu poslednje i pobeđuju.
 */
import { recnik } from './index.js';

/*
 * osoba: kako se zove (nominativ), koga birate (akuzativ), više njih.
 * mesto: „Studio potvrđuje termin”. usluge: kratko za SEO opis cenovnika.
 */
const RECI = {
    nokti: {
        sr: { osoba: 'Manikirka', koga: 'manikirku', vise: 'manikirke', mesto: 'Studio', usluge: 'manikir, pedikir, gel lak i nadogradnja', radovi: 'manikira i nail arta', napomena: 'Npr. oblik i dužina noktiju, boja, alergije…' },
        en: { osoba: 'Nail artist', koga: 'nail artist', vise: 'nail artists', mesto: 'The studio', usluge: 'manicure, pedicure, gel polish and extensions', radovi: 'manicures and nail art', napomena: 'E.g. nail shape and length, colour, allergies…' },
        ru: { osoba: 'Мастер', koga: 'мастера', vise: 'мастеров', mesto: 'Студия', usluge: 'маникюр, педикюр, гель-лак и наращивание', radovi: 'маникюра и нейл-арта', napomena: 'Например, форма и длина ногтей, цвет, аллергии…' },
    },
    kozmetika: {
        sr: { osoba: 'Kozmetičarka', koga: 'kozmetičarku', vise: 'kozmetičarke', mesto: 'Salon', usluge: 'tretmani lica, depilacija, obrve i trepavice', radovi: 'tretmana lica, obrva i trepavica', napomena: 'Npr. tip kože, osetljivost, alergije…' },
        en: { osoba: 'Beautician', koga: 'beautician', vise: 'beauticians', mesto: 'The salon', usluge: 'facials, waxing, brows and lashes', radovi: 'facials, brows and lashes', napomena: 'E.g. skin type, sensitivity, allergies…' },
        ru: { osoba: 'Косметолог', koga: 'косметолога', vise: 'косметологов', mesto: 'Салон', usluge: 'уход за лицом, депиляция, брови и ресницы', radovi: 'ухода за лицом, бровей и ресниц', napomena: 'Например, тип кожи, чувствительность, аллергии…' },
    },
    lepota: {
        sr: { osoba: 'Stručnjak', koga: 'stručnjaka', vise: 'stručnjake', mesto: 'Salon', usluge: 'kosa, nega lica, nokti i šminka', radovi: 'frizura, nege i noktiju', napomena: 'Npr. želja, dužina kose, alergije…' },
        en: { osoba: 'Specialist', koga: 'specialist', vise: 'specialists', mesto: 'The salon', usluge: 'hair, skin care, nails and make-up', radovi: 'hair, skin and nail work', napomena: 'E.g. what you would like, hair length, allergies…' },
        ru: { osoba: 'Мастер', koga: 'мастера', vise: 'мастеров', mesto: 'Салон', usluge: 'волосы, уход за лицом, ногти и макияж', radovi: 'причёсок, ухода и ногтей', napomena: 'Например, пожелания, длина волос, аллергии…' },
    },
    pilates: {
        sr: { osoba: 'Instruktor', koga: 'instruktora', vise: 'instruktore', mesto: 'Studio', usluge: 'pilates na reformeru i prostirci, individualni i grupni časovi', radovi: 'iz studija i sa časova', napomena: 'Npr. povrede, bol u leđima, trudnoća…' },
        en: { osoba: 'Instructor', koga: 'instructor', vise: 'instructors', mesto: 'The studio', usluge: 'reformer and mat pilates, private and group classes', radovi: 'from the studio and our classes', napomena: 'E.g. injuries, back pain, pregnancy…' },
        ru: { osoba: 'Инструктор', koga: 'инструктора', vise: 'инструкторов', mesto: 'Студия', usluge: 'пилатес на реформере и на коврике, индивидуальные и групповые занятия', radovi: 'из студии и с занятий', napomena: 'Например, травмы, боль в спине, беременность…' },
    },
    fitness: {
        sr: { osoba: 'Trener', koga: 'trenera', vise: 'trenere', mesto: 'Studio', usluge: 'personalni trening, grupni časovi i planovi ishrane', radovi: 'sa treninga i iz studija', napomena: 'Npr. cilj, povrede, iskustvo sa treningom…' },
        en: { osoba: 'Trainer', koga: 'trainer', vise: 'trainers', mesto: 'The studio', usluge: 'personal training, group classes and nutrition plans', radovi: 'from our sessions and the studio', napomena: 'E.g. your goal, injuries, training experience…' },
        ru: { osoba: 'Тренер', koga: 'тренера', vise: 'тренеров', mesto: 'Студия', usluge: 'персональные тренировки, групповые занятия и планы питания', radovi: 'с тренировок и из студии', napomena: 'Например, цель, травмы, опыт тренировок…' },
    },
    joga: {
        sr: { osoba: 'Instruktor', koga: 'instruktora', vise: 'instruktore', mesto: 'Studio', usluge: 'grupni časovi joge, privatni časovi i meditacija', radovi: 'sa časova i iz studija', napomena: 'Npr. povrede, trudnoća, iskustvo sa jogom…' },
        en: { osoba: 'Teacher', koga: 'teacher', vise: 'teachers', mesto: 'The studio', usluge: 'group yoga classes, private sessions and meditation', radovi: 'from our classes and the studio', napomena: 'E.g. injuries, pregnancy, yoga experience…' },
        ru: { osoba: 'Инструктор', koga: 'инструктора', vise: 'инструкторов', mesto: 'Студия', usluge: 'групповая йога, частные занятия и медитация', radovi: 'с занятий и из студии', napomena: 'Например, травмы, беременность, опыт в йоге…' },
    },
    masaza: {
        sr: { osoba: 'Terapeut', koga: 'terapeuta', vise: 'terapeute', mesto: 'Spa', usluge: 'masaže, wellness rituali i tretmani za dvoje', radovi: 'iz spa centra', napomena: 'Npr. jačina pritiska, bolna mesta, trudnoća…' },
        en: { osoba: 'Therapist', koga: 'therapist', vise: 'therapists', mesto: 'The spa', usluge: 'massages, wellness rituals and treatments for two', radovi: 'from the spa', napomena: 'E.g. pressure, sore spots, pregnancy…' },
        ru: { osoba: 'Массажист', koga: 'массажиста', vise: 'массажистов', mesto: 'Спа', usluge: 'массаж, wellness-ритуалы и процедуры для двоих', radovi: 'из спа', napomena: 'Например, сила давления, болевые зоны, беременность…' },
    },
    fizioterapija: {
        sr: { osoba: 'Fizioterapeut', koga: 'fizioterapeuta', vise: 'fizioterapeute', mesto: 'Kabinet', usluge: 'procena, manuelna terapija, kineziterapija i rehabilitacija', radovi: 'iz kabineta i sa terapija', napomena: 'Npr. šta vas boli, od kada, prethodne povrede…' },
        en: { osoba: 'Physiotherapist', koga: 'physiotherapist', vise: 'physiotherapists', mesto: 'The practice', usluge: 'assessment, manual therapy, exercise therapy and rehabilitation', radovi: 'from the practice and our sessions', napomena: 'E.g. what hurts, since when, previous injuries…' },
        ru: { osoba: 'Физиотерапевт', koga: 'физиотерапевта', vise: 'физиотерапевтов', mesto: 'Кабинет', usluge: 'диагностика, мануальная терапия, ЛФК и реабилитация', radovi: 'из кабинета и с занятий', napomena: 'Например, что болит, как давно, прежние травмы…' },
    },
};
// Auto-usluge: majstor i servis.
const AUTO = {
    sr: { osoba: 'Majstor', koga: 'majstora', vise: 'majstore', mesto: 'Servis', usluge: 'usluge za vaše vozilo', radovi: 'iz radionice', napomena: 'Npr. marka i model vozila, šta primećujete…' },
    en: { osoba: 'Technician', koga: 'technician', vise: 'technicians', mesto: 'The workshop', usluge: 'services for your vehicle', radovi: 'from the workshop', napomena: 'E.g. make and model, what you have noticed…' },
    ru: { osoba: 'Мастер', koga: 'мастера', vise: 'мастеров', mesto: 'Сервис', usluge: 'услуги для вашего автомобиля', radovi: 'из мастерской', napomena: 'Например, марка и модель, что вы заметили…' },
};
for (const id of ['perionica', 'detailing', 'tehnicki', 'vulkanizer', 'autoServis', 'servis']) RECI[id] = AUTO;

const ZAMENE = {
    sr: (r) => ({
        pocetna: {
            uslugeUvod: 'Sve usluge sa trajanjem i cenom — pogledajte kompletan cenovnik.',
            timNaslov: 'Ljudi koji vas čekaju',
            koraci: [
                { naslov: 'Izaberite uslugu', tekst: 'Jednu ili više — vidite trajanje i cenu odmah.' },
                { naslov: `${r.osoba} i termin`, tekst: `Izaberite ${r.koga} ili prepustite nama, pa slobodan termin.` },
                { naslov: 'Potvrda porukom', tekst: `${r.mesto} potvrđuje termin porukom, obično u roku od sat vremena.` },
            ],
        },
        galerija: { uvod: `Fotografije ${r.radovi}.` },
        zakazivanje: {
            uvod: `Izaberite uslugu, ${r.koga} i vreme. ${r.mesto} potvrđuje termin porukom.`,
            napomena: `Napomena za ${r.koga}`,
            koraci: { stilista: r.osoba },
            napomenaPlaceholder: r.napomena,
            poruka: { stilista: r.osoba },
        },
        seo: {
            cenovnikOpis: (s) => `Cenovnik — ${s.naziv}: ${r.usluge}. Zakažite online.`,
            timOpis: (s) => `Upoznajte tim — ${s.naziv} — i zakažite kod svog ${r.koga}.`,
            galerijaOpis: (s) => `Fotografije ${r.radovi} — ${s.naziv}, ${s.grad}.`,
            zakazivanjeOpis: (s) => `Online zakazivanje — ${s.naziv}: izaberite uslugu, ${r.koga} i termin za par minuta.`,
        },
    }),
    en: (r) => ({
        pocetna: {
            uslugeUvod: 'Every service with its duration and price — see the full price list.',
            timNaslov: 'The people you will meet',
            koraci: [
                { naslov: 'Choose a service', tekst: 'One or more — you see the duration and price right away.' },
                { naslov: `${r.osoba} and time`, tekst: `Pick your ${r.koga} or leave it to us, then a free slot.` },
                { naslov: 'Confirmed by message', tekst: `${r.mesto} confirms by message, usually within the hour.` },
            ],
        },
        galerija: { uvod: `Photos ${r.radovi}.` },
        zakazivanje: {
            uvod: `Choose a service, ${r.koga} and time. ${r.mesto} confirms by message.`,
            napomena: `Note for the ${r.koga}`,
            koraci: { stilista: r.osoba },
            napomenaPlaceholder: r.napomena,
            poruka: { stilista: r.osoba },
        },
        seo: {
            cenovnikOpis: (s) => `${s.naziv} prices: ${r.usluge}. Book online.`,
            timOpis: (s) => `Meet the team at ${s.naziv} and book with your favourite ${r.koga}.`,
            galerijaOpis: (s) => `Photos ${r.radovi} — ${s.naziv}, ${s.grad}.`,
            zakazivanjeOpis: (s) => `Book at ${s.naziv} online: choose a service, ${r.koga} and time in a couple of minutes.`,
        },
    }),
    ru: (r) => ({
        pocetna: {
            uslugeUvod: 'Все услуги с длительностью и ценой — смотрите полный прайс-лист.',
            timNaslov: 'Люди, которые вас ждут',
            koraci: [
                { naslov: 'Выберите услугу', tekst: 'Одну или несколько — длительность и цена видны сразу.' },
                { naslov: `${r.osoba} и время`, tekst: `Выберите ${r.koga} или доверьтесь нам, затем свободное время.` },
                { naslov: 'Подтверждение сообщением', tekst: `${r.mesto} подтверждает запись сообщением, обычно в течение часа.` },
            ],
        },
        galerija: { uvod: `Фотографии ${r.radovi}.` },
        zakazivanje: {
            uvod: `Выберите услугу, ${r.koga} и время. ${r.mesto} подтвердит запись сообщением.`,
            napomena: `Комментарий для ${r.koga}`,
            koraci: { stilista: r.osoba },
            napomenaPlaceholder: r.napomena,
            poruka: { stilista: r.osoba },
        },
        seo: {
            cenovnikOpis: (s) => `Прайс-лист ${s.naziv}: ${r.usluge}. Онлайн-запись.`,
            timOpis: (s) => `Познакомьтесь с командой ${s.naziv} и запишитесь к своему ${r.koga.replace(/а$/, 'у')}.`,
            galerijaOpis: (s) => `Фотографии ${r.radovi} — ${s.naziv}, ${s.grad}.`,
            zakazivanjeOpis: (s) => `Онлайн-запись в ${s.naziv}: услуга, ${r.osoba.toLowerCase()} и время за пару минут.`,
        },
    }),
};

const jeObjekat = (v) => v && typeof v === 'object' && !Array.isArray(v);
const spoji = (osnova, izmene) => {
    if (!jeObjekat(izmene)) return osnova;
    const rez = { ...osnova };
    for (const [k, v] of Object.entries(izmene)) rez[k] = jeObjekat(v) && jeObjekat(osnova?.[k]) ? spoji(osnova[k], v) : v;
    return rez;
};

const keš = new Map();

/** Rečnik za jezik i delatnost salona: osnovni tekstovi + reči delatnosti + `tekstovi` iz predloška. */
export const recnikZa = (jezik, salon) => {
    const id = salon?.delatnost;
    const kljuc = `${jezik}|${id}|${salon?.tekstovi ? 't' : ''}`;
    if (!salon?.tekstovi && keš.has(kljuc)) return keš.get(kljuc);
    let t = recnik(jezik);
    const reci = RECI[id]?.[jezik] ?? RECI[id]?.sr;
    if (reci && ZAMENE[jezik]) t = spoji(t, ZAMENE[jezik](reci));
    if (salon?.tekstovi?.[jezik]) t = spoji(t, salon.tekstovi[jezik]);
    if (!salon?.tekstovi) keš.set(kljuc, t);
    return t;
};
