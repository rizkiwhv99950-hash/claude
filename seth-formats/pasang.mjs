#!/usr/bin/env node
// Pasang format tambahan ke skill seth-scorer:   node pasang.mjs [folder-skill]
// Menyalin kit ke kits/formatos/<id>/, panduan ke guides/formatos/, gambar ke catalogo/img/, dan mendaftarkannya di catalogo/formatos.json.
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), SRC = path.join(HERE, 'src');
const SKILL = path.resolve(process.argv[2] || path.join(os.homedir(), '.claude/skills/seth-scorer'));
if (!fs.existsSync(path.join(SKILL, 'catalogo/formatos.json'))) { console.error('skill seth-scorer tidak ditemukan di ' + SKILL); process.exit(1); }
const LIST = fs.readdirSync(SRC).filter(n => n.endsWith('.json')).map(n => JSON.parse(fs.readFileSync(path.join(SRC, n), 'utf8'))).filter(f => fs.existsSync(path.join(SRC, f.id + '.js')) && fs.existsSync(path.join(SRC, f.id + '.prueba.js'))).sort((a, b) => a.urutan - b.urutan);
const catF = path.join(SKILL, 'catalogo/formatos.json'), cat = JSON.parse(fs.readFileSync(catF, 'utf8'));
const skillMdAwal = path.join(SKILL, 'SKILL.md');
const w = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
for (const f of LIST) {
  const kit = path.join(SKILL, 'kits/formatos', f.id), pr = path.join(kit, 'prueba');
  fs.mkdirSync(path.join(pr, 'scenes'), { recursive: true });
  for (const d of [kit, path.join(pr, 'scenes')]) { fs.copyFileSync(path.join(SRC, 'kt_base.js'), path.join(d, 'kt_base.js')); fs.copyFileSync(path.join(SRC, f.id + '.js'), path.join(d, f.id + '.js')); }
  fs.copyFileSync(path.join(SRC, f.id + '.prueba.js'), path.join(pr, 'scenes/prueba.js'));
  fs.copyFileSync(path.join(SKILL, 'engines/canvas2d/template/index.html'), path.join(pr, 'index.html'));
  const reel = Object.assign({ presenter: false, chrome: false, tail: 0.8 }, f.reel || {});
  w(path.join(pr, 'reel.json'), JSON.stringify(Object.assign({ style: 'canvas2d', name: 'prueba', language: 'id' }, reel), null, 1));
  w(path.join(pr, 'script.txt'), f.naskah + '\n');
  w(path.join(pr, 'timeline.js'), `// Format ${f.id}: kt_base.js (pemeran + alat), ${f.id}.js (kit), lalu adegan Anda.\nSCENE_FILES = ['scenes/kt_base.js', 'scenes/${f.id}.js', 'scenes/prueba.js'];\nTIMELINE = () => [['utama', 0]];\nPHRASES = null;\nREADOUT = null;\n`);
  w(path.join(kit, 'kit.json'), JSON.stringify({ format: f.id, engine: 'canvas2d', files: ['kt_base.js', f.id + '.js'], dirs: {}, template: 'prueba', remove: ['scenes/hook.js', 'scenes/middle.js'] }, null, 2));
  w(path.join(kit, 'LEEME.md'), `# ${f.nombre}\n\nA format for the \`canvas2d\` engine. ${f.look}\nEverything is drawn with code: no images, no outside fonts, no paid services, no fixed text in the kit.\n\n## Files\n- \`kt_base.js\` (\`KT\`): shared cast and drawing tools. People: \`KT.orang\` (thick stick-style human), \`KT.stik\` (line figure), \`KT.kepala\` (head only). Mascots: \`KT.hati\` (the impulsive Heart), \`KT.otak\` (the anxious Brain), \`KT.koin\` (the Coin, money itself). Tools: \`KT.txt\`, \`KT.para\`, \`KT.label\`, \`KT.balon\`, \`KT.stiker\`, \`KT.jalur\` (progressive line), \`KT.pop\`/\`KT.ease\`/\`KT.lin\` (timing 0→1), \`KT.T(word, fallback)\` (time of a spoken word), \`KT.aman\` (Instagram safe zone).\n- \`${f.id}.js\` (\`KT.${f.ns}\`): this format's world.\n- \`prueba/\`: a complete short project on another topic, with no voice. \`prueba.jpg\` is one of its frames.\n\n## API (\`KT.${f.ns}\`)\n${f.api.map(a => '- `' + a.split(' — ')[0] + '`' + (a.includes(' — ') ? ': ' + a.split(' — ')[1] : '')).join('\n')}\n\n## How to make another video\n1. \`node tools/reel.mjs new <project> --format ${f.id}\` copies this kit and the test scene into the project. Generate the voice.\n2. Rename \`scenes/prueba.js\` to your topic and rewrite it: keep \`SC.utama = { back(T, K, t) { ... } }\`. Everything is drawn in screen space (1080×1920) inside \`back\`.\n3. Cue every event on a spoken word: \`const T_X = KT.T('word', fallbackSeconds)\`. Never hard-code seconds once the voice exists.\n4. Captions are the engine's, themed by this format in \`reel.json\`. Keep the caption zone (y ${f.capZone || '240-520'}) free of key content.\n5. Sound: \`cue(t, 'pop' | 'thud' | 'whoosh' | 'stamp' | 'tick')\`, one \`kick(t, 0.6, 0.6)\` on the biggest moment.\n\n## Rules\n${f.rules.map(r => '- ' + r).join('\n')}\n- Characters are this kit's own cast. No third-party characters, logos or footage.\n- On health and money: explain, never advise.\n`);
  w(path.join(SKILL, 'guides/formatos', f.id + '.md'), `# Format: ${f.nombre}\n\ntargets: mode=guidance motion=3.5 big=0.7 flat_level=0.8 flat_max=0.6 lines_s=10 helpers_s=1.0\n\nThese numbers are a starting guess: this format was added later and has one short test behind it. The tools report them and never fail on them.\n\n**When to use.** ${f.sirve}\n\n**Look.** ${f.look}\n\n**Engine and kit.** canvas2d. Check \`reel formats\`: if the kit is missing, say so. The kit's \`LEEME.md\` is the detailed guide. Cast: the shared \`KT\` characters (stick-style humans, the Heart, the Brain, the Coin).\n\n**Rules.**\n${f.rules.map(r => '- ' + r).join('\n')}\n- New format with little evidence: make a short test before a series.\n`);
  const img = path.join(HERE, 'img', f.id + '.jpg');
  if (fs.existsSync(img)) { fs.copyFileSync(img, path.join(SKILL, 'catalogo/img', f.id + '.jpg')); fs.copyFileSync(img, path.join(kit, 'prueba.jpg')); }
  const entry = { id: f.id, engine: 'canvas2d', filtros: f.filtros, reel, nombre: f.nombre, linea: f.linea, sirve: f.sirve, imagen_tipo: 'cuadro' };
  let i = cat.formatos.findIndex(x => x.id === f.id); if (i < 0 && f.ganti) i = cat.formatos.findIndex(x => x.id === f.ganti);   // f.ganti: format ini menggantikan format lama di posisi yang sama
  if (i >= 0) cat.formatos[i] = entry; else cat.formatos.push(entry);
  if (f.ganti) cat.formatos = cat.formatos.filter(x => x.id !== f.ganti);
}
w(catF, JSON.stringify(cat, null, 1));

