// Format WAYANG KULIT: kelir kain yang disinari blencong. Tokohnya wayang berbentuk orang: siluet dari samping, bertatah lubang cahaya,
// lengan bersendi yang digerakkan tuding, dan bayangan yang membesar dan mengabur saat menjauh dari kelir.
KT.wayang = (() => {
  const { ease, lin, pop, rad } = KT, GELAP = '#241006';
  let OFF = null;
  const kanvas = (w, h) => { if (!OFF) OFF = document.createElement('canvas'); OFF.width = Math.ceil(w); OFF.height = Math.ceil(h); return OFF.getContext('2d'); };
  const nyala = t => 1 + 0.03 * Math.sin(t * 13) + 0.02 * Math.sin(t * 29 + 1) + 0.02 * (hash(Math.floor(t * 12)) - 0.5);   // kedip api blencong
  function batik(K, y, h) {                                                              // pita batik kawung
    K.fillStyle = '#2e1509'; K.fillRect(0, y, 1080, h); const n = Math.max(1, Math.round(h / 86)), u = h / n;
    for (let j = 0; j < n; j++) for (let i = -1; i < 1080 / u + 1; i++) { const cx = i * u + u / 2, cy = y + j * u + u / 2; K.fillStyle = 'rgba(214,150,70,0.85)';
      for (const a of [Math.PI / 4, -Math.PI / 4]) for (const d of [-1, 1]) { K.save(); K.translate(cx + Math.cos(a) * d * u * 0.24, cy + Math.sin(a) * d * u * 0.24); K.rotate(a); K.beginPath(); K.ellipse(0, 0, u * 0.24, u * 0.11, 0, 0, 7); K.fill(); K.restore(); }
      K.fillStyle = '#2e1509'; K.beginPath(); K.arc(cx, cy, u * 0.05, 0, 7); K.fill(); K.fillStyle = 'rgba(214,150,70,0.6)'; K.beginPath(); K.arc(cx + u / 2, cy + u / 2, u * 0.045, 0, 7); K.fill(); }
    K.fillStyle = '#d6963f'; K.fillRect(0, y, 1080, 6); K.fillRect(0, y + h - 6, 1080, 6);
  }
  // kelir(K, t, {redup, lampuY}): kelir + blencong + pita batik atas (y 0-170) dan bawah, gedebog di y 1640. Tokoh ditancap di y 1650.
  function kelir(K, t, o = {}) {
    const f = nyala(t) * (1 - (o.redup || 0) * 0.5), cx = 540 + Math.sin(t * 1.7) * 8, cy = o.lampuY ?? 880;
    K.fillStyle = '#140904'; K.fillRect(0, 0, 1080, 1920);
    const g = K.createRadialGradient(cx, cy, 60, cx, cy, 1250 * f); g.addColorStop(0, '#fff3c8'); g.addColorStop(0.22, '#ffd88a'); g.addColorStop(0.55, '#ee9f42'); g.addColorStop(0.85, '#9a4a16'); g.addColorStop(1, '#4a2009'); K.fillStyle = g; K.fillRect(0, 170, 1080, 1480);
    K.fillStyle = 'rgba(90,40,10,0.05)'; for (let y = 170; y < 1650; y += 7) K.fillRect(0, y, 1080, 2); for (let x = 0; x < 1080; x += 9) K.fillRect(x, 170, 2, 1480);
    if (o.redup) { K.fillStyle = `rgba(20,8,2,${0.45 * o.redup})`; K.fillRect(0, 170, 1080, 1480); }
  }
  function bingkai(K, t) {                                                               // digambar SETELAH tokoh: pita batik dan gedebog menutupi tangkai
    batik(K, 0, 170); const g = K.createLinearGradient(0, 1640, 0, 1720); g.addColorStop(0, '#8a9a4a'); g.addColorStop(0.5, '#5f6f2e'); g.addColorStop(1, '#3a4418'); K.fillStyle = g; K.fillRect(0, 1640, 1080, 80);
    K.fillStyle = 'rgba(0,0,0,0.18)'; for (let x = 60; x < 1080; x += 170) K.fillRect(x, 1640, 5, 80); K.fillStyle = 'rgba(255,255,220,0.25)'; K.fillRect(0, 1644, 1080, 5); batik(K, 1720, 200);
  }
  // bayang(K, x, y, w, h, gambar(c), {jarak, alpha}): gambar(c) dilukis sebagai bayangan; pusat bawah = (x, y).
  // jarak 0 = menempel kelir (tajam, kecil) … 1 = jauh dari kelir (besar, kabur, pudar). Lubang: c.globalCompositeOperation = 'destination-out'
  function bayang(K, x, y, w, h, gambar, o = {}) {
    const j = clamp(o.jarak || 0), c = kanvas(w, h); c.translate(w / 2, h); c.fillStyle = GELAP; c.strokeStyle = GELAP; c.lineCap = 'round'; c.lineJoin = 'round'; gambar(c);
    K.save(); K.translate(x, y); K.scale(1 + 0.42 * j, 1 + 0.42 * j); K.filter = `blur(${(1.2 + 15 * j).toFixed(1)}px)`; K.globalAlpha = (o.alpha ?? 1) * (0.96 - 0.45 * j); K.drawImage(OFF, -w / 2, -h); K.restore();
  }
  const lubang = (c, f) => { c.save(); c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; c.strokeStyle = '#000'; f(); c.restore(); };
  const wajik = (c, x, y, r) => { c.beginPath(); c.moveTo(x, y - r); c.lineTo(x + r * 0.7, y); c.lineTo(x, y + r); c.lineTo(x - r * 0.7, y); c.closePath(); c.fill(); };
  // orang(K, x, y, s, t, o): wayang berbentuk orang dilihat dari samping, ditancap di (x, y). Tinggi ≈ 880 px pada s = 1.
  // o: hadap (1 kanan, -1 kiri), rambut ('sanggul'|'pendek'|'panjang'), busana ('rok'|'celana'), lenganDepan/lenganBelakang [a1, a2] derajat (90 = turun, 0 = ke depan),
  //    tunduk (derajat), jarak 0-1, ayun (fase goyang), tuding (false = tanpa tangkai lengan)
  function orang(K, x, y, s, t, o = {}) {
    const W = 980 * s, H = 1080 * s, B = -130, hd = o.hadap ?? 1, rb = o.rambut || 'pendek', rok = (o.busana || 'celana') === 'rok', lD = o.lenganDepan || [68, 12], lB = o.lenganBelakang || [102, 92], seed = o.seed || x;
    bayang(K, x, y, W, H, c => {
      c.scale(s * hd, s); c.rotate(Math.sin(t * 1.3 + seed) * 0.012 + (o.ayun ? Math.sin(o.ayun) * 0.03 : 0));
      c.fillRect(-5, -640, 10, 640);                                                    // gapit (tangkai utama)
      const lengan = (sx, sy, a, depan) => { const L = 150, ex = sx + Math.cos(rad(a[0])) * L, ey = sy + Math.sin(rad(a[0])) * L, hx = ex + Math.cos(rad(a[1])) * L, hy = ey + Math.sin(rad(a[1])) * L;
        c.lineWidth = 22; c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke(); c.beginPath(); c.arc(ex, ey, 15, 0, 7); c.fill();
        c.save(); c.translate(hx, hy); c.rotate(rad(a[1])); c.beginPath(); c.ellipse(20, 0, 30, 14, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(14, -14, 14, 6, -0.6, 0, 7); c.fill(); c.restore();
        if (o.tuding !== false) { c.lineWidth = 6; c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx * 0.72 + (depan ? 30 : -30), 0); c.stroke(); } lubang(c, () => { c.beginPath(); c.arc(ex, ey, 5, 0, 7); c.fill(); }); };
      lengan(-34, B - 545, lB, false);
      if (rok) { c.beginPath(); c.moveTo(-50, B - 350); c.lineTo(54, B - 350); c.quadraticCurveTo(96, B - 150, 104, B - 20); c.lineTo(-92, B - 20); c.quadraticCurveTo(-84, B - 160, -50, B - 350); c.fill(); c.beginPath(); c.ellipse(30, B - 6, 56, 16, 0, 0, 7); c.fill(); }
      else { c.beginPath(); c.moveTo(-50, B - 350); c.lineTo(54, B - 350); c.lineTo(66, B - 14); c.lineTo(14, B - 14); c.lineTo(4, B - 250); c.lineTo(-18, B - 14); c.lineTo(-64, B - 14); c.closePath(); c.fill(); for (const fx of [-34, 48]) { c.beginPath(); c.ellipse(fx + 14, B - 4, 46, 16, 0, 0, 7); c.fill(); } }
      c.beginPath(); c.moveTo(-58, B - 560); c.quadraticCurveTo(0, B - 590, 62, B - 560); c.quadraticCurveTo(72, B - 450, 54, B - 345); c.lineTo(-50, B - 345); c.quadraticCurveTo(-70, B - 450, -58, B - 560); c.fill();   // badan
      c.save(); c.translate(6, B - 575); c.rotate(rad(o.tunduk || 0)); c.fillRect(-16, -44, 34, 60);                                                                                                  // leher + kepala
      c.beginPath(); c.arc(4, -96, 66, 0, 7); c.fill(); c.beginPath(); c.moveTo(62, -112); c.lineTo(92, -84); c.lineTo(64, -74); c.closePath(); c.fill(); c.beginPath(); c.ellipse(40, -44, 30, 18, 0.3, 0, 7); c.fill();
      c.beginPath(); c.ellipse(-8, -108, 72, 66, 0, 0, 7); c.fill();
      if (rb === 'sanggul') { c.beginPath(); c.arc(-76, -104, 40, 0, 7); c.fill(); } else if (rb === 'panjang') { c.beginPath(); c.moveTo(-74, -120); c.quadraticCurveTo(-120, 0, -92, 110); c.lineTo(-40, 96); c.quadraticCurveTo(-56, 0, -20, -70); c.closePath(); c.fill(); }
      lubang(c, () => { c.beginPath(); c.ellipse(38, -100, 15, 7, -0.1, 0, 7); c.fill(); c.beginPath(); c.arc(-2, -66, 5, 0, 7); c.fill(); c.lineWidth = 5; c.beginPath(); c.arc(-8, -108, 56, Math.PI * 1.05, Math.PI * 1.6); c.stroke();
        if (rb === 'sanggul') for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(-76 + Math.cos(i * 2.1) * 18, -104 + Math.sin(i * 2.1) * 18, 5, 0, 7); c.fill(); } });
      c.restore();
      lubang(c, () => {                                                                 // tatahan: kalung, motif badan, sabuk, tepi kain
        for (let i = -2; i <= 2; i++) { c.beginPath(); c.arc(4 + i * 17, B - 548 + Math.abs(i) * -5 + 12, 4.5, 0, 7); c.fill(); }
        for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) wajik(c, -36 + i * 27 + (r % 2) * 13, B - 510 + r * 36, 7);
        for (let i = 0; i < 6; i++) c.fillRect(-44 + i * 17, B - 356, 11, 6);
        if (rok) { for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(-78 + i * 21, B - 44, 6, 0, 7); c.fill(); } for (let r = 0; r < 4; r++) for (let i = 0; i < 4 + r; i++) wajik(c, -30 - r * 9 + i * 26, B - 300 + r * 56, 8); }
        else for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(40 + i * 1.6, B - 320 + i * 42, 5, 0, 7); c.fill(); c.beginPath(); c.arc(-40 - i * 1.6, B - 320 + i * 42, 5, 0, 7); c.fill(); }
      });
      lengan(40, B - 548, lD, true);
    }, o);
  }
  // gunungan(K, x, y, s, t, {jarak, miring}): kayon berbentuk daun dengan pohon bertatah, pembuka dan penutup babak
  function gunungan(K, x, y, s, t, o = {}) {
    bayang(K, x, y, 560 * s, 900 * s, c => { c.scale(s, s); c.rotate(rad(o.miring || 0) + Math.sin(t * 1.1) * 0.01); c.fillRect(-6, -200, 12, 200);
      c.beginPath(); c.moveTo(-150, -130); c.quadraticCurveTo(-250, -330, -120, -560); c.quadraticCurveTo(-40, -700, 0, -830); c.quadraticCurveTo(40, -700, 120, -560); c.quadraticCurveTo(250, -330, 150, -130); c.closePath(); c.fill();
      lubang(c, () => { c.lineWidth = 9; c.beginPath(); c.moveTo(0, -200); c.lineTo(0, -700); c.stroke(); for (let i = 0; i < 6; i++) for (const d of [-1, 1]) { const yy = -260 - i * 76, L = 150 - i * 20; c.lineWidth = 6; c.beginPath(); c.moveTo(0, yy); c.quadraticCurveTo(d * L * 0.5, yy - 50, d * L, yy - 20); c.stroke(); for (let k = 1; k <= 3; k++) { c.beginPath(); c.ellipse(d * L * k / 3.2, yy - 44 - (k % 2) * 12, 15, 7, d * 0.6, 0, 7); c.fill(); } }
        c.fillRect(-40, -196, 80, 50); for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(-128 + i * 32, -148, 6, 0, 7); c.fill(); } }); }, o);
  }
  function pohon(K, x, y, s, t, o = {}) {                                                 // pohon bayangan
    bayang(K, x, y, 520 * s, 800 * s, c => { c.scale(s, s); c.beginPath(); c.moveTo(-22, 0); c.quadraticCurveTo(-8, -260, -30, -420); c.lineTo(30, -420); c.quadraticCurveTo(10, -260, 26, 0); c.fill();
      for (const [dx, dy, r] of [[0, -560, 150], [-110, -470, 110], [110, -480, 115], [-40, -660, 95], [60, -640, 90]]) { c.beginPath(); c.arc(dx + Math.sin(t * 0.9 + dx) * 4, dy, r, 0, 7); c.fill(); }
      lubang(c, () => { for (let i = 0; i < 26; i++) { c.beginPath(); c.ellipse((hash(i * 3.3) - 0.5) * 380, -430 - hash(i * 7.1) * 300, 13, 6, hash(i) * 3, 0, 7); c.fill(); } }); }, o);
  }
  function rumah(K, x, y, s, t, o = {}) {                                                 // rumah beratap limasan
    bayang(K, x, y, 620 * s, 620 * s, c => { c.scale(s, s); c.fillRect(-200, -250, 400, 250); c.beginPath(); c.moveTo(-270, -250); c.lineTo(-130, -400); c.lineTo(-60, -400); c.lineTo(-30, -520); c.lineTo(30, -520); c.lineTo(60, -400); c.lineTo(130, -400); c.lineTo(270, -250); c.closePath(); c.fill();
      lubang(c, () => { c.fillRect(-40, -170, 80, 170); for (const dx of [-140, 100]) c.fillRect(dx, -180, 44, 60); for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(-220 + i * 40, -270, 5, 0, 7); c.fill(); } }); }, o);
  }
  // benda(K, x, y, w, h, gambar(c), o): benda bayangan buatan sendiri bertangkai; gambar di atas titik (0, 0)
  function benda(K, x, y, w, h, gambar, o = {}) { bayang(K, x, y, w, h + 400, c => { c.fillRect(-4, -h * 0.5, 8, h * 0.5 + 400); c.translate(0, -(o.angkat || 0)); gambar(c); }, o); }
  function hati(K, x, y, s, t, o = {}) {                                                  // lambang hati bertangkai, berdenyut
    const q = s * (1 + 0.05 * Math.sin(t * 7)); bayang(K, x, y, 420 * s, 1300, c => { c.fillRect(-4, -(o.tinggi || 500), 8, o.tinggi || 500); c.translate(0, -(o.tinggi || 500) - 110 * q); c.scale(q, q); KT.heartPath(c, 110); c.fill(); lubang(c, () => { KT.heartPath(c, 58); c.lineWidth = 9; c.stroke(); for (let i = 0; i < 3; i++) wajik(c, -22 + i * 22, -6, 7); }); }, o);
  }
  function ucap(K, x, y, t, t0, arah = 1, n = 5) {                                         // serpih ucapan melayang dari mulut selama bercerita
    for (let i = 0; i < n; i++) { const u = ((t - t0) * 0.9 + i / n) % 1; if (t < t0) continue; K.save(); K.globalAlpha = 0.8 * Math.sin(u * Math.PI); K.fillStyle = GELAP; K.translate(x + arah * (30 + u * 190), y - u * 90 + Math.sin(u * 9 + i) * 16); K.rotate(u * 3 + i); K.filter = 'blur(1.5px)'; wajik(K, 0, 0, 9 + (i % 3) * 5); K.restore(); }
  }
  const tancap = (t, t0, dari, ke, d = 0.6) => lerp(dari, ke, ease(t, t0, d));           // geser masuk dari samping lalu ditancap
  return { GELAP, kelir, bingkai, batik, bayang, lubang, wajik, orang, gunungan, pohon, rumah, benda, hati, ucap, tancap, nyala };
})();
