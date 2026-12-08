# Roteiro do seminário: Poços gravitacionais em 3D

**Duração:** 18 min de apresentação + até 2 min de perguntas (a orientação pede de 15 a no máximo 20 min).
**Estrutura obrigatória da orientação:** Contextualização · Modelagem matemática · Demonstração prática · Conclusão e desdobramentos. Cada parte abaixo corresponde a um bloco de slides.

**Preparação (antes de começar)**
- Slides abertos em tela cheia (modo Apresentar). As falas de cada slide também estão nas notas do apresentador.
- Site aberto em outra aba: `node servidor.js` e http://localhost:8080 no Chrome. **Precisa de internet**: o Three.js e as fontes vêm de CDN.
- No site: cenário **Sistema Solar**, painel da direita no **passo 1 · Função**. O tutorial de 3 telas aparece só na primeira visita; o botão **?** do cabeçalho reabre.
- Plano B: um vídeo curto gravado da demonstração, caso a internet ou o projetor falhem.

| Tempo | Slide | Parte da orientação | Quem |
|---|---|---|---|
| 0:00–0:45 | 1 Capa · 2 Roteiro | Abertura | Pessoa 1 |
| 0:45–3:30 | 3 O problema · 4 Relevância | **Contextualização** | Pessoa 1 |
| 3:30–10:30 | 5 Modelo · 6 A · 7 B · 8 C · 9 Do Cálculo ao código | **Modelagem matemática** | Pessoas 2 e 3 |
| 10:30–15:30 | 10 Sistema em 3D · 11 Laboratório de um astro | **Demonstração prática** | Pessoa 4 |
| 15:30–18:00 | 12 Aprendizados · 13 Limitações e próximos passos | **Conclusão e desdobramentos** | Pessoa 4 |
| 18:00–20:00 | 14 Perguntas | Perguntas | Todos |

---

## Abertura (0:00–0:45)

**Slide 1 · Capa.** Apresentar a equipe e o tema. É um site interativo em 3D, e nele a gravidade de vários astros é calculada com três conceitos de Cálculo II.

**Slide 2 · Roteiro.** Mostrar que a apresentação segue os quatro itens pedidos pelo professor, com o tempo de cada um.

## 1. Contextualização (0:45–3:30)

**Slide 3 · Para onde cada astro é puxado?**
- O problema: com vários astros, cada um puxa todos os outros. A cada quadro, o programa precisa saber a direção e a força desse puxão.
- A resposta é uma única função de três variáveis, o potencial V(x, y, z). Derivando V, temos a gravidade em qualquer ponto.
- A ferramenta é um site em WebGL com física de N corpos, em que tudo é interativo.

**Slide 4 · Por que isso importa na computação**
- **Jogos e computação gráfica:** a força F = −m∇V é calculada em cada corpo a cada quadro.
- **Engenharia espacial:** a rota de uma sonda usa o potencial e o gradiente ao longo do caminho.
- **IA:** treinar uma rede neural é descer o gradiente de uma função de perda.
- Fechar com a ideia que liga os três exemplos: avaliar uma função de várias variáveis e seguir o seu gradiente.

## 2. Modelagem matemática (3:30–10:30)

**Slide 5 · Um modelo, três tópicos (3:30–4:30)**
- V(x, y, z) = −Σ mⱼ / √((x − xⱼ)² + (y − yⱼ)² + (z − zⱼ)² + ε²).
- Cada astro contribui com −m/distância e o potencial total é a soma. O ε só existe para nunca dividir por zero.
- Os tópicos do conteúdo da disciplina que usamos são três: funções de várias variáveis, derivadas parciais (com a regra da cadeia) e vetor gradiente.

**Slide 6 · A · Função de várias variáveis (4:30–6:30)**
- V: ℝ³ → ℝ. Recebe três números e devolve um.
- **Domínio:** todo o ℝ³ por causa do ε; sem ele, seria o espaço sem as posições dos astros.
- **Imagem:** valores negativos, V < 0, com V → 0 longe de tudo.
- **Gráfico:** o lençol da cena é z = V(x, y, 0). As linhas sobre ele são as **curvas de nível**, onde V é constante.
- **No código:** `hAt(x, y)` calcula a altura de cada vértice a partir de `potAt`. A escala logarítmica só serve para o poço caber na tela. As curvas de nível saem de `fwidth` no shader, uma derivada de tela calculada na placa de vídeo.

**Slide 7 · B · Derivadas parciais (6:30–8:30)**
- ∂V/∂x mede quanto V muda quando só x varia.
- A regra da cadeia aplicada a −m·(r² + ε²)^(−1/2) dá mⱼ(x − xⱼ)/(r² + ε²)^(3/2). O mesmo vale para y e z.
- **No código:** a função `ext(P)` soma esse termo de cada astro (`g[a] += o.m * d[a] / r3`).
- **No site:** o passo 2 do painel mostra a fórmula, a conta com os números do astro principal substituídos e o resultado; na cena, ∂V/∂x e ∂V/∂y viram setas nos eixos x e y.
- **Sinal:** se ∂V/∂x < 0, V diminui quando x cresce.

