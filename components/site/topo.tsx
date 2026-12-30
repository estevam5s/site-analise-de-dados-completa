"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, UserRound, X } from "lucide-react";
import { Simbolo } from "../marca";
import { MENU } from "@/lib/c/site";
/** Cabeçalho branco com a gaveta de três linhas. */
export function Topo() {
  const rota = usePathname(), g = useRef<HTMLDialogElement>(null), [rolou, setRolou] = useState(false);
  useEffect(() => { const f = () => setRolou(scrollY > 12); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { g.current?.close(); }, [rota]);
  const aqui = (h: string) => (h === "/" ? rota === "/" : rota.startsWith(h));
  return <header className="s-topo" data-rolou={rolou || undefined}><div>
    <Link href="/" className="s-marca" aria-label="DataScience Pro, início"><Simbolo cor="#14142b" /><span className="max-[420px]:sr-only">DataScience Pro</span></Link>
    <nav aria-label="Principal">{MENU.slice(0, 6).map(([n, h]) => <Link key={h} href={h} aria-current={aqui(h) ? "page" : undefined}>{n}</Link>)}</nav>
    <div className="s-acoes"><Link href="/painel" aria-label="Abrir o painel"><UserRound className="size-5" strokeWidth={1.7} aria-hidden /><span>abrir painel</span></Link><button type="button" className="s-tres" onClick={() => g.current?.showModal()} aria-label="Abrir o menu"><i /><i /><i /></button></div></div>
    <dialog ref={g} className="s-gaveta" aria-label="Menu" onClick={(e) => e.target === g.current && g.current?.close()}><div className="mb-8 flex items-center justify-between"><span className="s-marca"><Simbolo cor="#14142b" />DataScience Pro</span><button type="button" onClick={() => g.current?.close()} aria-label="Fechar o menu" className="grid size-12 place-items-center rounded-full bg-[#f4f4f7]"><X className="size-5" /></button></div>
      <ul>{MENU.map(([n, h, t]) => <li key={h}><Link href={h} aria-current={aqui(h) ? "page" : undefined}>{n}<small>{t}</small></Link></li>)}</ul><Link href="/painel" className="s-btn mt-9 w-full">Abrir o painel <ArrowRight aria-hidden /></Link></dialog></header>;
}
