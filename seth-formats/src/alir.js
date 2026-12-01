// Format ALIR: diagram alir hidup. Kotak dan belah ketupat muncul, panah tumbuh, dan sebuah bola berjalan mengikuti keputusan.
KT.alir = (() => {
  const { txt, font, lines, out, INK, lin, pop, jalur } = KT;
  function latar(K, t, o = {}) {                                                          // kertas bertitik. Area diagram: y 560-1600
    K.fillStyle = o.col || '#f4f1ff'; K.fillRect(0, 0, 1080, 1920); K.fillStyle = 'rgba(91,63,214,0.16)'; for (let y = 30; y < 1920; y += 54) for (let x = 30; x < 1080; x += 54) { K.beginPath(); K.arc(x, y, 3.5, 0, 7); K.fill(); }
  }
  // graf(): bangun diagram.  G.simpul(id, x, y, teks, {jenis: 'proses'|'keputusan'|'awal', t0, col, w, h})
  //                           G.panah(a, b, {t0, label, via: [[x, y]], col})   G.bola([[t, id], ...])   G.gambar(K, t)
  function graf() {
    const N = {}, Ed = []; let Bo = null;
    const G = {
      simpul(id, x, y, teks, o = {}) { const j = o.jenis || 'proses'; N[id] = Object.assign({ id, x, y, teks, jenis: j, t0: -9, w: j === 'keputusan' ? 470 : j === 'awal' ? 300 : 420, h: j === 'keputusan' ? 230 : j === 'awal' ? 104 : 130, col: j === 'keputusan' ? '#ffe14d' : j === 'awal' ? '#2b1b3d' : '#ffffff' }, o); return G; },
      panah(a, b, o = {}) { Ed.push(Object.assign({ a, b, t0: -9 }, o)); return G; },
      bola(k) { Bo = k; return G; },
      tepi(n, tx, ty) { const dx = tx - n.x, dy = ty - n.y, hw = n.w / 2 + 8, hh = n.h / 2 + 8; if (!dx && !dy) return [n.x, n.y]; const s = n.jenis === 'keputusan' ? 1 / (Math.abs(dx) / hw + Math.abs(dy) / hh) : Math.min(dx ? hw / Math.abs(dx) : 1e9, dy ? hh / Math.abs(dy) : 1e9); return [n.x + dx * s, n.y + dy * s]; },
      jalan(e) { const a = N[e.a], b = N[e.b], via = e.via || [], p1 = via[0] || [b.x, b.y], p2 = via[via.length - 1] || [a.x, a.y]; return [G.tepi(a, p1[0], p1[1]), ...via, G.tepi(b, p2[0], p2[1])]; },
      posisi(t) { if (!Bo) return null; let i = 0; while (i < Bo.length - 1 && t >= Bo[i + 1][0]) i++; const cur = N[Bo[i][1]]; if (t < Bo[0][0]) return null; const nx = Bo[i + 1]; if (nx) { const e = Ed.find(q => q.a === Bo[i][1] && q.b === nx[1]), d = 0.45, u = (t - (nx[0] - d)) / d; if (e && u > 0) { const P = [[cur.x, cur.y], ...G.jalan(e), [N[nx[1]].x, N[nx[1]].y]]; K0.beginPath(); const tip = jalur(K0, P, E.inOutCubic(clamp(u))); return { x: tip[0], y: tip[1], id: null }; } } return { x: cur.x, y: cur.y, id: cur.id }; },
      gambar(K, t) {
        K0 = K; const pos = G.posisi(t);
        for (const e of Ed) { const p = lin(t, e.t0, 0.35); if (p <= 0) continue; const P = G.jalan(e); K.save(); K.strokeStyle = e.col || INK; K.fillStyle = e.col || INK; K.lineWidth = 8; K.lineCap = 'round'; K.lineJoin = 'round'; const tip = jalur(K, P, p); K.stroke();
          if (p > 0.85) { K.beginPath(); K.moveTo(tip[0], tip[1]); K.lineTo(tip[0] - Math.cos(tip[2] - 0.45) * 30, tip[1] - Math.sin(tip[2] - 0.45) * 30); K.lineTo(tip[0] - Math.cos(tip[2] + 0.45) * 30, tip[1] - Math.sin(tip[2] + 0.45) * 30); K.closePath(); K.fill(); } K.restore();
          if (e.label && p > 0.5) { const m = P.length > 2 ? P[1] : [(P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2]; KT.label(K, e.label, m[0] + (e.dx || 0), m[1] + (e.dy || 0), { fill: e.lcol || '#fff', size: 34, p: lin(p, 0.5, 0.5), lw: 6, r: 12 }); } }
        for (const n of Object.values(N)) { const p = pop(t, n.t0, 0.3); if (p <= 0) continue; const aktif = pos && pos.id === n.id, s = p * (aktif ? 1 + 0.03 * Math.sin(t * 7) : 1);
          K.save(); K.translate(n.x, n.y); K.scale(s, s); K.fillStyle = 'rgba(43,27,61,0.9)'; const bentuk = (dx, dy) => { K.beginPath(); if (n.jenis === 'keputusan') { K.moveTo(dx, dy - n.h / 2); K.lineTo(dx + n.w / 2, dy); K.lineTo(dx, dy + n.h / 2); K.lineTo(dx - n.w / 2, dy); K.closePath(); } else K.roundRect(dx - n.w / 2, dy - n.h / 2, n.w, n.h, n.jenis === 'awal' ? n.h / 2 : 22); };
          bentuk(8, 10); K.fill(); bentuk(0, 0); K.fillStyle = n.col; K.fill(); out(K, aktif ? 12 : 8, aktif ? '#ff3b5c' : INK);
          const size = n.size || (n.jenis === 'keputusan' ? 40 : 46), tc = n.teks2 || (n.jenis === 'awal' ? '#fff' : INK); font(K, size, {}); const L = lines(K, n.teks, n.w * (n.jenis === 'keputusan' ? 0.56 : 0.86)); L.forEach((l, i) => txt(K, l, 0, (i - (L.length - 1) / 2) * size * 1.15 + 3, { size, color: tc })); K.restore(); }
        if (pos) { K.beginPath(); K.arc(pos.x, pos.y - (pos.id ? N[pos.id].h / 2 + 34 + Math.abs(Math.sin(t * 6)) * 14 : 0), 24, 0, 7); K.fillStyle = '#ff3b5c'; K.fill(); out(K, 7); }
      },
    };
    let K0 = null; return G;
  }
  return { latar, graf };
})();
