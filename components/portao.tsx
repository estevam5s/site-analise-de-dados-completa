"use client";
import { usePathname } from "next/navigation";
import { useDados } from "./dados";
import { Abrir } from "./telas/bases";
import { Titulo } from "./pecas";
const LIVRES = ["/painel/bases", "/painel/abertos", "/painel/ajustes"];
/** Sem base aberta, as telas de análise mostram a porta de entrada em vez de um painel vazio. */
export function Portao({ children }: { children: React.ReactNode }) {
  const { pronto, base, erro } = useDados(), rota = usePathname();
  if (!pronto) return <div className="grid min-h-[50vh] place-items-center text-[14px] text-muted" role="status">Abrindo as bases deste navegador</div>;
  return <>{erro && <p role="alert" className="mb-4 rounded-2xl bg-warn-bg px-4 py-3 text-[14px] text-warn">{erro}</p>}{!base && !LIVRES.includes(rota) ? <><Titulo frase="Escolha um arquivo seu ou uma base de treino. As contas são feitas aqui, no seu navegador, e o arquivo não é enviado.">Com quais dados vamos trabalhar?</Titulo><Abrir /></> : children}</>;
}
