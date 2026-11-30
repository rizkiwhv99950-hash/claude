// Tes kit LINIMASA: "Umur dua puluh, mau kaya. Tiga puluh, mau tenang. Empat puluh, mau tidur siang."
(() => {
  const L = KT.linimasa, { T, pop } = KT, T_20 = T('dua', 0.4), T_30 = T('tiga', 2.2), T_40 = T('empat', 4.0), T_TIDUR = T('tidur', 5.2);
  const KUNCI = [[0, 60], [T_30 - 0.7, 60], [T_30 + 0.2, 1260], [T_40 - 0.7, 1260], [T_40 + 0.2, 2460]];
  cue(T_20, 'pop', -5); cue(T_30 - 0.6, 'whoosh', -8); cue(T_30 + 0.2, 'pop', -5); cue(T_40 - 0.6, 'whoosh', -8); cue(T_40 + 0.2, 'pop', -5);
  SC.utama = { back(T_, K, t) {
    const cam = L.kamera(t, KUNCI), umur = cam < 660 ? 0 : cam < 1860 ? 1 : 2;
    L.latar(K, t, cam, { masa: [[0, '#8fd3ff', '#58c26a'], [1200, '#ffc27a', '#c9a64a'], [2400, '#b9a6e8', '#7c8fa8']] });
    L.tahun(K, ['20', '30', '40'][umur]);
    L.tonggak(K, 300, cam, pop(t, T_20), { label: '20', sub: 'TAHUN', col: '#9be3c8' }); L.tonggak(K, 1500, cam, pop(t, T_30 + 0.1), { label: '30', sub: 'TAHUN', col: '#ffd23f' }); L.tonggak(K, 2700, cam, pop(t, T_40 + 0.1), { label: '40', sub: 'TAHUN', col: '#d9c2ff' });
    const jalan = Math.abs(L.kamera(t + 0.03, KUNCI) - cam) > 0.5;
    KT.orang(K, 400, 1640, 0.62, t, { hair: 'pendek', hairCol: ['#2a1f33', '#4a3f53', '#9a94a6'][umur], top: ['#ff7a59', '#4c7dff', '#8a7fa0'][umur], walk: jalan ? t * 12 : null, look: [0.7, 0], lid: [0, 0.25, 0.55][umur], mouth: ['tawa', 'senyum', 'datar'][umur], armR: umur === 0 ? [-30, -70] : [80, 95] });
    const kata = [['KAYA!', T_20 + 0.5], ['TENANG.', T_30 + 0.6], ['TIDUR SIANG…', T_TIDUR]][umur]; if (!jalan) KT.balon(K, kata[0], 560, 1010, { p: pop(t, kata[1]), size: 52, dir: -1, rot: -3 });
    L.rel(K, cam + 240, [[300, '20'], [1500, '30'], [2700, '40']]);
  } };
})();
