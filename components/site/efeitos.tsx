"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
/** Movimentos do modelo: título letra a letra, peças que sobem, zoom das fotos e anéis girando com a rolagem. Sem JavaScript, tudo aparece parado. */
export function Efeitos() {
  const rota = usePathname(), cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger); const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const $ = (s: string) => document.querySelectorAll<HTMLElement>(s), ini = (e: HTMLElement) => ({ trigger: e, start: "top 92%" }), desfaz: (() => void)[] = [];
      $(".letras").forEach((e) => { const t = e.textContent ?? "", h = e.innerHTML; e.setAttribute("aria-label", t);
        const parte = (n: Node) => { [...n.childNodes].forEach((x) => { if (x.nodeType === 3) { const f = document.createDocumentFragment(); (x.textContent ?? "").split(/(\s+)/).forEach((p) => { if (!p.trim()) { f.append(p); return; } const w = Object.assign(document.createElement("span"), { className: "pal" }); w.ariaHidden = "true"; [...p].forEach((c) => w.append(Object.assign(document.createElement("i"), { textContent: c }))); f.append(w); }); x.replaceWith(f); } else if (!(x instanceof SVGElement)) parte(x); }); };
        parte(e); gsap.from(e.querySelectorAll(".pal i"), { x: 60, opacity: 0, duration: 0.8, stagger: 0.035, ease: "power3.out" }); desfaz.push(() => { e.innerHTML = h; }); });
      $(".sobe").forEach((e) => gsap.from(e, { y: 60, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: ini(e) }));
      $(".fila").forEach((e) => gsap.from(e.children, { y: 40, opacity: 0, duration: 0.8, stagger: 0.07, ease: "power3.out", scrollTrigger: ini(e) }));
      $("[data-zoom]").forEach((e) => gsap.fromTo(e, { scale: Number(e.dataset.zoom) }, { scale: 1, ease: "none", scrollTrigger: { trigger: e.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));
      $("[data-giro]").forEach((e) => gsap.fromTo(e, { rotate: -Number(e.dataset.giro) / 2 }, { rotate: Number(e.dataset.giro) / 2, ease: "none", scrollTrigger: { trigger: e, start: "top bottom", end: "bottom top", scrub: 0.6 } }));
      $("[data-conta]").forEach((e) => { const o = { v: 0 }, fim = Number(e.dataset.conta); gsap.to(o, { v: fim, duration: 1.8, ease: "power2.out", onUpdate: () => { e.textContent = String(Math.round(o.v)); }, scrollTrigger: ini(e) }); });
      $("[data-anel]").forEach((e) => gsap.fromTo(e, { strokeDashoffset: 100 }, { strokeDashoffset: 100 - Number(e.dataset.anel), duration: 1.6, ease: "power3.out", scrollTrigger: ini(e) }));
      return () => desfaz.forEach((f) => f());
    });
    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const c = cursor.current!, x = gsap.quickTo(c, "x", { duration: 0.5, ease: "power3" }), y = gsap.quickTo(c, "y", { duration: 0.5, ease: "power3" });
      const anda = (e: PointerEvent) => { x(e.clientX); y(e.clientY); c.dataset.em = (e.target as Element).closest("a,button,summary") ? "elo" : "nada"; };
      addEventListener("pointermove", anda, { passive: true }); return () => removeEventListener("pointermove", anda);
    });
    const t = setTimeout(() => ScrollTrigger.refresh(), 600); addEventListener("load", ScrollTrigger.refresh as () => void);
    return () => { clearTimeout(t); removeEventListener("load", ScrollTrigger.refresh as () => void); mm.revert(); };
  }, [rota]);
  return <div className="cursor" ref={cursor} aria-hidden />;
}
