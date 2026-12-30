"use client";
import { useMemo, useState } from "react";
import { Printer } from "lucide-react";
import { useDados } from "../dados";
import { Bento } from "../bento";
import { Numero, Tabela, Titulo } from "../pecas";
import { Leitura, Quadro } from "../campos";
import { Barras, Dispersao, Histograma } from "../graficos";
import { parMaisForte } from "./comeco";
import { categoriaBoa } from "./explorar";
import { contagem, histograma, pares, qualidade, resumo } from "@/lib/motor/descritiva";
import { col, numericas, nums } from "@/lib/motor/tipos";
import { f, pct, plural } from "@/lib/fmt";
export function Relatorio() {
  const D = useDados(), b = D.base!, [obs, setObs] = useState(""), r = useMemo(() => { const n = numericas(b).map((c) => ({ c, s: resumo(c) })).filter((x) => x.s), par = parMaisForte(b)[0], cat = categoriaBoa(b); return { q: qualidade(b), n, par, cat, foco: n.filter((x) => x.s!.distintos > 2 && !/^(id|codigo|código|aluno)$/i.test(x.c.nome)).slice(0, 2) }; }, [b]);
  return <><Titulo frase={`${b.nome}, ${D.original ? `${D.original.n.toLocaleString("pt-BR")} linhas no arquivo original` : ""}. Feito em ${new Date().toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" })}, no DataScience Pro.`} acao={<button type="button" className="btn btn-primary nao-imprime" onClick={() => print()}><Printer className="size-4" aria-hidden /> Imprimir ou salvar em PDF</button>}>Relatório</Titulo><Bento>
    <Numero rotulo="Linhas analisadas" valor={b.n.toLocaleString("pt-BR")} /><Numero rotulo="Colunas" valor={String(b.colunas.length)} /><Numero rotulo="Qualidade" valor={`${r.q.nota} de 100`} /><Numero rotulo="Células vazias" valor={pct(r.q.vazios / Math.max(1, r.q.celulas))} />
    <Quadro titulo="O que foi feito antes de analisar">{D.passos.length ? <ol className="list-decimal space-y-1.5 pl-5 text-[14.5px]">{D.passos.map((p, i) => <li key={i}>{p.texto}</li>)}</ol> : <p className="text-[14.5px] text-slate">Nada: os números abaixo são do arquivo como ele chegou.</p>}</Quadro>
    {r.foco.map((x) => <Quadro key={x.c.nome} titulo={`Como ${x.c.nome} se espalha`} className="sm:col-span-2"><Histograma nome={`Histograma de ${x.c.nome}`} rotX={x.c.nome} alto={260} faixas={histograma(nums(x.c))} linhas={[{ v: x.s!.media, t: "média", forte: true }]} /></Quadro>)}
    {r.par && (() => { const [X, Y] = pares(col(b, r.par.a)!, col(b, r.par.b)!); return <Quadro titulo={`${r.par.a} e ${r.par.b}, o par que mais anda junto (${f(r.par.r)})`} className="sm:col-span-2"><Dispersao nome={`${r.par.b} por ${r.par.a}`} rotX={r.par.a} rotY={r.par.b} alto={280} pontos={X.map((x, i) => ({ x, y: Y[i] }))} /></Quadro>; })()}
    {r.cat && <Quadro titulo={`Linhas por ${r.cat}`} className="sm:col-span-2"><Barras nome={`Linhas por ${r.cat}`} rotY="linhas" alto={280} itens={contagem(col(b, r.cat)!, 12).map((x) => ({ nome: x.nome, v: x.n }))} /></Quadro>}
    {r.n.length > 0 && <Tabela titulo="Colunas de número" colunas={["Coluna", "Média", "Mediana", "Desvio", "Menor", "Maior", "Vazias"]} linhas={r.n.map(({ c, s }) => [c.nome, f(s!.media), f(s!.mediana), f(s!.dp), f(s!.min), f(s!.max), s!.vazios])} />}
    {r.q.colunas.some((c) => c.aviso) && <Leitura tom="cuidado">Pontos de atenção: {r.q.colunas.filter((c) => c.aviso).map((c) => `${c.nome} (${c.aviso!.toLowerCase()})`).join("; ")}.</Leitura>}
    <Quadro titulo="Conclusões de quem analisou"><textarea className={`input min-h-32 w-full border border-line p-4 text-[15px] ${obs ? "" : "nao-imprime"}`} value={obs} onChange={(e) => setObs(e.target.value)} placeholder="Escreva aqui o que estes números respondem, e o que não respondem. Sai na impressão." aria-label="Conclusões" /></Quadro>
    <Leitura>Limites: {plural(b.n, "linha", "linhas")} descrevem quem está no arquivo. Correlação não prova causa, e o resultado só vale para fora se a forma de coletar permitir.</Leitura></Bento></>;
}
