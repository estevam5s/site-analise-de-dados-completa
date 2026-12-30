import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Dados } from "@/components/dados";
import { Shell } from "@/components/shell";
import { Portao } from "@/components/portao";
export const metadata: Metadata = { title: { default: "Painel", template: "%s | DataScience Pro" }, robots: { index: false, follow: false } };
export default async function PainelLayout({ children }: { children: React.ReactNode }) { const c = await cookies(); return <Dados><Shell tema={c.get("ds_tema")?.value === "escuro" ? "escuro" : "claro"} fixo={c.get("ds_menu")?.value === "fixo"}><Portao>{children}</Portao></Shell></Dados>; }
