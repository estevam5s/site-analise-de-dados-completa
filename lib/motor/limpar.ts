import { contagem, linhasRepetidas, media, ordena, quantil, resumo } from "./descritiva";
import { nums, type Base, type Coluna, type Valor } from "./tipos";
export type Passo = { op: string; col?: string; col2?: string; arg?: string; texto: string };
const fica = (b: Base, ids: number[]): Base => ({ ...b, n: ids.length, colunas: b.colunas.map((c) => ({ ...c, v: ids.map((i) => c.v[i]) })) });
const troca = (b: Base, nome: string, f: (c: Coluna) => Coluna): Base => ({ ...b, colunas: b.colunas.map((c) => (c.nome === nome ? f(c) : c)) });
const livre = (b: Base, n: string) => { let x = n, k = 2; while (b.colunas.some((c) => c.nome === x)) x = `${n}_${k++}`; return x; };
export const chaveTexto = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
/** Cada passo devolve uma base nova. A original fica guardada, então desfazer é refazer os passos anteriores. */
export function aplicar(b: Base, p: Passo): Base {
  const c = b.colunas.find((x) => x.nome === p.col), todas = Array.from({ length: b.n }, (_, i) => i); if (p.col && !c) return b;
  switch (p.op) {
    case "repetidas": { const r = new Set(linhasRepetidas(b)); return fica(b, todas.filter((i) => !r.has(i))); }
    case "tirar-vazias": return fica(b, todas.filter((i) => (c ? c.v[i] !== null : b.colunas.every((x) => x.v[i] !== null))));
    case "preencher": return troca(b, p.col!, (x) => { const v: Valor = p.arg === "mediana" ? quantil(ordena(nums(x)), 0.5) : p.arg === "media" ? media(nums(x)) : p.arg === "moda" ? (x.tipo === "numero" ? Number(contagem(x, 1)[0]?.nome) : contagem(x, 1)[0]?.nome ?? null) : x.tipo === "numero" ? 0 : "não informado"; return { ...x, v: x.v.map((y) => (y === null ? v : y)) }; });
    case "extremos": { const r = resumo(c!)!; return p.arg === "aparar" ? troca(b, p.col!, (x) => ({ ...x, v: x.v.map((y) => (typeof y === "number" ? Math.min(r.limSup, Math.max(r.limInf, y)) : y)) })) : fica(b, todas.filter((i) => { const y = c!.v[i]; return typeof y !== "number" || (y >= r.limInf && y <= r.limSup); })); }
    case "unificar": return troca(b, p.col!, (x) => { const m = new Map<string, string>(); contagem(x).forEach(({ nome }) => { const k = chaveTexto(nome); if (!m.has(k)) m.set(k, nome.replace(/\s+/g, " ").trim()); }); return { ...x, v: x.v.map((y) => (y === null ? null : m.get(chaveTexto(String(y)))!)) }; });
    case "filtrar": return fica(b, todas.filter((i) => { const y = c!.v[i], [o, ...r] = p.arg!.split("|"), a = r.join("|"); if (y === null) return false; if (o === "=") return String(y) === a; if (o === "!=") return String(y) !== a; if (o === "contem") return chaveTexto(String(y)).includes(chaveTexto(a)); const q = c!.tipo === "numero" ? Number(a) : a; return o === ">=" ? y >= q : y <= q; }));
    case "excluir": return { ...b, colunas: b.colunas.filter((x) => x.nome !== p.col) };
    case "renomear": return troca(b, p.col!, (x) => ({ ...x, nome: livre(b, p.arg!) }));
    case "ordenar": return fica(b, todas.sort((i, j) => { const x = c!.v[i], y = c!.v[j]; if (x === null) return 1; if (y === null) return -1; const r = typeof x === "number" ? x - (y as number) : String(x).localeCompare(String(y), "pt-BR"); return p.arg === "desc" ? -r : r; }));
    case "transformar": { const r = resumo(c!); if (!r) return b; const f: Record<string, (x: number) => number | null> = { padrao: (x) => (r.dp ? (x - r.media) / r.dp : 0), zeroum: (x) => (r.max > r.min ? (x - r.min) / (r.max - r.min) : 0), log: (x) => (x > 0 ? Math.log(x) : null), raiz: (x) => (x >= 0 ? Math.sqrt(x) : null) }; return { ...b, colunas: [...b.colunas, { nome: livre(b, `${p.col}_${p.arg}`), tipo: "numero", v: c!.v.map((x) => (typeof x === "number" ? f[p.arg!](x) : null)) }] }; }
    case "conta": { const d = b.colunas.find((x) => x.nome === p.col2); if (!d) return b; const f: Record<string, (x: number, y: number) => number | null> = { "+": (x, y) => x + y, "-": (x, y) => x - y, "*": (x, y) => x * y, "/": (x, y) => (y ? x / y : null) }; return { ...b, colunas: [...b.colunas, { nome: livre(b, `${p.col} ${p.arg} ${p.col2}`), tipo: "numero", v: c!.v.map((x, i) => { const y = d.v[i]; return typeof x === "number" && typeof y === "number" ? f[p.arg!](x, y) : null; }) }] }; }
    case "faixas": { const [ct, rt] = JSON.parse(p.arg!) as [number[], string[]]; return { ...b, colunas: [...b.colunas, { nome: livre(b, `${p.col}_faixa`), tipo: "texto", v: c!.v.map((x) => { if (typeof x !== "number") return null; let i = 0; while (i < ct.length && x > ct[i]) i++; return rt[i]; }) }] }; }
    case "parte-data": return { ...b, colunas: [...b.colunas, { nome: livre(b, `${p.col}_${p.arg}`), tipo: "texto", v: c!.v.map((x) => { if (typeof x !== "string") return null; return p.arg === "ano" ? x.slice(0, 4) : p.arg === "mes" ? x.slice(5, 7) : ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"][new Date(`${x}T00:00:00Z`).getUTCDay()]; }) }] };
    case "grupo": { const g = JSON.parse(p.arg!) as (string | null)[]; return { ...b, colunas: [...b.colunas, { nome: livre(b, "grupo"), tipo: "texto", v: todas.map((i) => g[i] ?? null) }] }; }
    default: return b;
  }
}
export const refazer = (o: Base, ps: Passo[]) => ps.reduce(aplicar, o);
export type Conta = "soma" | "media" | "mediana" | "contar" | "min" | "max" | "distintos";
export function resumir(v: Valor[], q: Conta) { if (q === "contar") return v.length; if (q === "distintos") return new Set(v.filter((x) => x !== null)).size; const a = v.filter((x): x is number => typeof x === "number"); if (!a.length) return null; return q === "soma" ? a.reduce((s, x) => s + x, 0) : q === "media" ? media(a) : q === "mediana" ? quantil(ordena(a), 0.5) : q === "min" ? ordena(a)[0] : ordena(a)[a.length - 1]; }
export function pivo(b: Base, linha: string, coluna: string | null, valor: string, q: Conta) {
  const L = b.colunas.find((c) => c.nome === linha)!, C = coluna ? b.colunas.find((c) => c.nome === coluna)! : null, V = b.colunas.find((c) => c.nome === valor) ?? L, m = new Map<string, Map<string, Valor[]>>(), cs = new Set<string>();
  for (let i = 0; i < b.n; i++) { const l = String(L.v[i] ?? "(vazio)"), c = C ? String(C.v[i] ?? "(vazio)") : "Total"; cs.add(c); if (!m.has(l)) m.set(l, new Map()); const x = m.get(l)!; if (!x.has(c)) x.set(c, []); x.get(c)!.push(V.v[i]); }
  const ord = (a: string, z: string) => a.localeCompare(z, "pt-BR", { numeric: true }), cols = [...cs].sort(ord); return { cols, linhas: [...m].sort((a, z) => ord(a[0], z[0])).map(([nome, x]) => ({ nome, v: cols.map((c) => (x.has(c) ? resumir(x.get(c)!, q) : null)), total: resumir([...x.values()].flat(), q) })) };
}
