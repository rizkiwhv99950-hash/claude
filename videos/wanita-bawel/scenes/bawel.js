// "Kabar hari ini: dia yang biasanya bawel, mendadak diam. Saat senang, cerita itu cara berbagi bahagia.
//  Saat masalah menumpuk, kepalanya penuh, dan dia takut jadi beban. Jadi diamnya bukan tenang. Diamnya, penuh."
// Indeks kata (build/word_index.txt): bawel 6 · mendadak 7 · diam 8 · Saat 9 · senang 10 · cerita 11 · cara 13 · berbagi 14 · bahagia 15 ·
//   Saat 16 · masalah 17 · menumpuk 18 · kepalanya 19 · penuh 20 · takut 23 · beban 25 · Jadi 26 · diamnya 27 · bukan 28 · tenang 29 · Diamnya 30 · penuh 31
(() => {
  const N = KT.koran, { lin, pop, txt, out, INK } = KT, SERIF = { font: 'Playfair Display', weight: 900, color: N.TINTA };
  const H2 = wi(9) - 0.4, H3 = wi(16) - 0.4, H4 = wi(26) - 0.12;                          // halaman 2, 3, 4 berputar masuk
  cue(0.05, 'whoosh', -5); cue(wi(3), 'thud', -5); cue(wi(8) + 0.2, 'tick', -6); cue(H2, 'whoosh', -5); cue(wi(10), 'thud', -6); cue(wi(11), 'pop', -8); cue(wi(13), 'pop', -8); cue(wi(14), 'pop', -8);
  cue(H3, 'whoosh', -5); cue(wi(17), 'thud', -5); cue(wi(18), 'thud', -8); cue(wi(18) + 0.25, 'thud', -8); cue(wi(20), 'thud', -6); cue(wi(25) - 0.1, 'tick', -6); cue(H4, 'whoosh', -4); cue(wi(27), 'thud', -4); cue(wi(29) + 0.15, 'tick', -5); cue(wi(31), 'stamp', -2);
  kick(wi(8), 0.4, 0.5); kick(wi(31), 0.8, 0.8);
  const DIA = { hair: 'panjang', hairCol: '#4a2a1a', top: '#e8607a', pants: '#3a3f7a' };
  const KOP = { nama: 'KABAR HATI', tanggal: 'Edisi malam ini', edisi: 'Rubrik: Dia' };
  const kotak = (c, i, x, y, w, t0, t, s) => { const u = clamp((t - t0) / 0.28); if (u <= 0) return; const dy = (1 - u * u) * -500 + Math.abs(ring(t - t0 - 0.28, 3, 9)) * 14; c.save(); c.translate(x, y + dy); c.rotate((hash(i * 3.3) - 0.5) * 0.16); c.beginPath(); c.rect(-w / 2, -30, w, 60); c.fillStyle = ['#d8d0bc', '#bdb5a2', '#e6dfcd', '#a9a290'][i % 4]; c.fill(); out(c, 8); txt(c, s, 0, 3, { size: 34 }); c.restore(); };

  function h1(c, t) {                                                                    // "dia yang biasanya bawel, mendadak diam"
    const diam = t >= wi(8);
    N.kepala(c, KOP); N.judul(c, ['SI BAWEL'], 300, t - wi(3) + 0.1, { size: 150 });
    if (t >= wi(7) - 0.1) txt(c, 'MENDADAK DIAM', 470, 440, Object.assign({ size: 96, maxW: 800, scale: pop(t, wi(7) - 0.1) }, SERIF));
    N.foto(c, 40, 530, 560, 560, g => {
      KT.orang(g, -30, 330, 0.64, t, Object.assign({}, DIA, { mouth: diam ? 'datar' : (Math.floor(t * 7) % 2 ? 'tawa' : 'o'), look: diam ? [0, 0.7] : [0.7, -0.2], lid: diam ? 0.4 : 0, armR: diam ? [80, 95] : [-20 + Math.sin(t * 9) * 14, -70], armL: diam ? [100, 85] : [200, 240 + Math.sin(t * 8) * 12] }));
      if (!diam) ['bla', 'bla bla', 'terus ya'].forEach((s, i) => { const ph = (t * 1.6 + i * 0.33) % 1; KT.balon(g, s, 150 + (i % 2) * 40, -180 + i * 95, { p: Math.min(1, ph * 5) * (ph < 0.85 ? 1 : 0), size: 34, dir: -1, rot: -4 + i * 4 }); });
      else KT.balon(g, '. . .', 150, -170, { p: pop(t, wi(8)), size: 44, dir: -1 });
    }, { ket: 'Ia, kemarin sore: masih cerita soal kucing tetangga.' });
    N.kolom(c, 630, 530, 270, 590, 3); N.sekat(c, 614, 530, 590); c.fillStyle = N.TINTA; c.fillRect(40, 1160, 860, 3);
    N.kolom(c, 40, 1190, 270, 120, 5); N.kolom(c, 335, 1190, 270, 120, 8); N.kolom(c, 630, 1190, 270, 120, 11);
    N.lingkarMerah(c, 748, 440, 150, 68, lin(t, wi(8) + 0.2, 0.4));
  }
  function h2(c, t) {                                                                    // "Saat senang, cerita itu cara berbagi bahagia"
    N.kepala(c, KOP); N.judul(c, ['SAAT SENANG'], 300, t - wi(10) + 0.1, { size: 124 });
    N.foto(c, 40, 390, 860, 540, g => {
      KT.orang(g, -210, 330, 0.62, t, Object.assign({}, DIA, { mouth: 'tawa', look: [0.8, -0.2], armR: [-25 + Math.sin(t * 8) * 12, -75], armL: [205, 250] }));
      KT.hati(g, 250, 60 + Math.sin(t * 6) * 10, 0.5, t, { love: true, reach: [[-200, -180], [200, -180]] });
      [['Eh, tau nggak?', wi(11), 40, -215, -5], ['Terus ya...', wi(13), 90, -120, 3], ['Dan lagi!', wi(14), 30, -30, -3]].forEach(([s, t0, x, y, r]) => KT.balon(g, s, x, y, { p: pop(t, t0), size: 36, dir: -1, rot: r }));
    }, { ket: 'Saat senang, cerita tidak ada habisnya.' });
    if (t >= wi(13)) txt(c, 'CERITA = BERBAGI', 470, 1040, Object.assign({ size: 80, scale: pop(t, wi(13)) }, SERIF));
    if (t >= wi(15) - 0.1) txt(c, 'BAHAGIA', 470, 1140, Object.assign({ size: 110, scale: pop(t, wi(15) - 0.1) }, SERIF));
    N.garisBawah(c, 250, 1200, 440, lin(t, wi(15) + 0.2, 0.35)); N.kolom(c, 40, 1240, 270, 70, 4); N.kolom(c, 335, 1240, 270, 70, 7); N.kolom(c, 630, 1240, 270, 70, 9);
  }
  function h3(c, t) {                                                                    // "Saat masalah menumpuk, kepalanya penuh, dan dia takut jadi beban"
    N.kepala(c, KOP); N.judul(c, ['MASALAH', 'MENUMPUK'], 290, t - wi(17) + 0.1, { size: 112 });
    N.foto(c, 40, 520, 520, 600, g => {
      KT.orang(g, 0, 420, 0.5, t, Object.assign({}, DIA, { mouth: t >= wi(23) ? 'sedih' : 'datar', look: [0, 0.8], lid: 0.5, tilt: -3 }));
      [['KERJA', wi(18)], ['UANG', wi(18) + 0.25], ['KELUARGA', wi(19)], ['DIA', wi(20)]].forEach(([s, t0], i) => kotak(g, i, (i % 2 ? 14 : -10), -66 - i * 62, 230 - i * 14, t0, t, s));
    }, { ket: 'Semua ditumpuk sendiri.' });
    c.strokeStyle = N.TINTA; c.lineWidth = 4; c.strokeRect(600, 520, 300, 600); txt(c, 'ISI KEPALA', 750, 566, Object.assign({ size: 40 }, SERIF)); c.fillStyle = N.TINTA; c.fillRect(620, 596, 260, 3);
    const isi = 0.15 + 0.85 * lin(t, wi(18), Math.max(0.6, wi(20) - wi(18))); c.strokeRect(690, 630, 120, 380); c.fillStyle = isi > 0.9 ? '#b3261e' : N.TINTA; c.fillRect(690, 630 + 380 * (1 - isi), 120, 380 * isi);
    if (t >= wi(20)) txt(c, 'PENUH', 750, 1066, { size: 62, font: 'Playfair Display', weight: 900, color: '#b3261e', scale: pop(t, wi(20)) });
    if (t >= wi(23) - 0.1) txt(c, 'TAKUT JADI BEBAN', 470, 1220, Object.assign({ size: 82, scale: pop(t, wi(23) - 0.1) }, SERIF));
    N.lingkarMerah(c, 734, 1222, 158, 62, lin(t, wi(25) - 0.1, 0.3));
  }
  function h4(c, t) {                                                                    // "Jadi diamnya bukan tenang. Diamnya, penuh."
    N.kepala(c, KOP); N.judul(c, ['DIAMNYA'], 400, t - wi(27) + 0.1, { size: 190 });
    if (t >= wi(28) - 0.05) txt(c, 'BUKAN TENANG', 470, 600, Object.assign({ size: 104, scale: pop(t, wi(28) - 0.05) }, SERIF));
    N.pena(c, [[470, 612], [660, 596], [880, 606]], lin(t, wi(29) + 0.15, 0.25), { lw: 12 });
    if (t >= wi(31)) txt(c, 'PENUH.', 470, 850, { size: 230, color: '#d3202c', rot: -5, scale: pop(t, wi(31), 0.25) * (1 + ring(t - wi(31), 4, 7) * 0.08) });
    N.garisBawah(c, 180, 965, 580, lin(t, wi(31) + 0.3, 0.3), { lw: 11 });
    c.fillStyle = N.TINTA; c.fillRect(40, 1060, 860, 3); N.kolom(c, 40, 1090, 270, 130, 2); N.kolom(c, 335, 1090, 270, 130, 6); N.kolom(c, 630, 1090, 270, 130, 12);
    txt(c, 'Catatan redaksi: ini pola yang umum, bukan aturan. Tiap orang berbeda.', 470, 1272, { size: 25, font: 'Playfair Display', weight: 600, italic: true, color: N.TINTA });
  }
  const HAL = [[0, h1, -0.025], [H2, h2, 0.02], [H3, h3, -0.018], [H4, h4, 0.012]];
  SC.utama = { back(T_, K, t) {
    N.meja(K, t); let i = 0; while (i < HAL.length - 1 && t >= HAL[i + 1][0]) i++;
    if (i > 0 && t < HAL[i][0] + 0.75) N.halaman(K, t, HAL[i - 1][0], c => HAL[i - 1][1](c, t), { miring: HAL[i - 1][2] });   // halaman lama terlihat di bawah saat yang baru berputar masuk
    N.halaman(K, t, HAL[i][0], c => HAL[i][1](c, t), { miring: HAL[i][2] });
  } };
})();
