// Tes kit LAB: "Mitos: uang bisa membeli bahagia. Kita uji. Hasilnya: bisa, tapi cuma sampai titik tertentu."
(() => {
  const L = KT.lab, { T, lin, pop, ease } = KT, T_MITOS = T('mitos', 0.1), T_UJI = T('uji', 2.8), T_HASIL = T('hasilnya', 3.6), T_TITIK = T('titik', 6.2);
  const DROP = [T_UJI, T_UJI + 0.9, T_HASIL + 0.5, T_HASIL + 1.4], LV = [0.12, 0.42, 0.66, 0.72, 0.74];
  DROP.forEach(d => cue(d, 'pop', -6)); cue(T_TITIK, 'stamp', -4);
  SC.utama = { back(T_, K, t) {
    L.meja(K, t); L.kartu(K, 'UANG = BAHAGIA?', 540, 650, -2, pop(t, T_MITOS + 0.1), { judul: 'MITOS No. 12', size: 58 });
    L.cawan(K, 330, 990, 190, { isi: '#ffe9a8', label: 'UANG' }); L.cawan(K, 770, 990, 150, { isi: '#ffd0da', label: 'BAHAGIA' });
    let n = 0; DROP.forEach((d, i) => { if (t >= d) { n++; KT.koin(K, 270 + (i % 2) * 120, 940 + Math.floor(i / 2) * 100, 0.3, t + i, {}); L.riak(K, 270 + (i % 2) * 120, 940 + Math.floor(i / 2) * 100, t - d, '#fff'); } });
    const nilai = LV.reduce((v, x, i) => i === 0 ? x : lerp(v, x, ease(t, DROP[i - 1], 0.5)), 0); KT.hati(K, 770, 980, 0.2 + 0.16 * nilai, t, { love: nilai > 0.6 });
    L.strip(K, 190, 1480, 700, nilai, { label: 'KADAR BAHAGIA', kiri: 'DATAR', kanan: 'PENUH' });
    DROP.forEach((d, i) => { const h = L.bawa(t, d, [270 + (i % 2) * 120, 2300], [270 + (i % 2) * 120, 950 + Math.floor(i / 2) * 100]); if (h.ada) { if (h.pegang) KT.koin(K, h.x, h.y - 10, 0.3, t, {}); L.tangan(K, h.x, h.y - 20, 0, { jepit: h.pegang }); } });
    L.hasil(K, 935, 1330, 78, null, pop(t, T_TITIK, 0.25)); L.kartu(K, 'ADA BATASNYA', 540, 1625, 2, pop(t, T_TITIK + 0.3), { judul: 'HASIL', size: 54, col: '#fff3c4' });
  } };
})();
