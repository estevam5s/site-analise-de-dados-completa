"use client";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Dados, useDados } from "../dados";
function Caixa() {
  const D = useDados(), r = useRouter(), c = useRef<HTMLInputElement>(null), [em, setEm] = useState(false), [e, setE] = useState(""), [on, setOn] = useState(false);
  const faz = async (g: () => Promise<void>) => { setE(""); setOn(true); try { await g(); r.push("/painel"); } catch (x) { setE(x instanceof Error ? x.message : "Não consegui ler este arquivo."); setOn(false); } };
  return <><div className="s-solta" data-em={em || undefined} onDragOver={(x) => { x.preventDefault(); setEm(true); }} onDragLeave={() => setEm(false)} onDrop={(x) => { x.preventDefault(); setEm(false); const a = x.dataTransfer.files[0]; if (a) void faz(() => D.abrir(a)); }}><button type="button" onClick={() => c.current?.click()}>{on ? "Abrindo o arquivo" : "Solte aqui um CSV ou Excel"}</button><button type="button" className="s-btn" disabled={on} onClick={() => c.current?.click()}>Escolher arquivo</button><input ref={c} type="file" accept=".csv,.txt,.tsv,.xlsx,.json" className="sr-only" tabIndex={-1} aria-label="Escolher arquivo" onChange={(x) => { const a = x.target.files?.[0]; x.target.value = ""; if (a) void faz(() => D.abrir(a)); }} /></div>
    {e && <p role="alert" className="mt-3 text-[16px] text-[#b00e2f]">{e}</p>}<p className="s-menor mt-4">Sem arquivo agora? <button type="button" className="font-semibold text-[#12121c] underline underline-offset-4" onClick={() => faz(() => D.exemplo("loja"))}>Use a loja de exemplo.</button></p></>;
}
/** O arquivo é aberto aqui mesmo, no navegador, e segue para o painel. */
export function Solta() { return <Dados><Caixa /></Dados>; }
