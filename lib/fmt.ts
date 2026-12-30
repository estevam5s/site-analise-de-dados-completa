export const f = (x: number | null | undefined, d = 2) => { if (x === null || x === undefined || !Number.isFinite(x)) return "sem valor"; const a = Math.abs(x); if (a >= 1e12 || (a > 0 && a < 1e-4)) return x.toExponential(2).replace(".", ","); return x.toLocaleString("pt-BR", { maximumFractionDigits: a >= 1000 ? Math.min(d, 1) : a < 0.1 ? 4 : d }); };
export const curto = (x: number) => Math.abs(x) >= 1e4 ? new Intl.NumberFormat("pt-BR", { notation: "compact", maximumFractionDigits: 1 }).format(x) : f(x, 2);
export const pct = (x: number, d = 1) => `${(x * 100).toLocaleString("pt-BR", { maximumFractionDigits: d })}%`;
export const pv = (p: number) => (p < 0.001 ? "p menor que 0,001" : `p = ${p.toLocaleString("pt-BR", { maximumFractionDigits: 3 })}`);
/** `coluna` evita escrever o ano como 2.026. */
export const val = (v: string | number | null, coluna = "") => (v === null ? "" : typeof v === "number" && Number.isInteger(v) && v > 999 && v < 10000 && /(^|[_ ])(ano|year)([_ ]|$)/i.test(coluna) ? String(v) : typeof v === "number" ? f(v, 4) : /^\d{4}-\d\d-\d\d$/.test(v) ? v.split("-").reverse().join("/") : v);
export const plural = (n: number, um: string, varios: string) => `${n.toLocaleString("pt-BR")} ${n === 1 ? um : varios}`;
