import { pF, pT, tDe } from "./distribuicoes";
import { desvio, media, variancia } from "./descritiva";
import { inversa, jacobi, type M } from "./matriz";
/** Sorteio repetível: a mesma base dá sempre o mesmo resultado. */
export function sorteio(s = 42) { return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function embaralha<T>(a: T[], r = sorteio()) { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
export type Regressao = { coef: { nome: string; b: number; ep: number; t: number; p: number; ic: [number, number] }[]; r2: number; r2aj: number; f: number; pf: number; erro: number; n: number; previsto: number[]; residuo: number[] };
export function mmq(X: M, y: number[], nomes: string[]): Regressao | null {
  const n = y.length, A = X.map((l) => [1, ...l]), k = A[0].length; if (n <= k) return null;
  const S: M = Array.from({ length: k }, (_, i) => Array.from({ length: k }, (_, j) => { let s = 0; for (const l of A) s += l[i] * l[j]; return s; }));
  const esc = S.map((l, i) => Math.sqrt(l[i]) || 1), I0 = inversa(S.map((l, i) => l.map((x, j) => x / esc[i] / esc[j]))); if (!I0) return null; const I = I0.map((l, i) => l.map((x, j) => x / esc[i] / esc[j]));
  const Xy = S.map((_, i) => A.reduce((s, l, q) => s + l[i] * y[q], 0)), b = I.map((l) => l.reduce((s, x, j) => s + x * Xy[j], 0)), prev = A.map((l) => l.reduce((s, x, j) => s + x * b[j], 0)), res = y.map((v, i) => v - prev[i]), my = media(y), sqe = res.reduce((s, x) => s + x * x, 0), sqt = y.reduce((s, x) => s + (x - my) ** 2, 0), gl = n - k, s2 = sqe / gl, r2 = sqt ? 1 - sqe / sqt : 0, f = (r2 / (k - 1)) / ((1 - r2) / gl), tc = tDe(0.05, gl);
  return { coef: b.map((v, i) => { const ep = Math.sqrt(Math.max(0, s2 * I[i][i])), t = v / ep; return { nome: i ? nomes[i - 1] : "Constante", b: v, ep, t, p: pT(t, gl), ic: [v - tc * ep, v + tc * ep] }; }), r2, r2aj: 1 - ((1 - r2) * (n - 1)) / gl, f, pf: pF(f, k - 1, gl), erro: Math.sqrt(s2), n, previsto: prev, residuo: res };
}
export function escala(X: M) { const m = X[0].map((_, j) => media(X.map((l) => l[j]))), d = X[0].map((_, j) => desvio(X.map((l) => l[j])) || 1); return { m, d, f: (l: number[]) => l.map((x, j) => (x - m[j]) / d[j]) }; }
export function pca(X: M) { const e = escala(X), Z = X.map(e.f), n = X.length, k = X[0].length, C = Array.from({ length: k }, (_, i) => Array.from({ length: k }, (_, j) => Z.reduce((s, l) => s + l[i] * l[j], 0) / (n - 1))), { valores, vetores } = jacobi(C), t = valores.reduce((a, b) => a + b, 0); return { valores, explica: valores.map((v) => v / t), vetores, pontos: Z.map((l) => vetores.slice(0, 3).map((w) => w.reduce((s, x, j) => s + x * l[j], 0))) }; }
const d2 = (a: number[], b: number[]) => { let s = 0; for (let i = 0; i < a.length; i++) s += (a[i] - b[i]) ** 2; return s; };
/** k-médias com início espalhado (k-means++), o melhor de oito tentativas. */
export function kmedias(X: M, k: number, tent = 8) {
  let best = { inercia: Infinity, grupo: [] as number[], centros: [] as M };
  for (let q = 0; q < tent; q++) { const r = sorteio(q + 1), c: M = [X[Math.floor(r() * X.length)]]; while (c.length < k) { const d = X.map((x) => Math.min(...c.map((y) => d2(x, y)))); let a = r() * d.reduce((s, x) => s + x, 0), i = 0; while (i < X.length - 1 && (a -= d[i]) > 0) i++; c.push(X[i]); }
    let C = c.map((x) => [...x]), g: number[] = [];
    for (let it = 0; it < 100; it++) { const ng = X.map((x) => { let m = 0, md = Infinity; C.forEach((y, j) => { const d = d2(x, y); if (d < md) { md = d; m = j; } }); return m; }); if (ng.every((x, i) => x === g[i])) break; g = ng; C = C.map((y, j) => { const s = X.filter((_, i) => g[i] === j); return s.length ? y.map((_, t) => media(s.map((l) => l[t]))) : y; }); }
    const inercia = X.reduce((s, x, i) => s + d2(x, C[g[i]]), 0); if (inercia < best.inercia) best = { inercia, grupo: g, centros: C }; }
  return best;
}
/** Silhueta média, em até 1.200 pontos. Perto de 1, grupos bem separados; perto de 0, encostados. */
export function silhueta(X: M, g: number[], k: number) {
  const ids = X.length > 1200 ? embaralha(X.map((_, i) => i)).slice(0, 1200) : X.map((_, i) => i); let s = 0;
  for (const i of ids) { const t = new Array(k).fill(0), n = new Array(k).fill(0); for (const j of ids) if (i !== j) { t[g[j]] += Math.sqrt(d2(X[i], X[j])); n[g[j]]++; } if (!n[g[i]]) continue; const a = t[g[i]] / n[g[i]], b = Math.min(...t.map((x, q) => (q === g[i] || !n[q] ? Infinity : x / n[q]))); if (Number.isFinite(b)) s += (b - a) / Math.max(a, b, 1e-300); } return s / ids.length;
}
/* ---------- modelos que preveem ---------- */
export type Prev<T> = (l: number[]) => T;
type No = { f?: number; c?: number; e?: No; d?: No; v: number };
/** Árvore de decisão (CART), com ganho de Gini ou de variância. */
export function arvore(X: M, y: number[], classes: number, prof = 5, min = 5): { raiz: No; prev: Prev<number> } {
  const folha = (ids: number[]) => { if (!classes) return media(ids.map((i) => y[i])); const c = new Array(classes).fill(0); ids.forEach((i) => c[y[i]]++); return c.indexOf(Math.max(...c)); };
  const cresce = (ids: number[], p: number): No => { const v = folha(ids); if (p >= prof || ids.length < 2 * min || ids.every((i) => y[i] === y[ids[0]])) return { v };
    let m = { g: 1e-9, f: -1, c: 0 }; const N = ids.length;
    for (let f = 0; f < X[0].length; f++) { const o = [...ids].sort((a, b) => X[a][f] - X[b][f]);
      if (classes) { const e = new Array(classes).fill(0), d = new Array(classes).fill(0); o.forEach((i) => d[y[i]]++); const gini = (c: number[], n: number) => n - c.reduce((s, x) => s + x * x, 0) / n, t = gini(d, N); for (let i = 0; i < N - 1; i++) { e[y[o[i]]]++; d[y[o[i]]]--; const a = X[o[i]][f], b = X[o[i + 1]][f]; if (a === b || i + 1 < min || N - i - 1 < min) continue; const g = t - gini(e, i + 1) - gini(d, N - i - 1); if (g > m.g) m = { g, f, c: (a + b) / 2 }; } }
      else { let se = 0, sd = o.reduce((s, i) => s + y[i], 0); const t = (sd * sd) / N; for (let i = 0; i < N - 1; i++) { se += y[o[i]]; sd -= y[o[i]]; const a = X[o[i]][f], b = X[o[i + 1]][f]; if (a === b || i + 1 < min || N - i - 1 < min) continue; const g = (se * se) / (i + 1) + (sd * sd) / (N - i - 1) - t; if (g > m.g) m = { g, f, c: (a + b) / 2 }; } } }
    if (m.f < 0) return { v }; return { f: m.f, c: m.c, v, e: cresce(ids.filter((i) => X[i][m.f] <= m.c), p + 1), d: cresce(ids.filter((i) => X[i][m.f] > m.c), p + 1) }; };
  const raiz = cresce(y.map((_, i) => i), 0); return { raiz, prev: (l) => { let n = raiz; while (n.f !== undefined) n = l[n.f] <= n.c! ? n.e! : n.d!; return n.v; } };
}
export function vizinhos(X: M, y: number[], classes: number, k = 7): Prev<number> { const e = escala(X), Z = X.map(e.f); return (l) => { const z = e.f(l), p = Z.map((x, i) => [d2(x, z), y[i]] as const).sort((a, b) => a[0] - b[0]).slice(0, k); if (!classes) return media(p.map((x) => x[1])); const c = new Array(classes).fill(0); p.forEach((x, i) => (c[x[1]] += 1 + (k - i) * 1e-6)); return c.indexOf(Math.max(...c)); }; }
export function bayes(X: M, y: number[], classes: number): Prev<number> { const s = Array.from({ length: classes }, (_, c) => { const l = X.filter((_, i) => y[i] === c); return { p: Math.log((l.length + 1) / (X.length + classes)), m: X[0].map((_, j) => (l.length ? media(l.map((x) => x[j])) : 0)), v: X[0].map((_, j) => (l.length > 1 ? variancia(l.map((x) => x[j])) : 0) + 1e-6 * (variancia(X.map((x) => x[j])) || 1)) }; }); return (l) => { const q = s.map((c) => c.p + l.reduce((a, x, j) => a - 0.5 * Math.log(c.v[j]) - (x - c.m[j]) ** 2 / (2 * c.v[j]), 0)); return q.indexOf(Math.max(...q)); }; }
/** Regressão logística de várias classes, por descida de gradiente com penalidade leve. */
export function logistica(X: M, y: number[], classes: number, passos = 300): Prev<number> { const e = escala(X), Z = X.map((l) => [1, ...e.f(l)]), k = Z[0].length, W = Array.from({ length: classes }, () => new Array(k).fill(0)), n = Z.length; const pr = (z: number[]) => { const s = W.map((w) => w.reduce((a, x, j) => a + x * z[j], 0)), m = Math.max(...s), x = s.map((v) => Math.exp(v - m)), t = x.reduce((a, b) => a + b, 0); return x.map((v) => v / t); }; for (let it = 0; it < passos; it++) { const G = W.map(() => new Array(k).fill(0)); Z.forEach((z, i) => { const p = pr(z); for (let c = 0; c < classes; c++) { const d = p[c] - +(y[i] === c); for (let j = 0; j < k; j++) G[c][j] += d * z[j]; } }); for (let c = 0; c < classes; c++) for (let j = 0; j < k; j++) W[c][j] -= 0.8 * (G[c][j] / n + (j ? 1e-3 * W[c][j] : 0)); } return (l) => { const p = pr([1, ...e.f(l)]); return p.indexOf(Math.max(...p)); }; }
export type Nota = { nome: string; explica: string; nota: number; dp: number; matriz?: number[][] };
/** Validação cruzada: cada linha é prevista por um modelo que não a viu. As partes respeitam a proporção das classes. */
export function comparar(X: M, y: number[], classes: number, partes = 5): Nota[] {
  const r = sorteio(7), parte = new Array<number>(y.length); (classes ? Array.from({ length: classes }, (_, c) => y.flatMap((v, i) => (v === c ? [i] : []))) : [y.map((_, i) => i)]).reduce((q, g) => { embaralha(g, r).forEach((i, k) => (parte[i] = (q + k) % partes)); return q + g.length; }, 0);
  const lista: [string, string, (X: M, y: number[]) => Prev<number>][] = classes ? [
    ["Chute pela maioria", "Responde sempre a classe mais comum. É o mínimo a vencer.", (_, y) => { const c = new Array(classes).fill(0); y.forEach((v) => c[v]++); const m = c.indexOf(Math.max(...c)); return () => m; }],
    ["Regressão logística", "Separa as classes por fronteiras retas.", (X, y) => logistica(X, y, classes)], ["Árvore de decisão", "Faz perguntas de sim ou não, uma por vez.", (X, y) => arvore(X, y, classes).prev], ["Vizinhos mais próximos", "Olha os 7 casos mais parecidos.", (X, y) => vizinhos(X, y, classes)], ["Bayes ingênuo", "Usa a média e a variação de cada classe.", (X, y) => bayes(X, y, classes)],
  ] : [
    ["Chute pela média", "Responde sempre a média. É o mínimo a vencer.", (_, y) => { const m = media(y); return () => m; }], ["Regressão linear", "Soma o peso de cada coluna.", (X, y) => { const g = mmq(X, y, X[0].map(String)), m = media(y); return g ? (l) => g.coef[0].b + l.reduce((s, x, j) => s + x * g.coef[j + 1].b, 0) : () => m; }], ["Árvore de decisão", "Faz perguntas de sim ou não, uma por vez.", (X, y) => arvore(X, y, 0).prev], ["Vizinhos mais próximos", "Faz a média dos 7 casos mais parecidos.", (X, y) => vizinhos(X, y, 0)],
  ];
  return lista.map(([nome, explica, faz]) => { const m = classes ? Array.from({ length: classes }, () => new Array(classes).fill(0)) : undefined, ns: number[] = []; for (let p = 0; p < partes; p++) { const tr = y.flatMap((_, i) => (parte[i] !== p ? [i] : [])), te = y.flatMap((_, i) => (parte[i] === p ? [i] : [])); if (!te.length) continue; const f = faz(tr.map((i) => X[i]), tr.map((i) => y[i])), pr = te.map((i) => f(X[i])); if (classes) { te.forEach((i, q) => m![y[i]][pr[q]]++); ns.push(te.filter((i, q) => y[i] === pr[q]).length / te.length); } else ns.push(Math.sqrt(media(te.map((i, q) => (y[i] - pr[q]) ** 2)))); } return { nome, explica, nota: media(ns), dp: ns.length > 1 ? desvio(ns) : 0, matriz: m }; }).sort((a, b) => (classes ? b.nota - a.nota : a.nota - b.nota));
}
