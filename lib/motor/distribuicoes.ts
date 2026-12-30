/** Funções de probabilidade usadas nos testes. Métodos de Numerical Recipes: gama por série de Lanczos e beta incompleta por fração contínua. */
export function lnGama(x: number): number {
  const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
  let y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); let s = 1.000000000190015; for (const k of c) s += k / ++y; return -t + Math.log((2.5066282746310005 * s) / x);
}
export function beta(x: number, a: number, b: number): number {
  if (x <= 0) return 0; if (x >= 1) return 1;
  const bt = Math.exp(lnGama(a + b) - lnGama(a) - lnGama(b) + a * Math.log(x) + b * Math.log(1 - x));
  const f = (x: number, a: number, b: number) => { let c = 1, d = 1 - ((a + b) * x) / (a + 1); if (Math.abs(d) < 1e-300) d = 1e-300; d = 1 / d; let h = d;
    for (let m = 1; m <= 400; m++) { const m2 = 2 * m; let aa = (m * (b - m) * x) / ((a - 1 + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; h *= d * c; aa = (-(a + m) * (a + b + m) * x) / ((a + m2) * (a + 1 + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; const de = d * c; h *= de; if (Math.abs(de - 1) < 1e-14) break; } return h; };
  return x < (a + 1) / (a + b + 2) ? (bt * f(x, a, b)) / a : 1 - (bt * f(1 - x, b, a)) / b;
}
/** Gama incompleta superior regularizada. */
export function gamaQ(a: number, x: number): number {
  if (x <= 0) return 1;
  if (x < a + 1) { let s = 1 / a, d = s, n = a; for (let i = 0; i < 1000; i++) { d *= x / ++n; s += d; if (Math.abs(d) < Math.abs(s) * 1e-15) break; } return 1 - s * Math.exp(-x + a * Math.log(x) - lnGama(a)); }
  let b = x + 1 - a, c = 1e300, d = 1 / b, h = d; for (let i = 1; i < 1000; i++) { const an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300; c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; const e = d * c; h *= e; if (Math.abs(e - 1) < 1e-15) break; } return Math.exp(-x + a * Math.log(x) - lnGama(a)) * h;
}
export const pQui = (x: number, gl: number) => gamaQ(gl / 2, x / 2);
export const pT = (t: number, gl: number) => beta(gl / (gl + t * t), gl / 2, 0.5);
export const pF = (f: number, a: number, b: number) => (f <= 0 ? 1 : beta(b / (b + a * f), b / 2, a / 2));
export const normal = (z: number) => { const q = gamaQ(0.5, (z * z) / 2) / 2; return z > 0 ? 1 - q : q; };
export const pZ = (z: number) => gamaQ(0.5, (z * z) / 2);
function inversa(f: (x: number) => number, alvo: number, a: number, b: number) { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (f(m) < alvo) a = m; else b = m; } return (a + b) / 2; }
export const zDe = (p: number) => inversa(normal, p, -40, 40);
/** Valor de t que deixa a probabilidade p nas duas pontas somadas. */
export const tDe = (p: number, gl: number) => inversa((t) => 1 - pT(t, gl), 1 - p, 0, 1e4);
