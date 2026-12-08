# Roteiro do seminário: Poços gravitacionais em 3D (até 20 min)

Site: `node servidor.js` e abrir http://localhost:8080 no Chrome (ou abrir `index.html` direto). **Precisa de internet**: a cena 3D carrega o Three.js de uma CDN.
Antes de começar, deixe o site aberto em tela cheia no cenário **Sistema Solar** com a **Terra** selecionada.

Controles da cena: **clicar num astro** (ou no nome dele na barra de baixo) aproxima a câmera · Esc ou "Visão geral" volta · arrastar o fundo gira · roda aproxima · arrastar um astro o reposiciona · barra de espaço pausa · **[** e **]** recolhem os painéis laterais.
**Tempo**: de 200 dias/s para trás até 200 dias/s para frente. No cartão do astro, **Velocidade orbital** muda a velocidade em múltiplos da velocidade circular.

O trabalho usa três conceitos de Cálculo II, um para cada seção do painel da direita:

| Conceito | Fórmula | Onde aparece |
|---|---|---|
| A · Função de várias variáveis | V(x, y, z) = −Σ mⱼ / √((x − xⱼ)² + (y − yⱼ)² + (z − zⱼ)² + ε²) | Lençol (gráfico de V em z = 0), curvas de nível, seção A |
| B · Derivadas parciais | ∂V/∂x = Σ mⱼ(x − xⱼ) / (rⱼ² + ε²)^(3/2), e o mesmo para y e z | Seção B (com conferência numérica), ponto sob o mouse no lençol |
| C · Vetor gradiente | ∇V = (∂V/∂x, ∂V/∂y, ∂V/∂z), g = −∇V, \|g\| = \|∇V\| | Setas Forças −∇V, seção C |

---

## 1. Contextualização (0:00–3:00)

**Na tela:** a cena rodando, depois a seção *Contexto*.

- O problema: com vários astros, como o computador sabe para onde cada um é puxado e com que força?
- O potencial gravitacional responde isso com uma única função de três variáveis.
- Onde isso aparece em computação: motores 3D e jogos (força = −∇V a cada quadro), rotas de sondas e treino de redes neurais (descer o gradiente).

## 2. A · Função de várias variáveis (3:00–7:00)

**Na tela:** seção *Modelagem*, cartão A, e depois a cena.

- V recebe (x, y, z) e devolve um número: f: ℝ³ → ℝ. Domínio: o espaço sem as posições dos astros (o ε evita dividir por zero). Valores sempre negativos; V → 0 longe de tudo.
- Na cena: o lençol é o gráfico de V no plano z = 0. Cada astro afunda no próprio poço. As linhas são **curvas de nível** (V constante).
- No painel, seção A: ler V no ponto da Terra e mostrar a conta substituída (ligar a chave **Contas**).

## 3. B · Derivadas parciais (7:00–11:00)

**Na tela:** cartão B e a seção B do painel.

- ∂V/∂x: quanto V muda quando só x varia (y e z fixos). Cada astro contribui com mⱼ(x − xⱼ)/rⱼ³.
- Mostrar os três valores para a Terra e o sinal de cada um ("V aumenta / diminui se x crescer").
- A linha **Conferência numérica** calcula [V(x + h) − V(x − h)] / 2h e bate com o valor analítico.
- Passar o mouse no lençol: a dica mostra V, ∂V/∂x e ∂V/∂y em qualquer ponto.

## 4. C · Vetor gradiente (11:00–15:00)

**Na tela:** cartão C, seção C do painel e as setas na cena.

- O gradiente junta as parciais num vetor e aponta para onde V mais cresce.
- A gravidade é g = −∇V; |∇V| é a intensidade. A seção C mostra que −∇V aponta quase direto para o Sol (ângulo de poucos graus; os outros planetas desviam um pouco).
- As setas **Forças −∇V** em cada astro e a seta sob o mouse mostram essa direção.

## 5. Demonstração prática (15:00–18:30)

1. Clicar na **Terra**: a câmera voa até ela; o cartão mostra dados reais e A, B e C no centro do astro.
2. No cartão, arrastar **Velocidade orbital** de 1,00 para 1,30: a órbita se estica; acima de 1,41 o astro escapa.
3. Pôr o **Tempo** ao contrário e ver os planetas voltarem.
4. Arrastar **Júpiter** para perto da Terra: o gradiente na Terra muda na hora (seções B e C) e as órbitas se bagunçam.
5. Catálogo → **Buraco negro**, clicar na cena: o poço fica muito mais fundo e as setas apontam para ele.
6. Trocar o visual para **Poço profundo** para mostrar a profundidade real do poço.
7. Abrir a aba **Laboratório de um astro**: com a Terra isolada, clicar num ponto do lençol e mostrar V, ∂V/∂x, ∂V/∂y, ∂V/∂z e g = −∇V em unidades SI; mudar a massa e ver o poço afundar.

## 6. Conclusão (18:30–20:00)

**Na tela:** seção *Conclusão*.

- Uma função de três variáveis descreve a gravidade de todos os astros.
- As parciais medem a variação em cada eixo; o gradiente as junta, e −∇V é a gravidade que move tudo.
- Limitações: G = 1, escalas fora de proporção, passo de tempo fixo, lençol só em z = 0.

---

### Divisão sugerida para a equipe
- Pessoa 1: Contextualização
- Pessoa 2: A · Função de várias variáveis
- Pessoa 3: B · Derivadas parciais e C · Vetor gradiente
- Pessoa 4: Demonstração + Conclusão

### Perguntas que o professor pode fazer
- *Por que V é negativo?* Porque o zero fica no infinito; perto de um astro a energia é menor, então V < 0.
- *Por que ∂V/∂z é quase zero?* Porque os planetas ficam quase no mesmo plano (z ≈ 0); fora dele a fórmula geral dá ∂V/∂z ≠ 0.
- *Por que g = −∇V e não +∇V?* ∇V aponta para onde V cresce, ou seja, para longe do astro. A gravidade puxa para dentro, então tem o sinal trocado.
- *Por que usar ε?* Para a fórmula nunca dividir por zero quando dois astros se encostam.
- *O 3D usa alguma biblioteca?* Só o Three.js para desenhar em WebGL. A física e os cálculos são nossos, em JavaScript.
