# Poços gravitacionais em 3D — Projeto de Cálculo II

Site interativo que aplica três conceitos de Cálculo II à gravitação. Num Sistema Solar em 3D (WebGL), você clica em qualquer ponto do lençol do potencial e o painel da direita faz a conta nesse ponto em 3 passos (função, derivadas parciais e gradiente), desenhando cada resultado como seta na cena.

## Como rodar

Precisa de internet (o Three.js vem de uma CDN).

```
node servidor.js
```

Depois abra http://localhost:8080 no Chrome. Também dá para abrir o `index.html` direto no navegador.

## Arquivos

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Aba *Sistema em 3D*: cena 3D, física de N corpos, a conta em 3 passos e as seções de Contexto, Modelagem e Conclusão |
| `laboratorio.html` | Aba *Laboratório de um astro* (versão do Junior): um astro isolado numa caixa quadriculada clara, em unidades SI |
| `css/estilo.css`, `js/*.js` | Estilo e scripts do laboratório (`fisica.js`, `dados.js`, `texturas.js`, `cena.js`, `ui.js`) |
| `servidor.js` | Servidor local simples (Node, sem dependências) na porta 8080 |
| `roteiro-seminario.md` | Roteiro do seminário de até 20 min, com tempos, demonstração e perguntas prováveis |

## O estúdio

Simulação de N corpos com dois cenários (Sistema Solar e Buraco negro). Na primeira visita, um tutorial de 3 telas explica o uso; o botão **?** do cabeçalho o reabre.

- **Direita, Cálculo II passo a passo:** clique no lençol para escolher o ponto P. *1 · Função* mostra V(P) com os números substituídos; *2 · Parciais* mostra ∂V/∂x, ∂V/∂y e ∂V/∂z e desenha as duas primeiras como setas; *3 · Gradiente* junta as setas em ∇V (amarela) e mostra a gravidade −∇V (azul) apontando para o Sol.
- **Esquerda, Astros:** escolher um astro, aproximar a câmera, mudar a massa ou adicionar um de 5 tipos. Astros também podem ser arrastados na cena.
- **Embaixo:** pausar, recomeçar, centralizar, velocidade do tempo e o que mostrar (lençol, curvas de nível, setas −∇V nos astros).

Os botões nos cantos do cabeçalho (ou as teclas [ e ]) recolhem os painéis laterais. Clique num astro para vê-lo de perto.

## O laboratório de um astro

A segunda aba (`laboratorio.html`) mostra um único astro (Terra, Lua, Marte ou personalizado) dentro de uma caixa quadriculada clara. Massa e raio são editáveis, com o intervalo permitido sempre à vista (0,01 a 1.000 M⊕ e 0,1 a 20 R⊕). Clicando no lençol você escolhe um ponto e vê V, as derivadas parciais e o gradiente em unidades SI, passo a passo. O zoom é limitado para o astro não sumir da caixa.

## Os três conceitos de Cálculo II

O modelo é o potencial V(x, y, z) = −Σ mⱼ / √((x − xⱼ)² + (y − yⱼ)² + (z − zⱼ)² + ε²).

- **A · Função de várias variáveis**: V: ℝ³ → ℝ. O lençol é o gráfico de V(x, y, 0) e as linhas são curvas de nível.
- **B · Derivadas parciais**: ∂V/∂x = Σ mⱼ(x − xⱼ) / (rⱼ² + ε²)^(3/2), e o mesmo para y e z, desenhadas como setas no ponto escolhido.
- **C · Vetor gradiente**: ∇V = (∂V/∂x, ∂V/∂y, ∂V/∂z). A gravidade é g = −∇V, desenhada como setas em cada astro, e |∇V| é a sua intensidade.
