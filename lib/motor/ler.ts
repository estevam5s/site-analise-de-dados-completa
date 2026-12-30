import type { Base, Coluna, Tipo, Valor } from "./tipos";
export const LIMITE_LINHAS = 200_000;
const VAZIOS = new Set(["", "na", "n/a", "nan", "null", "none", "-", "nd", "#n/a", "#n/d"]);
/** Descobre o separador contando, fora das aspas, qual aparece o mesmo número de vezes nas primeiras linhas. */
export function separador(t: string) {
  const ls: string[] = []; let a = false, l = "";
  for (const c of t.slice(0, 60_000)) { if (c === '"') a = !a; if (c === "\n" && !a) { ls.push(l); l = ""; if (ls.length > 12) break; } else l += c; }
  if (ls.length < 13 && l) ls.push(l);
  let melhor = ",", nota = 0;
  for (const s of [";", "\t", ",", "|"]) { const q = ls.filter((x) => x.trim()).map((x) => { let n = 0, d = false; for (const c of x) { if (c === '"') d = !d; else if (c === s && !d) n++; } return n; }); if (!q.length || !q[0]) continue; const p = q.filter((x) => x === q[0]).length / q.length * 100 + Math.min(q[0], 30); if (p > nota) { nota = p; melhor = s; } }
  return melhor;
}
/** Leitor de CSV com aspas, aspas dobradas e quebra de linha dentro do campo. */
export function csv(t: string, s = separador(t)): string[][] {
  if (t.charCodeAt(0) === 0xfeff) t = t.slice(1);
  const r: string[][] = []; let l: string[] = [], c = "", a = false;
  for (let i = 0; i < t.length; i++) {
    const x = t[i];
    if (a) { if (x === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else a = false; } else c += x; }
    else if (x === '"' && !c.trim()) { a = true; c = ""; }
    else if (x === s) { l.push(c); c = ""; }
    else if (x === "\n" || x === "\r") { if (x === "\r" && t[i + 1] === "\n") i++; l.push(c); c = ""; if (l.length > 1 || l[0].trim()) r.push(l); l = []; if (r.length > LIMITE_LINHAS) break; }
    else c += x;
  }
  if (c || l.length) { l.push(c); if (l.length > 1 || l[0].trim()) r.push(l); }
  return r;
}
/** 1.234,56 (Brasil), 1,234.56 (EUA), R$, % e espaço. Devolve null quando não é número. */
export function numero(s: string, virgula: boolean): number | null {
  let x = s.trim().replace(/^(R\$|US\$|\$|€)\s*/i, "").replace(/\s|%$/g, ""); if (!x) return null;
  if (/^\(.+\)$/.test(x)) x = `-${x.slice(1, -1)}`;
  if (virgula) x = x.replace(/\./g, "").replace(",", "."); else x = x.replace(/,/g, "");
  return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(x) ? Number(x) : null;
}
export function data(s: string): string | null {
  const t = s.trim(); let m = t.match(/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?(?:[T ].*)?$/), a = 0, me = 0, d = 0;
  if (m) { a = +m[1]; me = +m[2]; d = m[3] ? +m[3] : 1; } else { m = t.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})(?: .*)?$/); if (!m) return null; d = +m[1]; me = +m[2]; a = +m[3]; }
  if (me < 1 || me > 12 || d < 1 || d > new Date(Date.UTC(a, me, 0)).getUTCDate()) return null;
  return `${String(a).padStart(4, "0")}-${String(me).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}
export function coluna(nome: string, bruto: string[], tipo?: Tipo): Coluna {
  const cheios = bruto.filter((x) => !VAZIOS.has(x.trim().toLowerCase()));
  const virgula = cheios.some((x) => /\d,\d{1,2}$|\d\.\d{3},|,\d{4,}$/.test(x.trim())) || (cheios.some((x) => /^-?\d{1,3}(\.\d{3})+$/.test(x.trim())) && !cheios.some((x) => /\.\d{1,2}$|\.\d{4,}$/.test(x.trim())));
  if (!tipo) {
    const am = cheios.slice(0, 2000), q = (f: (x: string) => unknown) => am.filter((x) => f(x) !== null).length / Math.max(1, am.length);
    const codigo = am.length > 0 && am.every((x) => /^0\d+$|^\d{11}$|^\d{14}$/.test(x.trim()));
    tipo = !am.length ? "texto" : !codigo && q((x) => numero(x, virgula)) >= 0.95 ? "numero" : q(data) >= 0.95 ? "data" : "texto";
  }
  const v: Valor[] = bruto.map((x) => { if (VAZIOS.has(x.trim().toLowerCase())) return null; return tipo === "numero" ? numero(x, virgula) : tipo === "data" ? data(x) : x.trim(); });
  return { nome, tipo, v };
}
export function deLinhas(ls: string[][], nome: string, origem: string): Base {
  if (ls.length < 2) throw new Error("O arquivo precisa de uma linha de títulos e pelo menos uma de dados.");
  const usados = new Set<string>(), larg = ls[0].length;
  const tit = ls[0].map((t, i) => { const b = t.trim() || `coluna_${i + 1}`; let x = b, k = 2; while (usados.has(x)) x = `${b}_${k++}`; usados.add(x); return x; });
  const d = ls.slice(1, LIMITE_LINHAS + 1);
  return { nome, origem, n: d.length, colunas: Array.from({ length: larg }, (_, i) => coluna(tit[i], d.map((l) => l[i] ?? ""))) };
}
export function deJson(t: string, nome: string): Base {
  let j = JSON.parse(t); if (!Array.isArray(j)) j = Object.values(j).find((x) => Array.isArray(x) && x.length && typeof x[0] === "object");
  if (!Array.isArray(j) || !j.length || typeof j[0] !== "object") throw new Error("O JSON precisa ter uma lista de objetos.");
  const tit = [...new Set<string>(j.slice(0, 500).flatMap((o: object) => Object.keys(o ?? {})))];
  return deLinhas([tit, ...j.map((o: Record<string, unknown>) => tit.map((k) => { const x = o?.[k]; return x === null || x === undefined ? "" : typeof x === "object" ? JSON.stringify(x) : String(x); }))], nome, "JSON");
}
export function paraCsv(b: Base) {
  const e = (x: Valor) => { if (x === null) return ""; let s = typeof x === "number" ? String(x).replace(".", ",") : x; if (/^[=+\-@\t\r]/.test(s) && typeof x !== "number") s = `'${s}`; return /[;"\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  return "\ufeff" + [b.colunas.map((c) => e(c.nome)).join(";"), ...Array.from({ length: b.n }, (_, i) => b.colunas.map((c) => e(c.v[i])).join(";"))].join("\r\n");
}
