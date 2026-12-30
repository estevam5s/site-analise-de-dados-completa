import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AULAS, TEMAS } from "@/lib/c/aulas";
import { Chamada, Entrada } from "@/components/site/pecas";
export const metadata = { title: "Aprender", description: "Aulas curtas de análise de dados, com a conta feita passo a passo e a tela para praticar.", alternates: { canonical: "/aprender" } };
export default function Aprender() { return <><Entrada sobre="Aprender" titulo={<>Uma ideia por<br /><em>aula</em>, com a conta</>}>Doze textos de quatro a sete minutos. Cada um termina na tela onde você repete o exemplo com outro dado.</Entrada>{TEMAS.map((t) => <section key={t} className="s-dentro pt-20 lg:px-[4.5vw]"><h2 className="s-h3 mb-3"><em>{t}</em></h2><div className="s-grade3 fila">{AULAS.filter((a) => a.tema === t).map((a) => <Link key={a.id} href={`/aprender/${a.id}`} className="s-nota"><b className="!mt-0">{a.titulo}</b><p className="s-menor">{a.resumo}</p><span className="pe">{a.min} minutos<ArrowRight aria-hidden /></span></Link>)}</div></section>)}<div className="h-28" /><Chamada /></>; }
