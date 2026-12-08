/* Interface: 01 configuração do astro · 02 simulação 3D (botões) · 03 laboratório matemático (A, B, C).
   Toda conta vem de Fisica (SI). Aqui só se formata e se mostra: fórmula → valores → resultado. */
(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const RT = Dados.R_TERRA, MT = Dados.M_TERRA;
  const MM = 1e6;                                    // 1 unidade de entrada (10³ km) = 10⁶ m

  /* ---------- formatação (pt-BR) ---------- */
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', sup = n => String(n).replace('-', '⁻').replace(/\d/g, c => SUP[c]);
  function sci(x, d = 3) {
    if (x === 0) return '0';
    if (!isFinite(x)) return '∞';
    const [m, e] = x.toExponential(d - 1).split('e');
    return (m.replace('.', ',') + '·10' + sup(+e)).replace('-', '−').replace(/(\d)·10⁰$/, '$1');
  }
  function nf(x, d = 2) {
    if (!isFinite(x)) return '—';
    const a = Math.abs(x);
    if (a !== 0 && (a >= 1e7 || a < 1e-3)) return sci(x);
    return x.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d }).replace('-', '−');
  }
  const num = s => parseFloat(String(s).replace(/\s/g, '').replace(',', '.'));
  const fx = (tit, form, val, res) => `<div class="fx"><span class="xt">${tit}</span><span class="xr">${res}</span><span class="xf">${form}</span><span class="xs">${val || ''}</span></div>`;
  const fr = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;
  const rad = x => `<span class="rad">${x}</span>`;

  /* ---------- estado ---------- */
  let est = { ...Dados.astros.terra };
  let pt = { x: 1.8 * est.R, y: 0.9 * est.R, z: 0 };  // ponto P = (x, y, z), em metros
  let conceito = 'funcao', ajustado = false;

  /* ---------- 01 configuração do astro ---------- */
  $('#astros').innerHTML = Object.values(Dados.astros).map(a => `<button class="astro" data-id="${a.id}" aria-pressed="false"><i class="pl ${a.id}"></i>${a.nome}</button>`).join('');

  const faixa = (lim, u) => `Permitido: de ${nf(lim[0], lim[0] < 1 ? 2 : 0)} a ${nf(lim[1], 0)} ${u}`;
  function validar(inp, aviso, lim, unidade) {
    const v = num(inp.value), ok = isFinite(v) && v >= lim[0] && v <= lim[1];
    inp.classList.toggle('bad', !ok); $(aviso).classList.toggle('bad', !ok);
    $(aviso).textContent = ok ? faixa(lim, unidade) : `Fora do intervalo. Use de ${nf(lim[0], lim[0] < 1 ? 2 : 0)} a ${nf(lim[1], 0)} ${unidade}.`;
    return ok ? v : null;
  }
  function marcarPersonalizado() {
    if (est.id !== 'custom') { est.nome = 'Personalizado (base: ' + est.nome + ')'; est.id = 'custom'; est.desc = 'Astro com massa e raio escolhidos por você.'; }
  }
  function sincronizarConfig() {
    document.querySelectorAll('.astro').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === est.id));
    $('#pl-astro').className = 'pl ' + (Dados.astros[est.id] ? est.id : 'custom');
    $('#m-slider').value = Math.log10(est.M / MT); $('#r-slider').value = Math.log10(est.R / RT);
    if (document.activeElement !== $('#m-num')) { $('#m-num').value = (+(est.M / MT).toPrecision(4)).toLocaleString('pt-BR', { maximumFractionDigits: 4 }); $('#m-num').classList.remove('bad'); $('#m-aviso').classList.remove('bad'); $('#m-aviso').textContent = `${faixa(Dados.limites.M, 'M⊕')} · agora ${sci(est.M)} kg`; }
    if (document.activeElement !== $('#r-num')) { $('#r-num').value = (+(est.R / RT).toPrecision(4)).toLocaleString('pt-BR', { maximumFractionDigits: 4 }); $('#r-num').classList.remove('bad'); $('#r-aviso').classList.remove('bad'); $('#r-aviso').textContent = `${faixa(Dados.limites.R, 'R⊕')} · agora ${nf(est.R / 1e3, 0)} km`; }
    $('#nome-astro').textContent = est.nome; $('#desc-astro').textContent = est.desc;
    const F = Fisica;
    $('#info').innerHTML = [
      ['Massa', `${sci(est.M)} kg`], ['Raio', `${nf(est.R / 1e3, 0)} km`],
      ['Densidade média', `${nf(F.densidade(est.M, est.R), 0)} kg/m³`],
      ['Gravidade na superfície', `${nf(F.gSuperficie(est.M, est.R), 2)} m/s²`],
      ['Velocidade de escape', `${nf(F.vEscape(est.M, est.R) / 1e3, 2)} km/s`],
      ['V na superfície', `${nf(F.potSuperficie(est.M, est.R) / 1e6, 2)} MJ/kg`],
      ['μ = GM', `${sci(F.mu(est.M))} m³/s²`]
    ].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  }
  document.querySelectorAll('.astro').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.id === 'custom') { marcarPersonalizado(); aplicar(false); return; }
    est = { ...Dados.astros[b.dataset.id] }; aplicar(true);
  }));
  $('#m-slider').addEventListener('input', e => { est.M = MT * 10 ** +e.target.value; marcarPersonalizado(); aplicar(false); });
  $('#r-slider').addEventListener('input', e => { est.R = RT * 10 ** +e.target.value; marcarPersonalizado(); aplicar(false); });
  $('#m-num').addEventListener('input', e => { const v = validar(e.target, '#m-aviso', Dados.limites.M, 'M⊕'); if (v !== null) { est.M = v * MT; marcarPersonalizado(); aplicar(false); } });
  $('#r-num').addEventListener('input', e => { const v = validar(e.target, '#r-aviso', Dados.limites.R, 'R⊕'); if (v !== null) { est.R = v * RT; marcarPersonalizado(); aplicar(false); } });
  $('#m-num').addEventListener('blur', sincronizarConfig); $('#r-num').addEventListener('blur', sincronizarConfig);

  /* ---------- ponto P = (x, y, z) ---------- */
  const rP = () => Math.hypot(pt.x, pt.y, pt.z);
  function limitarPonto() {
    const rmin = est.R * 1.02, rmax = Cena.meiaLargura * 0.97;
    let r = rP(); ajustado = false;
    if (r === 0) { pt.x = rmin; r = rmin; }
    const k = r < rmin ? rmin / r : r > rmax ? rmax / r : 1;
    if (k !== 1) { pt.x *= k; pt.y *= k; pt.z *= k; }
    ajustado = rP() <= rmin * 1.0001;
  }
  function sincronizarPonto() {
    const lim = Math.floor(Cena.meiaLargura / MM), r = rP();
    for (const id of ['x', 'y', 'z']) {
      const s = $('#' + id + '-slider'); s.min = -lim; s.max = lim; s.value = pt[id] / MM;
      if (document.activeElement !== $('#' + id + '-num')) { $('#' + id + '-num').value = nf(pt[id] / MM, 2); $('#' + id + '-num').classList.remove('bad'); }
    }
    $('#p-aviso').innerHTML = `r = ${nf(r / 1e3, 0)} km do centro (${nf(r / est.R, 2)} R).` +
      (ajustado ? ' <b>Ponto no limite da superfície:</b> dentro do astro (r &lt; R) o modelo não vale.' : ' Domínio físico usado: r ≥ R (fora do astro).') +
      (Math.abs(pt.z) > 1e-6 ? ' Com z ≠ 0, o ponto flutua acima/abaixo do lençol (que mostra a seção z = 0).' : '');
  }
  for (const id of ['x', 'y', 'z']) {
    $('#' + id + '-num').addEventListener('input', e => {
      const v = num(e.target.value), lim = Cena.meiaLargura / MM, ok = isFinite(v) && Math.abs(v) <= lim;
      e.target.classList.toggle('bad', !ok); if (!ok) return; pt[id] = v * MM; mudouPonto();
    });
    $('#' + id + '-num').addEventListener('blur', sincronizarPonto);
    $('#' + id + '-slider').addEventListener('input', e => { pt[id] = +e.target.value * MM; mudouPonto(); });
  }

  /* ---------- 03 laboratório matemático ---------- */
  const CONCEITOS = [['funcao', 'A · Função de várias variáveis'], ['parciais', 'B · Derivadas parciais'], ['gradiente', 'C · Vetor gradiente']];
  $('#passos').innerHTML = CONCEITOS.map(([k, t]) => `<button role="tab" data-c="${k}" aria-pressed="false">${t}</button>`).join('');
  document.querySelectorAll('#passos button').forEach(b => b.addEventListener('click', () => { conceito = b.dataset.c; Cena.setConceito(conceito); renderLab(); }));

  function ctx() {
    const M = est.M, P = [pt.x, pt.y, pt.z], r = rP(), mu = Fisica.mu(M);
    const V = Fisica.potencial(M, P), grad = Fisica.gradiente(M, P);
    return { M, P, x: pt.x, y: pt.y, z: pt.z, r, mu, V, grad, gm: Fisica.modulo(grad) };
  }
  const R3 = c => `(${sci(c.r)})³`;
  const sinal = v => Math.abs(v) < 1e-12 ? '= 0: V não muda' : v > 0 ? '> 0: V aumenta' : '< 0: V diminui';

  const painel = {
    funcao(c) {
      const linhas = [1, 2, 5, 10, 100].map(k => `<tr><td>${k} R</td><td>${nf(Fisica.potencial(c.M, [k * est.R, 0, 0]) / 1e6, 3)}</td></tr>`).join('');
      return `<p class="expl">Um número V para cada ponto (x, y, z) do espaço: a energia potencial gravitacional por quilograma. Como depende de <b>3 variáveis</b>, é uma função f: ℝ³ ⟶ ℝ.</p>` +
        fx('A função', `V(x, y, z) = −${fr('G·M', rad('x² + y² + z²'))}`, `G = 6,674·10⁻¹¹ N·m²/kg² · M = ${sci(c.M)} kg`, `μ = GM = ${sci(c.mu)} m³/s²`) +
        `<dl class="defs"><dt>x, y, z</dt><dd>posição do ponto em relação ao centro do astro (m)</dd><dt>r</dt><dd>distância ao centro, r = √(x² + y² + z²)</dd><dt>G, M</dt><dd>constante gravitacional e massa do astro (constantes)</dd><dt>V</dt><dd>potencial, em J/kg (negativo)</dd></dl>` +
        fx('Valor no ponto P', `V(P) = −${fr('μ', rad('x² + y² + z²'))}`, `= −${sci(c.mu)} / √((${sci(c.x)})² + (${sci(c.y)})² + (${sci(c.z)})²) = −${sci(c.mu)} / ${sci(c.r)}`, nf(c.V / 1e6, 3) + ' MJ/kg') +
        `<div class="dom"><div><b>Domínio matemático</b>ℝ³ ∖ {(0, 0, 0)}: a fórmula só falha na origem, onde r = 0.</div><div><b>Domínio físico (simulação)</b>r ≥ R = ${nf(est.R / 1e3, 0)} km: só fora do astro.</div></div>` +
        `<h3>V em função da distância</h3>` +
        `<div class="rolar"><table><thead><tr><th>distância r</th><th>V (MJ/kg)</th></tr></thead><tbody>${linhas}</tbody></table></div>` +
        `<p class="nota dest">Quanto maior r, mais V se aproxima de <b>0</b> (lim<sub>r→∞</sub> V = 0). Perto do astro V é mais negativo: é o <b>poço</b>.</p>` +
        `<p class="nota"><b>No 3D:</b> o lençol é o gráfico de V no plano z = 0. Cada curva dourada é uma <b>curva de nível</b> (V constante): círculos no plano, esferas no espaço. A que passa por P tem r = ${nf(c.r / 1e3, 0)} km.</p>`;
    },
    parciais(c) {
      const { grad } = c, eixo = ['x', 'y', 'z'];
      const linhas = eixo.map((e, i) => fx(`Variando só ${e} (as outras fixas)`, `∂V/∂${e} = ${fr('GM·' + e, 'r³')}`, `= ${sci(c.mu)} · (${sci(c.P[i])}) / ${R3(c)}`, nf(grad[i], 3) + ' m/s²')).join('');
      const itens = eixo.map((e, i) => `<li><b>∂V/∂${e}</b> ${sinal(grad[i])} se ${e} crescer.</li>`).join('');
      const zNota = Math.abs(c.z) < 1e-6 ? '<b>z = 0 neste ponto</b>, então ∂V/∂z = 0. Isso vale só neste plano: a fórmula geral GM·z/r³ continua valendo em qualquer ponto (tente z ≠ 0).' : '<b>z ≠ 0</b>: ∂V/∂z também é diferente de zero.';
      return `<p class="expl">A derivada parcial é a taxa de variação de V quando <b>só uma coordenada muda</b>, e as outras ficam constantes. Escrevendo V = −GM·(x²+y²+z²)<sup>−1/2</sup>, a regra da cadeia dá ∂V/∂x = GM·x/r³ (e do mesmo modo para y e z), com r = √(x²+y²+z²).</p>` +
        linhas +
        `<ul class="lista">${itens}</ul>` +
        `<p class="nota dest">${zNota} Unidade: (J/kg) por metro = m/s². <b>No 3D:</b> as setas coral (x), verde (y) e branca (z) saem de P e mostram as três parciais.</p>`;
    },
    gradiente(c) {
      const { grad, gm, P, r } = c, g = grad.map(v => -v), u = P.map(v => v / r);
      const ang = Fisica.angulo(g, P.map(v => -v));
      return `<p class="expl">O <b>gradiente</b> junta as três parciais num vetor. A gravidade é o oposto dele: <b>g = −∇V</b>.</p>` +
        fx('Gradiente: as parciais viram um vetor', `∇V = (∂V/∂x, ∂V/∂y, ∂V/∂z) = ${fr('GM', 'r³')}·(x, y, z)`, `= (${nf(grad[0], 3)}, ${nf(grad[1], 3)}, ${nf(grad[2], 3)}) m/s²`, `|∇V| = ${nf(c.gm, 3)} m/s²`) +
        fx('Campo gravitacional', `g = −∇V`, `= (${nf(g[0], 3)}, ${nf(g[1], 3)}, ${nf(g[2], 3)}) m/s²`, `|g| = ${nf(gm, 3)} m/s²`) +
        fx('Intensidade', `|g| = √(g<sub>x</sub>² + g<sub>y</sub>² + g<sub>z</sub>²) = ${fr('GM', 'r²')}`, `= ${sci(c.mu)} / (${sci(r)})² = ${nf(Fisica.intensidade(est.M, r), 3)} m/s²`, nf(gm, 3) + ' m/s²') +
        fx('Direção: para o centro', `g = −${fr('GM', 'r²')}·r̂, com r̂ = P / r`, `r̂ = (${nf(u[0], 3)}, ${nf(u[1], 3)}, ${nf(u[2], 3)}) · ângulo entre g e a direção ao centro:`, nf(ang, 1) + '°') +
        `<p class="nota dest"><b>Por que g aponta para o centro?</b> ∇V = (GM/r³)·(x, y, z) é um número <b>positivo</b> vezes o vetor posição: aponta para <b>fora</b> (para onde V mais cresce). O sinal de menos em g = −∇V inverte tudo: g aponta para <b>dentro</b>, e |g| = GM/r² cai com o quadrado da distância.</p>` +
        `<p class="nota"><b>No 3D:</b> a seta dourada é ∇V e a azul é g = −∇V. As três setas coloridas, ponta com ponta, são as parciais somando o gradiente. As setas azuis ao redor do astro mostram g em vários pontos; clique no lençol ou mude x, y, z para ver tudo se atualizar.</p>`;
    }
  };

  function renderLab() {
    document.querySelectorAll('#passos button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === conceito));
    $('#lab-corpo').innerHTML = painel[conceito](ctx());
  }

  /* ---------- 02 simulação: botões e interação ---------- */
  const alterna = (id, chave) => $(id).addEventListener('click', e => {
    const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', on); Cena.setVista({ [chave]: on });
  });
  alterna('#t-campo', 'campo'); alterna('#t-nivel', 'nivel');
  $('#t-escala').addEventListener('click', () => { Cena.reajustarEscala(); legenda(); });
  $('#t-vista').addEventListener('click', () => Cena.enquadrar());
  const dicaPadrao = 'Clique no lençol para escolher um ponto · arraste para girar · roda para aproximar';
  Cena.onPick((x, y) => { pt = { x, y, z: 0 }; mudouPonto(); });
  Cena.onHover(p => {
    if (!p) { $('#dica').textContent = dicaPadrao; return; }
    const r = Math.hypot(p.x, p.y);
    $('#dica').textContent = r < est.R ? 'Dentro do astro (r < R): fora do domínio físico do modelo' :
      `r = ${nf(r / 1e3, 0)} km · V = ${nf(Fisica.potencial(est.M, [p.x, p.y, 0]) / 1e6, 2)} MJ/kg · |g| = ${nf(Fisica.intensidade(est.M, r), 3)} m/s²`;
  });
  function legenda() {
    $('#leg-escala').textContent = `Altura: 1 unidade = ${nf(Cena.escala / 1e6, 2)} MJ/kg · curvas a cada ${nf(Cena.niveis / 1e6, 2)} MJ/kg`;
  }

  /* ---------- atualização ---------- */
  function mudouPonto() { limitarPonto(); Cena.setPonto(pt.x, pt.y, pt.z); sincronizarPonto(); renderLab(); }
  function aplicar(refit) {
    Cena.setAstro(est, refit); limitarPonto();
    Cena.setPonto(pt.x, pt.y, pt.z); Cena.setConceito(conceito);
    sincronizarConfig(); sincronizarPonto(); legenda(); renderLab();
  }

  /* painéis recolhíveis: botões do cabeçalho e teclas [ e ] */
  for (const [btn, cls] of [['#tg-l', 'hide-l'], ['#tg-r', 'hide-r']]) {
    $(btn).addEventListener('click', e => { const aberto = e.currentTarget.getAttribute('aria-pressed') === 'true'; e.currentTarget.setAttribute('aria-pressed', !aberto); $('#app').classList.toggle(cls, aberto); });
  }
  addEventListener('keydown', e => { if (e.target !== document.body) return; if (e.key === '[') $('#tg-l').click(); else if (e.key === ']') $('#tg-r').click(); });

  Cena.init($('#caixa3d'));
  aplicar(true);
  pt = { x: 1.8 * est.R, y: 0.9 * est.R, z: 0 }; mudouPonto();
})();
