# Poços gravitacionais 3D — Projeto de Cálculo II

Aplicação interativa que mostra como uma **função de três variáveis** descreve o potencial gravitacional de um astro, como suas **derivadas parciais** medem a variação desse potencial no espaço e como o **vetor gradiente** dá o campo gravitacional.

## Objetivo

Demonstrar, com uma simulação 3D, que:

1. o potencial gravitacional é uma função de várias variáveis, V(x, y, z);
2. suas derivadas parciais descrevem como V varia ao longo de cada coordenada;
3. o gradiente ∇V reúne essas derivadas num vetor e, com o sinal trocado, é o campo gravitacional: g = −∇V.

## A simulação

Três áreas na tela:

- **01 · Configuração do astro**: Terra, Lua, Marte, ou massa e raio personalizados. Mostra massa, raio, densidade, gravidade na superfície, velocidade de escape e V na superfície.
- **02 · Simulação 3D**: o astro, o lençol do potencial com malha e curvas de nível, e as setas do campo g. Arraste para girar, use a roda para aproximar, clique no lençol para escolher o ponto P.
- **03 · Laboratório matemático**: escolha o ponto P = (x, y, z) e navegue pelas três abas (A, B, C). Cada uma mostra fórmula → valores → resultado, com uma explicação curta.

## Os três conceitos

Seja r = √(x² + y² + z²).

| Aba | Conceito | Fórmula |
|---|---|---|
| A | Função de várias variáveis | V(x, y, z) = −GM / r |
| B | Derivadas parciais | ∂V/∂x = GM·x / r³ · ∂V/∂y = GM·y / r³ · ∂V/∂z = GM·z / r³ |
| C | Vetor gradiente | ∇V = (∂V/∂x, ∂V/∂y, ∂V/∂z) = (GM/r³)·(x, y, z) · g = −∇V · \|g\| = GM / r² |

**Domínios.** O domínio *matemático* de V é ℝ³ ∖ {(0, 0, 0)}. O domínio *físico* usado na simulação é r ≥ R (fora do astro); são condições diferentes.

**O que cada aba mostra no 3D**

- **A**: o lençol é o gráfico de V no plano z = 0; as curvas douradas são curvas de nível (V constante).
- **B**: três setas saindo de P, uma por parcial (vermelha ∂V/∂x, verde ∂V/∂y, ciano ∂V/∂z).
- **C**: ∇V (dourada) e g = −∇V (azul-clara). As três parciais, ponta com ponta, formam o gradiente. As setas brancas em volta do astro mostram g em vários pontos.

## Como executar

Precisa só do Node.js. Não precisa de internet (o Three.js está em `lib/`).

```
node servidor.js
```

Abra http://localhost:8080 no Chrome. Para rodar os testes dos cálculos:

```
node tests/fisica.test.js
```

## Tecnologias

HTML, CSS e JavaScript puro; Three.js r128 (WebGL) para a cena 3D; Node.js só para o servidor local e os testes. Tudo em unidades do SI, com G = 6,6743·10⁻¹¹ N·m²/kg².

## Estrutura

```
index.html        marcação das três áreas
css/estilo.css    tema escuro
js/fisica.js      cálculos (SI): V, ∇V, g, propriedades do astro
js/dados.js       Terra, Lua, Marte e limites do astro personalizado
js/texturas.js    texturas procedurais dos astros
js/cena.js        cena 3D: astro, lençol, setas
js/ui.js          controles e laboratório matemático
tests/fisica.test.js   testes dos cálculos
lib/              Three.js e OrbitControls (offline)
servidor.js       servidor local (Node, sem dependências)
```

## Limitações do modelo

- Potencial de **massa pontual**: exato só **fora** do astro (r ≥ R). Não há suavização; sob o astro, o lençol é apenas achatado em V(R), por estética, e o interior não é modelado.
- O lençol mostra só a **seção z = 0** de V. Um ponto com z ≠ 0 é desenhado acima ou abaixo do lençol, ligado por uma linha ao ponto de baixo; as setas ∇V, g e as componentes usam as três coordenadas reais. No plano z = 0, ∂V/∂z = 0, mas a fórmula geral vale em qualquer ponto.
- A altura do lençol é linear em V (z = V/Vₛ); a escala vertical Vₛ é escolhida para o poço caber na tela (aparece na legenda). O eixo vertical é V, não uma altura física.
- O comprimento das setas do campo em volta do astro é proporcional a √|g|, só para caber na tela; os valores numéricos mostrados são os reais.
- O desenho usa o raio da Terra como unidade de comprimento, o astro é único e imóvel, e não há relatividade.
