// Adegan awal format Guntingan Kertas: "Tanggal muda, hati bilang: jajan aja dulu. Tanggal tua, dompet bilang: sabar ya."
// Kerangka dua adegan untuk dicontoh: tokoh berdiri di lantai (y 1590 di ruang adegan), panggung terisi, tiap kata bertekanan menambah satu hal.
// Identitas format: judul membuka lipatan (Kp.buka), satu benda origami per adegan, coretan tangan (Kp.coret / Kp.tempel), transisi lipat di tiap potongan.
(() => {
  const Kp = KT.kertas, W = Kp.WARNA, a0 = 0, b0 = CUT_B, T = (w, fb, from = 0) => KT.T(w, fb, from);
  const T_HATI = T('hati', 0.9), T_JAJAN = T('jajan', 1.6), T_DOMPET = T('dompet', b0 + 0.9, b0), T_SABAR = T('sabar', b0 + 1.6, b0);
  Kp.transisi([b0]); cue(b0 - 0.22, 'whoosh', -6);
  cue(T_HATI, 'pop', -6); cue(T_JAJAN, 'pop', -4); cue(T_DOMPET, 'pop', -6); cue(T_SABAR, 'thud', -6);
  SC.muda = {
    noHeadline: () => true,
    back: (T_, K, t) => Kp.kamar(K, t, {}),
    draw(T_, K, t) {
      const p = PK.pop(t, a0 + 0.05), jj = t >= T_JAJAN;
      Kp.buka(K, 590, 640, 640, 156, (t - 0.1) / 0.6, W.toska, k => PK.text(k, 'TANGGAL MUDA', 0, 24, 66, '#fffaf0', { rim: false }), { rot: -2 });
      K.save(); K.translate(330, 1590); K.scale(p, p); Kp.orang(K, 0, 0, 0.98, { t, jenis: 'wanita', mouth: jj ? 'tawa' : 'senyum', look: [0.7, -0.2], alis: jj ? 0.6 : 0, lenganKanan: jj ? [150, 20] : [24, 30], lenganKiri: [20, 10] }); K.restore();
      const ph = PK.pop(t, T_HATI - 0.05); if (ph > 0.001) Kp.hati(K, 790, 1230, 1.5 * ph, { t, cinta: jj, angkat: jj ? 1 : 0.2, lompat: jj, look: [-0.6, 0] });
      const pb = PK.pop(t, T_JAJAN); if (pb > 0.001) Kp.balon(K, 'JAJAN!', 770, 850, { p: pb, rot: 5, size: 70, fill: W.mustar, dir: 1 });
      for (let i = 0; i < 3; i++) { const q = PK.pop(t, T_JAJAN + 0.15 + i * 0.12); if (q > 0.001) Kp.koin(K, 600 + i * 160, 1640 - Math.abs(Math.sin(t * 5 + i)) * 70, 0.45 * q, { t: t + i, senang: true }); }
      Kp.kupu(K, 930, 1010, 0.5, { t, warna: W.mustar }); Kp.kupu(K, 610, 1030, 0.38, { t, seed: 3, warna: '#fffaf0' });
    },
    top: (T_, K, t) => PK.captions(K, t),
  };
  SC.tua = {
    noHeadline: () => true,
    back: (T_, K, t) => Kp.kamar(K, t, { malam: true }),
    draw(T_, K, t) {
      const sb = t >= T_SABAR;
      Kp.buka(K, 590, 640, 620, 156, (t - b0 - 0.1) / 0.6, W.koral, k => PK.text(k, 'TANGGAL TUA', 0, 24, 66, '#fffaf0', { rim: false }), { rot: 2 });
      Kp.orang(K, 330, 1590, 0.98, { t, jenis: 'wanita', mouth: 'sedih', look: [0.6, 0.7], cemas: 1, kantuk: 0.35, tunduk: 6, lenganKanan: [40, 60], lenganKiri: [16, 8] });
      const pk = PK.pop(t, T_DOMPET - 0.05); if (pk > 0.001) Kp.koin(K, 790, 1300, 1.45 * pk, { t, takut: !sb, kurus: 0.55, tanda: 'Rp', look: [-0.7, 0] });
      const pb = PK.pop(t, T_SABAR); if (pb > 0.001) Kp.balon(K, 'SABAR YA...', 740, 960, { p: pb, rot: -4, size: 58, dir: 1 });
      Kp.tempel(K, 'sisa 47 ribu', 955, 1670, PK.pop(t, T_DOMPET + 0.3), { rot: -6, w: 200, size: 46 });
      const f = Kp.terbang(t, T_DOMPET + 0.2, [700, 1250], [1250, 700], 1.4); if (f.ada) Kp.pesawat(K, f.x, f.y, 0.7, { rot: f.rot, warna: '#7fd0a0' });   // uangnya terbang pergi sebagai pesawat kertas
    },
    top: (T_, K, t) => PK.captions(K, t),
  };
})();
