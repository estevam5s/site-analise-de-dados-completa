/** Só estas seis consultas, com endereço fixo. A resposta fica guardada por seis horas. */
type Ibge = { resultados: { series: { localidade: { nome: string }; serie: Record<string, string> }[] }[] }[];
const ib = (t: number, p: string, v: number, l: string) => `https://servicodados.ibge.gov.br/api/v3/agregados/${t}/periodos/${p}/variaveis/${v}?localidades=${l}`;
const F: Record<string, { u: string; col?: string; todos?: boolean; sgs?: string }> = {
  "sc-populacao": { u: ib(6579, "-1", 9324, "N6[N3[42]]"), col: "populacao" }, "sc-pib": { u: ib(5938, "-1", 37, "N6[N3[42]]"), col: "pib_mil_reais" }, "br-populacao": { u: ib(6579, "-6", 9324, "N3[all]"), col: "populacao", todos: true },
  ipca: { u: "433", sgs: "ipca_mes" }, selic: { u: "4390", sgs: "selic_mes" }, dolar: { u: "3698", sgs: "dolar_medio" },
};
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params, q = Object.hasOwn(F, id) ? F[id] : null; if (!q) return Response.json({ erro: "Base desconhecida." }, { status: 404 });
  try {
    const u = q.sgs ? `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${q.u}/dados?formato=json&dataInicial=01/01/2010` : q.u, r = await fetch(u, { next: { revalidate: 21600 }, signal: AbortSignal.timeout(20_000), headers: { accept: "application/json" } }); if (!r.ok) throw new Error(String(r.status));
    let linhas: string[][];
    if (q.sgs) { const hoje = new Date(), mes = `${String(hoje.getUTCMonth() + 1).padStart(2, "0")}/${hoje.getUTCFullYear()}`; linhas = [["mes", q.sgs], ...((await r.json()) as { data: string; valor: string }[]).filter((x) => q.sgs !== "selic_mes" || !x.data.endsWith(mes)).map((x) => [x.data, x.valor])]; }
    else { const s = ((await r.json()) as Ibge)[0].resultados[0].series; linhas = [[q.todos ? "estado" : "cidade", "ano", q.col!], ...s.flatMap((x) => Object.entries(x.serie).filter(([, v]) => /^\d+$/.test(v)).map(([a, v]) => [x.localidade.nome.replace(/ - SC$| \(SC\)$/, ""), a, v]))]; }
    if (linhas.length < 5) throw new Error("vazio");
    return Response.json({ linhas, lido: new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" }) }, { headers: { "cache-control": "public, max-age=600, s-maxage=21600" } });
  } catch { return Response.json({ erro: "A fonte oficial não respondeu agora. Tente de novo em alguns minutos." }, { status: 502 }); }
}
