"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { csv, deJson, deLinhas } from "@/lib/motor/ler";
import { planilha } from "@/lib/xlsx";
import { refazer, type Passo } from "@/lib/motor/limpar";
import type { Base } from "@/lib/motor/tipos";
export const EXEMPLOS = [
  { id: "loja", nome: "Loja de lanches", texto: "Três anos de vendas em três lojas, com data, produto, valor e alguns erros deixados de propósito.", serve: "limpeza, tabela dinâmica, previsão", linhas: 2194 },
  { id: "turma", nome: "Turma", texto: "Turno, horas de estudo, faltas e nota de 320 alunos inventados.", serve: "testes, regressão, regras", linhas: 320 },
  { id: "flores", nome: "Flores de íris", texto: "As 150 flores medidas por Fisher em 1936, a base mais usada para ensinar classificação.", serve: "modelos, grupos, componentes", linhas: 150 },
] as const;
export type Guardada = { id: string; nome: string; base: Base; passos: Passo[]; em: number };
type Ctx = { pronto: boolean; lista: { id: string; nome: string; n: number; col: number; em: number; origem: string; passos: number }[]; ativa: string | null; base: Base | null; original: Base | null; passos: Passo[]; usar: (id: string) => void; abrir: (f: File) => Promise<void>; exemplo: (id: string) => Promise<void>; guardar: (b: Base) => Promise<void>; remover: (id: string) => Promise<void>; apagarTudo: () => Promise<void>; aplicar: (p: Passo) => void; desfazer: () => void; voltarAte: (n: number) => void; erro: string | null };
const C = createContext<Ctx | null>(null);
export const useDados = () => { const c = useContext(C); if (!c) throw new Error("fora do painel"); return c; };
const abre = () => new Promise<IDBDatabase>((ok, no) => { const r = indexedDB.open("datascience-pro", 1); r.onupgradeneeded = () => r.result.createObjectStore("bases", { keyPath: "id" }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function bd<T>(modo: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>) { const d = await abre(); return new Promise<T>((ok, no) => { const t = d.transaction("bases", modo), r = f(t.objectStore("bases")); t.oncomplete = () => { ok(r.result); d.close(); }; t.onerror = t.onabort = () => { no(t.error); d.close(); }; }); }
export const LIMITE_MB = 40;
/** As bases ficam no IndexedDB deste navegador. Nada aqui faz envio para servidor. */
export function Dados({ children }: { children: React.ReactNode }) {
  const [bs, setBs] = useState<Guardada[]>([]), [ativa, setAtiva] = useState<string | null>(null), [pronto, setPronto] = useState(false), [erro, setErro] = useState<string | null>(null);
  const grava = useCallback((g: Guardada) => bd("readwrite", (s) => s.put(g)).then(() => setErro(null), () => setErro("O navegador não deixou guardar. A base some ao fechar a aba.")), []);
  const usar = useCallback((id: string) => { setAtiva(id); try { localStorage.setItem("ds_ativa", id); } catch { /* navegação privada */ } }, []);
  useEffect(() => { bd<Guardada[]>("readonly", (s) => s.getAll()).then((l) => { l.sort((a, b) => b.em - a.em); setBs(l); let a: string | null = null; try { a = localStorage.getItem("ds_ativa"); } catch { /* navegação privada */ } setAtiva(l.find((x) => x.id === a)?.id ?? l[0]?.id ?? null); }).catch(() => setErro("Este navegador não deixa guardar dados. A base some ao fechar a aba.")).finally(() => setPronto(true)); }, []);
  const guardar = useCallback(async (base: Base) => { const g: Guardada = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, nome: base.nome, base, passos: [], em: Date.now() }; setBs((l) => [g, ...l]); usar(g.id); await grava(g); }, [grava, usar]);
  const abrir = useCallback(async (f: File) => {
    if (f.size > LIMITE_MB * 1024 * 1024) throw new Error(`O arquivo passa de ${LIMITE_MB} MB.`); const nome = f.name.replace(/\.[^.]+$/, "").slice(0, 60), ext = f.name.split(".").pop()?.toLowerCase();
    if (ext === "xls") throw new Error("O formato .xls é antigo. No Excel, use Salvar como .xlsx."); if (ext === "xlsx") return guardar(deLinhas(await planilha(await f.arrayBuffer()), nome, "Excel"));
    const u = new Uint8Array(await f.arrayBuffer()); let t: string; try { t = new TextDecoder("utf-8", { fatal: true }).decode(u); } catch { t = new TextDecoder("windows-1252").decode(u); }
    if (t.includes("\u0000")) throw new Error("Este arquivo não é de texto. Use CSV, XLSX ou JSON."); return guardar(ext === "json" ? deJson(t, nome) : deLinhas(csv(t), nome, "CSV"));
  }, [guardar]);
  const exemplo = useCallback(async (id: string) => { const e = EXEMPLOS.find((x) => x.id === id)!, r = await fetch(`/exemplos/${id}.csv`); if (!r.ok) throw new Error("Não consegui abrir o exemplo."); await guardar(deLinhas(csv(await r.text()), e.nome, "Exemplo")); }, [guardar]);
  const muda = useCallback((f: (p: Passo[]) => Passo[]) => setBs((l) => l.map((g) => { if (g.id !== ativa) return g; const n = { ...g, passos: f(g.passos) }; void grava(n); return n; })), [ativa, grava]);
  const g = bs.find((x) => x.id === ativa) ?? null, base = useMemo(() => (g ? { ...refazer(g.base, g.passos), nome: g.nome } : null), [g]);
  const v: Ctx = { pronto, erro, ativa, base, original: g?.base ?? null, passos: g?.passos ?? [], usar, abrir, exemplo, guardar, lista: bs.map((x) => ({ id: x.id, nome: x.nome, n: x.base.n, col: x.base.colunas.length, em: x.em, origem: x.base.origem, passos: x.passos.length })), remover: async (id) => { setBs((l) => l.filter((x) => x.id !== id)); if (ativa === id) setAtiva(bs.find((x) => x.id !== id)?.id ?? null); await bd("readwrite", (s) => s.delete(id)).catch(() => {}); }, apagarTudo: async () => { setBs([]); setAtiva(null); try { localStorage.removeItem("ds_ativa"); } catch { /* navegação privada */ } await bd("readwrite", (s) => s.clear()).catch(() => {}); }, aplicar: (p) => muda((l) => [...l, p]), desfazer: () => muda((l) => l.slice(0, -1)), voltarAte: (n) => muda((l) => l.slice(0, n)) };
  return <C.Provider value={v}>{children}</C.Provider>;
}
