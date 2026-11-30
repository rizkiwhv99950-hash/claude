// Tokoh manusia gaya "stik tebal": kepala bulat, mata bulat besar, badan trapesium, lengan dua ruas, kaki tipis.
// KT.orang(c, x, y, s, t, o): titik (x, y) = telapak kaki. Sudut lengan dalam derajat: 90 = lurus ke bawah, 0 = ke kanan, -90 = ke atas.
(() => {
  const INK = KT.INK, LW = 11, rad = d => d * Math.PI / 180;
  const seg = (c, pts, w, col) => {                                     // ruas tebal dengan garis tepi
    for (const [lw, st] of [[w + LW * 2, INK], [w, col]]) { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.strokeStyle = st; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); }
  };
  function arm(c, sx, sy, a1, a2, col, skin, hold) {
    const L = 165, ex = sx + Math.cos(rad(a1)) * L, ey = sy + Math.sin(rad(a1)) * L, hx = ex + Math.cos(rad(a2)) * L, hy = ey + Math.sin(rad(a2)) * L;
    seg(c, [[sx, sy], [ex, ey], [hx, hy]], 62, col);
    if (hold) { c.save(); c.translate(hx, hy); hold(c); c.restore(); }
    c.beginPath(); c.arc(hx + Math.cos(rad(a2)) * 26, hy + Math.sin(rad(a2)) * 26, 36, 0, 7); c.fillStyle = skin; c.fill(); KT.out(c, LW);
    return [hx, hy];
  }
  function hair(c, style, col) {                                         // koordinat lokal kepala (pusat 0,0, r 150)
    c.fillStyle = col;
    if (style === 'panjang') { c.beginPath(); c.moveTo(-150, -40); c.quadraticCurveTo(-215, 150, -150, 250); c.lineTo(150, 250); c.quadraticCurveTo(215, 150, 150, -40); c.closePath(); c.fill(); KT.out(c); }
  }
  function fringe(c, style, col) {
    c.fillStyle = col; c.beginPath();
    if (style === 'panjang') { c.arc(0, 0, 158, Math.PI * 1.02, Math.PI * 1.98); c.quadraticCurveTo(110, -70, 40, -60); c.quadraticCurveTo(10, -120, -30, -62); c.quadraticCurveTo(-100, -70, -157, -8); }
    else if (style === 'ikal') {
      const B = []; for (let i = 0; i <= 8; i++) { const a = Math.PI * (1.0 + i / 8); B.push([Math.cos(a) * 128, Math.sin(a) * 128 - 6, 50]); }
      for (let i = 0; i < 5; i++) B.push([-88 + i * 44, -92 + (i % 2) * 14, 42]); B.push([0, -120, 80]);
      c.beginPath(); for (const [bx, by, br] of B) { c.moveTo(bx + br + 6, by); c.arc(bx, by, br + 6, 0, 7); } c.fillStyle = INK; c.fill();
      c.beginPath(); for (const [bx, by, br] of B) { c.moveTo(bx + br - 5, by); c.arc(bx, by, br - 5, 0, 7); } c.fillStyle = col; c.fill(); return; }
    else { c.arc(0, 0, 158, Math.PI * 1.05, Math.PI * 1.95); c.lineTo(120, -78); c.lineTo(84, -40); c.lineTo(50, -84); c.lineTo(10, -44); c.lineTo(-34, -86); c.lineTo(-76, -46); c.lineTo(-122, -80); }
    c.closePath(); c.fill(); KT.out(c);
  }
  KT.orang = function (c, x, y, s, t, o = {}) {
    const skin = o.skin || '#f2c9a0', top = o.top || '#2bb3a3', pants = o.pants || '#3a3f7a', hc = o.hairCol || '#2a1f33';
    const br = Math.sin(t * 2.2) * 5, look = o.look || [0, 0], blink = (t * 0.31 + (o.seed || 0)) % 1 > 0.965;
    c.save(); c.translate(x, y); c.scale(s, s);
    for (const sx of [-1, 1]) {                                          // kaki + sepatu
      c.beginPath(); c.rect(sx * 58 - 24, -260, 48, 235); c.fillStyle = pants; c.fill(); KT.out(c);
      c.beginPath(); c.ellipse(sx * 70, -14, 66, 30, 0, 0, 7); c.fillStyle = o.shoes || '#2a1f33'; c.fill(); KT.out(c);
    }
    c.translate(0, br);
    const aL = o.armL || [100, 85], aR = o.armR || [80, 95];
    if (o.behindL) arm(c, -118, -545, aL[0], aL[1], top, skin, o.holdL);
    c.beginPath(); c.moveTo(-128, -585); c.lineTo(128, -585); c.lineTo(158, -250); c.lineTo(-158, -250); c.closePath(); c.fillStyle = top; c.fill(); KT.out(c);   // badan
    if (o.pocket !== false) { c.beginPath(); c.roundRect(-70, -370, 140, 62, 14); c.fillStyle = 'rgba(0,0,0,0.13)'; c.fill(); KT.out(c, 8); }
    c.beginPath(); c.ellipse(0, -585, 96, 36, 0, 0, 7); c.fillStyle = o.collar || 'rgba(0,0,0,0.18)'; c.fill(); c.beginPath(); c.ellipse(0, -585, 96, 36, 0, 0, 7); KT.out(c);
    if (!o.behindL) arm(c, -118, -545, aL[0], aL[1], top, skin, o.holdL);
    arm(c, 118, -545, aR[0], aR[1], top, skin, o.holdR);
    c.translate(0, -745 + br * 0.4); c.rotate(rad(o.tilt || 0));           // kepala
    hair(c, o.hair, hc);
    for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * 150, 12, 24, 36, 0, 0, 7); c.fillStyle = skin; c.fill(); KT.out(c); }
    c.beginPath(); c.arc(0, 0, 150, 0, 7); c.fillStyle = skin; c.fill(); KT.out(c);
    if (o.glow) { c.save(); c.beginPath(); c.arc(0, 0, 144, 0, 7); c.clip(); const g = c.createRadialGradient(o.glow[0], o.glow[1], 20, o.glow[0], o.glow[1], 300); g.addColorStop(0, 'rgba(150,220,255,0.55)'); g.addColorStop(1, 'rgba(150,220,255,0)'); c.fillStyle = g; c.fillRect(-160, -160, 320, 320); c.restore(); }
    fringe(c, o.hair, hc);
    for (const sx of [-1, 1]) {
      const ex = sx * 62, ey = 12;
      if (blink) { c.beginPath(); c.moveTo(ex - 36, ey); c.lineTo(ex + 36, ey); KT.out(c, 10); continue; }
      c.beginPath(); c.arc(ex, ey, 44, 0, 7); c.fillStyle = '#fff'; c.fill(); KT.out(c, 10);
      c.beginPath(); c.arc(ex + look[0] * 20, ey + look[1] * 20, 15, 0, 7); c.fillStyle = INK; c.fill();
      c.beginPath(); c.arc(ex + look[0] * 20 + 5, ey + look[1] * 20 - 5, 5, 0, 7); c.fillStyle = '#fff'; c.fill();
      if (o.lid) { c.save(); c.beginPath(); c.arc(ex, ey, 44, 0, 7); c.clip(); c.fillStyle = skin; c.fillRect(ex - 50, ey - 50, 100, 50 * o.lid + 6); c.restore(); c.beginPath(); c.moveTo(ex - 42, ey - 44 + 50 * o.lid); c.lineTo(ex + 42, ey - 44 + 50 * o.lid); KT.out(c, 9); }
    }
    c.beginPath(); c.moveTo(-9, 64); c.lineTo(9, 64); c.strokeStyle = 'rgba(120,60,40,0.55)'; c.lineWidth = 8; c.lineCap = 'round'; c.stroke();   // hidung
    const m = o.mouth || 'datar';
    c.beginPath();
    if (m === 'o') { c.ellipse(0, 102, 15, 19, 0, 0, 7); c.fillStyle = '#5a1a2e'; c.fill(); }
    else if (m === 'senyum') { c.moveTo(-30, 94); c.quadraticCurveTo(0, 124, 30, 94); }
    else if (m === 'sedih') { c.moveTo(-28, 110); c.quadraticCurveTo(0, 88, 28, 110); }
    else { c.moveTo(-22, 102); c.lineTo(22, 102); }
    KT.out(c, 9);
    c.restore();
  };
  // balon ucapan dengan ekor
  KT.balon = function (c, s, x, y, o = {}) {
    c.save(); c.translate(x, y); c.rotate(rad(o.rot || 0)); c.scale(o.p ?? 1, o.p ?? 1);
    c.font = `900 ${o.size || 50}px Nunito, sans-serif`; const w = c.measureText(s).width + 64, h = (o.size || 50) * 1.7, d = o.dir || 1;
    c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 26); c.moveTo(d * 20, h / 2 - 4); c.lineTo(d * 62, h / 2 + 44); c.lineTo(d * 66, h / 2 - 4); c.fillStyle = o.fill || '#fff'; c.fill(); KT.out(c, 9);
    c.beginPath(); c.roundRect(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12, 20); c.fill();
    c.fillStyle = o.color || INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 0, 3); c.restore();
  };
})();
