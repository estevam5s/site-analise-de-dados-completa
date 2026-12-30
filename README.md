<p align="center"><img src="docs/marca/icone.svg" width="96" alt="DataScience Pro"></p>
<h1 align="center">DataScience Pro</h1>
<p align="center">Pergunte aos seus dados. Análise no navegador, sem enviar o arquivo.</p>

Site e painel do Laboratório de Transformação Digital (LTD) da Estácio, em Florianópolis: https://dados.ltdestacio.com.br

## Sumário
[O que faz](#o-que-faz) · [Números](#números) · [Rodar](#rodar) · [Onde fica cada coisa](#onde-fica-cada-coisa) · [Testes](#testes) · [Marca](#marca) · [Perguntas](#perguntas) · [Autores](#autores)

## O que faz
Abre CSV, TSV, Excel (.xlsx) e JSON, mede a qualidade, limpa com passos que se desfazem, desenha gráficos, testa hipóteses, treina modelos, procura regras (CBA), projeta séries e monta um relatório para imprimir. Também lê seis bases abertas do IBGE e do Banco Central.

As contas rodam no navegador e a base fica no IndexedDB. Não há cadastro nem banco de dados.

## Números
21 telas, 17 métodos com fonte, 12 aulas, 3 bases de treino e 6 bases abertas.

## Rodar
```bash
npm install
npm run dev        # http://localhost:9005
```
Não precisa de variável de ambiente.

## Onde fica cada coisa
| Pasta | O que tem |
|---|---|
| `lib/motor` | leitura, estatística, testes, modelos, regras e séries, sem dependência de tela |
| `lib/telas.ts` | lista das telas: menu, busca e página Recursos leem daqui |
| `lib/c` | textos do site, métodos, perguntas e aulas |
| `lib/legal.ts` | os nove documentos legais. Mudou o que é guardado ou quem hospeda: mudar aqui e subir a data |
| `lib/abertos.ts` e `app/api/abertos` | consultas ao IBGE e ao Banco Central, com cache de seis horas |
| `components/telas` | telas do painel |
| `components/site` | peças e ilustrações do site |
| `scripts/exemplos.py` | gera as bases de treino. Loja e Turma são inventadas |

O chat e o botão de voltar ao topo vêm do Portal de Sistemas (canal `dadosestacio`). A abertura é gerada por `ferramentas/abertura-animada`, ficha `dadospro`: não editar à mão. `?abertura` no endereço repete.

## Testes
```bash
npm run testes                      # contas comparadas com o R e com tabelas publicadas
node testes/painel.mjs [url] [pasta]  # abre todas as telas em 1440 e 390 (precisa do playwright-core)
node testes/site.mjs url pasta        # idem para o site
```

## Marca
O D é um histograma cortado pelo arco da letra, e a última barra é a descoberta. Tinta #14142B e rosa #FF2759. Fraunces e Figtree no site, Geist no painel. Arquivos em `docs/marca`.

## Perguntas
**Como publicar?** Vercel CLI, projeto `site-analise-de-dados-completa` no time `ssistemas`, de cópia limpa.

**Cadê a versão antiga, em React e FastAPI?** No histórico do Git, antes da 4.0.0.

## Autores
Ver [AUTORES.md](AUTORES.md). O projeto nasceu com Vagner Cordeiro.
