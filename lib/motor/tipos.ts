/** Uma base é um conjunto de colunas do mesmo tamanho. Data fica guardada como texto AAAA-MM-DD. */
export type Tipo = "numero" | "texto" | "data";
export type Valor = number | string | null;
export type Coluna = { nome: string; tipo: Tipo; v: Valor[] };
export type Base = { nome: string; origem: string; colunas: Coluna[]; n: number };
export const nums = (c: Coluna) => c.v.filter((x): x is number => typeof x === "number" && Number.isFinite(x));
export const col = (b: Base, nome: string) => b.colunas.find((c) => c.nome === nome);
export const numericas = (b: Base) => b.colunas.filter((c) => c.tipo === "numero");
export const categoricas = (b: Base) => b.colunas.filter((c) => c.tipo === "texto");
/** Coluna que só numera as linhas (1, 2, 3...) ou se chama código: não entra em correlação nem em modelo. */
export const ehCodigo = (c: Coluna) => c.tipo === "numero" && (/^(id|cod|codigo|código|matricula|matrícula)$/i.test(c.nome) || (c.v.length > 20 && c.v.every((x, i) => x === i + (c.v[0] === 0 ? 0 : 1))));
