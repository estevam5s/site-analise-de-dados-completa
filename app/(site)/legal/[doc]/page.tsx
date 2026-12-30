import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LEGAL } from "@/lib/legal";
import { Entrada } from "@/components/site/pecas";
type P = { params: Promise<{ doc: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(LEGAL).map((doc) => ({ doc }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { doc } = await params, d = LEGAL[doc]; return d ? { title: d.titulo, description: d.resumo, alternates: { canonical: `/legal/${doc}` } } : {}; }
export default async function Documento({ params }: P) { const d = LEGAL[(await params).doc]; if (!d) notFound(); return <><Entrada sobre={`Atualizado em ${d.em}`} titulo={d.titulo}>{d.resumo}</Entrada><section className="s-sec s-dentro lg:px-[4.5vw]"><article className="s-texto [&>:first-child]:mt-0" dangerouslySetInnerHTML={{ __html: d.html }} /></section></>; }
