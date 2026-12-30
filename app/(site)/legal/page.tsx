import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LEGAL } from "@/lib/legal";
import { Entrada } from "@/components/site/pecas";
export const metadata = { title: "Documentos", description: "Termos, privacidade, cookies e segurança.", alternates: { canonical: "/legal" } };
export default function Legal() { return <><Entrada sobre="Documentos" titulo={<>As regras, em<br /><em>português</em></>}>Curtos de propósito. O resumo do resumo: seu arquivo não sai do seu navegador.</Entrada><section className="s-sec s-dentro s-grade3 lg:px-[4.5vw]">{Object.entries(LEGAL).map(([k, d]) => <Link key={k} href={`/legal/${k}`} className="s-nota"><b className="!mt-0">{d.titulo}</b><p className="s-menor">{d.resumo}</p><span className="pe">{d.em}<ArrowRight aria-hidden /></span></Link>)}</section></>; }
