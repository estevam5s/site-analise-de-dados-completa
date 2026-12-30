import { Topo } from "@/components/site/topo";
import { Rodape } from "@/components/site/pecas";
import { Efeitos } from "@/components/site/efeitos";
import ChatSistema from "@/components/site/chat";
export default function SiteLayout({ children }: { children: React.ReactNode }) { return <div className="site"><a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-4">Ir para o conteúdo</a><Topo /><main id="conteudo">{children}</main><Rodape /><Efeitos /><ChatSistema /></div>; }
