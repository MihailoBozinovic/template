/*
 * DOVLAČENJE FOTOGRAFIJA — `npm run dovuci`
 *
 * Dopunjuje `slike-izvor/` fotografijama koje predlošci traže a kojih još
 * nema. Posle ovoga ide `npm run slike` (obrada u WebP varijante).
 *
 * Izvor je Wikimedia Commons, i to SAMO licence koje ne traže potpis —
 * CC0 i javno vlasništvo. CC BY i CC BY-SA su namerno izostavljeni: potpis
 * ispod fotografije u salonu izgleda kao greška, a bez potpisa bi bio
 * prekršaj. Commons servira fajlove sa svog hosta, pa URL-ovi ne 404-uju
 * kao kod nekih drugih agregatora.
 *
 * ŠTA SKRIPTA NE RADI: ne dira ništa osim `slike-izvor/`. Ne obrađuje, ne
 * menja predloške, ne komituje. Fotografija stigla odavde nije pregledana —
 * Commons pod upitom „manicure” ili „physiotherapy” ima i medicinske i
 * anatomske snimke. Zato je obavezan pogled pre nego što uđe u sajt.
 *
 * RATE LIMIT: Commons vrati 429 kad se kuca bez pauze, i tada ume da ostane
 * zatvoren satima. Skripta zato čeka između preuzimanja, a kad limit ne
 * popusti posle tri pokušaja — PREKIDA ceo posao i izlazi sa kodom 75
 * (EX_TEMPFAIL) umesto da nastavi da udara u zid. Ono što je skinula pre
 * toga ostaje; sledeće pokretanje nastavlja odatle jer preskače imena koja
 * već postoje. Pokretanje je, dakle, bezbedno ponavljati koliko god puta.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const koren = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IZVOR = path.join(koren, 'slike-izvor');
const POREKLO = path.join(IZVOR, 'poreklo.json');

/* Commonsova UA politika traži da se klijent predstavi. Ime projekta je
 * dovoljno — kontakt podatke ne šaljemo nepozvano. */
const UA = 'nomi-template-slike/1.0';

const PAUZA_MS = 8000;      // između dva preuzimanja
const CEKANJA = [30, 90, 240]; // sekunde, kad stigne 429
const MIN_SIRINA = 1200;
const MIN_BAJTOVA = 15000;

/* Licence bez obaveze potpisa. */
const BEZ_POTPISA = /^(cc0|public domain|pd[- ]|no restrictions)/i;

/* Naslovi koje ne želimo ni da pogledamo. Prva grupa je medicinska i
 * anatomska — Commons pod „manicure”, „massage” i „physiotherapy” vraća i
 * kliničke snimke. Druga je arhivska i institucionalna: ratni i logorski
 * fondovi, vojne i vladine zbirke. Lista je rasla iz onoga što je stvarno
 * stiglo, pa su neki unosi neočekivani — „vulva” je tu zato što je upit
 * „hand massage” vratio baš to. */
const NE = new RegExp([
    'surg|lesion|fungus|onycho|wound|injur|disease|cadaver|autops|anatom|dissect',
    'tumor|ulcer|infect|amputat|deform|patholog|x-ray|radiograph|corpse|biopsy',
    'vulva|genital|breast|nude|naked|erotic|penis|nipple',
    'polio|patient|hospital|clinic|ward|rehabilitat|disabilit|prosthe',
    'wartime|war |ww2|wwii|army|navy|marine|usmc|soldier|military|troop',
    'internment|relocation center|camp |prison|refugee|orphan',
    'archive|archiv|historic|vintage|museum|bundesarchiv|nara |library of congress',
].join('|'), 'i');

/* Najstarija godina snimanja koja prolazi. Razlog: fond Commonsa pod CC0 i
 * javnim vlasništvom je u velikoj meri arhivski - vladine i ratne zbirke,
 * novinske fotografije iz šezdesetih, medicinski udžbenici. Takva slika je
 * često lepa i skoro uvek pogrešna za salon koji tvrdi da radi od 2014.
 * Jedno pravilo o godini odbacuje više promašaja nego cela lista iznad. */
