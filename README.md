# Poços gravitacionais em 3D — Projeto de Cálculo II

Site interativo que aplica três conceitos de Cálculo II à gravitação: um estúdio 3D (WebGL) em que você escolhe astros, solta-os no espaço, muda a velocidade do tempo e a velocidade orbital, e clica em qualquer planeta para vê-lo de perto. O painel da direita mostra ao vivo a função, as derivadas parciais e o gradiente no astro selecionado.

## Como rodar

Precisa de internet (o Three.js vem de uma CDN).

```
node servidor.js
```

Depois abra http://localhost:8080 no Chrome. Também dá para abrir o `index.html` direto no navegador.

## Arquivos

| Arquivo | Conteúdo |
|---|---|
| `index.html` | O site inteiro: cena 3D, física de N corpos e as seções de Contexto, Modelagem e Conclusão |
| `laboratorio.html` | Aba *Laboratório de um astro* (versão do Junior): um astro isolado numa caixa quadriculada clara, em unidades SI |
| `css/estilo.css`, `js/*.js` | Estilo e scripts do laboratório (`fisica.js`, `dados.js`, `texturas.js`, `cena.js`, `ui.js`) |
| `servidor.js` | Servidor local simples (Node, sem dependências) na porta 8080 |
| `roteiro-seminario.md` | Roteiro do seminário de até 20 min, com tempos, demonstração e perguntas prováveis |

## O estúdio

Simulação de N corpos com dois visuais: *poço suave* (padrão, grade clara sobre fundo escuro) e *poço profundo* (o lençol colorido com o poço fundo). Painéis de vidro sobre a cena em tela cheia: catálogo à esquerda, Cálculo II ao vivo à direita (com a chave Contas) e a barra de controles embaixo. Os botões nos cantos do cabeçalho (ou as teclas [ e ]) recolhem os painéis laterais. Clique num astro para vê-lo de perto; o cartão de dados pode ser recolhido (tecla I) ou fechado.

## O laboratório de um astro

A segunda aba (`laboratorio.html`) mostra um único astro (Terra, Lua, Marte ou personalizado) dentro de uma caixa quadriculada clara. Massa e raio são editáveis, com o intervalo permitido sempre à vista (0,01 a 1.000 M⊕ e 0,1 a 20 R⊕). Clicando no lençol você escolhe um ponto e vê V, as derivadas parciais e o gradiente em unidades SI, passo a passo. O zoom é limitado para o astro não sumir da caixa.

## Os três conceitos de Cálculo II

O modelo é o potencial V(x, y, z) = −Σ mⱼ / √((x − xⱼ)² + (y − yⱼ)² + (z − zⱼ)² + ε²).

- **A · Função de várias variáveis**: V: ℝ³ → ℝ. O lençol é o gráfico de V(x, y, 0) e as linhas são curvas de nível.
- **B · Derivadas parciais**: ∂V/∂x = Σ mⱼ(x − xⱼ) / (rⱼ² + ε²)^(3/2), e o mesmo para y e z, conferidas com a diferença central. Passando o mouse no lençol, a dica mostra V, ∂V/∂x e ∂V/∂y no ponto.
- **C · Vetor gradiente**: ∇V = (∂V/∂x, ∂V/∂y, ∂V/∂z). A gravidade é g = −∇V, desenhada como setas em cada astro, e |∇V| é a sua intensidade.
