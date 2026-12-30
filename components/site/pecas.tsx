import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Simbolo } from "../marca";
import { ArteRodape, Rabisco } from "./arte";
import { MENU, SITE } from "@/lib/c/site";
import { LEGAL } from "@/lib/legal";
export function Entrada({ sobre, titulo, children, cor = "var(--azul)", arte }: { sobre?: string; titulo: ReactNode; children?: ReactNode; cor?: string; arte?: ReactNode }) {
  return <section className="s-caixa relative" style={{ background: cor }}><div className={`s-dentro ${arte ? "s-duas" : ""}`}><div className="lg:pl-[clamp(0px,4.5vw,84px)]">{sobre && <p className="s-sobre">{sobre}</p>}<h1 className="s-h1 sobe" style={{ fontSize: "clamp(42px,5.8vw,86px)" }}>{titulo}</h1>{children && <div className="s-p mt-7">{children}</div>}</div>{arte}</div><Rabisco className="absolute bottom-10 right-[7%] w-20 max-lg:hidden" /></section>;
}
export function Rodape() {
  const col = (t: string, l: [string, string][]) => <div><h2 className="mb-4 text-[19px] font-semibold">{t}</h2><ul>{l.map(([n, h]) => <li key={h}>{h.startsWith("http") ? <a href={h}>{n}</a> : <Link href={h}>{n}</Link>}</li>)}</ul></div>;
  return <footer><div className="s-pe-pg"><div className="mb-20 flex flex-wrap items-end justify-between gap-8"><p className="s-h2" style={{ fontSize: "clamp(32px,3.6vw,54px)" }}>Abra um arquivo e<br /><em>pergunte</em> a ele</p><Link href="/painel" className="s-btn">Abrir o painel <ArrowRight aria-hidden /></Link></div>
    <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.25fr_1fr]"><div className="flex flex-col justify-between gap-8"><Link href="/" className="s-marca"><Simbolo cor="#14142b" />DataScience Pro</Link><ArteRodape className="w-full max-w-[290px] max-sm:hidden" /></div>{col("Site", MENU.map(([n, h]) => [n, h]))}{col("Documentos", Object.entries(LEGAL).map(([k, d]) => [d.titulo, `/legal/${k}`]))}{col("Laboratório", [["LTD Estácio", SITE.ltd], ["MathLearn", "https://matematica.ltdestacio.com.br"], ["NAF Estácio", "https://naf.ltdestacio.com.br"], ["CyberSec Pro", "https://seguranca.ltdestacio.com.br"]])}</div></div>
    <div className="s-dentro flex flex-wrap justify-between gap-4 py-9 text-[15.5px]"><p className="flex gap-6 font-semibold"><Link href="/legal">Termos e privacidade</Link><Link href="/contato">Contato</Link></p><p className="text-[#5b5b68]">LTD, Laboratório de Transformação Digital da Estácio, Florianópolis, 2026</p></div></footer>;
}
export function Chamada() { return <section className="s-caixa" style={{ background: "var(--rose)", marginBottom: 90 }}><div className="s-dentro flex flex-wrap items-center justify-between gap-10 lg:px-[4.5vw]"><h2 className="s-h2 sobe">Seu primeiro gráfico<br />sai em <em>um minuto</em></h2><Link href="/painel" className="s-btn">Abrir o painel <ArrowRight aria-hidden /></Link></div></section>; }