const NAJSTARIJA = 2008;

/** Godina snimanja iz Commons metapodataka, ili null kad je nema. */
function godina(ii) {
    for (const polje of ['DateTimeOriginal', 'DateTime']) {
        const v = ii.extmetadata?.[polje]?.value;
        if (!v) continue;
        const m = String(v).match(/\b(1[89]\d{2}|20[0-3]\d)\b/);
        if (m) return Number(m[1]);
    }
    return null;
}

/* ŠTA FALI. Upiti su poređani od najtačnijeg ka širem — uzima se prvi koji
 * da upotrebljivu fotografiju.
 *
 * Za fitnes, jogu, masažu i fizioterapiju je prvi upit `intitle:"…"` — tačan
 * naslov fotografije koja je unapred pregledana na Commonsu. Razlog: CC0 fond
 * je pod opštim upitima pun vojnih, muzejskih i (pod „massage”, „ball”)
 * eksplicitnih snimaka, a skripta uzima prvi nalaz koji prođe filter — ne
 * najrelevantniji. Opšti upit posle njega je samo rezerva, i ono što stigne
 * preko njega TREBA pogledati. `haswbstatement:P275=Q6938433` = CC0 u
 * strukturiranim podacima Commonsa. */
const T = (naslov) => `intitle:"${naslov}"`;
const CC0 = 'haswbstatement:P275=Q6938433';
const ZELJE = [
    // fitnes
    { ime: 'fitness-hero-1',        upiti: [T('Fitman'), `gym ${CC0}`] },
    { ime: 'fitness-hero-2',        upiti: [T('Strength training (Unsplash)'), 'gym unsplash'] },
    { ime: 'fitness-hero-3',        upiti: [T('Woman-g7bcff0094 1920'), 'workout unsplash'] },
    { ime: 'fitness-o-nama',        upiti: [T('Fitness Center Equipment'), `fitness ${CC0}`] },
    { ime: 'fitness-galerija-01',   upiti: [T('Les altères'), `dumbbell ${CC0}`] },
    { ime: 'fitness-galerija-02',   upiti: [T('Ballistic training medicine ball throw'), 'medicine ball'] },
    { ime: 'fitness-galerija-03',   upiti: [T('Weight benches'), `barbell ${CC0}`] },
    { ime: 'fitness-galerija-04',   upiti: [T('Colorful barbells on a shelf'), `weights ${CC0}`] },
    { ime: 'fitness-galerija-05',   upiti: [T('Dubai workout (Unsplash)'), 'training unsplash'] },
    { ime: 'fitness-galerija-06',   upiti: [T('Confident Boxer (Unsplash)'), `boxing gloves ${CC0}`] },
    { ime: 'fitness-kat-1',         upiti: [T('Kurzhanteln 2 x 15 kg 2v2'), `dumbbell ${CC0}`] },
    { ime: 'fitness-kat-2',         upiti: [T('Female Athlete'), 'athlete unsplash'] },
    { ime: 'fitness-kat-3',         upiti: [T('Medicine balls-1038438'), 'pixabay fitness'] },
    { ime: 'fitness-tim-1',         upiti: [T('World Gym workout (Unsplash)')] },
    { ime: 'fitness-tim-2',         upiti: [T('Gym Life (Unsplash)')] },
    { ime: 'fitness-tim-3',         upiti: [T('The Ultimate Athlete (Unsplash)')] },
    // joga
    { ime: 'joga-hero-1',           upiti: [T('Yoga by the sea (Unsplash)'), 'yoga unsplash'] },
    { ime: 'joga-hero-2',           upiti: [T('Yoga Uyuni Salt Flat (Unsplash)'), 'yoga unsplash'] },
    { ime: 'joga-hero-3',           upiti: [T('Oceanside yoga (Unsplash)'), 'yoga unsplash'] },
    { ime: 'joga-o-nama',           upiti: [T('POP House Meditaiton Center Thailand'), 'meditation unsplash'] },
    { ime: 'joga-galerija-01',      upiti: [T('Pool meditation (Unsplash)'), 'meditation unsplash'] },
    { ime: 'joga-galerija-02',      upiti: [T('Yoga CDMX DSC0821'), `yoga ${CC0}`] },
    { ime: 'joga-galerija-03',      upiti: [T('Hatha Yoga, Halasana, Zhengzhou'), `yoga ${CC0}`] },
    { ime: 'joga-galerija-04',      upiti: [T('Yoga-2176668 1920'), 'yoga pixabay'] },
    { ime: 'joga-galerija-05',      upiti: [T('Halasana advanced variation Yoga Plough Pose'), 'asana yoga pose'] },
    { ime: 'joga-galerija-06',      upiti: [T('Yoga sunrise. (Unsplash)'), 'meditation unsplash'] },
    { ime: 'joga-kat-1',            upiti: [T('Patrick Hendry - Yoga Fog (Unsplash)'), 'yoga unsplash'] },
    { ime: 'joga-kat-2',            upiti: [T('Woman yoga pose sunrise (Unsplash)'), 'yoga unsplash'] },
    { ime: 'joga-kat-3',            upiti: [T('Relaxation and Yoga space at Kivunim'), 'yoga studio'] },
    { ime: 'joga-tim-1',            upiti: [T('Closed eye smile (Unsplash)')] },
    { ime: 'joga-tim-2',            upiti: [T('Smiling in a cornfield (Unsplash)')] },
    { ime: 'joga-tim-3',            upiti: [T('Brunette woman portrait (Unsplash)')] },
    // masaža
    { ime: 'masaza-hero-1',         upiti: [T('MASAJE FACIAL')] },
    { ime: 'masaza-hero-2',         upiti: [T('Shiatsu')] },
    { ime: 'masaza-hero-3',         upiti: [T('Towel Hotel (249194351)')] },
    { ime: 'masaza-o-nama',         upiti: [T('Fjällastugan sauna with heater'), `sauna ${CC0}`] },
    { ime: 'masaza-galerija-01',    upiti: [T('Scented candle candlelight'), 'candles unsplash'] },
    { ime: 'masaza-galerija-02',    upiti: [T('Inner Flame (Unsplash)'), 'aromatherapy'] },
    { ime: 'masaza-galerija-03',    upiti: [T('Mixed stones (Unsplash)'), 'stones unsplash'] },
    { ime: 'masaza-galerija-04',    upiti: [T('Reed diffuser'), 'aromatherapy'] },
    { ime: 'masaza-galerija-05',    upiti: [T('Heat Storage Sauna Stove'), `sauna ${CC0}`] },
    { ime: 'masaza-galerija-06',    upiti: [T('Sweet scent of lavender (Unsplash)'), 'lavender unsplash'] },
    { ime: 'masaza-kat-1',          upiti: [T('Stone in hand (Unsplash)'), 'stones unsplash'] },
    { ime: 'masaza-kat-2',          upiti: [T('Herbal tea for relaxation')] },
    { ime: 'masaza-kat-3',          upiti: [T('Candle in candle holder (Unsplash)'), 'candles unsplash'] },
    { ime: 'masaza-tim-1',          upiti: [T('Smiling woman pink shirt')] },
    { ime: 'masaza-tim-2',          upiti: [T('Confident Eye Contact (Unsplash)')] },
    { ime: 'masaza-tim-3',          upiti: [T('Man with crossed arms (Unsplash)')] },
    // fizioterapija
    { ime: 'fizioterapija-hero-1',      upiti: [`${T('Kinesio taping')} -neck`] },
    { ime: 'fizioterapija-hero-2',      upiti: [T('Stretching before a run (Unsplash)'), 'stretching unsplash'] },
    { ime: 'fizioterapija-hero-3',      upiti: [T('Dumbell aerobics')] },
    { ime: 'fizioterapija-o-nama',      upiti: [T('Physical Therapy Teaching Lab at CU Anschutz')] },
    { ime: 'fizioterapija-galerija-01', upiti: [T('Kinesio taping on neck')] },
    { ime: 'fizioterapija-galerija-02', upiti: [T('Half ab ball or BOSU Ball')] },
    { ime: 'fizioterapija-galerija-03', upiti: [T('Stretching yoga exercise')] },
    { ime: 'fizioterapija-galerija-04', upiti: [T('Maintaining a healthy lifestyle')] },
    { ime: 'fizioterapija-galerija-05', upiti: [T('Exercise equipment (rubber ball, light-weight dumbbells, jump rope)')] },
    { ime: 'fizioterapija-galerija-06', upiti: [T('Woman with kettlebell')] },
    { ime: 'fizioterapija-kat-1',       upiti: [T('Pair of 8kg dumbbells (Unsplash)')] },
    { ime: 'fizioterapija-kat-2',       upiti: [T('Slam ball with black rubber exterior')] },
    { ime: 'fizioterapija-kat-3',       upiti: [T('Indoor physical exercise')] },
    { ime: 'fizioterapija-tim-1',       upiti: [T('Gray-haired man portrait (Unsplash)')] },
    { ime: 'fizioterapija-tim-2',       upiti: [T('Seated woman with blonde hair-3177506')] },
    { ime: 'fizioterapija-tim-3',       upiti: [T('Always smile (Unsplash)')] },
    // pilates tim
    { ime: 'pilates-tim-1',         upiti: [T('Smiling Over Her Shoulder (Unsplash)')] },
    { ime: 'pilates-tim-2',         upiti: [T('Man vanguard glasses outdoors (Unsplash)')] },
    { ime: 'pilates-tim-3',         upiti: [T('Woman in hat smiling on couch (Unsplash)')] },
];

