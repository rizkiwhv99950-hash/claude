// Tes kit KORAN: "Kabar hari ini: gaji naik sepuluh persen. Gaya hidup, naik tiga puluh."
(() => {
  const N = KT.koran, { T, lin, pop, txt } = KT, T_GAJI = T('gaji', 1.2), T_GAYA = T('gaya', 3.2), T_TIGA = T('tiga', 4.2);
  cue(0.1, 'whoosh', -4); cue(T_GAJI, 'thud', -4); cue(T_GAYA, 'thud', -5); cue(T_TIGA + 0.2, 'tick', -6); kick(T_GAYA, 0.5, 0.5);
  SC.utama = { back(T_, K, t) {
    N.meja(K, t);
    N.halaman(K, t, 0, c => {
      N.kepala(c, { nama: 'KABAR DOMPET', tanggal: 'Tanggal 25, pagi', edisi: 'Edisi akhir bulan' });
      N.judul(c, ['GAJI NAIK 10%'], 290, t - T_GAJI + 0.1, { size: 112 });
      N.foto(c, 40, 380, 520, 420, g => KT.koin(g, 0, 10, 1.15, t, t >= T_GAYA ? { scared: true, tanda: 'Rp' } : { senang: true, tanda: 'Rp' }), { ket: 'Si Koin, sesaat setelah kabar itu keluar.' });
      N.kolom(c, 590, 380, 310, 450, 3); N.sekat(c, 574, 380, 450);
      c.fillStyle = N.TINTA; c.fillRect(40, 870, 860, 3);
      if (t >= T_GAYA - 0.1) { txt(c, 'GAYA HIDUP', 470, 950, { size: 96, font: 'Playfair Display', weight: 900, color: N.TINTA, scale: pop(t, T_GAYA - 0.1) }); txt(c, 'NAIK 30%', 470, 1056, { size: 110, font: 'Playfair Display', weight: 900, color: N.TINTA, scale: pop(t, T_GAYA + 0.2) }); }
      N.lingkarMerah(c, 610, 1056, 150, 78, lin(t, T_TIGA + 0.2, 0.4));
      N.kolom(c, 40, 1140, 270, 170, 5); N.kolom(c, 335, 1140, 270, 170, 8); N.kolom(c, 630, 1140, 270, 170, 11); N.sekat(c, 322, 1140, 170); N.sekat(c, 617, 1140, 170);
    });
  } };
})();
