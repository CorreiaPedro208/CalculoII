# Roteiro do seminário (máximo 20 min)

Antes: `node servidor.js` → http://localhost:8080, em tela cheia (F11), com a Terra selecionada.

## 1. Contextualização do fenômeno (0:00–3:00)
- A gravidade da Terra puxa tudo para o centro, e a força diminui com a distância.
- Em vez de falar em força, podemos falar em **energia potencial por quilograma**, V. Imagine um lençol esticado: um astro faz um **poço**, e quanto mais massa, mais fundo.
- Mostre a tela: o poço, as curvas de nível brancas e as setas azuis do campo. Troque Terra → Lua → Marte (config 01) e mexa na massa para ver o poço mudar.

## 2. A função de várias variáveis (3:00–8:00) — aba A
- V(x, y, z) = −GM / √(x²+y²+z²): três entradas (x, y, z), uma saída (um número em J/kg).
- Variáveis: x, y, z são a posição em relação ao centro; G e M são constantes; r = √(x²+y²+z²) é a distância.
- **Domínio**: matemático ℝ³ ∖ {(0,0,0)} (só falha em r = 0); físico r ≥ R (fora do astro). Mostre o quadro com os dois domínios.
- **Comportamento**: na tabela, V → 0 quando r cresce; perto do astro V é mais negativo.
- **3D e curvas de nível**: o lençol é o gráfico de V no plano z = 0. Cada curva dourada é V constante (círculos no plano, esferas no espaço). Clique no lençol para escolher P.

## 3. Derivadas parciais (8:00–12:00) — aba B
- Pergunta: se eu mexer **só no x** (y e z fixos), quanto V muda? É ∂V/∂x.
- Regra da cadeia: V = −GM(x²+y²+z²)^(−1/2) ⇒ ∂V/∂x = GM·x/r³; do mesmo modo para y e z.
- Mostre os três valores no ponto P e a lista "V aumenta / diminui se x crescer". No 3D, as setas coral, verde e branca são as três parciais.
- Mude o **z**: com z = 0 a parcial em z vale 0 (só neste plano); com z ≠ 0 ela passa a ter valor. A fórmula geral não muda.

## 4. Vetor gradiente e o campo gravitacional (12:00–16:00) — aba C
- O gradiente junta as três parciais num vetor: ∇V = (GM/r³)·(x, y, z).
- No 3D, as setas coloridas ponta com ponta somam o gradiente (seta dourada).
- ∇V é um número positivo vezes o vetor posição, então aponta para **fora**: é para onde V mais cresce.
- **g = −∇V**: o sinal de menos inverte, e g aponta para o **centro**. Mostre "ângulo entre g e a direção ao centro = 0°".
- Intensidade: |g| = GM/r², que cai com o quadrado da distância. Dobrar a distância → |g| ÷ 4.

## 5. Demonstração prática (16:00–19:00)
- Clique em pontos diferentes do lençol (perto e longe do astro): as setas, os valores e |g| se atualizam.
- Mude a massa: V e |g| mudam proporcionalmente, mas as setas continuam apontando para o centro.
- Compare Terra e Lua na superfície: g = 9,82 m/s² e 1,62 m/s².

## 6. Conclusão e limitações (19:00–20:00)
- Uma função de 3 variáveis (V) → suas parciais → o gradiente → o campo g = −∇V.
- Limitações: massa pontual, vale só fora do astro (r ≥ R); o lençol mostra só a seção z = 0 e sua altura é V numa escala escolhida para caber na tela.

## Perguntas prováveis
- **Por que V é negativo?** Convenção: V = 0 no infinito; perto do astro a energia é menor.
- **Por que g = −∇V e não +∇V?** O gradiente aponta para onde V cresce (para fora); a gravidade puxa para onde V diminui (para dentro).
- **E dentro do astro?** O modelo de massa pontual não vale; só usamos r ≥ R.
- **O desenho está em escala?** A altura é linear em V, com a escala indicada na legenda; as setas em volta do astro têm comprimento ∝ √|g|, e os números mostrados são os reais.
- **Por que ∂V/∂z = 0 em z = 0?** Porque ∂V/∂z = GM·z/r³ e z = 0; a fórmula geral continua valendo em qualquer ponto.
