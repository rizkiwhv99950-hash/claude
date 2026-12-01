// Tes kit KARTUN: "Jam dua pagi. Kamu masih menatap chat yang cuma dibaca. Otak bilang, tidur. Hati bilang, cek sekali lagi."
(() => {
  const R = KT.kartun, { pop, T } = KT;
  const T_JAM = T('dua', 0.3), T_CHAT = T('chat', 2.5), T_BACA = T('dibaca', 3.5), T_OTAK = T('otak', 4.5), T_TIDUR = T('tidur', 5.2), T_HATI = T('hati', 6, T_OTAK), T_CEK = T('cek', 6.8, T_HATI), T_LAGI = T('lagi', 7.6, T_CEK);
  kick(T_BACA, 0.6, 0.6); kick(T_LAGI, 0.8, 0.8);
  cue(T_JAM, 'tick', -6); cue(T_CHAT, 'pop', -4); cue(T_BACA, 'thud', -4); cue(T_OTAK, 'pop', -6); cue(T_HATI, 'pop', -6); cue(T_LAGI, 'stamp', -3);
  SC.utama = {
    back(T_, K, t) {
      R.kamar(K, t, { malam: true });
      KT.aman(K, () => {
        R.jamDigital(K, 135, 1560, 1, '02:00', t, ring(t - T_JAM, 4, 8) * 0.2);
        const side = t >= T_HATI - 0.05 ? 1 : t >= T_OTAK - 0.05 ? -1 : 0, cek = t >= T_LAGI ? ring(t - T_LAGI, 4, 6) * 18 : 0;
        const g = K.createRadialGradient(880, 1180, 20, 880, 1180, 460); g.addColorStop(0, 'rgba(150,220,255,0.28)'); g.addColorStop(1, 'rgba(150,220,255,0)'); K.fillStyle = g; K.fillRect(300, 760, 780, 860);
        KT.orang(K, 540, 1830, 1.1, t, { hair: 'ikal', top: '#2bb3a3', pants: '#394a9a', look: side ? [side * 0.9, -0.1] : t >= T_CHAT - 0.2 ? [0.55, 0.75] : [0.2, 0.1],
          mouth: t >= T_LAGI ? 'o' : t >= T_BACA ? 'sedih' : 'datar', lid: t >= T_OTAK && t < T_HATI ? 0.5 : t < T_CHAT ? 0.35 : 0, tilt: side * 5, armL: [105, 80], armR: [35 - cek * 0.4, -62 - cek], holdR: R.hp, glow: [140, 180] });
        R.layarChat(K, 640, 640, pop(t, T_CHAT - 0.1, 0.35), { nama: 'Dia', status: 'online', pesan: 'Udah tidur?', cap: 'Dibaca 23.47', pCap: pop(t, T_BACA, 0.25), getar: ring(t - T_BACA, 5, 9) * 14 });
        const po = pop(t, T_OTAK - 0.1), ph = pop(t, T_HATI - 0.1);
        if (po > 0) { KT.otak(K, 125, 1150 + Math.sin(t * 3) * 8, 0.42 * po, t, { lx: 0.8, worry: t >= T_HATI }); KT.balon(K, 'TIDUR.', 170, 960, { p: pop(t, T_TIDUR - 0.08), rot: -4, size: 54, dir: -1 }); }
        if (ph > 0) { KT.hati(K, 915, 1500 + Math.sin(t * 6) * 12, 0.5 * ph, t, { love: t >= T_LAGI, lx: -0.8, reach: [[-170, -250], [170, -250]] }); KT.balon(K, 'CEK LAGI!', 860, 1300, { p: pop(t, T_CEK - 0.08) * (1 + ring(t - T_LAGI, 4, 8) * 0.25), rot: 4, size: 54, fill: '#ffd23f' }); }
      });
    },
  };
})();
