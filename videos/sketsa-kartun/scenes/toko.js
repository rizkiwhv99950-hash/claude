// Sketsa: "Hati mau belanja, Otak lihat saldo." Satu adegan untuk menilai gaya dan tokoh.
(() => {
  const INK = KT.INK;
  function bg(K, t) {
    K.fillStyle = '#ffd23f'; K.fillRect(0, 0, 1080, 1920);
    K.save(); K.translate(540, 1000); K.rotate(t * 0.05);                               // sinar kartun berputar pelan
    for (let i = 0; i < 16; i++) { K.beginPath(); K.moveTo(0, 0); K.arc(0, 0, 1700, i * Math.PI / 8, i * Math.PI / 8 + Math.PI / 16); K.closePath(); K.fillStyle = '#ffc21a'; K.fill(); }
    K.restore();
    K.fillStyle = 'rgba(255,255,255,0.28)'; for (let j = 0; j < 9; j++) for (let i = 0; i < 12; i++) { const r = 9 * (1 - j / 9); K.beginPath(); K.arc(50 + i * 92 + (j % 2) * 46, 40 + j * 62, r, 0, 7); K.fill(); }
    K.beginPath(); K.moveTo(0, 1520); K.quadraticCurveTo(540, 1440, 1080, 1520); K.lineTo(1080, 1920); K.lineTo(0, 1920); K.closePath(); K.fillStyle = '#7b4bd6'; K.fill(); KT.out(K);
    K.fillStyle = 'rgba(255,255,255,0.12)'; for (let i = 0; i < 7; i++) { K.beginPath(); K.ellipse(90 + i * 160, 1640 + (i % 2) * 110, 60, 14, 0, 0, 7); K.fill(); }
  }
  function tag(K, t) {                                                                 // label diskon bergoyang di tali
    const a = Math.sin(t * 2.6) * 0.09;
    K.save(); K.translate(330, 330); K.rotate(a);
    K.beginPath(); K.moveTo(0, -400); K.lineTo(0, 0); KT.out(K, 8);
    K.beginPath(); K.moveTo(0, 0); K.lineTo(170, 70); K.lineTo(170, 330); K.lineTo(-170, 330); K.lineTo(-170, 70); K.closePath(); K.fillStyle = '#ff3b5c'; K.fill(); KT.out(K);
    K.beginPath(); K.arc(0, 52, 17, 0, 7); K.fillStyle = '#ffd23f'; K.fill(); KT.out(K, 8);
    K.textAlign = 'center'; K.fillStyle = '#fff'; K.font = '900 58px Nunito, sans-serif'; K.fillText('DISKON', 0, 150);
    K.font = '900 150px Nunito, sans-serif'; K.lineWidth = 16; K.strokeStyle = INK; K.lineJoin = 'round'; K.strokeText('70%', 0, 292); K.fillStyle = '#ffe14d'; K.fillText('70%', 0, 292);
    K.restore();
  }
  function phone(c) {                                                                  // HP di tangan Si Otak: saldo menipis
    c.beginPath(); c.roundRect(-105, -200, 210, 330, 30); c.fillStyle = INK; c.fill();
    c.beginPath(); c.roundRect(-90, -182, 180, 294, 18); c.fillStyle = '#fff'; c.fill();
    c.textAlign = 'center'; c.fillStyle = '#8b7fa0'; c.font = '800 28px Nunito, sans-serif'; c.fillText('SALDO', 0, -130);
    c.fillStyle = '#e8203f'; c.font = '900 30px Nunito, sans-serif'; c.fillText('Rp', 0, -78); c.font = '900 50px Nunito, sans-serif'; c.fillText('47.000', 0, -26);
    c.beginPath(); c.roundRect(-66, 12, 132, 22, 11); c.fillStyle = '#eee6f5'; c.fill(); c.beginPath(); c.roundRect(-66, 12, 20, 22, 11); c.fillStyle = '#e8203f'; c.fill();
  }
  SC.toko = {
    noHeadline: () => true,
    back: (T, K, t) => bg(K, t),
    draw(T, K, t) {
      tag(K, t);
      const a = Math.sin(t * 2.6) * 0.09;
      for (const [hx, hy, ph] of [[150, 760, 0], [560, 700, 1.3], [90, 1000, 2.2]]) {    // hati kecil melayang dari Si Hati
        const p = (t * 0.6 + ph) % 1; K.save(); K.translate(hx + Math.sin(t * 3 + ph) * 16, hy - p * 110); K.globalAlpha = 1 - p * p; K.rotate(Math.sin(ph) * 0.4);
        KT.heartPath(K, 30); K.fillStyle = '#ff4d6d'; K.fill(); KT.out(K, 7); K.restore();
      }
      KT.hati(K, 275, 1110, 1.0, t, { love: true, reach: [[-150 - a * 300, -340], [120 - a * 300, -350]] });
      KT.otak(K, 835, 1150, 0.92, t, { worry: true, sweat: true, lx: -0.9, ly: 0.2, hold: phone });
      KT.koin(K, 565, 1560, 0.8, t, { scared: true });
      KT.label(K, 'SI HATI', 250, 1500, { fill: '#fff', rot: -4, size: 40 });
      KT.label(K, 'SI OTAK', 850, 1520, { fill: '#fff', rot: 3, size: 40 });
      KT.label(K, 'SI KOIN', 565, 1790, { fill: '#fff', rot: -2, size: 36 });
    },
    top(T, K, t) {
      KT.label(K, 'Hati mau belanja.', 540, 165, { fill: '#fff', size: 66, rot: -2, pad: 70, lw: 10 });
      KT.label(K, 'Otak lihat saldo.', 560, 285, { fill: '#2b1b3d', color: '#ffe14d', size: 66, rot: 1.5, pad: 70, lw: 10 });
    },
  };
})();
