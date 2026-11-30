// kertas_plus.js: tambahan untuk format Guntingan Kertas (papel). Pemeran channel dalam gaya kertas sobek, memakai primitif PK.
//   KT.kertas.orang  (pria / wanita dewasa)   KT.kertas.hati  (Si Hati)   KT.kertas.koin  (Si Koin)   Si Otak = PK.brain bawaan kit
//   Latar: KT.kertas.kamar · kafe · kantor · layarHP (+ pesan untuk gelembung chat)     KT.kertas.balon (balon ucapan kertas)
//   Properti: KT.kertas.hp · dompet · kalender · amplop · uang · kopi · meja
//   Origami (tepi lurus, bidang lipatan dua nada): faset · bangau · perahu · pesawat (+ terbang) · kupu · hatiLipat · gunungLipat · matahariLipat · latar lipatan · buka (lembar yang membuka lipatannya)
//   Pemeran juga berlipat: baju orang punya bidang lipatan (st.lipat: false untuk mematikan), Si Hati punya garis lipat tengah.
// Dimuat SETELAH paper_kit.js. Semua fungsi murni dari t. Tiap potongan memakai seed tetap supaya tepinya tidak bergetar.
KT.kertas = (() => {
  const D = Math.PI / 180, pal = PK.pal, G = PK.geo, KECIL = { rim: false, small: true };
  // ════════ IDENTITAS BARU format Guntingan Kertas: huruf, palet, takarir pita lipat, dinding akordeon, transisi lipat ════════
  // Huruf: Fredoka (bulat, ramah) untuk semua teks kit; Caveat Brush (spidol) untuk coretan tangan. Figtree/Nunito dari kit lama dialihkan ke Fredoka.
  const HURUF = 'Fredoka', TANGAN = 'Caveat Brush';
  PK.fontLama = PK.font; PK.font = (size, weight = 700, fam = HURUF) => `${fam === TANGAN ? 400 : Math.min(700, Math.max(500, weight))} ${size}px "${(fam === 'Figtree' || fam === 'Nunito' || !fam) ? HURUF : fam}", Fallback, sans-serif`;
  try { const _li = window.loadImg; if (typeof _li === 'function' && !_li.__kt) { const w2 = function (k, src) { if (k === '__ktfonts') return Promise.all(['700 100px Fredoka', '600 100px Fredoka', '500 100px Fredoka', '400 100px "Caveat Brush"'].map(f => document.fonts.load(f).catch(() => {}))).then(() => {}); return _li(k, src); }; w2.__kt = true; window.loadImg = w2; } ASSETS.push(['__ktfonts', '']); } catch (e) {}
  // Palet "pastel risograf": tinta indigo, koral, toska, mustar, lila di atas krem hangat
  const WARNA = { tinta: '#1d2340', krem: '#f7f0e3', koral: '#ff6f59', toska: '#1fb5a3', mustar: '#f5b83d', lila: '#9d8cf2', merah: '#ff5a6e', langit: '#bfe3f0', biru: '#3f6fd8' };
  Object.assign(pal, { ink: WARNA.tinta, pupil: WARNA.tinta, mouth: '#c2334f', blush: '#ff9fb0', shirt: WARNA.koral, shorts: WARNA.toska, star: WARNA.mustar, plate: WARNA.mustar, pain: WARNA.merah, mint: WARNA.toska, sky: WARNA.langit, sun: WARNA.mustar, cream: WARNA.krem, brain: '#ffa9c9' });
  if (PK.capStyle) Object.assign(PK.capStyle, { ink: WARNA.tinta, hi: [WARNA.mustar, WARNA.koral, WARNA.toska, WARNA.lila] });
  const kurva = (K, a, m, b, w, col, seed) => PK.line(K, G.path([['M', a[0], a[1]], ['Q', m[0], m[1], b[0], b[1]]]), w, col, { seed });
  // wajah(K, r, st): mata bulat besar, alis, pipi, mulut. Pusat kepala (0,0), jari-jari r. st: look, mouth, alis (-1..1), cemas (0..1), kantuk (0..1), cinta, kedip
  function wajah(K, r, st = {}) {
    const t = st.t || 0, lk = st.look || [0, 0], ex = r * 0.4, ey = r * 0.06, er = r * 0.29, kedip = st.kedip ?? ((t * 0.37 + (st.seed || 0) * 0.13) % 1 > 0.96);
    for (const sx of [-1, 1]) {
      if (kedip) { kurva(K, [sx * ex - er, ey], [sx * ex, ey + er * 0.5], [sx * ex + er, ey], Math.max(5, r * 0.06), pal.pupil, 301); continue; }
      PK.ellipse(K, sx * ex, ey, er, er * 1.06, pal.eyeW, { seed: 302 + sx, rim: false, small: true, shadow: 0.7, amp: 0.8 });
      if (st.cinta) PK.heart(K, sx * ex, ey + er * 0.1, er * 0.012, pal.pain, { seed: 305, rim: false, small: true, shadow: 0 });
      else { PK.ellipse(K, sx * ex + lk[0] * er * 0.36, ey + lk[1] * er * 0.36, er * 0.5, er * 0.52, pal.pupil, { seed: 304, rim: false, small: true, shadow: 0.3, amp: 0.4 }); K.beginPath(); K.arc(sx * ex + lk[0] * er * 0.36 + er * 0.17, ey + lk[1] * er * 0.36 - er * 0.18, er * 0.15, 0, 7); K.fillStyle = pal.eyeW; K.fill(); }
      if (st.kantuk) { K.save(); K.beginPath(); K.ellipse(sx * ex, ey, er + 2, er * 1.06 + 2, 0, 0, 7); K.clip(); K.fillStyle = st.kulit || pal.skin; K.fillRect(sx * ex - er - 4, ey - er * 1.2, er * 2 + 8, er * 2.2 * st.kantuk * 0.6); K.restore(); PK.line(K, [[sx * ex - er, ey - er * 1.06 + er * 1.3 * st.kantuk], [sx * ex + er, ey - er * 1.06 + er * 1.3 * st.kantuk]], Math.max(4, r * 0.045), pal.ink, { seed: 306, shadow: 0 }); }
      if (st.bulu) for (const k of [0, 1]) PK.line(K, [[sx * (ex + er * 0.8), ey - er * 0.5 + k * 9], [sx * (ex + er * 1.25), ey - er * 0.75 + k * 12]], 4, pal.ink, { seed: 307 + k, shadow: 0 });
      const up = (st.alis || 0) * r * 0.12, cm = st.cemas || 0; kurva(K, [sx * (ex + er * 0.9), ey - er * 1.45 - up + cm * 8], [sx * ex, ey - er * 1.75 - up], [sx * (ex - er * 0.9), ey - er * 1.5 - up - cm * 14], Math.max(6, r * 0.07), pal.ink, 310 + sx);
      PK.ellipse(K, sx * r * 0.66, r * 0.42, r * 0.17, r * 0.1, pal.blush, { seed: 312, rim: false, small: true, shadow: 0, alpha: 0.75 });
    }
    const m = st.mouth || 'senyum', my = r * 0.52, mw = r * 0.34, mc = pal.mouth, lw = Math.max(6, r * 0.07);
    if (m === 'o') PK.ellipse(K, 0, my + mw * 0.2, mw * 0.4, mw * 0.5, mc, { seed: 320, rim: false, small: true });
    else if (m === 'tawa') { PK.paper(K, G.path([['M', -mw, my - 4], ['Q', 0, my - 10, mw, my - 4], ['Q', mw * 0.9, my + mw * 1.2, 0, my + mw * 1.2], ['Q', -mw * 0.9, my + mw * 1.2, -mw, my - 4], ['Z']], true, 4), mc, { seed: 321, rim: false, small: true }); PK.ellipse(K, 0, my + mw * 0.85, mw * 0.5, mw * 0.24, pal.tongue, { seed: 322, rim: false, small: true, shadow: 0 }); }
    else if (m === 'sedih') kurva(K, [-mw * 0.8, my + mw * 0.5], [0, my - mw * 0.2], [mw * 0.8, my + mw * 0.5], lw, mc, 323);
    else if (m === 'datar') PK.line(K, [[-mw * 0.7, my + mw * 0.2], [mw * 0.7, my + mw * 0.2]], lw, mc, { seed: 324 });
    else kurva(K, [-mw * 0.9, my], [0, my + mw * 0.95], [mw * 0.9, my], lw, mc, 325);
  }
  // orang(K, x, y, s, st): orang dewasa dari kertas, kaki di (x, y), tinggi ≈ 830 px pada s = 1. Kembalikan jangkar {kepala, tanganKiri, tanganKanan} (koordinat pemanggil).
  // st: t, jenis ('pria'|'wanita'), warna {kulit, rambut, baju, celana, sepatu}, look, mouth ('senyum'|'tawa'|'o'|'sedih'|'datar'), alis, cemas, kantuk, cinta,
  //     lenganKiri/lenganKanan [sudut dari menggantung (+ = keluar/atas), tekuk siku], tunduk (derajat), flip (-1 cermin), rok (wanita, bawaan true), squash, seed
  function orang(K, x, y, s, st = {}) {
    const t = st.t || 0, wn = st.jenis === 'wanita', P = Object.assign({ kulit: pal.skin, rambut: wn ? '#5a2d1a' : '#2a2140', baju: wn ? WARNA.koral : WARNA.toska, celana: wn ? WARNA.lila : WARNA.biru, sepatu: pal.shoe }, st.warna), flip = st.flip || 1;
    const bob = Math.sin(t * 2.4 + (st.seed || 0)) * 3, sq = st.squash || 0, lK = st.lenganKiri || [14, 8], lN = st.lenganKanan || [14, 8], J = {};
    const lengan = (sx, a, seed) => { const L = 132, a1 = a[0] * D, a2 = (a[0] + a[1]) * D, sh = [sx * 104, -548], el = [sh[0] + sx * Math.sin(a1) * L, sh[1] + Math.cos(a1) * L], hd = [el[0] + sx * Math.sin(a2) * L, el[1] + Math.cos(a2) * L];
      PK.limb(K, [sh, el, hd], 54, P.baju, { seed }); PK.ellipse(K, hd[0] + sx * Math.sin(a2) * 22, hd[1] + Math.cos(a2) * 22, 30, 30, P.kulit, { seed: seed + 1, amp: 0.9 }); return [hd[0] + sx * Math.sin(a2) * 22, hd[1] + Math.cos(a2) * 22 + bob]; };
    K.save(); K.translate(x, y); K.scale(s * flip * (1 + sq * 0.5), s * (1 - sq));
    for (const sx of [-1, 1]) { PK.rect(K, sx * 46 - 27, -285, 54, 262, 16, wn && st.rok !== false ? P.kulit : P.celana, { seed: 201 + sx }); PK.ellipse(K, sx * 54, -16, 60, 27, P.sepatu, { seed: 204 + sx }); }
    K.translate(0, bob);
    if (wn) { K.save(); K.translate(0, -700); K.rotate((st.tunduk || 0) * D); PK.blob(K, 0, 70, 162, 215, 9, 0.04, P.rambut, { seed: 230 }); K.restore(); }
    if (wn && st.rok !== false) PK.paper(K, [[-100, -330], [100, -330], [138, -150], [-138, -150]], P.celana, { seed: 207, amp: 2 });
    const hK = lengan(-1, lK, 210);
    PK.paper(K, [[-112, -585], [112, -585], [128, -290], [-128, -290]], P.baju, { seed: 215, amp: 2.2, tone: true });
    if (st.lipat !== false) { PK.paper(K, [[-112, -585], [30, -585], [-124, -330]], 'rgba(255,255,255,0.16)', { seed: 213, raw: true, rim: false, shadow: 0, small: true }); PK.paper(K, [[112, -585], [128, -290], [20, -290]], 'rgba(20,15,40,0.10)', { seed: 214, raw: true, rim: false, shadow: 0, small: true }); PK.line(K, [[30, -585], [-124, -330]], 2.5, 'rgba(20,15,40,0.2)', { shadow: 0, raw: true, seed: 5 }); PK.line(K, [[112, -585], [20, -290]], 2.5, 'rgba(20,15,40,0.2)', { shadow: 0, raw: true, seed: 5 });
      if (wn && st.rok !== false) for (const rx of [-50, 0, 50]) PK.line(K, [[rx * 0.7, -326], [rx * 1.3, -154]], 2.5, 'rgba(20,15,40,0.2)', { shadow: 0, raw: true, seed: 5 }); }
    if (!wn) PK.rect(K, -52, -420, 104, 50, 12, 'rgba(0,0,0,0.14)', { seed: 216, rim: false, small: true, shadow: 0 });
    PK.ellipse(K, 0, -585, 74, 24, 'rgba(0,0,0,0.16)', { seed: 217, rim: false, small: true, shadow: 0 });
    const hN = lengan(1, lN, 220);
    K.save(); K.translate(0, -700); K.rotate((st.tunduk || 0) * D);
    for (const sx of [-1, 1]) PK.ellipse(K, sx * 132, 12, 22, 32, P.kulit, { seed: 232 + sx, small: true });
    PK.ellipse(K, 0, 0, 134, 130, P.kulit, { seed: 235, amp: 1.6, tone: true });
    const cap = []; for (let i = 0; i <= 14; i++) { const a = Math.PI * (1.04 + 0.92 * i / 14); cap.push([Math.cos(a) * 142, Math.sin(a) * 140]); }
    if (wn) PK.paper(K, [...cap, [128, 30], [96, -30], [30, -78], [-40, -60], [-104, -10], [-128, 40]], P.rambut, { seed: 238, amp: 1.6 });
    else PK.paper(K, [...cap, [118, -62], [78, -30], [44, -70], [6, -34], [-34, -72], [-74, -34], [-116, -64]], P.rambut, { seed: 239, amp: 1.6 });
    wajah(K, 134, Object.assign({ kulit: P.kulit, bulu: wn }, st)); PK.line(K, [[-8, 44], [8, 44]], 6, 'rgba(150,80,60,0.6)', { seed: 240, shadow: 0 });
    K.restore(); K.restore();
    const ke = (p) => [x + p[0] * s * flip, y + p[1] * s]; J.kepala = ke([0, -700 + bob]); J.tanganKiri = ke(hK); J.tanganKanan = ke(hN); return J;
  }
  // hati(K, x, y, s, st): Si Hati dari kertas, pusat di (x, y), ≈ 300 px lebar pada s = 1. st: t, cinta, mouth, look, angkat (0..1 tangan ke atas), lompat
  function hati(K, x, y, s, st = {}) {
    const t = st.t || 0, up = st.angkat || 0, lo = st.lompat ? -Math.abs(Math.sin(t * 6)) * 26 : Math.sin(t * 2.6) * 4;
    K.save(); K.translate(x, y + lo * s); K.scale(s, s);
    for (const sx of [-1, 1]) { PK.limb(K, [[sx * 46, 96], [sx * 56, 176]], 16, pal.ink, { seed: 401 + sx, rim: false, small: true }); PK.ellipse(K, sx * 66, 186, 34, 17, pal.star, { seed: 403 + sx, small: true });
      const hx = sx * (150 + 20 * up), hy = 20 - 150 * up; PK.limb(K, [[sx * 110, -6], [hx, hy]], 16, pal.ink, { seed: 405 + sx, rim: false, small: true }); PK.ellipse(K, hx, hy, 24, 24, pal.glove, { seed: 407 + sx, small: true }); }
    PK.heart(K, 0, 20, 2.6, st.warna || pal.pain, { seed: 410, amp: 2, tone: true });
    if (st.lipat !== false) { K.save(); K.beginPath(); K.rect(0, -200, 200, 400); K.clip(); PK.heart(K, 0, 20, 2.6, 'rgba(20,15,40,0.12)', { seed: 410, amp: 2, rim: false, shadow: 0 }); K.restore(); PK.line(K, [[0, -84], [0, 96]], 2.5, 'rgba(20,15,40,0.22)', { shadow: 0, raw: true, seed: 5 }); }
    K.translate(0, -24); wajah(K, 92, Object.assign({ mouth: 'tawa' }, st)); K.restore();
  }
  // koin(K, x, y, s, st): Si Koin dari kertas, pusat di (x, y), garis tengah ≈ 240 px. st: t, takut, senang, tanda ('Rp'), kurus (0..1 koin menipis)
  function koin(K, x, y, s, st = {}) {
    const t = st.t || 0, gm = st.takut ? Math.sin(t * 38) * 4 : 0, lo = st.senang ? -Math.abs(Math.sin(t * 6)) * 22 : 0, kr = 1 - 0.45 * (st.kurus || 0);
    K.save(); K.translate(x + gm, y + lo * s); K.scale(s, s);
    for (const sx of [-1, 1]) { PK.limb(K, [[sx * 36, 100], [sx * 44, 168]], 15, pal.ink, { seed: 501 + sx, rim: false, small: true }); PK.ellipse(K, sx * 54, 178, 32, 16, pal.pain, { seed: 503 + sx, small: true });
      const hy = st.senang ? -110 : st.takut ? -60 : 50, hx = sx * (st.takut ? 96 : 150) * kr; PK.limb(K, [[sx * 104 * kr, 6], [hx, hy]], 15, pal.ink, { seed: 505 + sx, rim: false, small: true }); PK.ellipse(K, hx, hy, 22, 22, pal.glove, { seed: 507 + sx, small: true }); }
    K.scale(kr, 1); PK.ellipse(K, 8, 8, 120, 120, '#c98a00', { seed: 510, rim: false }); PK.ellipse(K, 0, 0, 120, 120, '#ffc93c', { seed: 511, amp: 1.6, tone: true });
    PK.line(K, G.ell(0, 0, 94, 94, 40).concat([[94, 0]]), 6, '#e09f00', { seed: 512, shadow: 0, dash: [14, 12] });
    K.translate(0, -18); wajah(K, 78, Object.assign({ mouth: st.takut ? 'o' : st.senang ? 'tawa' : 'datar', alis: st.takut ? 1 : 0, cemas: st.takut ? 1 : 0 }, st));
    if (st.tanda) PK.text(K, st.tanda, 0, 110, 40, '#b87400', { rim: false, font: HURUF }); K.restore();
  }
  // kamar(K, t, {malam, dinding, lantai}): latar kamar dari kertas (koordinat layar; panggil di back). Lantai di y 1560.
  function kamar(K, t, o = {}) {
    const malam = !!o.malam; dindingLipat(K, t, o.dinding || (malam ? '#3b3f78' : '#ffd9c2')); lantaiLipat(K, o.lantai || (malam ? '#5a4a86' : '#d99a6c'));
    PK.rect(K, 90, 560, 300, 380, 18, '#fffaf0', { seed: 604 }); PK.rect(K, 112, 582, 256, 336, 10, malam ? '#1c2150' : '#9fd8ec', { seed: 605, rim: false, small: true, shadow: 0.4 });
    if (malam) { PK.ellipse(K, 290, 680, 46, 46, '#ffe9a8', { seed: 606, small: true }); for (const [sx, sy, ph] of [[150, 640, 0], [200, 800, 1], [320, 840, 2], [160, 880, 3]]) PK.sparkle(K, sx, sy, 10 + 4 * Math.sin(t * 3 + ph), '#fff3b0', t * 20 + ph * 30); }
    else { PK.ellipse(K, 290, 680, 44, 44, pal.sun, { seed: 607, small: true }); PK.cloud(K, 150 + Math.sin(t * 0.4) * 14, 800, 0.45); }
    PK.line(K, [[240, 584], [240, 916]], 12, '#fffaf0', { seed: 608, shadow: 0.4 }); PK.line(K, [[114, 750], [366, 750]], 12, '#fffaf0', { seed: 609, shadow: 0.4 });
    PK.paper(K, [[150, 1700], [930, 1700], [1010, 1820], [70, 1820]], malam ? '#7a68ad' : WARNA.koral, { seed: 610, raw: true, rim: false }); PK.line(K, [[540, 1700], [540, 1820]], 2.5, 'rgba(20,15,40,0.2)', { shadow: 0, raw: true, seed: 5 });
  }
  // balon(K, str, x, y, o): balon ucapan dari kertas dengan ekor. o: size, fill, color, rot, p (0..1 skala muncul), dir (-1 ekor ke kiri)
  function balon(K, str, x, y, o = {}) {
    const p = o.p ?? 1; if (p <= 0) return; const size = o.size || 52, d = o.dir || 1; K.save(); K.font = PK.font(size, 700, HURUF); const w = K.measureText(str).width + size * 1.1, h = size * 1.7; K.restore();
    K.save(); K.translate(x, y); K.rotate((o.rot || 0) * D); K.scale(p, p); PK.paper(K, [[d * 10, h / 2 - 8], [d * 54, h / 2 + 46], [d * 62, h / 2 - 8]], o.fill || '#fffaf0', { seed: 701, amp: 1 }); PK.rect(K, -w / 2, -h / 2, w, h, 26, o.fill || '#fffaf0', { seed: 702 + str.length, amp: 2 });
    PK.text(K, str, 0, size * 0.34, size, o.color || pal.ink, { rim: false, font: HURUF }); K.restore();
  }

  // ════════ latar tambahan (koordinat layar, panggil di back). Lantai di y 1560. ════════
  const lantai = (K, col) => lantaiLipat(K, col);
  // kafe(K, t, {dinding, papan}): kafe hangat: jendela bertenda, dua lampu gantung berayun, papan menu (o.papan = judulnya)
  function kafe(K, t, o = {}) {
    dindingLipat(K, t, o.dinding || '#f6d3b0'); lantai(K, '#a9744c', '#fff3e2');
    PK.rect(K, 70, 600, 420, 500, 20, '#fffaf0', { seed: 801 }); PK.rect(K, 94, 624, 372, 452, 10, '#bfe6f2', { seed: 802, rim: false, small: true, shadow: 0.4 });
    for (const [bx, bh, c] of [[110, 190, '#8fb7c9'], [200, 260, '#7aa6ba'], [300, 170, '#9cc3d3'], [380, 230, '#86b0c2']]) PK.rect(K, bx, 1076 - bh, 74, bh, 6, c, { seed: 803 + bx, rim: false, small: true, shadow: 0 });
    PK.line(K, [[280, 626], [280, 1074]], 12, '#fffaf0', { seed: 808, shadow: 0.4 });
    for (let i = 0; i < 7; i++) PK.paper(K, [[60 + i * 63, 560], [123 + i * 63, 560], [123 + i * 63, 650], [91 + i * 63, 676], [60 + i * 63, 650]], i % 2 ? '#fffaf0' : '#ef5b7b', { seed: 810 + i, amp: 1.2 });
    [[640, '#3cc9a8', 1], [900, '#ffd54a', 2]].forEach(([x, c, sd]) => { K.save(); K.translate(x, 0); K.rotate(PK.wob(t, sd, 2.2) * D); PK.line(K, [[0, 0], [0, 470]], 6, pal.ink, { seed: 820 + sd, shadow: 0.3 }); PK.paper(K, [[-72, 560], [72, 560], [40, 462], [-40, 462]], c, { seed: 822 + sd, amp: 1.6 }); PK.ellipse(K, 0, 566, 26, 18, '#fff3b0', { seed: 824 + sd, small: true }); K.restore(); });
    PK.rect(K, 650, 690, 340, 380, 16, '#2c2950', { seed: 830 }); if (o.papan) PK.text(K, o.papan, 820, 770, 54, '#fffaf0', { rim: false, font: HURUF }); for (let i = 0; i < 4; i++) { PK.line(K, [[690, 830 + i * 56], [690 + 150 + (i * 37) % 70, 830 + i * 56]], 9, 'rgba(255,250,240,0.75)', { seed: 832 + i, shadow: 0 }); PK.line(K, [[900, 830 + i * 56], [950, 830 + i * 56]], 9, '#ffd54a', { seed: 838 + i, shadow: 0 }); }
  }
  // kantor(K, t, {dinding}): kantor: jendela dengan gedung, jam dinding yang berjalan, meja dengan monitor grafik, tanaman
  function kantor(K, t, o = {}) {
    dindingLipat(K, t, o.dinding || '#d6e4f0'); lantai(K, '#8d93a6', '#f4f7fa');
    PK.rect(K, 70, 600, 470, 420, 18, '#fffaf0', { seed: 851 }); PK.rect(K, 94, 624, 422, 372, 10, '#a9dcf0', { seed: 852, rim: false, small: true, shadow: 0.4 });
    for (const [bx, bh, c] of [[104, 250, '#5f7fa6'], [190, 180, '#7895b8'], [270, 310, '#4f6f96'], [372, 220, '#6c8bb0'], [448, 150, '#88a3c2']]) { PK.rect(K, bx, 996 - bh, 68, bh, 4, c, { seed: 853 + bx, rim: false, small: true, shadow: 0 }); for (let j = 0; j < Math.floor(bh / 46); j++) PK.rect(K, bx + 14, 996 - bh + 16 + j * 46, 40, 16, 3, 'rgba(255,243,176,0.8)', { seed: 860 + j, rim: false, small: true, shadow: 0 }); }
    PK.line(K, [[305, 626], [305, 994]], 12, '#fffaf0', { seed: 866, shadow: 0.4 });
    PK.ellipse(K, 800, 720, 96, 96, '#fffaf0', { seed: 870 }); for (let i = 0; i < 12; i++) PK.line(K, [[800 + Math.sin(i * 30 * D) * 74, 720 - Math.cos(i * 30 * D) * 74], [800 + Math.sin(i * 30 * D) * 84, 720 - Math.cos(i * 30 * D) * 84]], i % 3 ? 4 : 8, pal.ink, { seed: 871, shadow: 0, raw: true });
    const jam = (o.jam ?? 9) + t / 6; PK.line(K, [[800, 720], [800 + Math.sin(jam * 30 * D) * 44, 720 - Math.cos(jam * 30 * D) * 44]], 10, pal.ink, { seed: 873, raw: true }); PK.line(K, [[800, 720], [800 + Math.sin(jam * 360 * D) * 66, 720 - Math.cos(jam * 360 * D) * 66]], 6, pal.pain, { seed: 874, raw: true });
    PK.rect(K, 600, 1360, 460, 44, 12, '#b07a45', { seed: 880 }); for (const lx of [630, 1000]) PK.rect(K, lx, 1400, 30, 170, 6, '#8a5a36', { seed: 881 + lx });
    PK.rect(K, 800, 1300, 60, 64, 6, pal.ink, { seed: 884, small: true }); PK.rect(K, 670, 1090, 320, 220, 18, '#2c2950', { seed: 885 }); PK.rect(K, 690, 1110, 280, 180, 8, '#fffaf0', { seed: 886, rim: false, small: true, shadow: 0 });
    [0.35, 0.6, 0.45, 0.85].forEach((v, i) => { const h = 140 * v * (0.9 + 0.1 * Math.sin(t * 2 + i)); PK.rect(K, 712 + i * 62, 1278 - h, 42, h, 6, [pal.mint, pal.star, pal.pain, '#6b5bd6'][i], { seed: 888 + i, rim: false, small: true, shadow: 0 }); });
    PK.paper(K, [[84, 1560], [196, 1560], [180, 1440], [100, 1440]], '#ef8a7a', { seed: 892 }); for (const [dx, dy, r] of [[-40, -70, 60], [30, -110, 70], [70, -40, 54], [0, -30, 50]]) PK.blob(K, 140 + dx + PK.wob(t, dx, 2), 1420 + dy, r, r * 1.2, 5, 0.12, pal.hills[(dx + 40) % 4 | 0] || '#5aa66a', { seed: 893 + dx });
  }
  // layarHP(K, t, {latar, layar, kepala, nama, status}): satu HP besar memenuhi layar. Kembalikan kotak isi {x, y, w, h} untuk pesan().
  function layarHP(K, t, o = {}) {
    dindingLipat(K, t, o.latar || '#bfe3d6'); PK.rect(K, 150, 480, 780, 1250, 72, pal.ink, { seed: 901, amp: 2 }); PK.rect(K, 182, 516, 716, 1178, 46, o.layar || '#fffaf0', { seed: 902, rim: false, small: true, shadow: 0 });
    PK.paper(K, [[182, 562], [228, 516], [852, 516], [898, 562], [898, 690], [182, 690]], o.kepala || '#6b5bd6', { seed: 903, rim: false, small: true, shadow: 0, raw: true }); PK.rect(K, 450, 528, 180, 30, 15, pal.ink, { seed: 904, rim: false, small: true, shadow: 0 });
    PK.ellipse(K, 262, 630, 40, 40, '#fffaf0', { seed: 905, rim: false, small: true, shadow: 0.4 }); if (o.avatar) { K.save(); K.translate(262, 630); o.avatar(K); K.restore(); }
    if (o.nama) PK.text(K, o.nama, 326, 628, 46, '#fffaf0', { rim: false, font: HURUF, align: 'left' }); if (o.status) PK.text(K, o.status, 326, 670, 28, 'rgba(255,250,240,0.8)', { rim: false, font: HURUF, weight: 700, align: 'left' });
    return { x: 182, y: 690, w: 716, h: 1004 };
  }
  // pesan(K, daftar, t, R, o): gelembung chat kertas di dalam kotak R. daftar = [{t0, sisi: 'aku'|'dia', teks}, {t0, catatan: 'Dibaca 23.47'}]
  function pesan(K, daftar, t, R, o = {}) {
    const size = o.size || 44; let y = R.y + 36; K.save(); K.font = PK.font(size, 700, HURUF);
    for (const m of daftar) { const p = PK.pop(t, m.t0); if (p <= 0.001) continue;
      if (m.catatan) { coret(K, m.catatan, R.x + R.w - 170, y + 30, 46, cl((t - m.t0) / 0.4), { col: WARNA.koral, garis: true }); y += 84; continue; }
      const L = []; let cur = ''; for (const w of m.teks.split(' ')) { const n = cur ? cur + ' ' + w : w; if (cur && K.measureText(n).width > R.w * 0.66) { L.push(cur); cur = w; } else cur = n; } if (cur) L.push(cur);
      const bw = Math.max(...L.map(l => K.measureText(l).width)) + 60, bh = L.length * size * 1.2 + 44, aku = m.sisi === 'aku', bx = aku ? R.x + R.w - 30 - bw : R.x + 30;
      K.save(); K.translate(aku ? bx + bw : bx, y + bh); K.scale(p, p); K.translate(-(aku ? bx + bw : bx), -(y + bh)); PK.rect(K, bx, y, bw, bh, 28, aku ? (o.aku || WARNA.toska) : (o.dia || '#ece6fb'), { seed: 920 + m.teks.length, amp: 1.6 });
      L.forEach((l, i) => PK.text(K, l, bx + 30, y + 22 + size * 0.86 + i * size * 1.2, size, aku ? '#fffaf0' : pal.ink, { rim: false, font: HURUF, weight: 800, align: 'left' })); K.restore(); y += bh + 24; }
    K.restore();
  }
  // ════════ properti ════════
  // uang(K, x, y, s, st): selembar uang kertas, pusat di (x, y). st: rot, warna, tanda
  function uang(K, x, y, s, st = {}) { K.save(); K.translate(x, y); K.rotate((st.rot || 0) * D); K.scale(s, s); PK.rect(K, -120, -62, 240, 124, 12, st.warna || '#7fd0a0', { seed: 941, amp: 1.4 }); PK.rect(K, -104, -46, 208, 92, 6, 'rgba(47,138,90,0.25)', { seed: 942, rim: false, small: true, shadow: 0 }); PK.ellipse(K, 0, 0, 36, 36, '#d9f5e3', { seed: 943, rim: false, small: true, shadow: 0.3 }); PK.text(K, st.tanda || 'Rp', 0, 12, 34, '#2f8a5a', { rim: false, font: HURUF }); K.restore(); }
  // hp(K, x, y, s, st): HP genggam, pusat di (x, y), ≈ 170 × 300. st: rot, layar (warna), baris (jumlah gelembung kecil 0-3), notif (titik merah)
  function hp(K, x, y, s, st = {}) { K.save(); K.translate(x, y); K.rotate((st.rot || 0) * D); K.scale(s, s); PK.rect(K, -85, -150, 170, 300, 26, pal.ink, { seed: 951 }); PK.rect(K, -70, -128, 140, 256, 12, st.layar || '#bfe8ff', { seed: 952, rim: false, small: true, shadow: 0 });
    for (let i = 0; i < (st.baris ?? 3); i++) PK.rect(K, i % 2 ? -10 : -58, -104 + i * 62, 70 + (i * 23) % 30, 40, 14, i % 2 ? '#3cc9a8' : '#fffaf0', { seed: 953 + i, rim: false, small: true, shadow: 0.3 }); if (st.notif) PK.ellipse(K, 70, -140, 24, 24, pal.pain, { seed: 957, small: true }); K.restore(); }
  // dompet(K, x, y, s, st): dompet, pusat di (x, y), ≈ 360 × 260. st: buka (0..1 tutup terangkat), isi (0-3 lembar uang menyembul), warna, rot
  function dompet(K, x, y, s, st = {}) {
    const col = st.warna || '#a65c33', bk = cl(st.buka ?? 0), n = st.isi ?? 0; K.save(); K.translate(x, y); K.rotate((st.rot || 0) * D); K.scale(s, s);
    PK.rect(K, -180, -110, 360, 230, 34, '#7a3f1f', { seed: 961 }); for (let i = 0; i < n; i++) uang(K, -50 + i * 46, -116 - 34 * bk - i * 10, 0.72, { rot: -8 + i * 8 });
    PK.rect(K, -180, -70, 360, 190, 34, col, { seed: 963 }); PK.line(K, [[-150, -40], [150, -40], [150, 92], [-150, 92], [-150, -40]], 5, '#f0c9a0', { seed: 964, shadow: 0, dash: [16, 12], raw: true });
    K.save(); K.translate(0, -70); K.scale(1, 1 - 1.7 * bk); PK.paper(K, [[-180, 0], [180, 0], [150, 104], [-150, 104]], '#8f4d28', { seed: 966, amp: 1.6 }); PK.ellipse(K, 0, 86, 22, 22, pal.star, { seed: 967, small: true }); K.restore(); K.restore();
  }
  // kalender(K, x, y, s, st): kalender dinding, pusat di (x, y), ≈ 300 × 360. st: bulan, tanggal, warna, lingkar (0..1 lingkaran merah), rot
  function kalender(K, x, y, s, st = {}) {
    K.save(); K.translate(x, y); K.rotate((st.rot ?? PK.wob(st.t || 0, 3, 1.2)) * D); K.scale(s, s); PK.rect(K, -150, -180, 300, 360, 22, '#fffaf0', { seed: 971 }); PK.paper(K, [[-150, -160], [-128, -180], [128, -180], [150, -160], [150, -84], [-150, -84]], st.warna || pal.pain, { seed: 972, rim: false, small: true, shadow: 0, raw: true });
    for (const rx of [-80, 80]) { PK.ellipse(K, rx, -180, 16, 16, '#9a9aa8', { seed: 973 + rx, small: true }); } if (st.bulan) PK.text(K, st.bulan, 0, -112, 44, '#fffaf0', { rim: false, font: HURUF });
    PK.text(K, String(st.tanggal ?? ''), 0, 110, 190, pal.ink, { rim: false, font: HURUF });
    const lg = cl(st.lingkar ?? 0); if (lg > 0) { const pts = []; for (let i = 0; i <= 40 * lg; i++) { const a = -2.2 + i / 40 * 6.9; pts.push([Math.cos(a) * 128, 44 + Math.sin(a) * 104]); } if (pts.length > 1) PK.line(K, pts, 12, pal.pain, { seed: 976, shadow: 0, raw: true }); } K.restore();
  }
  // amplop(K, x, y, s, st): amplop gaji, pusat di (x, y), ≈ 380 × 240. st: label, buka (0..1 tutup terbuka), keluar (0..1 uang menyembul), rot
  function amplop(K, x, y, s, st = {}) {
    const bk = cl(st.buka ?? 0), kl = cl(st.keluar ?? 0); K.save(); K.translate(x, y); K.rotate((st.rot || 0) * D); K.scale(s, s);
    PK.rect(K, -190, -120, 380, 240, 16, '#e9d7a8', { seed: 981 }); if (bk > 0.5) PK.paper(K, [[-190, -120], [190, -120], [0, -120 - 150 * (bk - 0.5) * 2]], '#dcc68c', { seed: 982, amp: 1.4 });
    if (kl > 0) { uang(K, -30, -110 - 120 * kl, 0.95, { rot: -6 }); uang(K, 40, -100 - 90 * kl, 0.95, { rot: 7 }); }
    PK.paper(K, [[-190, -120], [190, -120], [190, 120], [-190, 120]], '#f3e3b8', { seed: 984, amp: 1.6 }); PK.line(K, [[-190, 120], [0, -10], [190, 120]], 5, '#cdb67a', { seed: 985, shadow: 0, raw: true });
    if (bk <= 0.5) PK.paper(K, [[-190, -120], [190, -120], [0, -120 + 150 * (1 - bk * 2)]], '#e2cd96', { seed: 986, amp: 1.4 }); if (st.label) PK.plate(K, st.label, 0, 62, { size: 46, fill: pal.pain, color: '#fffaf0', rot: -3, font: HURUF }); K.restore();
  }
  // kopi(K, x, y, s, t): cangkir kopi beruap (alas cangkir di x, y)
  function kopi(K, x, y, s, t = 0) { K.save(); K.translate(x, y); K.scale(s, s); for (let i = 0; i < 2; i++) { const pts = []; for (let k = 0; k <= 8; k++) pts.push([-24 + i * 48 + Math.sin(k * 0.9 + t * 3 + i) * 12, -150 - k * 18]); PK.line(K, pts, 9, 'rgba(255,250,240,0.8)', { seed: 991 + i, shadow: 0, raw: true }); }
    PK.ellipse(K, 0, 6, 130, 22, '#fffaf0', { seed: 993 }); PK.line(K, [[86, -104], [136, -90], [128, -44], [80, -34]], 18, '#fffaf0', { seed: 994 }); PK.paper(K, [[-90, -130], [90, -130], [70, 0], [-70, 0]], '#fffaf0', { seed: 995, amp: 1.4 }); PK.ellipse(K, 0, -130, 86, 20, '#7a4a2a', { seed: 996, rim: false, small: true, shadow: 0 }); K.restore(); }
  // meja(K, x, y, w, col): meja bundar kafe (permukaan di x, y)
  function meja(K, x, y, w = 420, col = '#c98a5a') { PK.rect(K, x - 18, y, 36, 1600 - y, 6, '#7a4f2c', { seed: 997 }); PK.ellipse(K, x, 1596, w * 0.3, 20, '#7a4f2c', { seed: 998 }); PK.ellipse(K, x, y, w / 2, 30, col, { seed: 999, amp: 2 }); }
  const cl = v => Math.min(1, Math.max(0, v));


  // ════════ dinding akordeon, takarir pita lipat, transisi lipat, coretan tangan ════════
  // dindingLipat(K, t, col, o): dinding kertas akordeon (lipatan vertikal terang-gelap bergantian) + kilau cahaya yang bergeser pelan. o.lebar panel (bawaan 180)
  function dindingLipat(K, t, col = WARNA.krem, o = {}) {
    const w = o.lebar || 180; K.fillStyle = col; K.fillRect(0, 0, 1080, 1920);
    for (let i = 0, x = -w / 2; x < 1080 + w; i++, x += w) { const g = K.createLinearGradient(x, 0, x + w, 0); const a = i % 2 ? ton(col, -0.07) : ton(col, 0.06), b = i % 2 ? ton(col, 0.03) : ton(col, -0.03); g.addColorStop(0, a); g.addColorStop(1, b); K.fillStyle = g; K.fillRect(x, 0, w + 1, 1920); }
    for (let x = -w / 2; x < 1080 + w; x += w) { K.fillStyle = 'rgba(20,15,40,0.07)'; K.fillRect(x - 1, 0, 2, 1920); }
    const sx = 540 + Math.sin(t * 0.3) * 200, g2 = K.createRadialGradient(sx, 700, 50, sx, 700, 900); g2.addColorStop(0, 'rgba(255,255,255,0.22)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); K.fillStyle = g2; K.fillRect(0, 0, 1080, 1920);
  }
  // lantaiLipat(K, col, y): lantai dari strip lipat bertingkat (mulai y, bawaan 1560)
  function lantaiLipat(K, col, y = 1560) { for (let i = 0; i < 7; i++) PK.paper(K, [[-20, y + i * 58], [1100, y + i * 58], [1100, y + 60 + i * 58], [-20, y + 60 + i * 58]], ton(col, i % 2 ? -0.08 : 0.05 - i * 0.015), { seed: 1110 + i, raw: true, rim: false, small: true, shadow: i ? 0 : 0.7 }); PK.line(K, [[-20, y], [1100, y]], 3, 'rgba(255,255,255,0.5)', { shadow: 0, raw: true, seed: 5 }); }
  // coret(K, s, x, y, size, p, o): tulisan tangan spidol (Caveat Brush) yang muncul dari kiri; o.col, o.rot, o.garis (garis bawah coretan)
  function coret(K, s, x, y, size, p, o = {}) {
    if (p <= 0) return; K.save(); K.translate(x, y); K.rotate((o.rot || -3) * D); K.font = `400 ${size}px "${TANGAN}", Fallback, cursive`; const w = K.measureText(s).width, x0 = o.align === 'left' ? 0 : -w / 2;
    K.save(); K.beginPath(); K.rect(x0 - 10, -size, (w + 20) * cl(p), size * 2); K.clip(); K.fillStyle = o.col || WARNA.tinta; K.textAlign = 'left'; K.textBaseline = 'middle'; K.fillText(s, x0, 0); K.restore();
    if (o.garis && p > 0.6) { const q = cl((p - 0.6) / 0.4), pts = []; for (let i = 0; i <= 10 * q; i++) pts.push([x0 + w * i / 10, size * 0.5 + Math.sin(i * 1.7) * 4]); if (pts.length > 1) PK.line(K, pts, size * 0.08, o.col || WARNA.koral, { shadow: 0, raw: true, seed: 6 }); } K.restore();
  }
  // tempel(K, s, x, y, p, o): kertas catatan tempel persegi dengan sudut terlipat dan tulisan tangan. o.col, o.rot, o.size, o.w
  function tempel(K, s, x, y, p, o = {}) {
    if (p <= 0) return; const w = o.w || 300, size = o.size || 62, q = Math.min(1, p), col = o.col || '#ffe48a'; K.save(); K.translate(x, y); K.rotate(((o.rot ?? 4) + (1 - q) * 14) * D); K.scale(q * (p > 1 ? p : 1), q * (p > 1 ? p : 1));
    PK.paper(K, [[-w / 2, -w / 2], [w / 2, -w / 2], [w / 2, w / 2 - 54], [w / 2 - 54, w / 2], [-w / 2, w / 2]], col, { seed: 1120, raw: true, rim: false, tone: true }); PK.paper(K, [[w / 2, w / 2 - 54], [w / 2 - 54, w / 2], [w / 2 - 50, w / 2 - 50]], ton(col, -0.22), { seed: 1121, raw: true, rim: false, small: true, shadow: 0.5 });
    PK.rect(K, -60, -w / 2 - 14, 120, 34, 4, 'rgba(255,255,255,0.55)', { seed: 1122, raw: true, rim: false, small: true, shadow: 0 });
    K.font = `400 ${size}px "${TANGAN}", Fallback, cursive`; K.fillStyle = o.tinta || WARNA.tinta; K.textAlign = 'center'; K.textBaseline = 'middle'; const L = []; let cur = ''; for (const kw of s.split(' ')) { const n = cur ? cur + ' ' + kw : kw; if (cur && K.measureText(n).width > w * 0.84) { L.push(cur); cur = kw; } else cur = n; } if (cur) L.push(cur);
    L.forEach((l, i) => K.fillText(l, 0, (i - (L.length - 1) / 2) * size * 1.05)); K.restore();
  }
  // TAKARIR PITA LIPAT: tiap baris pita kertas bertepi lurus yang terbuka mengikuti kata, ujungnya terlipat ke belakang;
  // kata kunci berada di label lipat berwarna (dua nada + garis lipat). Menggantikan PK.captions, jadi adegan lama pun ikut berubah.
  const pegas = dt => dt < 0 ? 0 : 1 - Math.exp(-7 * dt) * Math.cos(13 * dt);
  let potong = [];                                                                       // waktu potongan adegan untuk transisi lipat (isi lewat KT.kertas.transisi([...]))
  function takarir(K, t, o = {}) {
    if (o.fibre !== false && PK.fibreOn !== false) PK.fibre(K, 0.42);
    if (!PK.capHide(t)) { const ph = PK.phrases(), ws = WORDS, p = ph.find(q => t >= q.show && t < q.end); if (p) {
      const C = PK.capStyle, fs = Math.round(p.fs * 0.92), ex = cl((t - (p.end - 0.14)) / 0.14), ys = p.lines.length === 1 ? [C.y1] : C.y2;
      K.save(); K.setTransform(1, 0, 0, 1, 0, 0);
      p.lines.forEach((L, li) => {
        const ta0 = Math.max(p.show, ws[L[0]].s - C.lead); if (t < ta0) return; K.font = PK.font(fs, 700); const sp = K.measureText(' ').width + fs * 0.12;
        const wd = L.map(i => K.measureText(String(ws[i].w).replace(/[—–]+$/, '')).width), tw = wd.reduce((a, b) => a + b, 0) + sp * (L.length - 1);
        let vis = 0, acc = 0; L.forEach((i, k) => { const ta = Math.max(ta0, ws[i].s - C.lead), u = cl((t - ta) / 0.16), e = 1 - Math.pow(1 - u, 3); if (u > 0) vis = acc + (wd[k] + (k ? sp : 0)) * e; acc += wd[k] + (k ? sp : 0); }); vis = Math.max(vis, Math.min(wd[0], 50));
        const h = fs * 1.22, rot = (li ? 1.6 : -1.8) * (p.n % 2 ? -1 : 1), x0 = -tw / 2 - 34, x1 = x0 + vis + 68, warnaPita = o.pita || '#fffaf0';
        K.save(); K.translate(540, ys[li] - ex * 26); K.rotate(rot * D); K.scale(1, 1 - ex); K.globalAlpha = Math.min(1, (p.show <= 0.001 ? 1 : 0) + (t - ta0) * 10);
        for (const [xa, d] of [[x0, -1], [x1, 1]]) PK.paper(K, [[xa, -h / 2 + 10], [xa + d * 46, -h / 2 + 10], [xa + d * 30, 0], [xa + d * 46, h / 2 + 10], [xa, h / 2 + 10]], ton(warnaPita, -0.2), { seed: 1130 + li, raw: true, rim: false, small: true, shadow: 0.6 });
        PK.paper(K, [[x0, -h / 2], [x1, -h / 2], [x1, h / 2], [x0, h / 2]], warnaPita, { seed: 1132 + li, raw: true, rim: false, shadow: 0.9, lift: 0.3 });
        PK.paper(K, [[x0, -h / 2], [x1, -h / 2], [x1, -h / 2 + h * 0.3], [x0, -h / 2 + h * 0.36]], 'rgba(20,15,40,0.045)', { seed: 1134, raw: true, rim: false, small: true, shadow: 0 });
        let xx = -tw / 2;
        L.forEach((i, k) => { const ta = Math.max(ta0, ws[i].s - C.lead), dt = t - ta, w = wd[k], kata = String(ws[i].w).replace(/[—–]+$/, '');
          if (dt >= 0) { const em = p.em.includes(i), s2 = ta <= 0.001 ? 1 : 0.55 + 0.45 * pegas(dt);
            if (em) { const hc = C.hi[p.n % C.hi.length], q = cl(dt / 0.14), hw = w / 2 + 18, hh = fs * 0.56; K.save(); K.translate(xx + w / 2, -fs * 0.02); K.rotate((p.n % 2 ? 3 : -3) * D); K.scale(q, 1);
              PK.paper(K, [[-hw, -hh], [hw, -hh + 6], [hw - 4, hh], [-hw + 4, hh - 6]], hc, { seed: 1140 + i, raw: true, rim: false, shadow: 0.8 }); PK.paper(K, [[0, -hh + 3], [hw, -hh + 6], [hw - 4, hh], [2, hh - 3]], ton(hc, -0.12), { seed: 1141, raw: true, rim: false, small: true, shadow: 0 });
              PK.line(K, [[1, -hh + 3], [1, hh - 3]], 2.5, 'rgba(20,15,40,0.22)', { shadow: 0, raw: true, seed: 5 }); K.restore(); }
            K.save(); K.translate(xx + w / 2, fs * 0.34); K.scale(s2, s2); K.textAlign = 'center'; K.textBaseline = 'alphabetic'; K.fillStyle = em ? '#fffaf0' : (o.tinta || WARNA.tinta);
            if (em) { K.lineWidth = fs * 0.1; K.strokeStyle = 'rgba(20,15,40,0.25)'; K.lineJoin = 'round'; K.strokeText(kata, 0, 3); } K.fillText(kata, 0, 0); K.restore(); }
          xx += w + sp; });
        K.restore(); });
      K.restore(); } }
    for (const tc of potong) lipatPindah(K, t, tc);
  }
  // lipatPindah(K, t, tc, col): transisi: selembar kertas terlipat masuk dari pojok kanan atas, menutup layar tepat di tc, lalu terlipat keluar ke kiri bawah
  function lipatPindah(K, t, tc, col) {
    const d0 = 0.26, d1 = 0.3; if (t < tc - d0 || t > tc + d1) return; const pre = t < tc, u = pre ? E.inOutCubic((t - (tc - d0)) / d0) : E.inOutCubic((t - tc) / d1);
    const lw = col || [WARNA.mustar, WARNA.koral, WARNA.toska, WARNA.lila][potong.indexOf(tc) % 4], d = lerp(1150, -1990, u), R = 4200, P0 = [d, 0];
    K.save(); K.setTransform(1, 0, 0, 1, 0, 0); K.beginPath();
    const A = [P0[0] - R, P0[1] - R], B = [P0[0] + R, P0[1] + R], s = pre ? 1 : -1; K.moveTo(A[0], A[1]); K.lineTo(B[0], B[1]); K.lineTo(B[0] + s * R, B[1] - s * R); K.lineTo(A[0] + s * R, A[1] - s * R); K.closePath();
    K.shadowColor = 'rgba(20,15,40,0.35)'; K.shadowBlur = 40; K.fillStyle = lw; K.fill(); K.shadowColor = 'transparent';
    K.beginPath(); const w = 70, n = [s * 0.7071, -s * 0.7071]; K.moveTo(A[0], A[1]); K.lineTo(B[0], B[1]); K.lineTo(B[0] + n[0] * w, B[1] + n[1] * w); K.lineTo(A[0] + n[0] * w, A[1] + n[1] * w); K.closePath(); K.fillStyle = ton(lw, -0.18); K.fill();
    K.strokeStyle = 'rgba(255,255,255,0.55)'; K.lineWidth = 3; K.beginPath(); K.moveTo(A[0], A[1]); K.lineTo(B[0], B[1]); K.stroke();
    K.save(); K.beginPath(); K.moveTo(A[0], A[1]); K.lineTo(B[0], B[1]); K.lineTo(B[0] + s * R, B[1] - s * R); K.lineTo(A[0] + s * R, A[1] - s * R); K.closePath(); K.clip();   // pola lipatan + bangau di lembar penutup
    K.strokeStyle = 'rgba(20,15,40,0.08)'; K.lineWidth = 3; for (let k = -2000; k < 3000; k += 270) { K.beginPath(); K.moveTo(k, 0); K.lineTo(k + 1920, 1920); K.stroke(); K.beginPath(); K.moveTo(k + 1920, 0); K.lineTo(k, 1920); K.stroke(); }
    K.restore(); K.restore(); K.save(); K.setTransform(1, 0, 0, 1, 0, 0); K.beginPath(); K.moveTo(A[0], A[1]); K.lineTo(B[0], B[1]); K.lineTo(B[0] + s * R, B[1] - s * R); K.lineTo(A[0] + s * R, A[1] - s * R); K.closePath(); K.clip(); bangau(K, 540, 960, 1.3, { t, warna: '#fffaf0' }); K.restore();
  }
  const transisi = (daftar) => { potong = daftar.slice(); };
  PK.captionsLama = PK.captions; PK.captions = takarir;
  // ════════ ORIGAMI: kertas lipat bertepi lurus dan tajam (kebalikan tepi sobek), dengan bidang lipatan dua nada dan garis lipat ════════
  const ton = (hex, f) => { const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)); return 'rgb(' + v.map(x => Math.round(f > 0 ? x + (255 - x) * f : x * (1 + f))).join(',') + ')'; };
  const LP = { raw: true, rim: false }, LB = { raw: true, rim: false, shadow: 0, small: true };
  const garisLipat = (K, a, b, al = 0.2) => PK.line(K, [a, b], 2.5, `rgba(20,15,40,${al})`, { shadow: 0, raw: true, seed: 5 });
  // faset(K, pts, col, bidang, lipatan, o): bentuk origami. bidang = [[pts, nada]] (nada -0.3 gelap … 0.3 terang), lipatan = [[a, b]] garis lipat
  function faset(K, pts, col, bidang = [], lipatan = [], o = {}) {
    PK.paper(K, pts, col, Object.assign({ seed: 1001 }, LP, o)); bidang.forEach(([q, n], i) => PK.paper(K, q, ton(col, n), Object.assign({ seed: 1002 + i }, LB))); lipatan.forEach(([a, b]) => garisLipat(K, a, b));
  }
  // bangau(K, x, y, s, st): bangau origami, pusat badan di (x, y), ≈ 370 px lebar. st: t (kepak sayap), warna, flip, kepak (false = sayap diam)
  function bangau(K, x, y, s, st = {}) {
    const col = st.warna || '#fffaf0', f = st.kepak === false ? 0.2 : (Math.sin((st.t || 0) * 7 + (st.seed || 0)) + 1) / 2, wy = lerp(-175, 40, f);
    K.save(); K.translate(x, y + Math.sin((st.t || 0) * 2 + (st.seed || 0)) * 8 * s); K.scale(s * (st.flip || 1), s);
    PK.paper(K, [[-30, 8], [50, 8], [78, wy * 0.82]], ton(col, -0.22), Object.assign({ seed: 1010 }, LP));
    faset(K, [[60, 10], [178, -92], [108, 4]], col, [[[[60, 10], [178, -92], [96, -30]], -0.12]], [], { seed: 1011 });
    faset(K, [[-60, 10], [-150, -112], [-116, -18]], col, [[[[-60, 10], [-150, -112], [-96, -40]], 0.1]], [], { seed: 1012 }); PK.paper(K, [[-150, -112], [-206, -90], [-148, -86]], ton(col, -0.3), Object.assign({ seed: 1013 }, LB));
    faset(K, [[-62, 10], [62, 10], [0, 74]], col, [[[[0, 10], [62, 10], [0, 74]], -0.16]], [[[0, 10], [0, 74]]], { seed: 1014 });
    faset(K, [[-44, 10], [42, 10], [16, wy]], col, [[[[0, 10], [42, 10], [16, wy]], -0.08]], [[[0, 10], [16, wy]]], { seed: 1015 }); K.restore();
  }
  // perahu(K, x, y, s, st): perahu kertas (alas di x, y), bergoyang. st: t, warna
  function perahu(K, x, y, s, st = {}) {
    const col = st.warna || '#fffaf0', t = st.t || 0; K.save(); K.translate(x, y + Math.sin(t * 2.2) * 6 * s); K.rotate(Math.sin(t * 1.6) * 0.05); K.scale(s, s);
    faset(K, [[-62, -70], [62, -70], [0, -190]], col, [[[[0, -70], [62, -70], [0, -190]], -0.14]], [[[0, -70], [0, -190]]], { seed: 1020 });
    faset(K, [[-170, -74], [170, -74], [96, 0], [-96, 0]], col, [[[[0, -74], [170, -74], [96, 0], [0, 0]], -0.12], [[[-170, -74], [-62, -70], [-96, 0]], 0.1]], [[[0, -74], [0, 0]], [[-62, -70], [-96, 0]], [[62, -70], [96, 0]]], { seed: 1021 }); K.restore();
  }
  // pesawat(K, x, y, s, st): pesawat kertas menghadap kanan, pusat di (x, y). st: rot (derajat), warna, flip
  function pesawat(K, x, y, s, st = {}) {
    const col = st.warna || '#fffaf0'; K.save(); K.translate(x, y); K.rotate((st.rot || 0) * D); K.scale(s * (st.flip || 1), s);
    PK.paper(K, [[160, 0], [-70, 0], [-96, 44]], ton(col, -0.3), Object.assign({ seed: 1030 }, LP));
    faset(K, [[160, 0], [-130, -78], [-70, 0]], col, [], [], { seed: 1031 }); faset(K, [[160, 0], [-70, 0], [-130, 62]], ton(col, -0.12), [], [[[160, 0], [-70, 0]]], { seed: 1032 }); K.restore();
  }
  // terbang(t, t0, dari, ke, d): lintasan melengkung pesawat/bangau dari titik ke titik: {x, y, rot, ada}
  function terbang(t, t0, dari, ke, d = 1.2) { const u = cl((t - t0) / d), e = u * u * (3 - 2 * u), h = -Math.abs(ke[0] - dari[0]) * 0.22, x = lerp(dari[0], ke[0], e), y = lerp(dari[1], ke[1], e) + h * Math.sin(e * Math.PI), dx = (ke[0] - dari[0]), dy = (ke[1] - dari[1]) + h * Math.PI * Math.cos(e * Math.PI); return { x, y, rot: Math.atan2(dy, dx) / D, ada: t >= t0 && u < 1 }; }
  // kupu(K, x, y, s, st): kupu-kupu origami mengepak. st: t, warna
  function kupu(K, x, y, s, st = {}) {
    const col = st.warna || '#ffd54a', t = st.t || 0, k = 0.25 + 0.75 * Math.abs(Math.sin(t * 9 + (st.seed || 0))); K.save(); K.translate(x + Math.sin(t * 1.7 + (st.seed || 0)) * 20 * s, y + Math.cos(t * 2.3 + (st.seed || 0)) * 14 * s); K.rotate(Math.sin(t * 1.3) * 0.2); K.scale(s, s);
    for (const sx of [-1, 1]) { K.save(); K.scale(sx * k, 1); faset(K, [[0, -8], [96, -84], [84, 6]], col, [[[[0, -8], [84, 6], [60, -30]], -0.14]], [], { seed: 1040 }); faset(K, [[0, 0], [70, 14], [50, 78]], ton(col, -0.08), [], [], { seed: 1041 }); K.restore(); }
    PK.paper(K, [[-7, -40], [7, -40], [5, 60], [-5, 60]], ton(col, -0.4), Object.assign({ seed: 1042 }, LB)); K.restore();
  }
  // hatiLipat(K, x, y, s, st): hati origami, pusat di (x, y), ≈ 220 px lebar. st: warna, rot, denyut (t)
  function hatiLipat(K, x, y, s, st = {}) {
    const col = st.warna || pal.pain, q = s * (1 + (st.denyut != null ? 0.05 * Math.sin(st.denyut * 7) : 0)); K.save(); K.translate(x, y); K.rotate((st.rot || 0) * D); K.scale(q, q);
    faset(K, [[0, 100], [-112, -8], [-112, -60], [-72, -100], [-30, -100], [0, -66], [30, -100], [72, -100], [112, -60], [112, -8]], col,
      [[[[0, 100], [112, -8], [112, -60], [72, -100], [30, -100], [0, -66]], -0.14], [[[-112, -60], [-72, -100], [-72, -60]], 0.18], [[[112, -60], [72, -100], [72, -60]], 0.05], [[[-30, -100], [0, -66], [-30, -66]], 0.12]], [[[0, -66], [0, 100]], [[-112, -8], [0, -66]], [[112, -8], [0, -66]]], { seed: 1050 }); K.restore();
  }
  // gunungLipat(K, alas, daftar): gunung origami. daftar = [[x, lebar, tinggi, warna, salju]]
  function gunungLipat(K, alas, daftar) {
    daftar.forEach(([x, w, h, col, salju], i) => { faset(K, [[x - w / 2, alas], [x + w / 2, alas], [x + w * 0.06, alas - h]], col, [[[[x + w * 0.1, alas], [x + w / 2, alas], [x + w * 0.06, alas - h]], -0.16]], [[[x + w * 0.1, alas], [x + w * 0.06, alas - h]]], { seed: 1060 + i });
      if (salju !== false) faset(K, [[x + w * 0.06, alas - h], [x - w * 0.13, alas - h * 0.62], [x - w * 0.03, alas - h * 0.7], [x + w * 0.07, alas - h * 0.6], [x + w * 0.16, alas - h * 0.7], [x + w * 0.2, alas - h * 0.66]], '#fffaf0', [[[[x + w * 0.06, alas - h], [x + w * 0.07, alas - h * 0.6], [x + w * 0.16, alas - h * 0.7], [x + w * 0.2, alas - h * 0.66]], -0.1]], [], { seed: 1070 + i, shadow: 0, small: true }); });
  }
  // matahariLipat(K, x, y, r, t, col): matahari origami: baling segi delapan dua nada yang berputar pelan
  function matahariLipat(K, x, y, r, t, col = '#ffd54a') { K.save(); K.translate(x, y); K.rotate(t * 0.15); for (let i = 0; i < 8; i++) { const a = i * 45 * D, b = (i + 1) * 45 * D; PK.paper(K, [[0, 0], [Math.cos(a) * r, Math.sin(a) * r], [Math.cos(a + 22.5 * D) * r * 1.22, Math.sin(a + 22.5 * D) * r * 1.22], [Math.cos(b) * r, Math.sin(b) * r]], ton(col, i % 2 ? -0.12 : 0.12), Object.assign({ seed: 1080 + i }, i ? LB : LP)); } K.restore(); }
  // lipatan(K, t, {langit, tanah, gunung}): latar luar ruang origami: langit, matahari lipat, gunung berbidang, bangau terbang, tanah berlipat kipas. Lantai di y 1560.
  function lipatan(K, t, o = {}) {
    dindingLipat(K, t, o.langit || '#bfe6f2', { lebar: 260 }); matahariLipat(K, 840, 700, 86, t);
    gunungLipat(K, 1562, o.gunung || [[250, 620, 560, '#7fb7a6'], [800, 700, 430, '#5f9f93'], [540, 520, 330, '#9ccdb9', false]]);
    for (let i = 0; i < 3; i++) bangau(K, ((t * (60 + i * 22) + i * 420) % 1500) - 200, 640 + i * 120 + (i % 2) * 40, 0.34 + i * 0.07, { t: t + i, seed: i * 2 });
    const tn = o.tanah || '#8fd08a'; for (let i = 0; i < 6; i++) PK.paper(K, [[-20, 1560 + i * 62], [1100, 1560 + i * 62], [1100, 1624 + i * 62], [-20, 1624 + i * 62]], ton(tn, i % 2 ? -0.1 : 0.06), Object.assign({ seed: 1090 + i }, LB, { shadow: i ? 0 : 0.6 }));
  }
  // buka(K, x, y, w, h, p, col, isi, o): lembar terlipat empat yang membuka (p 0 → 1): ke samping dulu, lalu ke bawah. isi(K) digambar di pusat (0, 0) setelah terbuka.
  // Setelah terbuka tetap terlihat garis lipat silang dan dua bidang sedikit lebih gelap. o: rot, lipatSudut (true = sudut kanan atas terlipat)
  function buka(K, x, y, w, h, p, col, isi, o = {}) {
    if (p <= 0) return; const a = cl(p * 2), b = cl(p * 2 - 1), hw = w / 2, hh = h / 2; K.save(); K.translate(x, y); K.rotate((o.rot || 0) * D);
    const kuad = (qx, qy, n, sd) => PK.paper(K, [[qx, qy], [qx + hw, qy], [qx + hw, qy + hh], [qx, qy + hh]], ton(col, n), Object.assign({ seed: sd }, LB));
    K.save(); K.shadowColor = 'rgba(35,30,55,0.3)'; K.shadowBlur = 16; K.shadowOffsetY = 10; K.fillStyle = col; K.fillRect(-hw, -hh, hw * (1 + a), hh * (1 + b)); K.restore();
    kuad(-hw, -hh, 0.04, 1101); if (a > 0.03) { K.save(); K.scale(a, 1); kuad(0, -hh, -0.05 - 0.2 * (1 - a), 1102); K.restore(); }
    if (b > 0.03) { K.save(); K.translate(0, 0); K.scale(1, b); kuad(-hw, 0, -0.07 - 0.2 * (1 - b), 1103); K.save(); K.scale(a, 1); kuad(0, 0, 0.02 - 0.2 * (1 - b), 1104); K.restore(); K.restore(); }
    if (a > 0.5) garisLipat(K, [0, -hh], [0, -hh + hh * (1 + b)], 0.16); if (b > 0.5) garisLipat(K, [-hw, 0], [hw, 0], 0.16);
    if (p >= 1 && o.lipatSudut !== false) { const c = Math.min(hw, hh) * 0.34; PK.paper(K, [[hw - c, -hh], [hw, -hh + c], [hw - c, -hh + c]], ton(col, -0.2), Object.assign({ seed: 1105 }, LP, { shadow: 0.7 })); }
    if (isi && b > 0.85) { K.save(); K.globalAlpha *= cl((b - 0.85) / 0.15); isi(K); K.restore(); } K.restore();
  }
  return { wajah, orang, hati, koin, kamar, balon, kafe, kantor, layarHP, pesan, uang, hp, dompet, kalender, amplop, kopi, meja, ton, faset, garisLipat, bangau, perahu, pesawat, terbang, kupu, hatiLipat, gunungLipat, matahariLipat, lipatan, buka, WARNA, HURUF, TANGAN, dindingLipat, lantaiLipat, coret, tempel, takarir, lipatPindah, transisi };
})();
