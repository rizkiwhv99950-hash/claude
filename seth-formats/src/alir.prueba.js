// Tes kit ALIR: "Dia chat duluan? Tidak. Mau chat duluan? Jangan. Jadi solusinya? Tidur."
(() => {
  const A = KT.alir, { T } = KT, T_DIA = T('dia', 0.1), T_TIDAK = T('tidak', 1.4), T_MAU = T('mau', 2.2), T_JANGAN = T('jangan', 3.6), T_TIDUR = T('tidur', 5.4);
  cue(T_DIA + 0.1, 'pop', -6); cue(T_TIDAK, 'tick', -6); cue(T_MAU, 'pop', -6); cue(T_JANGAN, 'tick', -6); cue(T_TIDUR, 'thud', -4); kick(T_TIDUR, 0.5, 0.5);
  const G = A.graf()
    .simpul('awal', 540, 640, 'JAM 23.00', { jenis: 'awal', t0: -1 })
    .simpul('d1', 540, 880, 'Dia chat duluan?', { jenis: 'keputusan', t0: T_DIA + 0.1 })
    .simpul('ya', 880, 1120, 'Balas besok', { t0: T_TIDAK - 0.3, w: 300, size: 38, col: '#e9e4f5' })
    .simpul('d2', 480, 1200, 'Mau chat duluan?', { jenis: 'keputusan', t0: T_MAU })
    .simpul('tidur', 480, 1500, 'TIDUR', { t0: T_TIDUR - 0.1, col: '#9be3c8', w: 360 })
    .panah('awal', 'd1', { t0: T_DIA })
    .panah('d1', 'ya', { t0: T_TIDAK - 0.3, via: [[880, 880]], label: 'YA', dx: -40, dy: 0 })
    .panah('d1', 'd2', { t0: T_TIDAK, label: 'TIDAK', lcol: '#ffd0d0', dx: 110 })
    .panah('d2', 'tidur', { t0: T_JANGAN, label: 'JANGAN', lcol: '#ffd0d0', dx: 130 })
    .bola([[0, 'awal'], [T_DIA + 0.6, 'd1'], [T_MAU + 0.4, 'd2'], [T_TIDUR + 0.2, 'tidur']]);
  SC.utama = { back(T_, K, t) { A.latar(K, t); G.gambar(K, t); KT.otak(K, 880, 1500, 0.34, t, { worry: t < T_TIDUR }); } };
})();
