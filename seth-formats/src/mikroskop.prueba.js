// Tes kit MIKROSKOP: "Jatuh cinta itu kimia. Dopamin membanjir, dan logika berhenti kerja."
(() => {
  const M = KT.mikroskop, { T, lin, ease } = KT, T_DOP = T('dopamin', 2.0), T_LOG = T('logika', 3.8), T_HENTI = T('berhenti', 4.4);
  cue(T_DOP, 'whoosh', -6); cue(T_HENTI, 'thud', -6);
  SC.utama = { back(T_, K, t) {
    const banjir = ease(t, T_DOP - 0.1, 1.6), tidur = t >= T_HENTI;
    M.lensa(K, t, c => {
      M.partikel(c, t);
      M.sel(c, 700, 1090, 190, t, { col: '#b98cf0', mood: tidur ? 'tidur' : banjir > 0.3 ? 'takut' : 'datar', lihat: [-0.8, 0], seed: 2 });
      M.sel(c, 300, 1350, 90, t, { col: '#8fd0f0', seed: 5 }); M.sel(c, 420, 760, 70, t, { col: '#f0b08c', seed: 9 });
      for (let i = 0; i < 22; i++) { const a = hash(i * 3.7) * TAU, d = 250 + hash(i * 1.9) * 150, tx = 700 + Math.cos(a) * d * 0.8, ty = 1090 + Math.sin(a) * d, q = ease(t, T_DOP - 0.1 + hash(i * 5.1) * 0.9, 0.8);
        if (q > 0) M.molekul(c, lerp(-60 - hash(i) * 300, tx, q) + Math.sin(t * 2 + i) * 10, lerp(700 + hash(i * 2.2) * 700, ty, q) + Math.cos(t * 2.4 + i) * 10, 34, t, { mood: 'senang', seed: i }); }
    }, { buram: 8 * (1 - lin(t, 0, 0.6)) });
    M.penunjuk(K, 'DOPAMIN', 250, 610, 420, 900, lin(t, T_DOP + 0.5, 0.4), { col: '#ffd23f' });
    M.penunjuk(K, tidur ? 'LOGIKA: TIDUR' : 'LOGIKA', 830, 640, 760, 960, lin(t, T_LOG, 0.4), { col: '#d9c2ff' });
    M.ukuran(K, '400×', '10 µm');
  } };
})();
