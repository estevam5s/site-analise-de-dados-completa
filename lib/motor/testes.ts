import { desvio, media, ordena, postos, quantil, variancia } from "./descritiva";
import { pF, pQui, pT, pZ, tDe } from "./distribuicoes";
export type Teste = { nome: string; estat: string; valor: number; gl: string; p: number; efeito: { nome: string; v: number; leitura: string }; ic?: [number, number]; cuidado?: string };
const faixa = (v: number, c: number[]) => { const a = Math.abs(v); return a < c[0] ? "muito pequeno" : a < c[1] ? "pequeno" : a < c[2] ? "médio" : "grande"; };
/** Duas médias, sem supor variâncias iguais (Welch). */
export function welch(a: number[], b: number[]): Teste {
  const va = variancia(a) / a.length, vb = variancia(b) / b.length, d = media(a) - media(b), t = d / Math.sqrt(va + vb), gl = (va + vb) ** 2 / (va ** 2 / (a.length - 1) + vb ** 2 / (b.length - 1));
  const sp = Math.sqrt(((a.length - 1) * variancia(a) + (b.length - 1) * variancia(b)) / (a.length + b.length - 2)), g = (d / sp) * (1 - 3 / (4 * (a.length + b.length) - 9)), e = tDe(0.05, gl) * Math.sqrt(va + vb);
  return { nome: "Teste t de Welch", estat: "t", valor: t, gl: gl.toFixed(1).replace(".", ","), p: pT(t, gl), efeito: { nome: "g de Hedges", v: g, leitura: faixa(g, [0.2, 0.5, 0.8]) }, ic: [d - e, d + e], cuidado: Math.min(a.length, b.length) < 15 ? "Menos de 15 valores em um grupo: confira também o Mann-Whitney." : undefined };
}
/** Compara posições, não médias. Aproximação normal com correção de empates e de continuidade. */
export function mannWhitney(a: number[], b: number[]): Teste {
  const r = postos([...a, ...b]), n1 = a.length, n2 = b.length, N = n1 + n2, r1 = r.slice(0, n1).reduce((s, x) => s + x, 0), u = r1 - (n1 * (n1 + 1)) / 2, m = (n1 * n2) / 2;
  const cont = new Map<number, number>(); for (const x of r) cont.set(x, (cont.get(x) ?? 0) + 1); const emp = [...cont.values()].reduce((s, t) => s + t ** 3 - t, 0), dp = Math.sqrt(((n1 * n2) / 12) * (N + 1 - emp / (N * (N - 1)))), z = dp ? (Math.abs(u - m) - 0.5) / dp : 0, rb = (2 * u) / (n1 * n2) - 1;
  return { nome: "Mann-Whitney", estat: "U", valor: u, gl: "", p: Math.min(1, pZ(Math.max(0, z))), efeito: { nome: "correlação de postos", v: rb, leitura: faixa(rb, [0.1, 0.3, 0.5]) }, cuidado: Math.min(n1, n2) < 8 ? "Grupos muito pequenos: a aproximação normal perde precisão." : undefined };
}
export function anova(gs: number[][]): Teste {
  const N = gs.reduce((s, g) => s + g.length, 0), geral = gs.flat().reduce((s, x) => s + x, 0) / N, entre = gs.reduce((s, g) => s + g.length * (media(g) - geral) ** 2, 0), dentro = gs.reduce((s, g) => { const m = media(g); return s + g.reduce((q, x) => q + (x - m) ** 2, 0); }, 0), a = gs.length - 1, b = N - gs.length, f = entre / a / (dentro / b), eta = entre / (entre + dentro), dps = gs.map(desvio);
  return { nome: "ANOVA de um fator", estat: "F", valor: f, gl: `${a} e ${b}`, p: pF(f, a, b), efeito: { nome: "eta ao quadrado", v: eta, leitura: faixa(eta, [0.01, 0.06, 0.14]) }, cuidado: Math.max(...dps) > 2 * Math.min(...dps) ? "Um grupo varia mais que o dobro de outro: confira também o Kruskal-Wallis." : undefined };
}
export function kruskal(gs: number[][]): Teste {
  const t = gs.flat(), r = postos(t), N = t.length; let i = 0, h = 0; for (const g of gs) { const s = r.slice(i, i + g.length).reduce((a, x) => a + x, 0); h += s ** 2 / g.length; i += g.length; } h = (12 / (N * (N + 1))) * h - 3 * (N + 1);
  const c = new Map<number, number>(); for (const x of r) c.set(x, (c.get(x) ?? 0) + 1); h /= 1 - [...c.values()].reduce((s, x) => s + x ** 3 - x, 0) / (N ** 3 - N); const e = Math.max(0, (h - gs.length + 1) / (N - gs.length));
  return { nome: "Kruskal-Wallis", estat: "H", valor: h, gl: String(gs.length - 1), p: pQui(h, gs.length - 1), efeito: { nome: "eta ao quadrado de H", v: e, leitura: faixa(e, [0.01, 0.06, 0.14]) } };
}
export function quiQuadrado(m: number[][]): Teste & { esperado: number[][] } {
  const l = m.map((x) => x.reduce((a, b) => a + b, 0)), c = m[0].map((_, j) => m.reduce((s, x) => s + x[j], 0)), N = l.reduce((a, b) => a + b, 0), esperado = l.map((a) => c.map((b) => (a * b) / N)); let q = 0; m.forEach((x, i) => x.forEach((o, j) => { if (esperado[i][j]) q += (o - esperado[i][j]) ** 2 / esperado[i][j]; }));
  const gl = (l.length - 1) * (c.length - 1), v = Math.sqrt(q / (N * Math.min(l.length - 1, c.length - 1))), baixo = esperado.flat().filter((x) => x < 5).length / esperado.flat().length;
  return { nome: "Qui-quadrado de independência", estat: "χ²", valor: q, gl: String(gl), p: pQui(q, gl), efeito: { nome: "V de Cramér", v, leitura: faixa(v, [0.1, 0.3, 0.5]) }, esperado, cuidado: baixo > 0.2 ? "Mais de 20% das casas esperam menos de 5 casos: junte categorias raras." : undefined };
}
export function pCorrelacao(r: number, n: number) { return Math.abs(r) >= 1 ? 0 : pT(r * Math.sqrt((n - 2) / (1 - r * r)), n - 2); }
export { ordena, quantil };
