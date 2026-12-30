import { media, desvio } from "./descritiva";
export type Passo = "dia" | "semana" | "mes" | "ano";
const chave = (d: string, p: Passo) => { if (p === "ano") return d.slice(0, 4); if (p === "mes") return d.slice(0, 7); if (p === "dia") return d; const t = new Date(`${d}T00:00:00Z`); t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 6) % 7)); return t.toISOString().slice(0, 10); };
export function proximo(k: string, p: Passo): string { if (p === "ano") return String(+k + 1); if (p === "mes") { const [a, m] = k.split("-").map(Number); return m === 12 ? `${a + 1}-01` : `${a}-${String(m + 1).padStart(2, "0")}`; } const t = new Date(`${k}T00:00:00Z`); t.setUTCDate(t.getUTCDate() + (p === "dia" ? 1 : 7)); return t.toISOString().slice(0, 10); }
/** Junta por período. Os períodos sem linha entram como vazio, para o buraco aparecer no gráfico. */
export function agrupar(d: (string | null)[], v: (number | null)[], p: Passo, como: "soma" | "media") { const m = new Map<string, number[]>(); d.forEach((x, i) => { const y = v[i]; if (x && typeof y === "number") { const k = chave(x, p); const a = m.get(k); if (a) a.push(y); else m.set(k, [y]); } }); const ks = [...m.keys()].sort(), r: { k: string; v: number | null }[] = []; if (!ks.length) return r; for (let k = ks[0]; k <= ks[ks.length - 1] && r.length < 5000; k = proximo(k, p)) { const a = m.get(k); r.push({ k, v: a ? (como === "soma" ? a.reduce((s, x) => s + x, 0) : media(a)) : null }); } return r; }
export const movel = (a: number[], w: number) => a.map((_, i) => (i < w - 1 ? null : media(a.slice(i - w + 1, i + 1))));
type Hw = { prev: number[]; ajuste: number[]; erro: number };
/** Holt-Winters aditivo: nível, tendência e estação. Com ciclo 1, vira Holt simples. */
export function holtWinters(y: number[], ciclo: number, frente: number, al: number, be: number, ga: number): Hw {
  const s = ciclo > 1 ? Array.from({ length: ciclo }, (_, i) => y[i] - media(y.slice(0, ciclo))) : [0]; let l = ciclo > 1 ? media(y.slice(0, ciclo)) : y[0], b = ciclo > 1 && y.length >= 2 * ciclo ? (media(y.slice(ciclo, 2 * ciclo)) - l) / ciclo : (y[1] ?? y[0]) - y[0]; const aj: number[] = [], ini = ciclo > 1 ? ciclo : 1; let e = 0, n = 0;
  for (let i = 0; i < y.length; i++) { const z = s[i % s.length], p = l + b + z; aj.push(p); if (i >= ini) { e += (y[i] - p) ** 2; n++; const l0 = l; l = al * (y[i] - z) + (1 - al) * (l + b); b = be * (l - l0) + (1 - be) * b; if (ciclo > 1) s[i % ciclo] = ga * (y[i] - l) + (1 - ga) * z; } }
  return { prev: Array.from({ length: frente }, (_, h) => l + (h + 1) * b + s[(y.length + h) % s.length]), ajuste: aj, erro: Math.sqrt(e / Math.max(1, n)) };
}
/** Escolhe os pesos pelo menor erro e testa nas últimas observações, que o modelo não viu, contra repetir o ciclo anterior. */
export function prever(y: number[], ciclo: number, frente: number) {
  if (y.length < 8) return null; if (ciclo > 1 && y.length < 2 * ciclo + 2) ciclo = 1; const G = [0.05, 0.2, 0.4, 0.6, 0.8], acha = (s: number[]) => { let m = { e: Infinity, p: [0.2, 0.05, 0.2] }; for (const a of G) for (const b of [0.01, 0.05, 0.2, 0.4]) for (const g of ciclo > 1 ? G : [0]) { const r = holtWinters(s, ciclo, 1, a, b, g); if (r.erro < m.e) m = { e: r.erro, p: [a, b, g] }; } return m.p as [number, number, number]; };
  const q = Math.max(2, Math.min(Math.floor(y.length / 4), Math.max(ciclo, 6))), tr = y.slice(0, -q), te = y.slice(-q), pt = holtWinters(tr, ciclo > 1 && tr.length >= 2 * ciclo ? ciclo : 1, q, ...acha(tr)).prev, ing = te.map((_, i) => (ciclo > 1 && tr.length >= ciclo ? tr[tr.length - ciclo + (i % ciclo)] : tr[tr.length - 1])), mae = (p: number[]) => media(te.map((x, i) => Math.abs(x - p[i])));
  const f = holtWinters(y, ciclo, frente, ...acha(y)), res = y.map((v, i) => v - f.ajuste[i]).slice(ciclo > 1 ? ciclo : 1), dp = res.length > 2 ? desvio(res) : 0; return { ...f, faixa: f.prev.map((_, h) => 1.96 * dp * Math.sqrt(h + 1)), teste: { n: q, erro: mae(pt), ingenuo: mae(ing) }, ciclo };
}