const spavaj = (ms) => new Promise((r) => setTimeout(r, ms));

async function trazi(upit) {
    const q = new URLSearchParams({
        action: 'query', format: 'json', generator: 'search',
        gsrsearch: `filetype:bitmap ${upit}`, gsrnamespace: '6', gsrlimit: '40',
        prop: 'imageinfo', iiprop: 'url|extmetadata|size', iiurlwidth: '2000',
    });
    const o = await fetch(`https://commons.wikimedia.org/w/api.php?${q}`, { headers: { 'User-Agent': UA } });
    if (o.status === 429) return { limit: true, nalazi: [] };
    if (!o.ok) throw new Error(`pretraga HTTP ${o.status}`);
    const d = await o.json();
    const nalazi = [];
    for (const p of Object.values(d?.query?.pages ?? {})) {
        const ii = p.imageinfo?.[0];
        if (!ii) continue;
        const licenca = (ii.extmetadata?.LicenseShortName?.value ?? '').trim();
        if (!BEZ_POTPISA.test(licenca)) continue;
        const naslov = p.title.replace(/^File:/, '');
        if (NE.test(naslov)) continue;
        if ((ii.width ?? 0) < MIN_SIRINA) continue;
        const g = godina(ii);
        // Bez datuma se ne uzima: nedatirana fotografija u javnom vlasništvu je
        // po pravilu skenirana arhiva, a ne nečiji nedavni snimak.
        if (g === null || g < NAJSTARIJA) continue;
        const url = (ii.thumburl || ii.url || '').split('?')[0]
            .replace('https://thumb.wikimedia.org/', 'https://upload.wikimedia.org/');
        if (url) nalazi.push({ url, licenca, naslov, w: ii.width, h: ii.height, g });
    }
    return { limit: false, nalazi };
}

