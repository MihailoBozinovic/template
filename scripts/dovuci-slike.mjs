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

/* Naslovi fajlova koje ne želimo ni da pogledamo: Commons pod ovim upitima
 * vraća i medicinske, anatomske i hirurške snimke. */
const NE = /\b(surg|lesion|fungus|onycho|wound|injur|disease|cadaver|autops|anatom|dissect|tumor|ulcer|infect|amputat|deform|patholog|x-ray|radiograph|corpse|biopsy)/i;

/* ŠTA FALI. Upiti su poređani od najtačnijeg ka širem — uzima se prvi koji
 * da upotrebljivu fotografiju. */
const ZELJE = [
    { ime: 'nokti-hero-3',        upiti: ['manicurist at work', 'nail salon', 'manicure'] },
    { ime: 'nokti-o-nama',        upiti: ['nail salon interior', 'beauty salon interior', 'manicure table'] },
    { ime: 'kategorija-nega-nokti', upiti: ['hand massage', 'paraffin wax treatment', 'hand cream'] },
    { ime: 'lepota-hero-1',       upiti: ['beauty salon', 'hairdressing salon', 'hairdresser'] },
    { ime: 'lepota-o-nama',       upiti: ['hair salon interior', 'barbershop interior', 'salon chair'] },
    { ime: 'pilates-galerija-05', upiti: ['pilates', 'exercise mat', 'gymnastics stretching'] },
    { ime: 'pilates-galerija-06', upiti: ['yoga studio', 'yoga mat', 'woman exercising'] },
    { ime: 'kategorija-procena',  upiti: ['physiotherapy', 'physical therapy exercise', 'posture'] },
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
        const url = (ii.thumburl || ii.url || '').split('?')[0]
            .replace('https://thumb.wikimedia.org/', 'https://upload.wikimedia.org/');
        if (url) nalazi.push({ url, licenca, naslov, w: ii.width, h: ii.height });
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
                poreklo[ime] = { url: n.url, licenca: n.licenca, naslov: n.naslov, izvor: 'Wikimedia Commons', upit };
                fs.writeFileSync(POREKLO, `${JSON.stringify(poreklo, null, 2)}\n`);
                skinuto++; uspeh = true;
                console.log(`✓ ${ime.padEnd(24)} ${n.licenca.padEnd(14)} ${`${n.w}x${n.h}`.padEnd(11)} ${Math.round(bajtova / 1024)}KB  ${n.naslov.slice(0, 40)}`);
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
