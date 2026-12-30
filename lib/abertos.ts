export const ABERTOS: { id: string; nome: string; fonte: string; texto: string; serie?: boolean }[] = [
  { id: "sc-populacao", nome: "População das cidades catarinenses", fonte: "IBGE, tabela 6579", texto: "Estimativa mais recente para os 295 municípios de Santa Catarina." },
  { id: "sc-pib", nome: "PIB das cidades catarinenses", fonte: "IBGE, tabela 5938", texto: "Produto interno bruto municipal, em mil reais, no último ano publicado." },
  { id: "br-populacao", nome: "População dos estados", fonte: "IBGE, tabela 6579", texto: "Estimativa de cada estado nos últimos anos publicados." },
  { id: "ipca", nome: "Inflação mensal (IPCA)", fonte: "Banco Central, série 433", texto: "Variação do mês, em %, desde 2010.", serie: true },
  { id: "selic", nome: "Selic do mês", fonte: "Banco Central, série 4390", texto: "Juros acumulados no mês, em %, desde 2010.", serie: true },
  { id: "dolar", nome: "Dólar, média do mês", fonte: "Banco Central, série 3698", texto: "Cotação de venda, média mensal, em reais, desde 2010.", serie: true },
];
