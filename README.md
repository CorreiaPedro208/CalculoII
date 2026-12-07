# Poços gravitacionais em 3D — Projeto de Cálculo II

Site interativo que aplica os tópicos de Cálculo II à gravitação: um estúdio 3D (WebGL) em que você escolhe astros, solta-os no espaço, muda a velocidade do tempo e a velocidade orbital, e clica em qualquer planeta para vê-lo de perto. Os painéis calculam ao vivo o Cálculo do astro selecionado.

## Como rodar

Precisa de internet (o Three.js vem de uma CDN).

```
node servidor.js
```

Depois abra http://localhost:8080 no Chrome. Também dá para abrir o `index.html` direto no navegador.

## Arquivos

| Arquivo | Conteúdo |
|---|---|
| `index.html` | O site inteiro: cena 3D, física de N corpos e as seções de Contexto, Modelagem, Limites e Conclusão |
| `servidor.js` | Servidor local simples (Node, sem dependências) na porta 8080 |
| `roteiro-seminario.md` | Roteiro do seminário de 15 a 20 min, com tempos, demonstração e perguntas prováveis |

## Abas do estúdio

- **Sistema em 3D**: simulação de N corpos, com dois visuais: *poço suave* (padrão, grade clara sobre fundo escuro) e *poço profundo* (o lençol colorido com o poço fundo). A interface usa painéis de vidro sobre a cena em tela cheia: catálogo à esquerda, Cálculo II ao vivo à direita (com a chave Contas) e a barra de controles embaixo. Os botões nos cantos do cabeçalho (ou as teclas [ e ]) recolhem os painéis laterais para a cena ocupar a tela toda. Clique num astro para vê-lo de perto; o cartão de dados pode ser recolhido (tecla I) ou fechado. O zoom é limitado ao tamanho do sistema.
- **Deformação do plano por astro**: um astro por vez sobre o lençol do potencial. Você escolhe massa e raio (volume), e vê ao lado densidade, gravidade, escape, potencial, continuidade e derivabilidade em r = R, sempre como fórmula ⟶ resultado.

## Tópicos de Cálculo II no site

O modelo é o potencial V(x, y, z) = −Σ mⱼ / √(r² + ε²).

- **Funções de várias variáveis**: V em ℝ³, o lençol mostra o gráfico de V(x, y, 0) e as curvas de nível.
- **Limites e continuidade**: V → −∞ perto de um corpo, V → 0 longe, e o papel de ε.
- **Derivadas parciais e de ordem superior**: gradiente e Hessiana 3×3 (tensor de maré), com traço ≈ 0 (equação de Laplace).
- **Diferenciabilidade e plano tangente**: a aproximação linear e o plano tangente ao lençol sob o mouse.
- **Regra da cadeia**: dV/dt = ∇V·v + Σ ∇ⱼV·vⱼ, comparada com a derivada numérica.
- **Gradiente e derivada direcional**: as setas −∇V e D_û V ao longo da velocidade.
- **Máximos e mínimos**: os pontos de Lagrange L1–L5, achados por Newton e classificados pelo teste da 2ª derivada.
- **Multiplicadores de Lagrange**: os pontos de maré na superfície do planeta, onde ∇V = λ∇g.
- **Integrais**: integral de linha do trabalho W = ∫ F · dr ao vivo (comparada com ΔK), integral tripla da massa em coordenadas esféricas, integral imprópria do trabalho de escape e energia de ligação U = −3GM²/(5R), todas por Simpson ou trapézio e conferidas com a fórmula fechada.
- **Extras**:
  - integração de Verlet e conservação de energia;
  - a órbita kepleriana osculadora, r(θ) = p/(1 + e·cos θ).
