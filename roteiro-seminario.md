# Roteiro do seminário: Poços gravitacionais em 3D (15 a 20 min)

Site: `node servidor.js` e abrir http://localhost:8080 no Chrome (ou abrir `index.html` direto). **Precisa de internet**: a cena 3D carrega o Three.js (WebGL) de uma CDN.
Antes de começar, deixe o site aberto em tela cheia no cenário **Sistema Solar** com a **Terra** selecionada.

Controles da cena: **clicar num astro** (ou no nome dele na barra de baixo) aproxima a câmera e abre o cartão com dados reais e da simulação · Esc ou "Visão geral" volta · arrastar o fundo gira · botão direito move · roda aproxima · arrastar um astro o reposiciona (Alt+arrastar muda a altura) · barra de espaço pausa.
Controle **Tempo**: de 200 dias/s para trás até 200 dias/s para frente (1 ano = uma volta da Terra simulada). No cartão do astro, **Velocidade orbital** muda a velocidade em múltiplos da velocidade circular √(M/r).

### Momentos de impacto visual para a demonstração
1. Clicar na **Terra**: a câmera voa até ela (continentes com relevo, nuvens girando, atmosfera azul, Lua ao lado) e o cartão mostra dados reais e a órbita calculada (a, e, período).
2. No cartão, arrastar **Velocidade orbital** de 1,00 para 1,30: a elipse desenhada se estica na hora (e sobe); acima de 1,41 a órbita some porque o astro escapa.
3. Clicar em **Saturno** (anéis) e no **Sol** (superfície animada); colocar o **Tempo** ao contrário e ver os planetas voltarem.
4. **Visão geral** e mostrar o lençol: cada astro afunda no próprio poço; as linhas douradas são curvas de nível.
5. Painéis à direita e cartões: cada resultado aparece como **fórmula ⟶ resultado**, com a conta substituída embaixo. Leia um em voz alta (ex.: |∇V| = √(V_x² + V_y² + V_z²) ⟶ valor).
6. Aba **Deformação do plano por astro**: escolha Terra, depois Júpiter, depois Sol e **Anã branca** (quase a mesma massa do Sol, volume muito menor: o poço vira uma agulha). Mexa em Massa e Raio. Mostre no gráfico Φ(r) a parábola dentro e a hipérbole fora, e as linhas *Continuidade* e *Derivável em r = R* (limites e derivadas laterais).
7. Arrastar **Júpiter** para perto da Terra e soltar: as órbitas se bagunçam ao vivo.
8. Catálogo → **Buraco negro**, clicar perto dos planetas: o disco de acreção gira e engole o que chega perto.

---

## 1. Contextualização (≈ 3 min)

**Na tela:** a cena 3D rodando e depois a seção *Contexto*.

- O problema: dados vários corpos com massa, como o computador calcula para onde cada um é puxado, que caminho faz e onde algo pode ficar parado?
- O potencial gravitacional V(x, y, z) é uma função de três variáveis, e a força é −∇V.
- Por que isso importa em computação:
  - **Motores 3D e jogos**: física de partículas e simuladores de N corpos calculam −∇V e integram a trajetória a cada quadro.
  - **Engenharia espacial**: pontos de Lagrange (o James Webb fica perto do L2 Sol–Terra; os asteroides troianos ficam em L4 e L5 de Júpiter).
  - **IA / ciência de dados**: treinar uma rede neural é descer o gradiente, como um corpo caindo num poço. Selas e a Hessiana também aparecem na otimização.

## 2. Modelagem matemática (≈ 6 min)

**Na tela:** seção *Modelagem*, com um cartão por tópico do PDF.

V(x, y, z) = − Σ mⱼ / √((x − xⱼ)² + (y − yⱼ)² + (z − zⱼ)² + ε²)

| Tópico do PDF | Onde aparece no estúdio 3D |
|---|---|
| Funções de várias variáveis | V de 3 variáveis; domínio ℝ³ sem os corpos; imagem (−∞, 0); malha = gráfico da fatia z = 0; linhas douradas = curvas de nível |
| Limites e continuidade | V → −∞ perto de um corpo (colisão/fusão), V → 0 longe; ε evita divisão por zero (seção Limites) |
| Derivadas parciais e de ordem superior | Gradiente 3D e Hessiana 3×3 (tensor de maré); traço ≈ 0 = equação de Laplace |
| Diferenciabilidade e plano tangente | Tabela erro/\|Δr\| → 0; plano coral tangente à malha ao passar o mouse |
| Regra da cadeia | dV/dt = ∇_P V·v + Σ ∇_Pⱼ V·vⱼ (todos os corpos se movem), comparado com a derivada numérica; e h_x = h′(V)·V_x na malha |
| Gradiente e derivada direcional | Setas coral −∇V em cada corpo; D_û V ao longo da velocidade; botão Campo 3D |
| Máximos e mínimos | Pontos de Lagrange L1–L5 por Newton + teste da 2ª derivada (selas e máximos) |
| Multiplicadores de Lagrange | Marés: extremos de V na superfície do planeta, ∇V = λ∇g, Newton 4×4 |
| Integrais | Integral de linha W = ∫ F · dr somada ao vivo e comparada com ΔK; integral tripla da massa em coordenadas esféricas; integral imprópria do trabalho de escape (dá v_esc); energia de ligação U = −3GM²/(5R); Verlet conserva E = K + U |
| Limites, derivadas e integral (aba Deformação) | Φ(r) por partes: lim r→R⁻ = lim r→R⁺ (contínua), Φ′(R⁻) = Φ′(R⁺) = g (derivável), lim r→0 Φ = −3GM/2R, volume V = ∫₀ᴿ 4πr² dr |
| Extra: órbitas | Elipse osculadora r(θ) = p/(1 + e·cos θ), a = −μ/(2ε), período T = 2π√(a³/μ) (cartão do astro) |

