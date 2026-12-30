"use client";
import { useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
export function Trilho({ titulo, children }: { titulo: ReactNode; children: ReactNode }) {
  const r = useRef<HTMLDivElement>(null), vai = (d: number) => { const e = r.current!; e.scrollBy({ left: d * ((e.firstElementChild?.clientWidth ?? 400) + 26), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
  return <><div className="s-dentro mb-14 flex items-end justify-between gap-6 lg:px-[calc(6.5vw-24px)]">{titulo}<div className="flex shrink-0 gap-3">{([[-1, "Anterior", ChevronLeft], [1, "Próximo", ChevronRight]] as const).map(([d, n, I]) => <button key={n} type="button" onClick={() => vai(d)} aria-label={n} className="grid size-13 place-items-center rounded-full bg-white transition-colors hover:bg-[#12121c] hover:text-white"><I className="size-5" /></button>)}</div></div><div className="s-trilho" ref={r} tabIndex={0} role="region" aria-label="Cartões, role para o lado">{children}</div></>;
}
