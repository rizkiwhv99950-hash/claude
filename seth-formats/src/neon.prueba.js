// Tes kit NEON: "Hatimu itu seperti toko. Buka dua puluh empat jam, untuk orang yang salah."
(() => {
  const N = KT.neon, { T } = KT, T_HATI = T('hatimu', 0.1), T_BUKA = T('buka', 2.2), T_JAM = T('jam', 3.4), T_SALAH = T('salah', 5.0);
  cue(T_HATI + 0.1, 'tick', -8); cue(T_BUKA, 'tick', -6); cue(T_JAM, 'tick', -6); cue(T_SALAH, 'thud', -5);
  SC.utama = { back(T_, K, t) {
    N.dinding(K, t);
    const h = N.kedip(t, T_HATI + 0.1, 1) * (t > T_SALAH + 0.3 ? 0.35 + 0.65 * (hash(Math.floor(t * 9)) > 0.5 ? 1 : 0) : 1), b = N.kedip(t, T_BUKA, 2), j = N.kedip(t, T_JAM, 3), s = N.kedip(t, T_SALAH, 4);
    N.pantulan(K, 540, 1700, 520, 'pink', h); N.pantulan(K, 300, 1720, 300, 'hijau', b);
    N.hati(K, 540, 800, 190, 'pink', h, { lw: 16 }); N.hati(K, 540, 800, 130, 'pink', h * 0.8, { lw: 9 });
    N.bingkai(K, 190, 1040, 700, 200, 'hijau', b); N.teks(K, 'BUKA', 540, 1142, 150, 'hijau', b);
    N.teks(K, '24 JAM', 540, 1340, 120, 'kuning', j);
    N.orang(K, 880, 1640, 0.62, t, 'merah', s, { walk: t * 5, mouth: 'senyum', look: [-0.8, 0] });
    N.tabung(K, [[700, 1500], [640, 1500], [662, 1478], [640, 1500], [662, 1522]], 'merah', s, { lw: 10 });
  } };
})();
