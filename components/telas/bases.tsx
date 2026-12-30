"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FileUp, Trash2 } from "lucide-react";
import { EXEMPLOS, LIMITE_MB, useDados } from "../dados";
import { Quadro } from "../campos";
import { Bento } from "../bento";
import { Titulo } from "../pecas";
import { paraCsv } from "@/lib/motor/ler";
import type { Base } from "@/lib/motor/tipos";
export function salvar(texto: string, nome: string, tipo: string) { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([texto], { type: `${tipo};charset=utf-8` })); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
const paraJson = (b: Base) => JSON.stringify(Array.from({ length: b.n }, (_, i) => Object.fromEntries(b.colunas.map((c) => [c.nome, c.v[i]]))), null, 1);
export function Abrir() {
  const D = useDados(), r = useRouter(), campo = useRef<HTMLInputElement>(null), [em, setEm] = useState(false), [ocupado, setOcupado] = useState(""), [erro, setErro] = useState("");
  const faz = async (n: string, f: () => Promise<void>) => { setErro(""); setOcupado(n); await new Promise((o) => setTimeout(o, 30)); try { await f(); r.push("/painel"); } catch (e) { setErro(e instanceof Error ? e.message : "Não consegui ler este arquivo."); } setOcupado(""); };
  return <Bento>
    <section className="min-w-0 sm:col-span-2 lg:row-span-3" onDragOver={(e) => { e.preventDefault(); setEm(true); }} onDragLeave={() => setEm(false)} onDrop={(e) => { e.preventDefault(); setEm(false); const a = e.dataTransfer.files[0]; if (a) void faz("arquivo", () => D.abrir(a)); }}>
      <button type="button" onClick={() => campo.current?.click()} className={`flex h-full min-h-[320px] w-full flex-col items-center justify-center gap-3 rounded-[26px] border-2 border-dashed p-8 text-center transition-colors ${em ? "border-(--acento) bg-brand-50" : "border-line bg-white hover:border-(--acento)"}`}>
        <span className="grid size-16 place-items-center rounded-full bg-(--acento) text-(--sobre)"><FileUp className="size-7" aria-hidden /></span>
        <b className="mt-2 text-[20px] font-semibold tracking-[-0.02em]">{ocupado === "arquivo" ? "Lendo o arquivo" : "Solte o arquivo aqui, ou toque para escolher"}</b>
        <span className="max-w-[40ch] text-[14px] text-muted">CSV, planilha do Excel (.xlsx) ou JSON, até {LIMITE_MB} MB e 200 mil linhas. A primeira linha precisa ter os títulos.</span></button>
      <input ref={campo} type="file" accept=".csv,.txt,.tsv,.xlsx,.json" className="sr-only" tabIndex={-1} aria-label="Escolher arquivo" onChange={(e) => { const a = e.target.files?.[0]; e.target.value = ""; if (a) void faz("arquivo", () => D.abrir(a)); }} />
    </section>
    {EXEMPLOS.map((x) => <button key={x.id} type="button" disabled={!!ocupado} onClick={() => faz(x.id, () => D.exemplo(x.id))} className="group min-w-0 rounded-[26px] border border-line bg-white p-5 text-left transition-colors hover:border-(--acento) sm:col-span-2"><span className="flex items-baseline justify-between gap-3"><b className="text-[17px] font-semibold">{ocupado === x.id ? "Abrindo" : x.nome}</b><span className="font-mono text-[12px] text-muted">{x.linhas.toLocaleString("pt-BR")} linhas</span></span><span className="mt-1.5 block text-[13.5px] text-slate">{x.texto}</span><span className="mt-2 block text-[12.5px] text-muted">Boa para {x.serve}</span></button>)}
    {erro && <p role="alert" className="rounded-2xl bg-bad-bg px-4 py-3 text-[14px] text-bad sm:col-span-2 lg:col-span-4">{erro}</p>}
  </Bento>;
}
export default function Bases() {
  const D = useDados(), [apagar, setApagar] = useState<string | null>(null);
  return <><Titulo frase="Cada base fica guardada neste navegador, com os passos de limpeza que você fez nela.">Bases</Titulo><Abrir />
    {D.lista.length > 0 && <div className="mt-3"><Bento><Quadro titulo="Guardadas neste navegador"><ul className="divide-y divide-line-2">{D.lista.map((x) => <li key={x.id} className="flex flex-wrap items-center gap-3 py-3"><button type="button" onClick={() => D.usar(x.id)} aria-pressed={x.id === D.ativa} className="min-w-0 flex-1 basis-[200px] text-left"><b className="block truncate text-[15px] font-semibold">{x.nome}{x.id === D.ativa && <span className="ml-2 rounded-full bg-(--acento) px-2 py-0.5 text-[11px] font-medium text-(--sobre)">em uso</span>}</b><span className="text-[12.5px] text-muted">{x.origem}, {x.n.toLocaleString("pt-BR")} linhas, {x.col} colunas, {x.passos ? `${x.passos} passo${x.passos > 1 ? "s" : ""}` : "sem mudanças"}, aberta em {new Date(x.em).toLocaleDateString("pt-BR")}</span></button>
      {x.id === D.ativa && D.base && <><button type="button" className="btn btn-ghost btn-sm" onClick={() => salvar(paraCsv(D.base!), `${x.nome}.csv`, "text/csv")}>Baixar CSV</button><button type="button" className="btn btn-ghost btn-sm" onClick={() => salvar(paraJson(D.base!), `${x.nome}.json`, "application/json")}>Baixar JSON</button></>}
      {apagar === x.id ? <span className="flex items-center gap-2 text-[13px]">Apagar mesmo?<button type="button" className="btn btn-primary btn-sm" onClick={() => { void D.remover(x.id); setApagar(null); }}>Apagar</button><button type="button" className="btn btn-ghost btn-sm" onClick={() => setApagar(null)}>Não</button></span> : <button type="button" onClick={() => setApagar(x.id)} aria-label={`Apagar ${x.nome}`} className="grid size-10 place-items-center rounded-full text-muted hover:bg-soft hover:text-bad"><Trash2 className="size-4" /></button>}</li>)}</ul></Quadro></Bento></div>}</>;
}
