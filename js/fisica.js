/* Cálculos do potencial gravitacional de uma massa pontual / esfera (fora dela).
   Tudo em unidades do SI: metros, quilogramas, segundos.
   Sem dependências: roda no navegador (window.Fisica) e no Node (tests/fisica.test.js).

   V(x,y,z) = −GM / √(x²+y²+z²)      [J/kg]
   ∇V       = ( GM·x/r³ , GM·y/r³ , GM·z/r³ )      [m/s²]
   g        = −∇V                                    [m/s²]
*/
(function (root) {
  'use strict';

  const G = 6.6743e-11;          // constante gravitacional universal, N·m²/kg²
  const norma = (x, y, z) => Math.sqrt(x * x + y * y + z * z);
  const comZ = P => [P[0], P[1], P[2] || 0];

  /** V(P) = −GM/r. Indefinido na origem (r = 0). */
  function potencial(M, P) {
    const [x, y, z] = comZ(P);
    return -G * M / norma(x, y, z);
  }

  /** ∇V(P) = GM·(x, y, z)/r³ — derivadas parciais calculadas à mão (regra da cadeia). */
  function gradiente(M, P) {
    const [x, y, z] = comZ(P);
    const r = norma(x, y, z), k = G * M / (r * r * r);
    return [k * x, k * y, k * z];
  }

  /** g = −∇V: aceleração da gravidade, aponta para o centro. */
  function campo(M, P) {
    return gradiente(M, P).map(v => -v);
  }

  /** |∇V| = |g| = GM/r². */
  function intensidade(M, r) {
    return G * M / (r * r);
  }

  const produto = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const modulo = a => norma(a[0], a[1], a[2]);

  /** Ângulo (graus) entre dois vetores. Usado para conferir que g aponta para o centro. */
  function angulo(a, b) {
    const c = produto(a, b) / (modulo(a) * modulo(b));
    return Math.acos(Math.max(-1, Math.min(1, c))) * 180 / Math.PI;
  }

  /* ---- propriedades de um astro (esfera) ---- */
  const mu = M => G * M;                                   // parâmetro gravitacional GM
  const volume = R => 4 / 3 * Math.PI * R ** 3;
  const densidade = (M, R) => M / volume(R);
  const gSuperficie = (M, R) => G * M / (R * R);
  const vEscape = (M, R) => Math.sqrt(2 * G * M / R);
  const potSuperficie = (M, R) => -G * M / R;

  const api = {
    G, potencial, gradiente, campo, intensidade, angulo, produto, modulo,
    mu, volume, densidade, gSuperficie, vEscape, potSuperficie
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Fisica = api;
})(typeof window !== 'undefined' ? window : globalThis);
