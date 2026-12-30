import { pQui, tDe } from "./distribuicoes";
import { nums, type Base, type Coluna } from "./tipos";
export const soma = (a: number[]) => a.reduce((s, x) => s + x, 0);
export const media = (a: number[]) => soma(a) / a.length;
export const variancia = (a: number[]) => { const m = media(a); return a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1); };
export const desvio = (a: number[]) => Math.sqrt(variancia(a));
/** Quantil com interpolação linear, igual ao tipo 7 do R e ao padrão do NumPy. */
export function quantil(o: number[], p: number) { if (!o.length) return NaN; const h = (o.length - 1) * p, i = Math.floor(h); return o[i] + (h - i) * ((o[i + 1] ?? o[i]) - o[i]); }
export const ordena = (a: number[]) => [...a].sort((x, y) => x - y);
export type Resumo = { n: number; vazios: number; media: number; mediana: number; dp: number; min: number; q1: number; q3: number; max: number; assimetria: number; curtose: number; ic: [number, number]; cv: number; fora: number; limInf: number; limSup: number; jb: number; pNormal: number; distintos: number };
export function resumo(c: Coluna): Resumo | null {
  const a = nums(c); if (!a.length) return null;
  const o = ordena(a), n = a.length, m = media(a), dp = n > 1 ? desvio(a) : 0, q1 = quantil(o, 0.25), q3 = quantil(o, 0.75), iqr = q3 - q1, li = q1 - 1.5 * iqr, ls = q3 + 1.5 * iqr;
  const m2 = a.reduce((s, x) => s + (x - m) ** 2, 0) / n, g1 = m2 ? a.reduce((s, x) => s + (x - m) ** 3, 0) / n / m2 ** 1.5 : 0, g2 = m2 ? a.reduce((s, x) => s + (x - m) ** 4, 0) / n / m2 ** 2 - 3 : 0;
  const e = n > 1 ? tDe(0.05, n - 1) * dp / Math.sqrt(n) : 0, jb = (n / 6) * (g1 ** 2 + g2 ** 2 / 4);
  return { n, vazios: c.v.length - n, media: m, mediana: quantil(o, 0.5), dp, min: o[0], q1, q3, max: o[n - 1], assimetria: g1, curtose: g2, ic: [m - e, m + e], cv: m ? (dp / Math.abs(m)) * 100 : NaN, fora: a.filter((x) => x < li || x > ls).length, limInf: li, limSup: ls, jb, pNormal: pQui(jb, 2), distintos: new Set(a).size };
}
export function contagem(c: Coluna, ate = 1e9) { const m = new Map<string, number>(); for (const x of c.v) if (x !== null) m.set(String(x), (m.get(String(x)) ?? 0) + 1); return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "pt-BR")).slice(0, ate).map(([nome, n]) => ({ nome, n })); }
/** Faixas pela regra de Freedman e Diaconis, entre 5 e 40. */
export function histograma(a: number[], k?: number) {
  const o = ordena(a), min = o[0], max = o[o.length - 1]; if (min === max) return [{ de: min, ate: max, n: a.length }];
  const h = (2 * (quantil(o, 0.75) - quantil(o, 0.25))) / Math.cbrt(a.length), q = k ?? Math.max(5, Math.min(40, h ? Math.ceil((max - min) / h) : Math.ceil(Math.log2(a.length) + 1))), l = (max - min) / q;
  const f = Array.from({ length: q }, (_, i) => ({ de: min + i * l, ate: min + (i + 1) * l, n: 0 })); for (const x of a) f[Math.min(q - 1, Math.floor((x - min) / l))].n++; return f;
}
export function pares(a: Coluna, b: Coluna) { const x: number[] = [], y: number[] = []; for (let i = 0; i < a.v.length; i++) { const p = a.v[i], q = b.v[i]; if (typeof p === "number" && typeof q === "number") { x.push(p); y.push(q); } } return [x, y] as const; }
export function pearson(x: number[], y: number[]) { const n = x.length; if (n < 3) return NaN; const mx = media(x), my = media(y); let a = 0, b = 0, c = 0; for (let i = 0; i < n; i++) { const p = x[i] - mx, q = y[i] - my; a += p * q; b += p * p; c += q * q; } return b && c ? a / Math.sqrt(b * c) : NaN; }
export function postos(a: number[]) { const o = a.map((v, i) => [v, i] as const).sort((x, y) => x[0] - y[0]), r = new Array<number>(a.length); for (let i = 0; i < o.length;) { let j = i; while (j + 1 < o.length && o[j + 1][0] === o[i][0]) j++; for (let k = i; k <= j; k++) r[o[k][1]] = (i + j) / 2 + 1; i = j + 1; } return r; }
export const spearman = (x: number[], y: number[]) => pearson(postos(x), postos(y));
export type Qualidade = { nota: number; vazios: number; celulas: number; repetidas: number; colunas: { nome: string; tipo: string; vazios: number; distintos: number; aviso: string | null }[] };
export function linhasRepetidas(b: Base) { const s = new Set<string>(), r: number[] = []; for (let i = 0; i < b.n; i++) { const k = JSON.stringify(b.colunas.map((c) => c.v[i])); if (s.has(k)) r.push(i); else s.add(k); } return r; }
export function qualidade(b: Base): Qualidade {
  const cs = b.colunas.map((c) => { const vz = c.v.filter((x) => x === null).length, d = new Set(c.v.filter((x) => x !== null)).size, r = c.tipo === "numero" ? resumo(c) : null;
    const espaco = c.tipo === "texto" ? contagem(c).map((x) => x.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim()) : [];
    const aviso = vz / b.n > 0.3 ? "Mais de 30% vazia" : d <= 1 ? "Sempre o mesmo valor" : c.tipo === "texto" && d === b.n && b.n > 20 ? "Um valor diferente por linha: parece identificador" : new Set(espaco).size < espaco.length ? "Mesmo nome escrito de jeitos diferentes" : r && r.fora / r.n > 0.05 ? `${r.fora} valores bem longe dos outros` : null;
    return { nome: c.nome, tipo: c.tipo, vazios: vz, distintos: d, aviso }; });
  const vazios = cs.reduce((s, c) => s + c.vazios, 0), celulas = b.n * b.colunas.length, repetidas = linhasRepetidas(b).length;
  const nota = Math.max(0, Math.round(100 - (vazios / Math.max(1, celulas)) * 100 - (repetidas / Math.max(1, b.n)) * 50 - Math.min(20, cs.filter((c) => c.aviso).length / Math.max(1, cs.length) * 20)));
  return { nota, vazios, celulas, repetidas, colunas: cs };
}
