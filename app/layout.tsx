import type { Metadata, Viewport } from "next";
import { SITE } from "@/lib/c/site";
import Abertura from "@/components/abertura";
import "./globals.css";
const d = "Abra uma planilha e saia com o gráfico, o teste e a explicação. Análise de dados gratuita, no navegador, sem enviar o arquivo. Projeto do LTD Estácio.";
export const metadata: Metadata = { metadataBase: new URL(SITE.url), title: { default: "DataScience Pro: pergunte aos seus dados", template: "%s | DataScience Pro" }, description: d, applicationName: SITE.nome, openGraph: { type: "website", locale: "pt_BR", siteName: SITE.nome, description: d }, twitter: { card: "summary_large_image" } };
export const viewport: Viewport = { themeColor: "#14142b" };
export default function Raiz({ children }: { children: React.ReactNode }) { return <html lang="pt-BR" suppressHydrationWarning><body><Abertura />{children}</body></html>; }
