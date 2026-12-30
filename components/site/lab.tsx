"use client";
import { useState } from "react";
import { media, ordena, quantil } from "@/lib/motor/descritiva";
import { f } from "@/lib/fmt";
const FIXOS = [2, 2.4, 3, 3.1, 3.6, 4.2];
/** Experiência da home: arraste um salário e veja a média fugir enquanto a mediana fica. */
export function Lab() {
  const [x, setX] = useState(18), a = [...FIXOS, x], m = media(a), md = quantil(ordena(a), 0.5), X = (v: number) => 24 + (v / 40) * 552;
  return <div className="s-lab"><svg viewBox="0 0 600 270" className="block w-full" role="img" aria-label={`Média ${f(m, 1)} mil, mediana ${f(md, 1)} mil`}><rect width="600" height="270" fill="#14142b" />
    {[0, 10, 20, 30, 40].map((v) => <g key={v}><line x1={X(v)} x2={X(v)} y1="60" y2="212" stroke="#34344e" /><text x={X(v)} y="252" fill="#b9b9cc" fontSize="14" textAnchor={v === 0 ? "start" : v === 40 ? "end" : "middle"}>{v} mil</text></g>)}<line x1="24" x2="576" y1="190" y2="190" stroke="#6b6b88" strokeWidth="2" />
    {FIXOS.map((v, i) => <circle key={v} cx={X(v)} cy={170 - (i % 2) * 24} r="11" fill="#ffc43d" />)}<circle cx={X(x)} cy="170" r="14" fill="#ff2759" stroke="#fff" strokeWidth="3" />
    <g style={{ transform: `translateX(${X(m)}px)`, transition: "transform .2s" }}><line y1="62" y2="190" stroke="#fff" strokeWidth="3" /><text y="48" fill="#fff" fontSize="16" fontWeight="600" textAnchor={m > 34 ? "end" : "start"}>média {f(m, 1)}</text></g><g style={{ transform: `translateX(${X(md)}px)` }}><line y1="98" y2="204" stroke="#58d6a4" strokeWidth="3" /><text y="222" x="-6" fill="#58d6a4" fontSize="16" fontWeight="600">mediana {f(md, 1)}</text></g></svg>
    <label className="block px-7 pb-6 pt-5"><span className="flex justify-between text-[16px]"><span>Salário da sétima pessoa</span><b>{f(x, 1)} mil</b></span><input type="range" min={2} max={40} step={0.5} value={x} onChange={(e) => setX(Number(e.target.value))} /></label></div>;
}
