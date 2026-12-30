import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { TELAS } from "@/lib/telas";
import { Abertos, Ajustes, Tabela, Visao } from "@/components/telas/comeco";
import Bases from "@/components/telas/bases";
import { Faixas, Limpar, Novas, Qualidade } from "@/components/telas/preparar";
import { Colunas, Correlacao, Cruzar, Graficos } from "@/components/telas/explorar";
import { Regressao, Testes } from "@/components/telas/testar";
import { Componentes, Grupos, Modelos, Previsao, Regras } from "@/components/telas/descobrir";
import { Relatorio } from "@/components/telas/relatorio";
type P = { params: Promise<{ tela?: string[] }> };
const T: Record<string, React.ComponentType> = { "": Visao, bases: Bases, tabela: Tabela, abertos: Abertos, qualidade: Qualidade, limpar: Limpar, "colunas-novas": Novas, faixas: Faixas, colunas: Colunas, graficos: Graficos, correlacao: Correlacao, cruzar: Cruzar, testes: Testes, regressao: Regressao, grupos: Grupos, componentes: Componentes, modelos: Modelos, regras: Regras, previsao: Previsao, relatorio: Relatorio };
export async function generateMetadata({ params }: P): Promise<Metadata> { const k = (await params).tela?.join("/"); return { title: TELAS.find((t) => t.href === `/painel${k ? `/${k}` : ""}`)?.nome }; }
export default async function Pagina({ params }: P) {
  const k = (await params).tela?.join("/") ?? "", c = await cookies(); if (k === "ajustes") return <Ajustes tema={c.get("ds_tema")?.value === "escuro" ? "escuro" : "claro"} fixo={c.get("ds_menu")?.value === "fixo"} />;
  if (!Object.hasOwn(T, k)) notFound(); const X = T[k]; return <Suspense><X /></Suspense>;
}
