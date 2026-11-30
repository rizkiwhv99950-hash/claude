// Pemeran tetap format "kartun": Si Hati, Si Otak, Si Koin. Semua digambar dengan kode, fungsi murni dari t.
const KT = (() => {
  const INK = '#2b1b3d', LW = 11;
  const out = (c, lw = LW) => { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); };
  const label = (c, s, x, y, o = {}) => {
    c.save(); c.translate(x, y); c.rotate((o.rot || 0) * Math.PI / 180);
    c.font = `${o.weight || 900} ${o.size || 44}px Nunito, Figtree, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    const w = c.measureText(s).width + (o.pad || 44), h = (o.size || 44) * 1.55;
    if (o.fill) { c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, h / 2); c.fillStyle = o.fill; c.fill(); out(c, o.lw || 8); }
    c.fillStyle = o.color || INK; c.fillText(s, 0, 3); c.restore();
  };
  // anggota badan: garis tebal melengkung + sarung tangan / sepatu
  const limb = (c, x0, y0, x1, y1, bend, o = {}) => {
    const mx = (x0 + x1) / 2 - (y1 - y0) * bend, my = (y0 + y1) / 2 + (x1 - x0) * bend;
    c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(mx, my, x1, y1); c.strokeStyle = INK; c.lineWidth = 15; c.lineCap = 'round'; c.stroke();
    if (o.hand) { c.beginPath(); c.arc(x1, y1, 25, 0, 7); c.fillStyle = '#fff'; c.fill(); out(c, 9); }
    if (o.shoe) { c.beginPath(); c.ellipse(x1 + o.shoe * 20, y1 + 6, 42, 24, 0, 0, 7); c.fillStyle = o.shoeCol || '#fff'; c.fill(); out(c, 9); }
  };
  const eye = (c, x, y, r, lx, ly) => {
    c.beginPath(); c.ellipse(x, y, r, r * 1.2, 0, 0, 7); c.fillStyle = '#fff'; c.fill(); out(c, 8);
    c.beginPath(); c.arc(x + lx * r * 0.4, y + ly * r * 0.5, r * 0.48, 0, 7); c.fillStyle = INK; c.fill();
    c.beginPath(); c.arc(x + lx * r * 0.4 - r * 0.15, y + ly * r * 0.5 - r * 0.18, r * 0.16, 0, 7); c.fillStyle = '#fff'; c.fill();
  };
  const heartPath = (c, s) => {
    c.beginPath(); c.moveTo(0, s * 0.92);
    c.bezierCurveTo(-s * 1.35, s * 0.1, -s * 1.05, -s * 0.95, -s * 0.5, -s * 0.95);
    c.bezierCurveTo(-s * 0.2, -s * 0.95, 0, -s * 0.72, 0, -s * 0.5);
    c.bezierCurveTo(0, -s * 0.72, s * 0.2, -s * 0.95, s * 0.5, -s * 0.95);
    c.bezierCurveTo(s * 1.05, -s * 0.95, s * 1.35, s * 0.1, 0, s * 0.92); c.closePath();
  };
  // SI HATI: impulsif. o.love = mata berbentuk hati, o.reach = [x,y] target tangan (koordinat lokal)
  function hati(c, x, y, s, t, o = {}) {
    const bob = Math.sin(t * 7) * 10, sq = 1 + Math.sin(t * 7) * 0.03;
    c.save(); c.translate(x, y + bob); c.scale(s, s);
    limb(c, -55, 150, -75, 300 - bob, 0.1, { shoe: -1, shoeCol: '#ffe14d' }); limb(c, 55, 150, 85, 292 - bob, -0.1, { shoe: 1, shoeCol: '#ffe14d' });
    const r = o.reach || [[-150, -330], [150, -330]];
    limb(c, -150, -20, r[0][0], r[0][1], -0.18, { hand: 1 }); limb(c, 150, -20, r[1][0], r[1][1], 0.18, { hand: 1 });
    c.save(); c.scale(sq, 2 - sq);
    heartPath(c, 190); c.fillStyle = '#ff4d6d'; c.fill(); out(c);
    c.save(); heartPath(c, 190); c.clip();
    c.beginPath(); c.ellipse(70, 120, 190, 150, 0, 0, 7); c.fillStyle = 'rgba(160,0,60,0.22)'; c.fill();
    c.beginPath(); c.ellipse(-95, -110, 48, 26, -0.6, 0, 7); c.fillStyle = 'rgba(255,255,255,0.55)'; c.fill(); c.restore();
    for (const sx of [-1, 1]) {
      if (o.love) { c.save(); c.translate(sx * 68, -45); const p = 1 + Math.sin(t * 9 + sx) * 0.12; c.scale(p, p); heartPath(c, 38); c.fillStyle = '#fff'; c.fill(); out(c, 8); heartPath(c, 20); c.fillStyle = '#ff4d6d'; c.fill(); c.restore(); }
      else eye(c, sx * 68, -45, 34, o.lx || 0, o.ly || 0);
      c.beginPath(); c.ellipse(sx * 118, 22, 30, 18, 0, 0, 7); c.fillStyle = 'rgba(255,200,215,0.9)'; c.fill();
    }
    c.beginPath(); c.moveTo(-50, 35); c.quadraticCurveTo(0, 130, 50, 35); c.closePath(); c.fillStyle = '#7a0f2e'; c.fill(); out(c, 8);
    c.beginPath(); c.ellipse(0, 76, 22, 13, 0, 0, 7); c.fillStyle = '#ff8fa3'; c.fill();
    c.restore(); c.restore();
  }
  // SI OTAK: logis dan cemas. o.sweat, o.hold = fungsi gambar benda di tangan kanan
  function otak(c, x, y, s, t, o = {}) {
    const sh = Math.sin(t * 23) * (o.worry ? 3 : 0);
    c.save(); c.translate(x + sh, y); c.scale(s, s);
    limb(c, -60, 130, -70, 290, 0.05, { shoe: -1, shoeCol: '#4dd6c1' }); limb(c, 60, 130, 70, 290, -0.05, { shoe: 1, shoeCol: '#4dd6c1' });
    limb(c, 175, 30, 250, -70, 0.25, { hand: 1 });                                  // tangan ke dahi
    const B = [[-110, -70, 105], [0, -110, 115], [115, -65, 100], [-150, 30, 90], [150, 40, 88], [-60, 80, 100], [70, 85, 98], [0, 0, 120]];
    c.beginPath(); for (const [bx, by, br] of B) { c.moveTo(bx + br + LW / 2, by); c.arc(bx, by, br + LW / 2, 0, 7); } c.fillStyle = INK; c.fill();
    c.beginPath(); for (const [bx, by, br] of B) { c.moveTo(bx + br, by); c.arc(bx, by, br - LW / 2, 0, 7); } c.fillStyle = '#ffa8d4'; c.fill();
    c.strokeStyle = '#e06aa8'; c.lineWidth = 9; c.lineCap = 'round';
    for (const [a, b, d, e, f, g] of [[-190, -40, -150, -110, -90, -70], [-40, -200, -10, -140, -60, -110], [60, -190, 100, -150, 70, -105], [170, -90, 200, -30, 160, 10], [-200, 70, -150, 100, -160, 150], [130, 120, 180, 100, 200, 60]]) { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(d, e, f, g); c.stroke(); }
    c.beginPath(); c.moveTo(0, -215); c.quadraticCurveTo(22, -160, -6, -120); c.stroke();
    eye(c, -62, -10, 36, o.lx || 0, o.ly || 0); eye(c, 62, -10, 36, o.lx || 0, o.ly || 0);
    for (const sx of [-1, 1]) { c.beginPath(); c.arc(sx * 62, -10, 56, 0, 7); out(c, 9); }                   // kacamata
    c.beginPath(); c.moveTo(-6, -14); c.lineTo(6, -14); out(c, 9);
    c.beginPath(); c.moveTo(-112, -92); c.lineTo(-30, -70 - (o.worry ? 26 : 0)); out(c, 10);
    c.beginPath(); c.moveTo(112, -92); c.lineTo(30, -70 - (o.worry ? 26 : 0)); out(c, 10);
    c.beginPath(); c.moveTo(-40, 95); for (let i = 1; i <= 6; i++) c.lineTo(-40 + i * 13.3, 95 + (i % 2 ? -10 : 8)); out(c, 8);   // mulut bergelombang
    if (o.sweat) for (const [dx, dy, ph] of [[-185, -150, 0], [215, -160, 0.5]]) {
      const p = (t * 0.9 + ph) % 1; c.save(); c.translate(dx, dy + p * 70); c.globalAlpha = 1 - p;
      c.beginPath(); c.moveTo(0, -26); c.quadraticCurveTo(22, 8, 0, 18); c.quadraticCurveTo(-22, 8, 0, -26); c.fillStyle = '#7fd8ff'; c.fill(); out(c, 7); c.restore();
    }
    limb(c, -175, 40, -235, 110, -0.2, {});
    if (o.hold) { c.save(); c.translate(-260, 60); c.rotate(-0.14 + Math.sin(t * 5) * 0.03); o.hold(c); c.restore(); }
    c.beginPath(); c.arc(-232, 118, 25, 0, 7); c.fillStyle = '#fff'; c.fill(); out(c, 9);
    c.restore();
  }
  // SI KOIN: uangnya. o.scared = gemetar + mulut O
  function koin(c, x, y, s, t, o = {}) {
    const sh = o.scared ? Math.sin(t * 41) * 5 : 0;
    c.save(); c.translate(x + sh, y); c.scale(s, s);
    limb(c, -40, 110, -52, 205, 0.1, { shoe: -1, shoeCol: '#ff4d6d' }); limb(c, 40, 110, 52, 205, -0.1, { shoe: 1, shoeCol: '#ff4d6d' });
    limb(c, -120, 10, -105, -95, 0.4, { hand: 1 }); limb(c, 120, 10, 105, -95, -0.4, { hand: 1 });   // tangan menutup pipi
    c.beginPath(); c.arc(10, 8, 130, 0, 7); c.fillStyle = '#c98a00'; c.fill(); out(c);
    c.beginPath(); c.arc(0, 0, 130, 0, 7); c.fillStyle = '#ffc93c'; c.fill(); out(c);
    c.beginPath(); c.arc(0, 0, 100, 0, 7); c.strokeStyle = '#e09f00'; c.lineWidth = 8; c.setLineDash([16, 14]); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.ellipse(-55, -78, 30, 14, -0.7, 0, 7); c.fillStyle = 'rgba(255,255,255,0.7)'; c.fill();
    eye(c, -40, -22, 26, 0, -0.6); eye(c, 40, -22, 26, 0, -0.6);
    c.beginPath(); c.ellipse(0, 36, 18, o.scared ? 22 : 9, 0, 0, 7); c.fillStyle = '#7a4a00'; c.fill(); out(c, 7);
    c.font = '900 40px Nunito, sans-serif'; c.textAlign = 'center'; c.fillStyle = '#b87400'; c.fillText('Rp', 0, 100);
    if (o.scared) { c.strokeStyle = INK; c.lineWidth = 7; c.lineCap = 'round'; for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) { c.beginPath(); c.arc(sx * (175 + i * 24), 0, 40, sx > 0 ? -0.5 : Math.PI - 0.5, sx > 0 ? 0.5 : Math.PI + 0.5); c.stroke(); } }
    c.restore();
  }
  return { INK, out, label, limb, eye, heartPath, hati, otak, koin };
})();