**Slide 8 · C · Vetor gradiente (8:30–10:00)**
- ∇V = (∂V/∂x, ∂V/∂y, ∂V/∂z) aponta para onde V mais cresce, ou seja, para longe do astro.
- A gravidade é o oposto: g = −∇V, e |∇V| é a intensidade.
- **No código:** `accAll()` usa (posição do outro − minha posição), que já é −∇V. Depois `step(dt)` aplica o método de Verlet a cada quadro.
- No passo 3 do painel, a seta amarela (∇V) é a soma das setas das parciais, e a seta azul (−∇V) aponta para o Sol.

**Slide 9 · Do Cálculo ao código (10:00–10:30)**
- A cada quadro: avaliar V (A), derivar (B), montar −∇V (C) e andar no tempo com Verlet.
- O Three.js só desenha. A física e o cálculo foram escritos pela equipe, em JavaScript.

## 3. Demonstração prática (10:30–15:30)

Trocar para a aba do site.

**Slide 10 · Sistema em 3D (10:30–14:00)**
1. Clicar num ponto do lençol entre a Terra e Júpiter: aparece o ponto **P**. Clicar em **Ver de perto**.
2. **Passo 1 · Função:** ler a frase e a conta, V(P) = −m/r do Sol mais o resto. Mostrar que o Sol responde por quase todo o valor.
3. **Passo 2 · Parciais:** mostrar as setas de ∂V/∂x e ∂V/∂y na cena, com o valor escrito. Explicar o sinal (positiva: o lençol sobe naquele sentido) e por que ∂V/∂z ≈ 0.
4. **Passo 3 · Gradiente:** as duas setas se juntam na seta amarela ∇V, morro acima; a seta azul −∇V aponta para o Sol.
5. Clicar mais perto do Sol: as setas e |∇V| crescem. Depois, no painel da esquerda, aumentar a **Massa** da Terra ou arrastar **Júpiter** para perto de P e ver os números mudarem na hora.
6. Se sobrar tempo: cenário **Buraco negro** e repetir o passo 3.

**Slide 11 · Laboratório de um astro (14:00–15:30)**
1. Clicar na aba **Laboratório de um astro** no cabeçalho.
2. Com a Terra, clicar num ponto do lençol. O painel mostra V, as três parciais e g = −∇V em unidades SI, com a conta substituída passo a passo.
3. Aumentar a massa dentro do intervalo permitido, que aparece embaixo do campo: o poço afunda e |g| aumenta.
4. Comentar que essa aba usa G real (SI) em vez de G = 1.

## 4. Conclusão e desdobramentos (15:30–18:00)

**Slide 12 · O que aprendemos (15:30–16:30)**
- Uma única função V(x, y, z) descreve a gravidade de todos os astros ao mesmo tempo.
- As derivadas parciais medem a variação em cada eixo. O gradiente as junta, e −∇V é a gravidade que move tudo.
- Mostrar a conta com os números substituídos, ligada a setas na cena, deixa claro onde cada conceito é aplicado.

**Slide 13 · Limitações e próximos passos (16:30–18:00)**
- **Limitações:**
  - no Sistema em 3D usamos G = 1, distâncias comprimidas e tamanhos fora de escala;
  - o passo de tempo é fixo, então encontros muito próximos perdem precisão;
  - o lençol mostra só a fatia z = 0.
- **Melhorias futuras:**
  - superfícies equipotenciais em 3D;
  - a derivada direcional ao longo da trajetória de uma sonda;
  - comparar a queda no poço com a descida do gradiente usada em IA.

## Perguntas (18:00–20:00)

**Slide 14 · Perguntas?** Respostas para as perguntas mais prováveis:
- *Por que V é negativo?* O zero fica no infinito; perto de um astro a energia é menor, então V < 0.
- *Por que ∂V/∂z é quase zero?* Os planetas ficam quase no plano z = 0. Fora dele, a fórmula geral dá ∂V/∂z ≠ 0.
- *Por que g = −∇V e não +∇V?* ∇V aponta para longe do astro e a gravidade puxa para dentro, então o sinal é trocado.
- *Por que usar ε?* Para a fórmula nunca dividir por zero quando dois astros se encostam.
- *Onde entra a regra da cadeia?* Ao derivar −m·(r² + ε²)^(−1/2): a derivada de fora multiplicada pela derivada de r² em relação a x, que é 2(x − xⱼ).
- *O 3D usa alguma biblioteca?* Só o Three.js, para desenhar em WebGL. A física e os cálculos são nossos, em JavaScript.

---

### Checklist da orientação
- [x] Duração de 15 a 20 min (18 min + perguntas)
- [x] Contextualização: o problema e a relevância na computação (slides 3–4)
- [x] Modelagem matemática: os tópicos, como foram formulados e como viraram código (slides 5–9)
- [x] Demonstração prática ao vivo (slides 10–11)
- [x] Conclusão e desdobramentos: aprendizados, limitações e melhorias (slides 12–13)
