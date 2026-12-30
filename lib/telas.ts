/** Todas as telas do painel. O menu, a busca (⌘K) e a página /recursos leem daqui. */
export type Tela = { href: string; nome: string; icone: string; texto: string; palavras?: string };
export type Grupo = { grupo: string; id: string; frase: string; telas: Tela[] };
export const GRUPOS: Grupo[] = [
  { grupo: "Começo", id: "comeco", frase: "Abra um arquivo e veja, em uma tela, com o que você está lidando.", telas: [
    { href: "/painel", nome: "Visão geral", icone: "painel", texto: "O tamanho da base, a nota de qualidade, as colunas que andam juntas e o que olhar primeiro." },
    { href: "/painel/bases", nome: "Bases", icone: "pasta", texto: "Abrir CSV, planilha do Excel ou JSON, trocar de base e baixar o resultado.", palavras: "upload enviar arquivo xlsx csv json exportar baixar exemplo" },
    { href: "/painel/tabela", nome: "Tabela", icone: "tabela", texto: "Todas as linhas, com busca, ordem e tipo de cada coluna.", palavras: "linhas registros ordenar" },
    { href: "/painel/abertos", nome: "Dados abertos", icone: "globo", texto: "População e PIB das cidades catarinenses (IBGE), inflação, Selic e dólar (Banco Central).", palavras: "ibge santa catarina ipca selic dolar governo" },
  ] },
  { grupo: "Preparar", id: "preparar", frase: "Dado sujo dá resposta errada com cara de certa. Aqui cada mudança vira um passo que se desfaz.", telas: [
    { href: "/painel/qualidade", nome: "Qualidade", icone: "medidor", texto: "Vazios, repetidas, nomes escritos de dois jeitos e valores longe demais, coluna por coluna.", palavras: "vazio nulo faltando" },
    { href: "/painel/limpar", nome: "Limpar", icone: "vassoura", texto: "Tirar repetidas, preencher vazios, unificar nomes, filtrar linhas. Tudo com volta.", palavras: "filtro limpeza duplicadas" },
    { href: "/painel/colunas-novas", nome: "Criar colunas", icone: "mais", texto: "Contas entre colunas, escala padrão, logaritmo, ano, mês e dia da semana.", palavras: "transformar normalizar log zscore" },
    { href: "/painel/faixas", nome: "Faixas", icone: "regua", texto: "Transforma número em faixa por quatro métodos, com o corte desenhado sobre os dados.", palavras: "discretizar discretizador entropia mdl jenks quartil" },
  ] },
  { grupo: "Explorar", id: "explorar", frase: "Olhar antes de testar. O gráfico mostra o que a média esconde.", telas: [
    { href: "/painel/colunas", nome: "Uma coluna", icone: "colunas", texto: "Média, mediana, desvio, quartis, formato da distribuição e valores fora da curva.", palavras: "histograma media desvio boxplot descritiva" },
    { href: "/painel/graficos", nome: "Gráficos", icone: "linha", texto: "Barras, linha, dispersão, caixa e histograma, com download em SVG ou PNG.", palavras: "plotar dispersao pizza" },
    { href: "/painel/correlacao", nome: "Correlação", icone: "grade", texto: "Todas as colunas numéricas contra todas, por Pearson ou Spearman.", palavras: "pearson spearman calor" },
    { href: "/painel/cruzar", nome: "Cruzar", icone: "cruz", texto: "Tabela dinâmica: linhas, colunas e a conta que você escolher.", palavras: "pivot dinamica agrupar soma" },
  ] },
  { grupo: "Testar", id: "testar", frase: "A diferença que você viu é maior do que o acaso faria?", telas: [
    { href: "/painel/testes", nome: "Testes", icone: "balanca", texto: "Escolha as colunas e o painel indica o teste: Welch, Mann-Whitney, ANOVA, Kruskal-Wallis ou qui-quadrado.", palavras: "hipotese p valor t anova qui quadrado significancia" },
    { href: "/painel/regressao", nome: "Regressão", icone: "tendencia", texto: "Quanto cada coluna pesa no resultado, com erro, intervalo de 95% e resíduos.", palavras: "linear minimos quadrados r2" },
  ] },
  { grupo: "Descobrir", id: "descobrir", frase: "Modelos comparados com o chute. Se não vencer o chute, o painel diz.", telas: [
    { href: "/painel/grupos", nome: "Grupos", icone: "pontos", texto: "Junta linhas parecidas com k-médias e mede se os grupos existem de verdade.", palavras: "cluster kmeans silhueta segmentar" },
    { href: "/painel/componentes", nome: "Componentes", icone: "eixos", texto: "Resume muitas colunas em dois ou três eixos (PCA).", palavras: "pca dimensao" },
    { href: "/painel/modelos", nome: "Modelos", icone: "trofeu", texto: "Cinco modelos disputam para prever uma coluna, com validação cruzada.", palavras: "automl machine learning arvore classificacao prever knn bayes logistica" },
    { href: "/painel/regras", nome: "Regras", icone: "ramos", texto: "Regras do tipo se isto, então aquilo, com o classificador CBA.", palavras: "cba associacao apriori suporte confianca" },
    { href: "/painel/previsao", nome: "Previsão", icone: "calendario", texto: "Projeta uma série no tempo e mostra quanto errou nos períodos que não viu.", palavras: "serie temporal holt winters futuro tendencia" },
  ] },
  { grupo: "Entregar", id: "entregar", frase: "O caminho inteiro escrito, para outra pessoa conferir.", telas: [
    { href: "/painel/relatorio", nome: "Relatório", icone: "folha", texto: "Uma página com a base, os passos, os números e os achados, pronta para imprimir ou salvar em PDF.", palavras: "pdf imprimir" },
    { href: "/painel/ajustes", nome: "Ajustes", icone: "engrenagem", texto: "Cores, menu e o botão que apaga tudo o que está guardado neste navegador.", palavras: "tema apagar" },
  ] },
];
export const TELAS = GRUPOS.flatMap((g) => g.telas);
