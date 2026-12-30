import { ordena, quantil } from "./descritiva";
export type Corte = { nome: string; cortes: number[]; explica: string };
export const faixaDe = (x: number, c: number[]) => { let i = 0; while (i < c.length && x > c[i]) i++; return i; };
const uniq = (a: number[]) => [...new Set(a.map((x) => +x.toPrecision(12)))].sort((x, y) => x - y);
export function largura(a: number[], k: number): Corte { const o = ordena(a), l = (o[o.length - 1] - o[0]) / k; return { nome: "Faixas de mesma largura", cortes: l ? uniq(Array.from({ length: k - 1 }, (_, i) => o[0] + l * (i + 1))) : [], explica: "Divide do menor ao maior em pedaços iguais. Simples, mas um valor extremo deixa faixas vazias." }; }
export function frequencia(a: number[], k: number): Corte { const o = ordena(a); return { nome: "Mesma quantidade por faixa", cortes: uniq(Array.from({ length: k - 1 }, (_, i) => quantil(o, (i + 1) / k))).filter((c) => c < o[o.length - 1]), explica: "Cada faixa recebe quase o mesmo número de linhas. Aguenta valores extremos." }; }
/** Grupos naturais: programação dinâmica (Fisher-Jenks), até 600 valores distintos amostrados. */
export function naturais(a: number[], k: number): Corte {
  let o = ordena(a); if (o.length > 600) o = Array.from({ length: 600 }, (_, i) => quantil(o, i / 599)); const n = o.length, s = [0], q = [0]; o.forEach((x) => { s.push(s[s.length - 1] + x); q.push(q[q.length - 1] + x * x); });
  const c = (i: number, j: number) => { const m = j - i + 1, t = s[j + 1] - s[i]; return Math.max(0, q[j + 1] - q[i] - (t * t) / m); }; let D = o.map((_, j) => c(0, j)); const B: number[][] = [];
  for (let g = 1; g < k; g++) { const N = new Array(n).fill(Infinity), b = new Array(n).fill(0); for (let j = g; j < n; j++) for (let i = g; i <= j; i++) { const v = D[i - 1] + c(i, j); if (v < N[j]) { N[j] = v; b[j] = i; } } D = N; B.push(b); }
  const r: number[] = []; let j = n - 1; for (let g = k - 2; g >= 0; g--) { const i = B[g][j]; if (i < 1) break; r.push((o[i - 1] + o[i]) / 2); j = i - 1; } return { nome: "Grupos naturais", cortes: uniq(r), explica: "Corta onde há buracos entre os valores (método de Fisher e Jenks)." };
}
/** Entropia com o critério de parada MDL, de Fayyad e Irani (1993). Precisa de uma coluna de resposta. */
export function entropia(a: number[], y: string[]): Corte {
  const o = a.map((x, i) => [x, y[i]] as const).sort((p, q) => p[0] - q[0]), H = (m: Map<string, number>, n: number) => { let h = 0; for (const c of m.values()) h -= (c / n) * Math.log2(c / n); return h; }, conta = (i: number, j: number) => { const m = new Map<string, number>(); for (let k = i; k < j; k++) m.set(o[k][1], (m.get(o[k][1]) ?? 0) + 1); return m; }, r: number[] = [];
  const corta = (i: number, j: number) => { const n = j - i; if (n < 4) return; const T = conta(i, j), h = H(T, n), E = new Map<string, number>(), D = new Map(T); let m = { e: Infinity, k: -1, h1: 0, h2: 0, k1: 0, k2: 0 };
    for (let k = i; k < j - 1; k++) { const c = o[k][1]; E.set(c, (E.get(c) ?? 0) + 1); if (D.get(c)! > 1) D.set(c, D.get(c)! - 1); else D.delete(c); if (o[k][0] === o[k + 1][0]) continue; const n1 = k + 1 - i, h1 = H(E, n1), h2 = H(D, n - n1), e = (n1 / n) * h1 + (1 - n1 / n) * h2; if (e < m.e) m = { e, k, h1, h2, k1: E.size, k2: D.size }; }
    if (m.k < 0) return; const g = h - m.e, d = Math.log2(3 ** T.size - 2) - (T.size * h - m.k1 * m.h1 - m.k2 * m.h2); if (g <= (Math.log2(n - 1) + d) / n) return; corta(i, m.k + 1); r.push((o[m.k][0] + o[m.k + 1][0]) / 2); corta(m.k + 1, j); };
  corta(0, o.length); return { nome: "Entropia com MDL", cortes: uniq(r), explica: "Escolhe os cortes que melhor separam a coluna de resposta e para quando o ganho não compensa." };
}
export function rotulos(c: number[], fmt = (x: number) => x.toLocaleString("pt-BR", { maximumFractionDigits: 2 })) { return c.length ? [`até ${fmt(c[0])}`, ...c.slice(1).map((x, i) => `${fmt(c[i])} a ${fmt(x)}`), `acima de ${fmt(c[c.length - 1])}`] : ["todos"]; }
