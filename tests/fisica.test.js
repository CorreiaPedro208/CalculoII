/* Rodar com:  node tests/fisica.test.js */
const assert = require('assert');
const F = require('../js/fisica.js');

const M = 5.972e24, R = 6.371e6;       // Terra
const perto = (a, b, tol, msg) => assert(Math.abs(a - b) <= tol * Math.abs(b), `${msg}: ${a} ≠ ${b}`);
let n = 0; const ok = (nome, fn) => { fn(); n++; console.log('  ✓', nome); };

// verificação independente das derivadas: diferença central de V (só para teste)
const parcial = (Mx, P, i, h = 10) => { const a = [...P], b = [...P]; a[i] += h; b[i] -= h; return (F.potencial(Mx, a) - F.potencial(Mx, b)) / (2 * h); };

ok('V na superfície da Terra ≈ −62,5 MJ/kg', () => perto(F.potencial(M, [R, 0, 0]) / 1e6, -62.56, 2e-3, 'V(R)'));
ok('g na superfície da Terra ≈ 9,82 m/s²', () => perto(F.gSuperficie(M, R), 9.82, 2e-3, 'g'));
ok('velocidade de escape da Terra ≈ 11,2 km/s', () => perto(F.vEscape(M, R) / 1e3, 11.19, 2e-3, 'vesc'));
ok('g da Lua ≈ 1,62 m/s²', () => perto(F.gSuperficie(7.342e22, 1.7374e6), 1.62, 5e-3, 'g lua'));
ok('g de Marte ≈ 3,73 m/s²', () => perto(F.gSuperficie(6.417e23, 3.3895e6), 3.73, 5e-3, 'g marte'));
ok('densidade média da Terra ≈ 5514 kg/m³', () => perto(F.densidade(M, R), 5514, 2e-3, 'rho'));

ok('V depende só de r (simetria esférica), em 3D', () => {
  const r = 1.2e7, a = F.potencial(M, [r, 0, 0]), s = r / Math.sqrt(3);
  perto(F.potencial(M, [0, r, 0]), a, 1e-12, 'y'); perto(F.potencial(M, [0, 0, r]), a, 1e-12, 'z');
  perto(F.potencial(M, [s, s, s]), a, 1e-12, 'diagonal 3D');
});

ok('∂V/∂x, ∂V/∂y, ∂V/∂z analíticas = diferença central (ponto 3D)', () => {
  const P = [1.1e7, -8e6, 3e6], g = F.gradiente(M, P);
  [0, 1, 2].forEach(i => perto(parcial(M, P, i), g[i], 1e-6, 'parcial ' + i));
});

ok('fórmulas explícitas: ∂V/∂x = GM·x/r³ (e y, z)', () => {
  const P = [1.1e7, -8e6, 3e6], r = Math.hypot(...P), mu = F.G * M, g = F.gradiente(M, P);
  P.forEach((c, i) => perto(g[i], mu * c / r ** 3, 1e-14, 'componente ' + i));
});

ok('no plano z = 0, ∂V/∂z = 0; fora dele (z ≠ 0) a fórmula geral dá ∂V/∂z ≠ 0', () => {
  assert.strictEqual(F.gradiente(M, [1e7, 5e6, 0])[2], 0);
  assert(F.gradiente(M, [1e7, 5e6, 4e6])[2] > 0);
  assert(F.gradiente(M, [1e7, 5e6, -4e6])[2] < 0);
});

ok('g = −∇V e |g| = |∇V| = GM/r²', () => {
  const P = [9e6, 4e6, 2e6], g = F.campo(M, P), gr = F.gradiente(M, P), r = Math.hypot(...P);
  g.forEach((v, i) => perto(v, -gr[i], 1e-12, 'sinal'));
  perto(F.modulo(g), F.intensidade(M, r), 1e-12, '|g|');
  perto(F.modulo(gr), F.intensidade(M, r), 1e-12, '|∇V|');
});

ok('g aponta para o centro (ângulo com −P ≈ 0°) e ∇V para fora (ângulo com P ≈ 0°)', () => {
  for (const P of [[1e7, 0, 0], [9e6, -7e6, 2e6], [-8e6, -8e6, -8e6], [0, 0, 7e6]]) {
    assert(F.angulo(F.campo(M, P), P.map(v => -v)) < 1e-3, 'g→centro');
    assert(F.angulo(F.gradiente(M, P), P) < 1e-3, '∇V para fora');
  }
});

ok('∇V é perpendicular à curva de nível (círculo no plano z = 0)', () => {
  const P = [1e7, 5e6, 0], tangente = [-P[1], P[0], 0];
  assert(Math.abs(F.produto(F.gradiente(M, P), tangente)) < 1e-9 * F.modulo(F.gradiente(M, P)) * F.modulo(tangente), '⟂');
});

ok('limites: V → 0 quando r → ∞ e V → −∞ quando r → 0', () => {
  assert(Math.abs(F.potencial(M, [1e18, 0, 0])) < 1e-3);
  assert(F.potencial(M, [1e-3, 0, 0]) < -1e17);
});

ok('V é monotônico em r: aumenta (→ 0) com a distância', () => {
  let ant = -Infinity;
  for (let r = R; r < 1e9; r *= 1.5) { const v = F.potencial(M, [r, 0, 0]); assert(v > ant); ant = v; }
});

ok('V e |g| são proporcionais a M; a direção de ∇V não depende de M', () => {
  const P = [1e7, 4e6, 2e6], a = F.gradiente(M, P), b = F.gradiente(3 * M, P);
  perto(F.potencial(3 * M, P), 3 * F.potencial(M, P), 1e-12, 'V');
  perto(F.modulo(b), 3 * F.modulo(a), 1e-12, '|g|');
  assert(F.angulo(a, b) < 1e-3, 'direção');
});

ok('V ∝ 1/r e |g| ∝ 1/r²: dobrar a distância divide V por 2 e |g| por 4', () => {
  const P = [1e7, 2e6, 3e6], Q = P.map(v => 2 * v);
  perto(F.potencial(M, Q), F.potencial(M, P) / 2, 1e-12, 'V');
  perto(F.modulo(F.gradiente(M, Q)), F.modulo(F.gradiente(M, P)) / 4, 1e-12, 'g');
});

console.log(`\n${n} testes passaram.`);
