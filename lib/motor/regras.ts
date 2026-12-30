import { sorteio, embaralha } from "./modelos";
/** Regras de associação e o classificador CBA de Liu, Hsu e Ma (1998): Apriori só com regras que terminam na classe. */
export type Regra = { se: string[]; entao: string; suporte: number; confianca: number; lift: number; n: number };
export function regrasDeClasse(linhas: string[][], classe: string[], minSup = 0.05, minConf = 0.6, maxLado = 3): Regra[] {
  const N = linhas.length, itens = new Map<string, number[]>(); linhas.forEach((l, i) => l.forEach((x) => { const a = itens.get(x); if (a) a.push(i); else itens.set(x, [i]); }));
  const cont = new Map<string, number>(); classe.forEach((c) => cont.set(c, (cont.get(c) ?? 0) + 1)); const R: Regra[] = [], attr = (x: string) => x.slice(0, x.indexOf(" = ")), min = Math.max(2, Math.ceil(minSup * N));
  let nivel = [...itens].filter(([, t]) => t.length >= min).map(([x, t]) => ({ se: [x], t })); const base = nivel;
  for (let k = 1; k <= maxLado && nivel.length; k++) {
    for (const { se, t } of nivel) { const c = new Map<string, number>(); t.forEach((i) => c.set(classe[i], (c.get(classe[i]) ?? 0) + 1)); for (const [e, n] of c) { const cf = n / t.length; if (n >= min && cf >= minConf) R.push({ se, entao: e, suporte: n / N, confianca: cf, lift: cf / (cont.get(e)! / N), n }); } }
    if (k === maxLado) break; const prox: typeof nivel = []; for (const a of nivel) for (const b of base) { if (b.se[0] <= a.se[a.se.length - 1] || a.se.some((x) => attr(x) === attr(b.se[0]))) continue; const s = new Set(b.t), t = a.t.filter((i) => s.has(i)); if (t.length >= min) prox.push({ se: [...a.se, b.se[0]], t }); if (prox.length > 20_000) break; } nivel = prox;
  }
  return R.sort((a, b) => b.confianca - a.confianca || b.suporte - a.suporte || a.se.length - b.se.length);
}
export type Cba = { regras: Regra[]; padrao: string };
/** Fica só com as regras que acertam algum caso que as anteriores deixaram passar, e corta a lista onde o erro total é menor. */
export function cba(linhas: string[][], classe: string[], minSup = 0.05, minConf = 0.6, maxLado = 3): Cba {
  const R = regrasDeClasse(linhas, classe, minSup, minConf, maxLado).slice(0, 4000), S = linhas.map((l) => new Set(l)); let resto = linhas.map((_, i) => i); const C: Regra[] = [], mais = (ids: number[]) => { const m = new Map<string, number>(); ids.forEach((i) => m.set(classe[i], (m.get(classe[i]) ?? 0) + 1)); return [...m].sort((a, b) => b[1] - a[1])[0] ?? ["", 0]; };
  const geral = mais(resto)[0]; let erros = 0, melhor = { e: resto.length - (mais(resto)[1] as number), q: 0, p: geral };
  for (const r of R) { if (!resto.length) break; const cob = resto.filter((i) => r.se.every((x) => S[i].has(x))), ac = cob.filter((i) => classe[i] === r.entao).length; if (!ac) continue; C.push(r); erros += cob.length - ac; const f = new Set(cob); resto = resto.filter((i) => !f.has(i)); const [p, n] = mais(resto), t = erros + resto.length - (n as number); if (t < melhor.e) melhor = { e: t, q: C.length, p: (p as string) || geral }; }
  return { regras: C.slice(0, melhor.q), padrao: melhor.p };
}
export const aplica = (m: Cba, l: string[]) => { const s = new Set(l); return m.regras.find((r) => r.se.every((x) => s.has(x)))?.entao ?? m.padrao; };
export function acertoCba(linhas: string[][], classe: string[], minSup: number, minConf: number, maxLado: number, partes = 5) { const o = embaralha(linhas.map((_, i) => i), sorteio(7)); let ok = 0; for (let p = 0; p < partes; p++) { const te = o.filter((_, k) => k % partes === p), tr = o.filter((_, k) => k % partes !== p), m = cba(tr.map((i) => linhas[i]), tr.map((i) => classe[i]), minSup, minConf, maxLado); ok += te.filter((i) => aplica(m, linhas[i]) === classe[i]).length; } return ok / linhas.length; }
