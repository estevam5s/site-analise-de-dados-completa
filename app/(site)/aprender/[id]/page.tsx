import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { AULAS } from "@/lib/c/aulas";
import { Entrada } from "@/components/site/pecas";
type P = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => AULAS.map(({ id }) => ({ id }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { id } = await params, a = AULAS.find((x) => x.id === id); return a ? { title: a.titulo, description: a.resumo, alternates: { canonical: `/aprender/${id}` }, openGraph: { type: "article", title: a.titulo, description: a.resumo } } : {}; }
export default async function Aula({ params }: P) { const { id } = await params, i = AULAS.findIndex((x) => x.id === id), a = AULAS[i]; if (!a) notFound(); const p = AULAS[(i + 1) % AULAS.length];
  return <><Entrada sobre={`${a.tema}, leitura de ${a.min} minutos`} titulo={a.titulo} cor="var(--areia)">{a.resumo}</Entrada><section className="s-sec s-dentro grid gap-16 lg:grid-cols-[minmax(0,760px)_minmax(260px,1fr)] lg:px-[4.5vw]"><article className="s-texto [&>:first-child]:mt-0" dangerouslySetInnerHTML={{ __html: a.html }} /><aside className="lg:justify-self-end"><div className="top-32 max-w-[340px] rounded-[8px] bg-[#f1f8ff] p-8 lg:sticky"><b className="text-[21px] font-semibold">Pratique agora</b><p className="s-menor mb-6 mt-2">Abra uma base de treino e repita a ideia na tela {a.tela[0]}.</p><Link href={a.tela[1]} className="s-btn w-full">Ir para a tela</Link></div></aside></section>
    <section className="s-caixa" style={{ background: "var(--verde)", marginBottom: 90 }}><Link href={`/aprender/${p.id}`} className="s-dentro group flex items-center justify-between gap-8 lg:px-[4.5vw]"><span><span className="s-sobre block">Próxima aula</span><span className="s-h2 block group-hover:text-[#d40f42]">{p.titulo}</span></span><ArrowRight className="size-10 shrink-0 transition-transform group-hover:translate-x-3" aria-hidden /></Link></section></>; }
