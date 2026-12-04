// Gera os manequins de pose do leg press (referencias/legpress-pose-*.png),
// usados como segunda referência no Flow quando a IA não dobra o joelho.
// Uso: node scripts/pose-legpress.cjs (sai na pasta atual)
const { chromium } = require('playwright');
const fs = require('fs');
const W = 1376, Hh = 768, d = Math.PI / 180;
const add = (p, a, l) => [p[0] + Math.cos(a * d) * l, p[1] - Math.sin(a * d) * l];
function cena(A) {
  // A = posição do pé na plataforma
  const H = [600, 520];                    // quadril
  const S = add(H, 145, 230), C = add(S, 145, 62); // ombro, cabeça
  const TH = 210, SH = 200;
  // joelho por IK (dois segmentos), joelho pra cima
  const dx = A[0] - H[0], dy = A[1] - H[1], D = Math.hypot(dx, dy);
  const base = Math.atan2(-dy, dx) / d;
  const ang = Math.acos((TH * TH + D * D - SH * SH) / (2 * TH * D)) / d;
  const K = add(H, base + ang, TH);
  const rail = 45, ru = [Math.cos(rail * d), -Math.sin(rail * d)];
  const r0 = [H[0] + 40, H[1] + 80], r1 = [r0[0] + ru[0] * 640, r0[1] + ru[1] * 640];
  const pl = (s) => [A[0] + 22 * ru[0] + s * Math.cos(-45 * d), A[1] + 22 * ru[1] + s * Math.sin(45 * d)];
  const p1 = pl(-120), p2 = pl(110);
  const pe = [A[0] + 70 * Math.cos(-45 * d) * -1 * -1, A[1] + 70 * Math.sin(45 * d) * -1];
  const toe = [A[0] - 75 * Math.cos(45 * d), A[1] - 75 * Math.sin(45 * d)];
  const E = add(S, -35, 125), M = add(E, -80, 95);
  const L = (a, b, w, c) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const maq = '#4a4f55', corp = '#c9ccd1';
  const o = [20, 48]; const back0 = add([H[0]+o[0],H[1]+o[1]], 145, -30), back1 = add([H[0]+o[0],H[1]+o[1]], 145, 330);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}">
  <rect width="100%" height="100%" fill="#1b1d20"/><rect y="640" width="${W}" height="128" fill="#141517"/>
  ${L(r0, r1, 18, maq)}${L([r0[0] + 30, r0[1] + 30], [r1[0] + 30, r1[1] + 30], 18, maq)}
  ${L([r0[0], 640], r0, 22, maq)}${L([r1[0] + 30, 640], [r1[0] + 30, r1[1] + 30], 22, maq)}${L([380, 640], [1180, 640], 20, maq)}
  ${L(back0, back1, 44, '#33373c')}${L([H[0] - 90, H[1] + 40], [H[0] + 60, H[1] + 40], 40, '#33373c')}${L([H[0] - 20, H[1] + 60], [H[0] - 20, 640], 22, maq)}
  ${L(p1, p2, 30, '#5d636a')}
  ${L(S, H, 92, corp)}${L(H, K, 66, corp)}${L(K, A, 54, corp)}${L(A, toe, 34, '#e8e8e8')}
  ${L(S, E, 40, corp)}${L(E, M, 34, corp)}
  <circle cx="${C[0]}" cy="${C[1]}" r="48" fill="${corp}"/>
  </svg>`;
}
const fundo = [847, 369];
const ru = [Math.cos(45 * d), -Math.sin(45 * d)];
const topo = [fundo[0] + 113 * ru[0], fundo[1] + 113 * ru[1]];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: Hh } });
  for (const [n, A] of [['legpress-pose-baixo', fundo], ['legpress-pose-cima', topo]]) {
    await p.setContent(`<body style="margin:0">${cena(A)}</body>`); await p.screenshot({ path: n + '.png' });
  }
  await b.close();
})();
