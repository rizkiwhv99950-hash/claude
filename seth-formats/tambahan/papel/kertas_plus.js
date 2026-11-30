// kertas_plus.js: tambahan untuk format Guntingan Kertas (papel). Pemeran channel dalam gaya kertas sobek, memakai primitif PK.
//   KT.kertas.orang  (pria / wanita dewasa)   KT.kertas.hati  (Si Hati)   KT.kertas.koin  (Si Koin)   Si Otak = PK.brain bawaan kit
//   KT.kertas.kamar  (latar kamar)            KT.kertas.balon (balon ucapan kertas)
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
  return { wajah, orang, hati, koin, kamar, balon };
})();
