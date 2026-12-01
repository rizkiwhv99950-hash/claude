// Tes kit BALOK: "Dana darurat itu fondasi. Tanpa itu, satu masalah kecil, dan semuanya runtuh."
(() => {
  const B = KT.balok, { T } = KT, T_FON = T('fondasi', 1.2), T_TANPA = T('tanpa', 2.4), T_MAS = T('masalah', 3.6), T_RUN = T('runtuh', 5.2);
  cue(T_FON - 0.4, 'thud', -4); cue(T_FON + 0.3, 'thud', -7); cue(T_FON + 0.7, 'thud', -7); cue(T_TANPA + 0.2, 'whoosh', -5); cue(T_MAS + 0.35, 'thud', -3); cue(T_RUN, 'boom', -4); kick(T_RUN, 0.9, 0.9);
  const D = [
    { gx: -1.5, gy: -1.5, gz: 0, w: 3, d: 3, h: 1, col: '#2bb37a', t0: T_FON - 0.75, label: 'DANA DARURAT', hilang: T_TANPA + 0.2 },
    { gx: -1, gy: -1, gz: 1, w: 2, d: 2, h: 1, col: '#4c7dff', t0: T_FON - 0.05, label: 'CICILAN', runtuh: T_RUN },
    { gx: -1, gy: -1, gz: 2, w: 2, d: 2, h: 1, col: '#ff5fa2', t0: T_FON + 0.3, label: 'GAYA HIDUP', runtuh: T_RUN + 0.04 },
    { gx: -0.5, gy: -0.5, gz: 3, w: 1, d: 1, h: 1, col: '#ffc93c', t0: T_FON + 0.65, label: 'LIBUR', size: 28, runtuh: T_RUN + 0.08 },
    { gx: 1.2, gy: -1, gz: 1.6, w: 1, d: 1, h: 0.7, col: '#e8203f', t0: T_MAS, label: 'MASALAH', sisi: 'kiri', size: 22, runtuh: T_RUN + 0.02 },
  ];
  SC.utama = { back(T_, K, t) {
    B.latar(K, t); B.lantai(K, 7, '#8fd08a');
    const goyang = t >= T_TANPA + 0.5 && t < T_RUN ? Math.sin(t * 9) * 0.05 * Math.min(1, (t - T_TANPA - 0.5) * 2) : 0, turun = t >= T_TANPA + 0.5 ? Math.min(1, (t - T_TANPA - 0.5) / 0.25) : 0;
    B.bayang(K, -1.5, -1.5, 3, 3); B.orang(K, 2.3, 1.6, 0, t, { mood: t >= T_TANPA ? 'sedih' : 'senang', lompat: t < T_TANPA && t > T_FON });
    B.susun(K, t, D.map((b, i) => i === 0 ? b : Object.assign({}, b, { gz: b.gz - (i < 4 ? turun : turun * 0.4), gx: b.gx + goyang * (b.gz - 0.5) })));
  } };
})();
