// kertas_plus.js: tambahan untuk format Guntingan Kertas (papel). Pemeran channel dalam gaya kertas sobek, memakai primitif PK.
//   KT.kertas.orang  (pria / wanita dewasa)   KT.kertas.hati  (Si Hati)   KT.kertas.koin  (Si Koin)   Si Otak = PK.brain bawaan kit
//   Latar: KT.kertas.kamar · kafe · kantor · layarHP (+ pesan untuk gelembung chat)     KT.kertas.balon (balon ucapan kertas)
//   Properti: KT.kertas.hp · dompet · kalender · amplop · uang · kopi · meja
// Dimuat SETELAH paper_kit.js. Semua fungsi murni dari t. Tiap potongan memakai seed tetap supaya tepinya tidak bergetar.
KT.kertas = (() => {
  const D = Math.PI / 180, pal = PK.pal, G = PK.geo, KECIL = { rim: false, small: true };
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
    const t = st.t || 0, wn = st.jenis === 'wanita', P = Object.assign({ kulit: pal.skin, rambut: wn ? '#5a2d1a' : '#2f2540', baju: wn ? '#ef5b7b' : '#3cc9a8', celana: wn ? '#6b5bd6' : '#3f5fb0', sepatu: pal.shoe }, st.warna), flip = st.flip || 1;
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
    if (st.tanda) PK.text(K, st.tanda, 0, 110, 40, '#b87400', { rim: false, font: 'Nunito' }); K.restore();
  }
  // kamar(K, t, {malam, dinding, lantai}): latar kamar dari kertas (koordinat layar; panggil di back). Lantai di y 1560.
  function kamar(K, t, o = {}) {
    const malam = !!o.malam; PK.bg.wall(K, t, o.dinding || (malam ? '#3b3f78' : '#ffe2c2'), { floor: false });
    PK.rect(K, -40, 1560, 1160, 420, 0, o.lantai || (malam ? '#5a4a86' : '#d99a6c'), { seed: 601, amp: 3 }); PK.rect(K, -40, 1532, 1160, 36, 0, malam ? '#2c2f5e' : '#fff3e2', { seed: 602, amp: 1.5 });
    PK.rect(K, 90, 560, 300, 380, 18, '#fffaf0', { seed: 604 }); PK.rect(K, 112, 582, 256, 336, 10, malam ? '#1c2150' : '#9fd8ec', { seed: 605, rim: false, small: true, shadow: 0.4 });
    if (malam) { PK.ellipse(K, 290, 680, 46, 46, '#ffe9a8', { seed: 606, small: true }); for (const [sx, sy, ph] of [[150, 640, 0], [200, 800, 1], [320, 840, 2], [160, 880, 3]]) PK.sparkle(K, sx, sy, 10 + 4 * Math.sin(t * 3 + ph), '#fff3b0', t * 20 + ph * 30); }
    else { PK.ellipse(K, 290, 680, 44, 44, pal.sun, { seed: 607, small: true }); PK.cloud(K, 150 + Math.sin(t * 0.4) * 14, 800, 0.45); }
    PK.line(K, [[240, 584], [240, 916]], 12, '#fffaf0', { seed: 608, shadow: 0.4 }); PK.line(K, [[114, 750], [366, 750]], 12, '#fffaf0', { seed: 609, shadow: 0.4 });
    PK.ellipse(K, 540, 1760, 430, 64, malam ? '#7a68ad' : '#ef8a7a', { seed: 610, amp: 2.4 });
  }
  // balon(K, str, x, y, o): balon ucapan dari kertas dengan ekor. o: size, fill, color, rot, p (0..1 skala muncul), dir (-1 ekor ke kiri)
  function balon(K, str, x, y, o = {}) {
    const p = o.p ?? 1; if (p <= 0) return; const size = o.size || 52, d = o.dir || 1; K.save(); K.font = PK.font(size, 900, 'Nunito'); const w = K.measureText(str).width + size * 1.1, h = size * 1.7; K.restore();
    K.save(); K.translate(x, y); K.rotate((o.rot || 0) * D); K.scale(p, p); PK.paper(K, [[d * 10, h / 2 - 8], [d * 54, h / 2 + 46], [d * 62, h / 2 - 8]], o.fill || '#fffaf0', { seed: 701, amp: 1 }); PK.rect(K, -w / 2, -h / 2, w, h, 26, o.fill || '#fffaf0', { seed: 702 + str.length, amp: 2 });
    PK.text(K, str, 0, size * 0.34, size, o.color || pal.ink, { rim: false, font: 'Nunito' }); K.restore();
  }

  // ════════ latar tambahan (koordinat layar, panggil di back). Lantai di y 1560. ════════
  const lantai = (K, col, lis) => { PK.rect(K, -40, 1560, 1160, 420, 0, col, { seed: 601, amp: 3 }); PK.rect(K, -40, 1532, 1160, 36, 0, lis, { seed: 602, amp: 1.5 }); };
  // kafe(K, t, {dinding, papan}): kafe hangat: jendela bertenda, dua lampu gantung berayun, papan menu (o.papan = judulnya)
  function kafe(K, t, o = {}) {
    PK.bg.wall(K, t, o.dinding || '#f3d6b3', { floor: false }); lantai(K, '#a9744c', '#fff3e2');
    PK.rect(K, 70, 600, 420, 500, 20, '#fffaf0', { seed: 801 }); PK.rect(K, 94, 624, 372, 452, 10, '#bfe6f2', { seed: 802, rim: false, small: true, shadow: 0.4 });
    for (const [bx, bh, c] of [[110, 190, '#8fb7c9'], [200, 260, '#7aa6ba'], [300, 170, '#9cc3d3'], [380, 230, '#86b0c2']]) PK.rect(K, bx, 1076 - bh, 74, bh, 6, c, { seed: 803 + bx, rim: false, small: true, shadow: 0 });
    PK.line(K, [[280, 626], [280, 1074]], 12, '#fffaf0', { seed: 808, shadow: 0.4 });
    for (let i = 0; i < 7; i++) PK.paper(K, [[60 + i * 63, 560], [123 + i * 63, 560], [123 + i * 63, 650], [91 + i * 63, 676], [60 + i * 63, 650]], i % 2 ? '#fffaf0' : '#ef5b7b', { seed: 810 + i, amp: 1.2 });
    [[640, '#3cc9a8', 1], [900, '#ffd54a', 2]].forEach(([x, c, sd]) => { K.save(); K.translate(x, 0); K.rotate(PK.wob(t, sd, 2.2) * D); PK.line(K, [[0, 0], [0, 470]], 6, pal.ink, { seed: 820 + sd, shadow: 0.3 }); PK.paper(K, [[-72, 560], [72, 560], [40, 462], [-40, 462]], c, { seed: 822 + sd, amp: 1.6 }); PK.ellipse(K, 0, 566, 26, 18, '#fff3b0', { seed: 824 + sd, small: true }); K.restore(); });
    PK.rect(K, 650, 690, 340, 380, 16, '#2c2950', { seed: 830 }); if (o.papan) PK.text(K, o.papan, 820, 770, 54, '#fffaf0', { rim: false, font: 'Nunito' }); for (let i = 0; i < 4; i++) { PK.line(K, [[690, 830 + i * 56], [690 + 150 + (i * 37) % 70, 830 + i * 56]], 9, 'rgba(255,250,240,0.75)', { seed: 832 + i, shadow: 0 }); PK.line(K, [[900, 830 + i * 56], [950, 830 + i * 56]], 9, '#ffd54a', { seed: 838 + i, shadow: 0 }); }
  }
  // kantor(K, t, {dinding}): kantor: jendela dengan gedung, jam dinding yang berjalan, meja dengan monitor grafik, tanaman
  function kantor(K, t, o = {}) {
    PK.bg.wall(K, t, o.dinding || '#dbe7f0', { floor: false }); lantai(K, '#8d93a6', '#f4f7fa');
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
    PK.bg.wall(K, t, o.latar || '#bfe3d6', { floor: false }); PK.rect(K, 150, 480, 780, 1250, 72, pal.ink, { seed: 901, amp: 2 }); PK.rect(K, 182, 516, 716, 1178, 46, o.layar || '#fffaf0', { seed: 902, rim: false, small: true, shadow: 0 });
    PK.paper(K, [[182, 562], [228, 516], [852, 516], [898, 562], [898, 690], [182, 690]], o.kepala || '#6b5bd6', { seed: 903, rim: false, small: true, shadow: 0, raw: true }); PK.rect(K, 450, 528, 180, 30, 15, pal.ink, { seed: 904, rim: false, small: true, shadow: 0 });
    PK.ellipse(K, 262, 630, 40, 40, '#fffaf0', { seed: 905, rim: false, small: true, shadow: 0.4 }); if (o.avatar) { K.save(); K.translate(262, 630); o.avatar(K); K.restore(); }
    if (o.nama) PK.text(K, o.nama, 326, 628, 46, '#fffaf0', { rim: false, font: 'Nunito', align: 'left' }); if (o.status) PK.text(K, o.status, 326, 670, 28, 'rgba(255,250,240,0.8)', { rim: false, font: 'Nunito', weight: 700, align: 'left' });
    return { x: 182, y: 690, w: 716, h: 1004 };
  }
  // pesan(K, daftar, t, R, o): gelembung chat kertas di dalam kotak R. daftar = [{t0, sisi: 'aku'|'dia', teks}, {t0, catatan: 'Dibaca 23.47'}]
  function pesan(K, daftar, t, R, o = {}) {
    const size = o.size || 44; let y = R.y + 36; K.save(); K.font = PK.font(size, 800, 'Nunito');
    for (const m of daftar) { const p = PK.pop(t, m.t0); if (p <= 0.001) continue;
      if (m.catatan) { K.save(); K.translate(R.x + R.w - 150, y + 26); K.scale(p, p); PK.plate(K, m.catatan, 0, 0, { size: 30, fill: '#ffd54a', rot: -2, font: 'Nunito' }); K.restore(); y += 84; continue; }
      const L = []; let cur = ''; for (const w of m.teks.split(' ')) { const n = cur ? cur + ' ' + w : w; if (cur && K.measureText(n).width > R.w * 0.66) { L.push(cur); cur = w; } else cur = n; } if (cur) L.push(cur);
      const bw = Math.max(...L.map(l => K.measureText(l).width)) + 60, bh = L.length * size * 1.2 + 44, aku = m.sisi === 'aku', bx = aku ? R.x + R.w - 30 - bw : R.x + 30;
      K.save(); K.translate(aku ? bx + bw : bx, y + bh); K.scale(p, p); K.translate(-(aku ? bx + bw : bx), -(y + bh)); PK.rect(K, bx, y, bw, bh, 28, aku ? (o.aku || '#3cc9a8') : (o.dia || '#e9e4f5'), { seed: 920 + m.teks.length, amp: 1.6 });
      L.forEach((l, i) => PK.text(K, l, bx + 30, y + 22 + size * 0.86 + i * size * 1.2, size, aku ? '#fffaf0' : pal.ink, { rim: false, font: 'Nunito', weight: 800, align: 'left' })); K.restore(); y += bh + 24; }
    K.restore();
  }
  // ════════ properti ════════
  // uang(K, x, y, s, st): selembar uang kertas, pusat di (x, y). st: rot, warna, tanda
  function uang(K, x, y, s, st = {}) { K.save(); K.translate(x, y); K.rotate((st.rot || 0) * D); K.scale(s, s); PK.rect(K, -120, -62, 240, 124, 12, st.warna || '#7fd0a0', { seed: 941, amp: 1.4 }); PK.rect(K, -104, -46, 208, 92, 6, 'rgba(47,138,90,0.25)', { seed: 942, rim: false, small: true, shadow: 0 }); PK.ellipse(K, 0, 0, 36, 36, '#d9f5e3', { seed: 943, rim: false, small: true, shadow: 0.3 }); PK.text(K, st.tanda || 'Rp', 0, 12, 34, '#2f8a5a', { rim: false, font: 'Nunito' }); K.restore(); }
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
    for (const rx of [-80, 80]) { PK.ellipse(K, rx, -180, 16, 16, '#9a9aa8', { seed: 973 + rx, small: true }); } if (st.bulan) PK.text(K, st.bulan, 0, -112, 44, '#fffaf0', { rim: false, font: 'Nunito' });
    PK.text(K, String(st.tanggal ?? ''), 0, 110, 190, pal.ink, { rim: false, font: 'Nunito' });
    const lg = cl(st.lingkar ?? 0); if (lg > 0) { const pts = []; for (let i = 0; i <= 40 * lg; i++) { const a = -2.2 + i / 40 * 6.9; pts.push([Math.cos(a) * 128, 44 + Math.sin(a) * 104]); } if (pts.length > 1) PK.line(K, pts, 12, pal.pain, { seed: 976, shadow: 0, raw: true }); } K.restore();
  }
  // amplop(K, x, y, s, st): amplop gaji, pusat di (x, y), ≈ 380 × 240. st: label, buka (0..1 tutup terbuka), keluar (0..1 uang menyembul), rot
  function amplop(K, x, y, s, st = {}) {
    const bk = cl(st.buka ?? 0), kl = cl(st.keluar ?? 0); K.save(); K.translate(x, y); K.rotate((st.rot || 0) * D); K.scale(s, s);
    PK.rect(K, -190, -120, 380, 240, 16, '#e9d7a8', { seed: 981 }); if (bk > 0.5) PK.paper(K, [[-190, -120], [190, -120], [0, -120 - 150 * (bk - 0.5) * 2]], '#dcc68c', { seed: 982, amp: 1.4 });
    if (kl > 0) { uang(K, -30, -110 - 120 * kl, 0.95, { rot: -6 }); uang(K, 40, -100 - 90 * kl, 0.95, { rot: 7 }); }
    PK.paper(K, [[-190, -120], [190, -120], [190, 120], [-190, 120]], '#f3e3b8', { seed: 984, amp: 1.6 }); PK.line(K, [[-190, 120], [0, -10], [190, 120]], 5, '#cdb67a', { seed: 985, shadow: 0, raw: true });
    if (bk <= 0.5) PK.paper(K, [[-190, -120], [190, -120], [0, -120 + 150 * (1 - bk * 2)]], '#e2cd96', { seed: 986, amp: 1.4 }); if (st.label) PK.plate(K, st.label, 0, 62, { size: 46, fill: pal.pain, color: '#fffaf0', rot: -3, font: 'Nunito' }); K.restore();
  }
  // kopi(K, x, y, s, t): cangkir kopi beruap (alas cangkir di x, y)
  function kopi(K, x, y, s, t = 0) { K.save(); K.translate(x, y); K.scale(s, s); for (let i = 0; i < 2; i++) { const pts = []; for (let k = 0; k <= 8; k++) pts.push([-24 + i * 48 + Math.sin(k * 0.9 + t * 3 + i) * 12, -150 - k * 18]); PK.line(K, pts, 9, 'rgba(255,250,240,0.8)', { seed: 991 + i, shadow: 0, raw: true }); }
    PK.ellipse(K, 0, 6, 130, 22, '#fffaf0', { seed: 993 }); PK.line(K, [[86, -104], [136, -90], [128, -44], [80, -34]], 18, '#fffaf0', { seed: 994 }); PK.paper(K, [[-90, -130], [90, -130], [70, 0], [-70, 0]], '#fffaf0', { seed: 995, amp: 1.4 }); PK.ellipse(K, 0, -130, 86, 20, '#7a4a2a', { seed: 996, rim: false, small: true, shadow: 0 }); K.restore(); }
  // meja(K, x, y, w, col): meja bundar kafe (permukaan di x, y)
  function meja(K, x, y, w = 420, col = '#c98a5a') { PK.rect(K, x - 18, y, 36, 1600 - y, 6, '#7a4f2c', { seed: 997 }); PK.ellipse(K, x, 1596, w * 0.3, 20, '#7a4f2c', { seed: 998 }); PK.ellipse(K, x, y, w / 2, 30, col, { seed: 999, amp: 2 }); }
  const cl = v => Math.min(1, Math.max(0, v));
  return { wajah, orang, hati, koin, kamar, balon, kafe, kantor, layarHP, pesan, uang, hp, dompet, kalender, amplop, kopi, meja };
})();