// ── 10 format bawaan: nama dan uraian baru (bahasa Indonesia), pemeran bersama, catatan panduan. File kit aslinya tidak disalin ke sini: hanya ditambal di tempat.
const NAMA = JSON.parse(fs.readFileSync(path.join(HERE, 'nama-format.json'), 'utf8'));
const PEMERAN = ['papel', 'numeros', 'mapa', 'retro', 'tablero'];   // kit canvas2d yang memuat adegan dari scenes/
{
  const c2 = JSON.parse(fs.readFileSync(catF, 'utf8'));
  for (const f of c2.formatos) { const n = NAMA[f.id]; if (!n) continue; if (!f.nombre_asli) f.nombre_asli = f.nombre; Object.assign(f, n); }
  w(catF, JSON.stringify(c2, null, 1)); cat.formatos = c2.formatos;
  for (const id of PEMERAN) {
    const kit = path.join(SKILL, 'kits/formatos', id), kj = path.join(kit, 'kit.json'); if (!fs.existsSync(kj)) continue;
    const k = JSON.parse(fs.readFileSync(kj, 'utf8')); fs.copyFileSync(path.join(SRC, 'kt_base.js'), path.join(kit, 'kt_base.js'));
    if (!(k.files || []).includes('kt_base.js')) { k.files = ['kt_base.js', ...(k.files || [])]; w(kj, JSON.stringify(k, null, 2)); }
    const tl = path.join(kit, k.template || 'template', 'timeline.js');
    if (fs.existsSync(tl)) { let t = fs.readFileSync(tl, 'utf8'); if (!t.includes('scenes/kt_base.js')) { t = t.replace(/SCENE_FILES\s*=\s*\[/, "SCENE_FILES = ['scenes/kt_base.js', "); fs.writeFileSync(tl, t); } }
    const tsc = path.join(kit, k.template || 'template', 'scenes'); if (fs.existsSync(tsc)) fs.copyFileSync(path.join(SRC, 'kt_base.js'), path.join(tsc, 'kt_base.js'));
  }
  for (const [id, n] of Object.entries(NAMA)) {
    const g = path.join(SKILL, 'guides/formatos', id + '.md'); if (!fs.existsSync(g)) continue; let t = fs.readFileSync(g, 'utf8'); if (t.includes('<!-- tambahan -->')) t = t.slice(0, t.indexOf('<!-- tambahan -->')).trimEnd() + '\n';
    t += `\n<!-- tambahan -->\n**Name shown to the user.** "${n.nombre}" (the id stays \`${id}\`).\n\n**Indonesian scripts.** Follow the \`naskah-santai\` skill: everyday spoken Indonesian, key words people really say, and on-screen words equal to the spoken words.\n` +
      (PEMERAN.includes(id) ? `\n**Shared cast.** \`scenes/kt_base.js\` is loaded first, so \`KT.orang\` (stick-style human), \`KT.hati\`, \`KT.otak\`, \`KT.koin\` and the \`KT\` drawing tools are available. Use them only where they fit this format's look (redraw them in its palette, or place them as cut-outs); the format's own figures come first.\n` : '');
    if (id === 'papel') t += "\n**New identity (overrides the Look, the fonts and the captions above).** Fonts: Fredoka (all kit text, via PK.font) and Caveat Brush (hand notes). Palette in `KT.kertas.WARNA`: indigo ink, coral, teal, mustard, lilac on warm cream. Captions: `PK.captions` now draws folded paper ribbons with a two-tone folded tag on the key word (the old torn strips stay as `PK.captionsLama`). Walls: accordion-folded paper (`dindingLipat`), floors of folded strips (`lantaiLipat`). Cuts: call `KT.kertas.transisi([cut times])` once and every cut gets a paper fold-over transition. Hand notes: `coret` (marker writing) and `tempel` (sticky note). Titles open from folds (`buka`) instead of plates. The measured bar (targets) still applies.\n";
    if (id === 'papel') t += "\n**Paper cast and sets (`scenes/kertas_plus.js`, `KT.kertas`).** Adult man and woman (`orang`), the Heart (`hati`), the Coin (`koin`); the Brain is the kit's own `PK.brain`. Sets: `kamar`, `kafe`, `kantor`, `layarHP` with `pesan` for chat bubbles. Props: `hp`, `dompet`, `kalender`, `amplop`, `uang`, `kopi`, `meja`, `balon`. **Origami layer (what sets this copy apart):** straight-edged folded pieces with two-tone facets and crease lines, mixed with the torn paper: `bangau`, `perahu`, `pesawat` (+ `terbang` path), `kupu`, `hatiLipat`, `gunungLipat`, `matahariLipat`, the outdoor set `lipatan`, `faset` for your own folded shapes, and `buka` (a folded sheet that opens: use it for titles and reveals instead of a plate). Use at least one origami piece or one `buka` per scene. Read the header of `scenes/kertas_plus.js`. Characters stand on the floor at scene y 1590. Prefer this cast over the kit's kid, soldier and doctor for love, psychology and money topics.\n";
    fs.writeFileSync(g, t);
  }
  if (fs.existsSync(skillMdAwal)) { let L = fs.readFileSync(skillMdAwal, 'utf8').split('\n'); L = L.map(l => { const m = l.match(/^\| `([a-z0-9-]+)` \|/); if (!m || !NAMA[m[1]]) return l; const f = cat.formatos.find(x => x.id === m[1]); return `| \`${f.id}\` | ${f.nombre} | ${f.engine} | ${f.sirve} | yes | real frame |`; }); fs.writeFileSync(skillMdAwal, L.join('\n')); }
}


// ── huruf tambahan (SIL OFL): disalin ke <skill>/fonts dan didaftarkan di fonts.css (sekali)
{
  const FD = path.join(HERE, 'fonts'), FS = path.join(SKILL, 'fonts'), css = path.join(FS, 'fonts.css');
  if (fs.existsSync(FD) && fs.existsSync(css)) {
    for (const f of fs.readdirSync(FD)) fs.copyFileSync(path.join(FD, f), path.join(FS, f));
    let c = fs.readFileSync(css, 'utf8'); const mulai = '/* seth-formats: huruf tambahan */', akhir = '/* seth-formats: akhir */';
    if (c.includes(mulai)) c = c.slice(0, c.indexOf(mulai)) + c.slice(c.indexOf(akhir) + akhir.length);
    const ff = [['Fredoka', 500], ['Fredoka', 600], ['Fredoka', 700], ['Caveat Brush', 400]].map(([n, wt]) => `@font-face { font-family: '${n}'; font-weight: ${wt}; src: url('${n.replace(' ', '')}-${wt}.woff2'); }`);
    fs.writeFileSync(css, c.trimEnd() + '\n' + mulai + '\n' + ff.join('\n') + '\n' + akhir + '\n');
    const tn = path.join(SKILL, 'THIRD-PARTY-NOTICES.txt'); if (fs.existsSync(tn) && !fs.readFileSync(tn, 'utf8').includes('Fredoka')) fs.appendFileSync(tn, '\n\nFredoka (Copyright 2016 The Fredoka Project Authors) and Caveat Brush (Copyright 2015 Google Inc.): SIL Open Font License 1.1. Texts: fonts/OFL-Fredoka.txt, fonts/OFL-CaveatBrush.txt.\n');
  }
}
// ── tambahan milik sendiri untuk format bawaan: tambahan/<id>/{tambahan.json, file kit, template/} (file asli skill tidak diubah isinya)
{
  const TB = path.join(HERE, 'tambahan');
  for (const id of fs.existsSync(TB) ? fs.readdirSync(TB) : []) {
    const src = path.join(TB, id), kit = path.join(SKILL, 'kits/formatos', id), kj = path.join(kit, 'kit.json'); if (!fs.existsSync(kj) || !fs.existsSync(path.join(src, 'tambahan.json'))) continue;
    const tb = JSON.parse(fs.readFileSync(path.join(src, 'tambahan.json'), 'utf8')), k = JSON.parse(fs.readFileSync(kj, 'utf8'));
    for (const f of tb.files || []) { fs.copyFileSync(path.join(src, f), path.join(kit, f)); if (!(k.files || []).includes(f)) k.files = [...(k.files || []), f]; }
    w(kj, JSON.stringify(k, null, 2));
    if (fs.existsSync(path.join(src, 'template'))) fs.cpSync(path.join(src, 'template'), path.join(kit, k.template || 'template'), { recursive: true, force: true });
    const im = path.join(HERE, 'img', id + '.jpg'); if (fs.existsSync(im)) { const asli = path.join(SKILL, 'catalogo/img', id + '-asli.jpg'), tj = path.join(SKILL, 'catalogo/img', id + '.jpg'); if (fs.existsSync(tj) && !fs.existsSync(asli)) fs.copyFileSync(tj, asli); fs.copyFileSync(im, tj); }
  }
}
// halaman katalog: data tertanam
const idx = path.join(SKILL, 'catalogo/index.html');
if (fs.existsSync(idx)) {
  let h = fs.readFileSync(idx, 'utf8'); const a = h.indexOf('const D='), b = h.indexOf('\n', a);
  if (a > 0) { const line = h.slice(a, b), m = line.match(/^const D=(\{.*\});?(.*)$/s); try { const D = JSON.parse(m[1].replace(/;\s*$/, '')); D.f = cat.formatos.map(x => Object.assign({}, x, { kit: fs.existsSync(path.join(SKILL, 'kits/formatos', x.id, 'kit.json')) })); h = h.slice(0, a) + 'const D=' + JSON.stringify(D) + ';' + (m[2] || '') + h.slice(b); fs.writeFileSync(idx, h); } catch (e) { console.warn('katalog index.html tidak diubah: ' + e.message); } }
}

// tabel format di SKILL.md: satu baris per format tambahan (ganti bila sudah ada)
const skillMd = path.join(SKILL, 'SKILL.md');
if (fs.existsSync(skillMd)) {
  let L = fs.readFileSync(skillMd, 'utf8').split('\n'); const row = f => `| \`${f.id}\` | ${f.nombre} | canvas2d | ${f.sirve} | yes | real frame |`;
  L = L.filter(l => !LIST.some(f => l.startsWith(`| \`${f.id}\` |`)));
  let last = -1; L.forEach((l, i) => { if (/^\| `[a-z0-9-]+` \|/.test(l)) last = i; });
  if (last >= 0) { L.splice(last + 1, 0, ...LIST.map(row)); fs.writeFileSync(skillMd, L.join('\n')); }
}

// naskah bahasa Indonesia: arahkan langkah naskah ke skill naskah-santai (sekali saja)
if (fs.existsSync(skillMd)) {
  let t = fs.readFileSync(skillMd, 'utf8'); const baris = '**Indonesian scripts.** When you write or rewrite a script, hook, caption or on-screen text in Indonesian, follow the `naskah-santai` skill: everyday spoken Indonesian, and key words people actually say in that situation ("lagi stres", not an invented metaphor). Run its `scripts/cek_naskah.py` after `guion.py`. On-screen words must match the spoken words.';
  if (!t.includes('naskah-santai')) { t = t.replace(/\n## 5\. Project and voice/, '\n' + baris + '\n\n## 5. Project and voice'); fs.writeFileSync(skillMd, t); }
}

// tabel SKILL.md mengikuti urutan dan isi katalog
if (fs.existsSync(skillMdAwal)) {
  const L = fs.readFileSync(skillMdAwal, 'utf8').split('\n'), idx = L.map((l, i) => /^\| `[a-z0-9-]+` \|/.test(l) ? i : -1).filter(i => i >= 0);
  if (idx.length) { const lama = {}; idx.forEach(i => { lama[L[i].match(/^\| `([a-z0-9-]+)` \|/)[1]] = L[i]; }); const baru = JSON.parse(fs.readFileSync(catF, 'utf8')).formatos.map(f => (LIST.some(x => x.id === f.id) || NAMA[f.id] || !lama[f.id]) ? `| \`${f.id}\` | ${f.nombre} | ${f.engine} | ${f.sirve} | yes | real frame |` : lama[f.id]);
    L.splice(idx[0], idx[idx.length - 1] - idx[0] + 1, ...baru); fs.writeFileSync(skillMdAwal, L.join('\n')); }
}
console.log(`terpasang: ${LIST.length} format tambahan → ${SKILL}\n${LIST.map(f => '  ' + f.id.padEnd(12) + f.nombre).join('\n')}\ntotal di katalog: ${cat.formatos.length} format. Cek: node ${path.join(SKILL, 'tools/reel.mjs')} formats`);