/** Vraća broj bajtova, ili baca. `{ limit: true }` se baca kao poseban znak. */
async function skini(url, put) {
    for (let i = 0; ; i++) {
        const o = await fetch(url, { headers: { 'User-Agent': UA } });
        if (o.status === 429) {
            if (i >= CEKANJA.length) { const e = new Error('429'); e.limit = true; throw e; }
            console.log(`  … 429, čekam ${CEKANJA[i]}s`);
            await spavaj(CEKANJA[i] * 1000);
            continue;
        }
        if (!o.ok) throw new Error(`HTTP ${o.status}`);
        const bajtovi = Buffer.from(await o.arrayBuffer());
        if (bajtovi.length < MIN_BAJTOVA) throw new Error(`premalo bajtova: ${bajtovi.length}`);
        // Piše se u .tmp pa se preimenuje — prekinuto pokretanje ne ostavlja
        // pola fajla koje bi `npm run slike` posle pokušao da obradi.
        fs.writeFileSync(`${put}.tmp`, bajtovi);
        fs.renameSync(`${put}.tmp`, put);
        return bajtovi.length;
    }
}

fs.mkdirSync(IZVOR, { recursive: true });
const poreklo = fs.existsSync(POREKLO) ? JSON.parse(fs.readFileSync(POREKLO, 'utf8')) : {};
const vecIma = (ime) => ['jpg', 'jpeg', 'png', 'webp'].some((e) => fs.existsSync(path.join(IZVOR, `${ime}.${e}`)));
const zauzeti = new Set(Object.values(poreklo).map((p) => p.url));

