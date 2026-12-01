// Format ZOOM: kamera terus masuk dari besar ke kecil. Tiap tingkat adalah satu adegan; adegan berikutnya tumbuh dari satu titik.
KT.zoom = (() => {
  const { txt, out, INK, lin, pop } = KT, PUSAT = [540, 1060], RP = 1180;
  // tingkat(K, t, daftar, {durasi}): daftar = [{t0, gambar(c, t), fokus: [x, y, r]}]. fokus = titik (dan jari-jari) di tingkat ini tempat tingkat berikutnya berada.
  // Tiap gambar melukis layar penuh. Peralihan ke tingkat i+1 mulai pada t0-nya dan berlangsung o.durasi detik.
  function tingkat(K, t, daftar, o = {}) {
    const d = o.durasi || 0.8; let i = 0; while (i < daftar.length - 1 && t >= daftar[i + 1].t0 + d) i++;
    const A = daftar[i], B = daftar[i + 1], u = B ? clamp((t - B.t0) / d) : 0;
    if (!B || u <= 0) { A.gambar(K, t); return i; }
    const [fx, fy, r] = A.fokus, e = E.inOutCubic(u), S = Math.pow(RP / r, e), cx = lerp(fx, PUSAT[0], e), cy = lerp(fy, PUSAT[1], e);
    K.save(); K.translate(cx, cy); K.scale(S, S); K.translate(-fx, -fy); A.gambar(K, t); K.restore();
    const rr = r * S; K.save(); K.beginPath(); K.arc(cx, cy, rr, 0, 7); K.clip(); K.translate(cx, cy); K.scale(rr / RP, rr / RP); K.translate(-PUSAT[0], -PUSAT[1]); B.gambar(K, t); K.restore();
    if (rr < 1250) { K.beginPath(); K.arc(cx, cy, rr, 0, 7); K.strokeStyle = INK; K.lineWidth = Math.max(4, 12 * (1 - e)); K.stroke(); }
    return i + e;
  }
  function incar(K, x, y, r, t, p = 1, col = '#e8203f') {                                  // bidikan berdenyut di titik fokus sebelum masuk
    if (p <= 0) return; K.save(); K.translate(x, y); K.scale(p, p); K.strokeStyle = col; K.lineWidth = 7; K.setLineDash([18, 12]); K.rotate(t * 1.2); K.beginPath(); K.arc(0, 0, r * (1.25 + 0.08 * Math.sin(t * 6)), 0, 7); K.stroke(); K.restore();
  }
  function jejak(K, daftar, pos, o = {}) {                                                // jejak tingkat di bawah: "DOMPET › STRUK › KOPI"; pos = nilai balik tingkat()
    const y = o.y || 1700, size = 34; KT.font(K, size, {}); const W = daftar.map(s => K.measureText(s).width + 44), tot = W.reduce((a, b) => a + b, 0) + (daftar.length - 1) * 40; let x = 540 - tot / 2;
    daftar.forEach((s, i) => { const on = Math.round(pos) === i, ada = i <= Math.round(pos); K.globalAlpha = ada ? 1 : 0.35; KT.label(K, s, x + W[i] / 2, y, { fill: on ? (o.col || '#2b1b3d') : '#fff', color: on ? '#fff' : INK, size, lw: 6, r: 14, pad: 44 }); if (i < daftar.length - 1) txt(K, '›', x + W[i] + 20, y, { size: 46 }); x += W[i] + 40; }); K.globalAlpha = 1;
  }
  function skala(K, s, p = 1) { if (p > 0) KT.label(K, s, 900, 600, { fill: INK, color: '#fff', size: 40, p, lw: 0, r: 14 }); }   // lencana skala, kanan atas ("1 : 100")
  return { PUSAT, tingkat, incar, jejak, skala };
})();
