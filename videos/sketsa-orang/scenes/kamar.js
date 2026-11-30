// "Jam dua pagi. Kamu masih menatap chat yang cuma dibaca. Otak bilang, tidur. Hati bilang, cek sekali lagi."
(() => {
  const INK = KT.INK, pop = (t, t0, d = 0.3) => t < t0 ? 0 : E.outBack(clamp((t - t0) / d));
  const W = (w, fb, from = 0) => { const v = wordAt(w, from, 1, fb); return isFinite(v) ? v : fb; };
  const T_JAM = W('dua', 0.3), T_CHAT = W('chat', 2.5), T_BACA = W('dibaca', 3.5), T_OTAK = W('otak', 4.5), T_TIDUR = W('tidur', 5.2), T_HATI = W('hati', 6, T_OTAK), T_CEK = W('cek', 6.8, T_HATI), T_LAGI = W('lagi', 7.6, T_CEK);
  kick(T_BACA, 0.6, 0.6); kick(T_LAGI, 0.8, 0.8);
  cue(T_JAM, 'tick', -6); cue(T_CHAT, 'pop', -4); cue(T_BACA, 'thud', -4); cue(T_OTAK, 'pop', -6); cue(T_HATI, 'pop', -6); cue(T_LAGI, 'stamp', -3);

  function room(K, t) {
    K.fillStyle = '#27306b'; K.fillRect(0, 0, 1080, 1920);
    K.fillStyle = 'rgba(255,255,255,0.035)'; for (let i = 0; i < 9; i++) K.fillRect(i * 130 + 30, 0, 50, 1560);            // garis wallpaper
    K.fillStyle = '#3b2a5c'; K.fillRect(0, 1560, 1080, 360); K.beginPath(); K.moveTo(0, 1560); K.lineTo(1080, 1560); KT.out(K);
    K.fillStyle = '#1d2452'; K.fillRect(0, 1520, 1080, 40); K.beginPath(); K.moveTo(0, 1520); K.lineTo(1080, 1520); KT.out(K, 8);
    // jendela + bulan
    K.beginPath(); K.roundRect(50, 640, 250, 330, 16); K.fillStyle = '#101638'; K.fill(); KT.out(K);
    K.save(); K.beginPath(); K.roundRect(50, 640, 250, 330, 16); K.clip();
    K.beginPath(); K.arc(210, 740, 52, 0, 7); K.fillStyle = '#ffe9a8'; K.fill(); K.beginPath(); K.arc(232, 726, 46, 0, 7); K.fillStyle = '#101638'; K.fill();
    for (const [sx, sy, ph] of [[90, 700, 0], [130, 850, 1], [250, 880, 2], [100, 930, 3], [190, 660, 4]]) { K.globalAlpha = 0.5 + 0.5 * Math.sin(t * 3 + ph); K.beginPath(); K.arc(sx, sy, 5, 0, 7); K.fillStyle = '#fff'; K.fill(); }
    K.restore(); K.globalAlpha = 1;
    K.beginPath(); K.moveTo(175, 640); K.lineTo(175, 970); K.moveTo(50, 805); K.lineTo(300, 805); KT.out(K, 8);
    K.beginPath(); K.roundRect(30, 970, 290, 28, 10); K.fillStyle = '#6a4a8c'; K.fill(); KT.out(K, 9);
    // karpet
    K.beginPath(); K.ellipse(540, 1770, 430, 70, 0, 0, 7); K.fillStyle = '#56407f'; K.fill(); KT.out(K, 9);
  }
  function jam(K, t) {                                                   // jam digital di meja kecil
    const p = pop(t, T_JAM - 0.15); K.save(); K.translate(135, 1560);
    K.beginPath(); K.roundRect(-110, -190, 220, 190, 12); K.fillStyle = '#7a5230'; K.fill(); KT.out(K);
    K.beginPath(); K.roundRect(-84, -120, 168, 70, 10); K.fillStyle = '#5c3c22'; K.fill(); KT.out(K, 8); K.beginPath(); K.arc(0, -85, 9, 0, 7); K.fillStyle = '#ffd23f'; K.fill();
    K.translate(0, -190); K.scale(1 + (p - 1) * 0.6 + ring(t - T_JAM, 4, 8) * 0.2, 1 + (p - 1) * 0.6 + ring(t - T_JAM, 4, 8) * 0.2);
    K.beginPath(); K.roundRect(-100, -96, 200, 96, 18); K.fillStyle = '#15161f'; K.fill(); KT.out(K);
    K.font = '900 62px Nunito, sans-serif'; K.textAlign = 'center'; K.fillStyle = '#ff4d6d'; K.shadowColor = '#ff4d6d'; K.shadowBlur = 18;
    K.fillText(Math.floor(t * 2) % 2 ? '02:00' : '02 00', 0, -26); K.shadowBlur = 0; K.restore();
  }
  function hp(c, t) {                                                    // HP di tangan
    c.save(); c.rotate(-0.25); c.beginPath(); c.roundRect(-46, -150, 92, 160, 16); c.fillStyle = INK; c.fill();
    c.beginPath(); c.roundRect(-36, -138, 72, 132, 8); c.fillStyle = '#bfe8ff'; c.fill(); c.restore();
  }
  function chat(K, t) {                                                  // layar chat diperbesar: pesan terkirim, hanya dibaca
    const p = pop(t, T_CHAT - 0.1, 0.35); if (p <= 0) return;
    const sh = ring(t - T_BACA, 5, 9) * 14;
    K.save(); K.translate(640 + sh, 640); K.rotate(0.03); K.scale(p, p);
    K.beginPath(); K.moveTo(20, 150); K.lineTo(250, 350); K.lineTo(130, 150); K.fillStyle = '#fff'; K.fill(); KT.out(K);
    K.beginPath(); K.roundRect(-330, -170, 660, 330, 36); K.fillStyle = '#fff'; K.fill(); KT.out(K);
    K.beginPath(); K.roundRect(-322, -162, 644, 80, [30, 30, 0, 0]); K.fillStyle = '#efe9f7'; K.fill();
    K.beginPath(); K.arc(-270, -122, 26, 0, 7); K.fillStyle = '#ff8fb1'; K.fill(); KT.out(K, 7);
    K.font = '900 38px Nunito, sans-serif'; K.textAlign = 'left'; K.fillStyle = INK; K.fillText('Dia', -228, -109);
    K.font = '800 24px Nunito, sans-serif'; K.fillStyle = '#35b36b'; K.fillText('online', -160, -109);
    K.beginPath(); K.roundRect(-70, -50, 370, 86, 26); K.fillStyle = '#4c7dff'; K.fill(); KT.out(K, 8);
    K.font = '800 40px Nunito, sans-serif'; K.fillStyle = '#fff'; K.fillText('Udah tidur?', -40, 8);
    const q = pop(t, T_BACA, 0.25);
    if (q > 0) { K.save(); K.translate(190, 100); K.scale(q, q); K.rotate(-0.05);
      K.font = '900 46px Nunito, sans-serif'; K.textAlign = 'center'; const w = K.measureText('Dibaca 23.47').width + 44;
      K.beginPath(); K.roundRect(-w / 2, -40, w, 76, 20); K.fillStyle = '#ffd23f'; K.fill(); KT.out(K, 9); K.fillStyle = INK; K.fillText('Dibaca 23.47', 0, 14); K.restore(); }
    K.restore();
  }
  SC.kamar = {
    back: (T, K, t) => room(K, t),
    cam: t => ({ x: 0, y: 0, z: 1 + 0.03 * E.inOutCubic(clamp((t - T_CHAT) / 3)) }),
    draw(T, K, t) {
      jam(K, t);
      const side = t >= T_HATI - 0.05 ? 1 : t >= T_OTAK - 0.05 ? -1 : 0;
      const look = side ? [side * 0.9, -0.1] : t >= T_CHAT - 0.2 ? [0.55, 0.75] : [0.2, 0.1];
      const cek = t >= T_LAGI ? ring(t - T_LAGI, 4, 6) * 18 : 0;
      // cahaya HP
      K.save(); const g = K.createRadialGradient(880, 1180, 20, 880, 1180, 460); g.addColorStop(0, 'rgba(150,220,255,0.28)'); g.addColorStop(1, 'rgba(150,220,255,0)'); K.fillStyle = g; K.fillRect(200, 760, 880, 860); K.restore();
      KT.orang(K, 540, 1830, 1.1, t, {
        hair: 'ikal', top: '#2bb3a3', pants: '#394a9a', look, mouth: t >= T_LAGI ? 'o' : t >= T_BACA ? 'sedih' : 'datar', lid: t >= T_OTAK && t < T_HATI ? 0.5 : t < T_CHAT ? 0.35 : 0,
        tilt: side * 5, armL: [105, 80], armR: [35 - cek * 0.4, -62 - cek], holdR: c => hp(c, t), glow: [140, 180],
      });
      chat(K, t);
      const po = pop(t, T_OTAK - 0.1), ph = pop(t, T_HATI - 0.1);
      if (po > 0) { K.save(); K.translate(125, 1150 + Math.sin(t * 3) * 8); K.scale(po, po); KT.otak(K, 0, 0, 0.42, t, { lx: 0.8, ly: 0, worry: t >= T_HATI }); K.restore();
        KT.balon(K, 'TIDUR.', 170, 960, { p: pop(t, T_TIDUR - 0.08), rot: -4, size: 54, dir: -1 }); }
      if (ph > 0) { K.save(); K.translate(915, 1500 + Math.sin(t * 6) * 12); K.scale(ph, ph); KT.hati(K, 0, 0, 0.5, t, { love: t >= T_LAGI, lx: -0.8, reach: [[-170, -250], [170, -250]] }); K.restore();
        KT.balon(K, 'CEK LAGI!', 860, 1300, { p: pop(t, T_CEK - 0.08) * (1 + ring(t - T_LAGI, 4, 8) * 0.25), rot: 4, size: 54, fill: '#ffd23f', dir: 1 }); }
    },
  };
})();
