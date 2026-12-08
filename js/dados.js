/* Dados dos astros (valores médios, SI). Fontes: NASA Planetary Fact Sheets. */
window.Dados = (function () {
  const M_TERRA = 5.972e24;   // kg
  const R_TERRA = 6.371e6;    // m (raio médio)

  const astros = {
    terra: {
      id: 'terra', nome: 'Terra', M: 5.972e24, R: 6.371e6, tipo: 'earth', cor: '#3f86e0',
      desc: 'Único planeta conhecido com água líquida na superfície.'
    },
    lua: {
      id: 'lua', nome: 'Lua', M: 7.342e22, R: 1.7374e6, tipo: 'moon', cor: '#c9ccd6',
      desc: 'Satélite natural da Terra. Gravidade ≈ 1/6 da terrestre.'
    },
    marte: {
      id: 'marte', nome: 'Marte', M: 6.417e23, R: 3.3895e6, tipo: 'mars', cor: '#d0643a',
      desc: 'O planeta vermelho: ≈ 11% da massa da Terra.'
    }
  };

  /** Intervalos permitidos para o astro personalizado (em massas e raios da Terra). */
  const limites = { M: [0.01, 1000], R: [0.1, 20] };

  return { M_TERRA, R_TERRA, astros, limites };
})();