## 3. Demonstração prática (≈ 6 min)

**Na tela:** seção *Estúdio 3D*.

1. **Girar e dar zoom** na cena: mostrar a malha deformada (o poço), as curvas de nível e as trilhas inclinadas fora do plano.
2. **Gradiente**: setas coral em cada corpo apontam para onde a gravidade puxa (−∇V). Ligar *Campo 3D* para ver o campo no espaço.
3. **Plano tangente**: passar o mouse sobre a malha; o plano coral acompanha e mostra h_x, h_y.
4. **Corpo selecionado (Terra)**: ler V, ∇V, D_û V e o status *ligado/escapa*. Na Hessiana, mostrar o traço ≈ 0 (Laplace) e os autovalores (esticamento de maré).
5. **Regra da cadeia**: no cartão, a soma das duas parcelas bate com a derivada numérica.
6. **Marés (Lagrange)**: no cartão, os dois pontos de maré ficam na linha que liga a Terra ao Sol, com ∇V paralelo a ∇g.
7. **Adicionar objetos**: escolher *Buraco negro* no catálogo e clicar na cena. Depois escolher *Planeta rochoso*, colocar *Inclinação* em 40° e soltar: a órbita sai do plano. Arrastar ao soltar define a velocidade à mão.
8. **Integral de linha**: no painel da direita, a seção *Integral de linha* soma F · Δr ao longo do caminho da Terra; o total bate com ΔK (teorema trabalho-energia). Na aba Deformação, mostrar a massa pela integral tripla e a integral imprópria do escape dando 11,19 km/s.
9. **Colisões**: o registro do cartão *Sistema* mostra fusões, e a variação de energia continua pequena.
10. **Cenário Troianos**: os asteroides ficam presos perto de L4 e L5 (máximos), enquanto as sondas em L1 (sela) escapam.
11. **Cenário Três corpos em oito**: uma solução periódica famosa do problema de três corpos.

## 4. Conclusão e desdobramentos (≈ 2 min)

**Na tela:** seção *Conclusão*.

- **Aprendizados**: uma única função conecta todos os tópicos; o gradiente liga a matemática à física; a simulação confirma Laplace, a regra da cadeia e a conservação de energia.
- **Limitações**: escalas ilustrativas, passo de tempo fixo, custo O(n²), a malha mostra só a fatia z = 0.
- **Próximos passos**: passo adaptativo e Barnes–Hut, superfícies de nível 3D (marching cubes), manobras com mínimo de combustível, comparação com a descida do gradiente com momento.

---

### Divisão sugerida para a equipe
- Pessoa 1: Contextualização
- Pessoa 2: Modelagem (funções, limites, derivadas, plano tangente)
- Pessoa 3: Modelagem (cadeia, gradiente, máx/mín, Lagrange)
- Pessoa 4: Demonstração + Conclusão

### Perguntas que o professor pode fazer
- *Por que V não tem máximo nem mínimo no espaço vazio?* Porque V_xx + V_yy + V_zz = 0 (Laplace): as três derivadas segundas não podem ter todas o mesmo sinal. Por isso, para achar pontos de equilíbrio, usamos o referencial girante.
- *Por que a regra da cadeia tem duas parcelas?* Porque o potencial sentido por um corpo depende da posição dele e da de todos os outros, e todos mudam com o tempo.
- *Por que o lençol da aba Deformação usa escala logarítmica?* Porque o poço da Anã branca é milhões de vezes mais fundo que o da Lua; o ln comprime a régua. Os valores nas fórmulas são os reais, sem escala.
- *Como uma integral até o infinito dá um número finito?* Porque ∫ de R a b de GM/r² dr = GM/R − GM/b, e o limite quando b → ∞ é GM/R: a integral imprópria converge.
- *Por que usar ε?* Para trocar o limite infinito por um valor finito e o computador não dividir por zero.
- *Pontos de Lagrange e multiplicadores de Lagrange são a mesma coisa?* Não, só têm o mesmo nome por causa do matemático. Os pontos são pontos críticos de Φ; os multiplicadores resolvem otimização com restrição (as marés).
- *O 3D usa alguma biblioteca?* Só o Three.js para desenhar em WebGL. As texturas dos planetas são geradas por ruído procedural (sem fotos), a superfície do Sol, os anéis e o disco do buraco negro são shaders GLSL, e as linhas do lençol usam derivadas de tela (`fwidth`), que também são Cálculo. Toda a física e o Cálculo II são nossos, em JavaScript.
