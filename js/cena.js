/* Cena 3D (Three.js): astro, lençol do potencial e vetores.

   Convenção do desenho (importante para a explicação):
     • O lençol é o gráfico de V(x, y, 0): a SEÇÃO z = 0 do potencial.
         x, y da cena = posição no plano z = 0, em unidades de 1 R⊕ (6.371 km)
         z da cena    = V / Vs, com Vs (J/kg por unidade) a "escala vertical" (altura linear em V).
     • O ponto P = (x, y, z) pode ter z ≠ 0. Ele é desenhado a z/R⊕ acima (ou abaixo) do ponto
       do lençol que está sob ele, ligado por uma linha. As setas ∇V, g e as componentes usam
       as 3 coordenadas reais (x→X, y→Y, z→Z da cena).
   Distorções, ambas avisadas na interface:
     • o comprimento das setas do campo em volta do astro é ∝ √|g| (para caber na tela);
     • sob o astro (r < R) o lençol é achatado em V(R): o modelo vale só fora da esfera. */
window.Cena = (function () {
  const RT = Dados.R_TERRA, G = Fisica.G;
  const SEG = 150;
  const NIVEL_PASSO = 0.5;                        // curvas de nível a cada 0,5 unidade de altura

  let box, renderer, scene, camera, controls, raycaster;
  let sheet, sheetGeo, depthAttr, sheetMat, baseXY;
  let corpo = null, spins = [];
  let est = { M: 5.972e24, R: 6.371e6, tipo: 'earth' };
  let Vs = 1, Lh = 6, Rs = 1, zR = 0, gS = 1;     // escala vertical, meia-largura, raio e prof. na superfície (cena), g na superfície
  let ponto = { x: 1.5e7, y: 0, z: 0 }, conceito = 'funcao';
  let showCampo = true, showNivel = true;
  let cbPick = null, cbHover = null;
  const ov = {};
  const campoSetas = [];

  const cor = { grad: 0xe9c46a, g: 0x9cc3e6, x: 0xf2a7a0, y: 0x4ade80, z: 0xfafafa };

  /* ---------- lençol ---------- */
  function criarLencol() {
    sheetGeo = new THREE.PlaneGeometry(2, 2, SEG, SEG);
    depthAttr = new THREE.BufferAttribute(new Float32Array(sheetGeo.attributes.position.count), 1);
    sheetGeo.setAttribute('depth', depthAttr);
    baseXY = Float32Array.from(sheetGeo.attributes.position.array);
    sheetMat = new THREE.ShaderMaterial({
      uniforms: { L: { value: 6 }, zRef: { value: 3 }, cstep: { value: NIVEL_PASSO }, cont: { value: 1 }, fade: { value: 1 } },
      extensions: { derivatives: true },
      vertexShader: `attribute float depth;varying float vD;varying vec2 vW;void main(){vD=depth;vW=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
      fragmentShader: `uniform float L;uniform float zRef;uniform float cstep;uniform float cont;uniform float fade;varying float vD;varying vec2 vW;
 void main(){float f=clamp(vD/zRef,0.,1.);
 float s=L/26.;vec2 q=vW/s;vec2 gg=abs(fract(q-.5)-.5)/fwidth(q);float line=1.-min(min(gg.x,gg.y),1.);
 float d=vD/cstep;float cl=abs(fract(d-.5)-.5)/fwidth(d);float cline=(1.-min(cl,1.))*cont*step(.02,vD);
 vec2 e=abs(vW)/L;float edge=1.-smoothstep(.68,1.,max(e.x,e.y));
 float r=length(vW)/L;float fr=1.-smoothstep(.1,1.,r);fr*=fr;
 vec3 lc=vec3(.82,.84,.92);
 vec3 o=lc*(.35+.65*line)+vec3(.62,.67,.86)*f*.4+vec3(.96,.96,1.)*cline*.7;
 float a=(.02+line*(.08+.5*fr)+.12*f*fr+.5*cline)*edge*fade;
 gl_FragColor=vec4(o,clamp(a,0.,1.));}`,
      transparent: true, depthWrite: false, side: THREE.DoubleSide
    });
    sheet = new THREE.Mesh(sheetGeo, sheetMat);
    sheet.frustumCulled = false; sheet.renderOrder = -1; scene.add(sheet);
  }

  /** z da cena para um ponto (x, y) em metros, no plano z = 0 (fora do astro; dentro, achatado em V(R)). */
  function zDe(x, y) {
    const r = Math.max(Math.hypot(x, y), est.R);
    return -G * est.M / r / Vs;
  }
  const toScene = (x, y) => new THREE.Vector3(x / RT, y / RT, zDe(x, y));

  function atualizarLencol() {
    const p = sheetGeo.attributes.position, d = depthAttr.array;
    for (let i = 0; i < p.count; i++) {
      const X = baseXY[3 * i] * Lh, Y = baseXY[3 * i + 1] * Lh;
      const z = zDe(X * RT, Y * RT);
      p.setXYZ(i, X, Y, z); d[i] = -z;
    }
    p.needsUpdate = true; depthAttr.needsUpdate = true; sheetGeo.computeBoundingSphere();
    sheetMat.uniforms.L.value = Lh; sheetMat.uniforms.zRef.value = Math.max(-zR, 0.01);
  }

  /* ---------- caixa quadriculada clara em volta do lençol (só as paredes do fundo aparecem: BackSide) ---------- */
  let caixa = null;
  function criarCaixa() {
    const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
    x.fillStyle = '#2a4278'; x.fillRect(0, 0, 512, 512); x.strokeStyle = 'rgba(170,200,255,.38)'; x.lineWidth = 2;
    for (let i = 0; i <= 10; i++) { const p = i * 51.2; x.beginPath(); x.moveTo(p, 0); x.lineTo(p, 512); x.moveTo(0, p); x.lineTo(512, p); x.stroke(); }
    x.strokeStyle = 'rgba(200,220,255,.85)'; x.lineWidth = 6; x.strokeRect(0, 0, 512, 512);
    const t = new THREE.CanvasTexture(c); t.anisotropy = 4; t.encoding = THREE.sRGBEncoding;
    caixa = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide })); scene.add(caixa);
  }
  function atualizarCaixa() {
    if (!caixa) return;
    const fundo = zR - 0.6, topo = Lh * 0.9;
    caixa.scale.set(Lh * 2.08, Lh * 2.08, topo - fundo); caixa.position.set(0, 0, (topo + fundo) / 2);
  }

  /* ---------- astro ---------- */
  function montarCorpo() {
    if (corpo) scene.remove(corpo);
    spins = [];
    const g = new THREE.Group(), tilt = new THREE.Group();
    tilt.rotation.x = Math.PI / 2 + 0.3; g.add(tilt);
    const k = est.tipo, T = Texturas.tex(k);
    const mat = new THREE.MeshStandardMaterial({ map: T.map, roughness: k === 'earth' ? 1 : 0.95, metalness: 0 });
    if (T.bump) { mat.bumpMap = T.bump; mat.bumpScale = 0.03; }
    if (T.rough) mat.roughnessMap = T.rough;
    const mesh = new THREE.Mesh(Texturas.SPH, mat);
    tilt.add(mesh); spins.push([mesh, 0.25]);
    if (k === 'earth') {
      const cl = new THREE.Mesh(Texturas.SPH, new THREE.MeshStandardMaterial({ map: T.clouds, transparent: true, depthWrite: false, roughness: 1 }));
      cl.scale.setScalar(1.012); tilt.add(cl); spins.push([cl, 0.3]);
    }
    const atm = { earth: ['#5aa8ff', 2.6, 1.1], mars: ['#ff9a6a', 3.5, 0.45] }[k];
    if (atm) { const a = new THREE.Mesh(Texturas.SPH_S, Texturas.atmoMat(...atm)); a.scale.setScalar(1.06); g.add(a); }
    corpo = g; scene.add(g);
  }

  /* ---------- escala e enquadramento ---------- */
  function ajustarEscala(refit) {
    const VR = G * est.M / est.R;
    if (refit || !Vs || Vs <= 0) Vs = VR / 3;           // poço da superfície com 3 unidades de profundidade
    else Vs = Math.max(Vs, VR / 9);                     // sem deixar o poço passar de 9 unidades
    Rs = est.R / RT; Lh = Math.max(6, 3.5 * Rs);
    zR = -VR / Vs; gS = Fisica.gSuperficie(est.M, est.R);
  }
  function enquadrar() {
    const alvo = new THREE.Vector3(0, 0, zR * 0.4);
    controls.target.copy(alvo);
    camera.position.copy(alvo).add(new THREE.Vector3(0.62, -0.62, 0.62).normalize().multiplyScalar(Lh * 1.3));
    controls.minDistance = Math.max(0.4, Rs * 1.5); controls.maxDistance = Lh * 2.6;
  }
  function atualizarCorpo() {
    corpo.scale.setScalar(Rs); corpo.position.set(0, 0, zR + Rs);
  }

  /* ---------- destaques: ponto, curva de nível, setas ---------- */
  const CIL = new THREE.CylinderGeometry(1, 1, 1, 10).translate(0, 0.5, 0), CONE = new THREE.ConeGeometry(1, 1, 14).translate(0, 0.5, 0), EIXO_Y = new THREE.Vector3(0, 1, 0);
  /** Seta com haste cilíndrica e cabeça cônica (visível mesmo de longe, ao contrário de uma linha de 1 px). */
  const seta = (c) => {
    const m = new THREE.MeshBasicMaterial({ color: c }), g = new THREE.Group();
    g.userData.haste = new THREE.Mesh(CIL, m); g.userData.ponta = new THREE.Mesh(CONE, m);
    g.add(g.userData.haste, g.userData.ponta); g.visible = false; scene.add(g); return g;
  };
  const linha2 = (c, op) => {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
    const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: op })); l.frustumCulled = false; l.visible = false; scene.add(l); return l;
  };
  function criarDestaques() {
    ov.marca = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    ov.marca.renderOrder = 5; scene.add(ov.marca);
    const circ = new THREE.BufferGeometry(); circ.setAttribute('position', new THREE.BufferAttribute(new Float32Array(129 * 3), 3));
    ov.nivel = new THREE.Line(circ, new THREE.LineBasicMaterial({ color: 0xffffff })); ov.nivel.frustumCulled = false; scene.add(ov.nivel);
    ov.guia = linha2(0xffffff, 0.55);
    ov.gradV = seta(cor.grad); ov.g = seta(cor.g);
    ov.cx = seta(cor.x); ov.cy = seta(cor.y); ov.cz = seta(cor.z);
    for (let k = 0; k < 4; k++) for (let j = 0; j < 12; j++) campoSetas.push(seta(0x9cc3e6));
  }

  const lenSeta = g => Lh * 0.17 * Math.sqrt(Math.max(g, 1e-12) / gS);

  /** Posiciona uma seta: orig (início), dir (direção), len (comprimento total), fino (1 = seta principal). */
  function posSeta(a, orig, dir, len, fino = 1) {
    if (len < 1e-6) { a.visible = false; return; }
    const u = Lh * 0.01 * fino, hl = Math.min(len * 0.4, 2.6 * u), hh = Math.max(len - hl, 0);
    a.position.copy(orig); a.quaternion.setFromUnitVectors(EIXO_Y, dir.clone().normalize());
    a.userData.haste.scale.set(0.34 * u, hh, 0.34 * u);
    a.userData.ponta.scale.set(0.95 * u, hl, 0.95 * u); a.userData.ponta.position.y = hh;
    a.visible = true;
  }

  function atualizarDestaques() {
    const { x, y, z } = ponto, rho = Math.hypot(x, y), sc = Math.max(0.05, Lh * 0.02);
    const F = toScene(x, y), P = F.clone().add(new THREE.Vector3(0, 0, z / RT));
    ov.marca.position.copy(P); ov.marca.scale.setScalar(sc);

    // guia vertical do ponto até o lençol (só quando z ≠ 0) e curva de nível do plano z = 0
    const fora = Math.abs(z) > 1e-6;
    const ga = ov.guia.geometry.attributes.position.array; ga.set([F.x, F.y, F.z, P.x, P.y, P.z]);
    ov.guia.geometry.attributes.position.needsUpdate = true; ov.guia.visible = fora;
    const arr = ov.nivel.geometry.attributes.position.array;
    for (let i = 0; i <= 128; i++) { const t = i / 128 * 2 * Math.PI; arr[3 * i] = rho / RT * Math.cos(t); arr[3 * i + 1] = rho / RT * Math.sin(t); arr[3 * i + 2] = F.z + 0.01; }
    ov.nivel.geometry.attributes.position.needsUpdate = true;
    ov.nivel.visible = !fora && (conceito === 'funcao' || conceito === 'gradiente');

    const grad = Fisica.gradiente(est.M, [x, y, z]), gm = Fisica.modulo(grad);
    const dir = new THREE.Vector3(grad[0], grad[1], grad[2]).normalize();
    const L = lenSeta(gm) * 3, O = P.clone().add(new THREE.Vector3(0, 0, sc * 1.2));

    ov.gradV.visible = ov.g.visible = ov.cx.visible = ov.cy.visible = ov.cz.visible = false;
    const eixos = [[ov.cx, new THREE.Vector3(1, 0, 0)], [ov.cy, new THREE.Vector3(0, 1, 0)], [ov.cz, new THREE.Vector3(0, 0, 1)]];
    if (conceito === 'parciais') {
      // as três parciais, cada uma a partir de P, na mesma escala do vetor gradiente
      eixos.forEach(([a, e], i) => posSeta(a, O, e.clone().multiplyScalar(Math.sign(grad[i])), L * Math.abs(grad[i]) / gm));
    }
    if (conceito === 'gradiente') {
      // as parciais encadeadas ponta com ponta somam o vetor gradiente
      let o = O.clone();
      eixos.forEach(([a, e], i) => { const l = L * Math.abs(grad[i]) / gm, d = e.clone().multiplyScalar(Math.sign(grad[i])); posSeta(a, o, d, l); o = o.clone().addScaledVector(d, l); });
      posSeta(ov.gradV, O, dir, L);
      posSeta(ov.g, O, dir.clone().negate(), L);
    }

    // campo ao redor do astro (polar), sobre o lençol (plano z = 0)
    const r0 = est.R * 1.3, r1 = Lh * RT * 0.85;
    campoSetas.forEach((a, idx) => {
      const k = Math.floor(idx / 12), j = idx % 12;
      const rr = r0 * Math.pow(r1 / r0, k / 3), t = j / 12 * 2 * Math.PI + (k % 2) * Math.PI / 12;
      const px = rr * Math.cos(t), py = rr * Math.sin(t), Q = toScene(px, py);
      const gg = Fisica.intensidade(est.M, rr);
      posSeta(a, Q.add(new THREE.Vector3(0, 0, sc * 0.8)), new THREE.Vector3(-Math.cos(t), -Math.sin(t), 0), lenSeta(gg) * 0.8, 0.55);
      a.visible = showCampo;
    });
    sheetMat.uniforms.cont.value = showNivel ? 1 : 0;
  }

  /* ---------- API ---------- */
  function setAstro(a, refit) {
    const tipoMudou = !corpo || est.tipo !== a.tipo;
    est = { M: a.M, R: a.R, tipo: a.tipo };
    ajustarEscala(refit); atualizarLencol();
    if (tipoMudou) montarCorpo();
    atualizarCorpo(); atualizarDestaques(); atualizarCaixa();
    if (refit) enquadrar();
  }
  const reajustarEscala = () => { ajustarEscala(true); atualizarLencol(); atualizarCorpo(); atualizarDestaques(); atualizarCaixa(); };
  function setPonto(x, y, z) { ponto = { x, y, z: z || 0 }; atualizarDestaques(); }
  function setConceito(c) { conceito = c; atualizarDestaques(); }
  function setVista(o) { if ('campo' in o) showCampo = o.campo; if ('nivel' in o) showNivel = o.nivel; atualizarDestaques(); }

  function pegar(e) {
    const r = renderer.domElement.getBoundingClientRect();
    raycaster.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), camera);
    const h = raycaster.intersectObject(sheet);
    return h.length ? { x: h[0].point.x * RT, y: h[0].point.y * RT } : null;
  }

  function init(el) {
    box = el;
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); renderer.outputEncoding = THREE.sRGBEncoding;
    box.prepend(renderer.domElement);
    scene = new THREE.Scene(); scene.background = new THREE.Color('#13213f');
    camera = new THREE.PerspectiveCamera(50, 1, 0.01, 2000); camera.up.set(0, 0, 1);
    scene.add(new THREE.AmbientLight(0x8090c0, 0.9));
    const sol = new THREE.DirectionalLight(0xffffff, 1.4); sol.position.set(-6, -8, 10); scene.add(sol);
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.dampingFactor = 0.08; controls.rotateSpeed = 0.7; controls.enablePan = false;
    raycaster = new THREE.Raycaster();

    // estrelas de fundo
    const N = 2500, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const z = Math.random() * 2 - 1, a = Math.random() * 6.283, s = Math.sqrt(1 - z * z), b = 0.35 + Math.random() * 0.65;
      pos.set([s * Math.cos(a) * 900, s * Math.sin(a) * 900, z * 900], i * 3); col.set([b, b, b], i * 3);
    }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); sg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ size: 1.5, sizeAttenuation: false, vertexColors: true, depthWrite: false })));

    criarLencol(); criarDestaques(); criarCaixa();

    // clique (sem arrastar) escolhe o ponto; passar o mouse informa
    let down = null, ultimo = 0;
    const cv = renderer.domElement;
    cv.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; });
    cv.addEventListener('pointerup', e => {
      if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) { down = null; return; }
      down = null; const p = pegar(e); if (p && cbPick) cbPick(p.x, p.y);
    });
    cv.addEventListener('pointermove', e => {
      if (e.buttons || !cbHover) return;
      const t = performance.now(); if (t - ultimo < 60) return; ultimo = t;
      cbHover(pegar(e));
    });
    cv.addEventListener('pointerleave', () => cbHover && cbHover(null));

    new ResizeObserver(() => {
      const r = box.getBoundingClientRect(); if (!r.width) return;
      renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
    }).observe(box);

    let t0 = performance.now();
    (function loop() {
      requestAnimationFrame(loop);
      const t = performance.now(), dt = Math.min(0.05, (t - t0) / 1000); t0 = t;
      for (const [o, w] of spins) o.rotation.y += w * dt;
      controls.update(); renderer.render(scene, camera);
    })();
  }

  return {
    init, setAstro, setPonto, setConceito, setVista, reajustarEscala, enquadrar,
    onPick: f => { cbPick = f; }, onHover: f => { cbHover = f; },
    get escala() { return Vs; }, get meiaLargura() { return Lh * RT; }, get niveis() { return NIVEL_PASSO * Vs; }
  };
})();
