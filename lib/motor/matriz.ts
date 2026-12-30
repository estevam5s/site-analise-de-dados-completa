export type M = number[][];
export const transp = (a: M): M => a[0].map((_, j) => a.map((l) => l[j]));
/** Inversa por Gauss-Jordan com pivô. null quando as colunas repetem informação. */
export function inversa(a: M): M | null {
  const n = a.length, m = a.map((l, i) => [...l, ...Array.from({ length: n }, (_, j) => +(i === j))]), esc = Math.max(...a.map((l, i) => Math.abs(l[i])), 1e-300);
  for (let i = 0; i < n; i++) { let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(m[k][i]) > Math.abs(m[p][i])) p = k; if (Math.abs(m[p][i]) < 1e-11 * esc) return null; [m[i], m[p]] = [m[p], m[i]]; const d = m[i][i]; for (let j = 0; j < 2 * n; j++) m[i][j] /= d; for (let k = 0; k < n; k++) if (k !== i) { const f = m[k][i]; if (f) for (let j = 0; j < 2 * n; j++) m[k][j] -= f * m[i][j]; } }
  return m.map((l) => l.slice(n));
}
/** Autovalores e autovetores de matriz simétrica pelo método de Jacobi, do maior para o menor. */
export function jacobi(s: M) {
  const n = s.length, a = s.map((l) => [...l]), v: M = a.map((_, i) => a.map((__, j) => +(i === j)));
  for (let r = 0; r < 100; r++) { let f = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) f += a[i][j] ** 2; if (f < 1e-22) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) { if (Math.abs(a[p][q]) < 1e-300) continue; const th = (a[q][q] - a[p][p]) / (2 * a[p][q]), t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), z = t * c;
      for (let k = 0; k < n; k++) { const x = a[k][p], y = a[k][q]; a[k][p] = c * x - z * y; a[k][q] = z * x + c * y; } for (let k = 0; k < n; k++) { const x = a[p][k], y = a[q][k]; a[p][k] = c * x - z * y; a[q][k] = z * x + c * y; } for (let k = 0; k < n; k++) { const x = v[k][p], y = v[k][q]; v[k][p] = c * x - z * y; v[k][q] = z * x + c * y; } } }
  const o = a.map((l, i) => [l[i], i] as const).sort((x, y) => y[0] - x[0]);
  return { valores: o.map((x) => x[0]), vetores: o.map(([, i]) => { const w = v.map((l) => l[i]), g = w.reduce((m, x) => (Math.abs(x) > Math.abs(m) ? x : m), 0); return w.map((x) => (g < 0 ? -x : x)); }) };
}