let skinuto = 0;
const ostalo = [];
let udarioLimit = false;

posao:
for (const { ime, upiti } of ZELJE) {
    if (vecIma(ime)) { console.log(`· ${ime.padEnd(24)} već postoji`); continue; }
    for (const upit of upiti) {
        let r;
        try { r = await trazi(upit); }
        catch (e) { console.log(`✗ ${ime.padEnd(24)} pretraga „${upit}”: ${e.message}`); continue; }
        if (r.limit) { udarioLimit = true; break posao; }
        let uspeh = false;
        for (const n of r.nalazi) {
            if (zauzeti.has(n.url)) continue;
            try {
                const bajtova = await skini(n.url, path.join(IZVOR, `${ime}.jpg`));
                zauzeti.add(n.url);
                poreklo[ime] = { url: n.url, licenca: n.licenca, naslov: n.naslov, godina: n.g, izvor: 'Wikimedia Commons', upit };
                fs.writeFileSync(POREKLO, `${JSON.stringify(poreklo, null, 2)}\n`);
                skinuto++; uspeh = true;
                console.log(`✓ ${ime.padEnd(24)} ${n.licenca.padEnd(14)} ${`${n.w}x${n.h}`.padEnd(11)} ${Math.round(bajtova / 1024)}KB  ${String(n.g).padEnd(5)} ${n.naslov.slice(0, 34)}`);
            } catch (e) {
                if (e.limit) { udarioLimit = true; break posao; }
                console.log(`  … ${String(e.message).slice(0, 50)}`);
                continue;
            }
            await spavaj(PAUZA_MS);
            break;
        }
        if (uspeh) break;
    }
    if (!vecIma(ime)) ostalo.push(ime);
}

for (const { ime } of ZELJE) if (!vecIma(ime) && !ostalo.includes(ime)) ostalo.push(ime);

console.log(`\nREZULTAT skinuto=${skinuto} ostalo=${ostalo.length} limit=${udarioLimit ? 'da' : 'ne'}`);
if (ostalo.length) console.log(`FALI ${ostalo.join(' ')}`);
if (skinuto) console.log('\nSledeće: pogledaj nove fotografije u slike-izvor/, pa `npm run slike`.');
process.exit(udarioLimit && skinuto === 0 ? 75 : 0);
