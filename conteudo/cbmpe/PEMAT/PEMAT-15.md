# PEMAT-15 — Funções do 1º e do 2º grau

## Resumo

**1º grau:** \(f(x) = ax + b\). O gráfico é uma **reta**.
- \(a\): taxa de variação. \(a > 0\) sobe; \(a < 0\) desce.
- \(b\): onde corta o eixo \(y\). Raiz: \(x = -\tfrac{b}{a}\).

**2º grau:** \(f(x) = ax^2 + bx + c\). O gráfico é uma **parábola**.
| | \(a > 0\) | \(a < 0\) |
|---|---|---|
| abertura | para **cima** | para **baixo** |
| vértice | **mínimo** | **máximo** |

\[ \Delta = b^2 - 4ac \qquad x = \frac{-b \pm \sqrt\Delta}{2a} \qquad x_v = -\frac{b}{2a} \qquad y_v = -\frac{\Delta}{4a} \]
- \(\Delta > 0\): duas raízes. \(\Delta = 0\): uma (dupla). \(\Delta < 0\): nenhuma real.
- **\(x_v\) diz quando; \(y_v\) diz quanto.**
- O \(x_v\) é a **média das raízes**.

## Teoria

### 1. O que é uma função
Cada \(x\) do **domínio** tem **um único** \(y\). No gráfico, nenhuma reta vertical corta a curva mais de uma vez.
- **Domínio:** valores que \(x\) pode ter. **Imagem:** valores que \(y\) de fato assume.
- \(f(3)\) é o valor de \(y\) quando \(x = 3\).

### 2. Função do 1º grau
**Situação típica:** valor fixo mais valor por unidade.
> Um guincho cobra R$ 80 fixos mais R$ 5 por km: \(C(x) = 5x + 80\).

- Para 20 km: \(5 \cdot 20 + 80 = 180\).
- Pagou R$ 230: \(5x = 150\), e \(x = 30\) km.

Com \(b = 0\), a função é **linear**, e as grandezas são **diretamente proporcionais**.

### 3. Achar a função por dois pontos
\[ a = \frac{y_2 - y_1}{x_2 - x_1} \]
**Exemplo:** passa por (2, 7) e (5, 16). \(a = \tfrac{9}{3} = 3\). Com o ponto (2, 7): \(7 = 6 + b\), e \(b = 1\). Logo, \(f(x) = 3x + 1\).

### 4. Função do 2º grau: raízes
**Exemplo:** \(x^2 - 6x + 8 = 0\). \(\Delta = 36 - 32 = 4\); \(x = \tfrac{6 \pm 2}{2}\), ou seja, **2 e 4**.

**Soma e produto:** \(S = -\tfrac{b}{a}\) e \(P = \tfrac{c}{a}\). Aqui, soma 6 e produto 8: 2 e 4.

**Forma fatorada:** \(f(x) = a(x - x_1)(x - x_2)\).

### 5. Vértice: máximo e mínimo

<div class="figura"><svg viewBox="0 0 300 170" role="img" aria-label="Parábola com raízes 1 e 7 e vértice no ponto 4, 9" fill="none" stroke="currentColor" stroke-width="1.6" font-size="13"><line x1="15" y1="110" x2="290" y2="110" stroke="currentColor"/><line x1="30" y1="165" x2="30" y2="10" stroke="currentColor"/><path d="M45.0 139.2 L52.5 124.1 L60.0 110.0 L67.5 97.1 L75.0 85.2 L82.5 74.6 L90.0 65.0 L97.5 56.6 L105.0 49.2 L112.5 43.1 L120.0 38.0 L127.5 34.1 L135.0 31.2 L142.5 29.6 L150.0 29.0 L157.5 29.6 L165.0 31.2 L172.5 34.1 L180.0 38.0 L187.5 43.1 L195.0 49.2 L202.5 56.6 L210.0 65.0 L217.5 74.6 L225.0 85.2 L232.5 97.1 L240.0 110.0 L247.5 124.1 L255.0 139.2" stroke="#5b9dff"/><line x1="150" y1="29" x2="150" y2="110" stroke="#f5b83d" stroke-dasharray="4 3"/><circle cx="150" cy="29" r="3" stroke="#f5b83d" fill="#f5b83d"/><text x="150" y="20" fill="#f5b83d" stroke="none" text-anchor="middle">vértice (4, 9)</text><text x="70" y="125" fill="currentColor" stroke="none" text-anchor="middle">1</text><text x="231" y="125" fill="currentColor" stroke="none" text-anchor="middle">7</text><text x="150" y="125" fill="#f5b83d" stroke="none" text-anchor="middle">4</text><text x="285" y="103" fill="currentColor" stroke="none" text-anchor="middle">x</text><text x="20" y="18" fill="currentColor" stroke="none" text-anchor="middle">y</text></svg></div>

**Exemplo:** \(f(x) = -x^2 + 8x - 7\).
1. \(a = -1 < 0\): há **máximo**.
2. \(x_v = \tfrac{-8}{-2} = 4\).
3. \(y_v = f(4) = -16 + 32 - 7 = 9\).

Substituir o \(x_v\) na função é mais seguro que decorar a fórmula do \(y_v\).

### 6. O problema do lucro máximo
> A R$ 20 por peça, vendem-se 100. Cada R$ 1 de desconto traz mais 10 vendas. O custo é R$ 8. Que desconto \(x\) maximiza o lucro?

\[ L(x) = (12 - x)(100 + 10x) \]
1. A função já está fatorada. As raízes são 12 e −10.
2. O vértice está no meio: \(x_v = \tfrac{12 + (-10)}{2} = 1\).
3. Preço: \(20 - 1 = 19\) reais. Lucro: \(11 \times 110 = 1.210\) reais.

**Três respostas diferentes:** desconto (1), preço (19) e lucro (1.210). Leia o que se pede.

### 7. Sinal da função do 2º grau
Com duas raízes, a função tem **o sinal de \(a\) fora** das raízes e o **contrário entre** elas.

**Exemplo:** \(x^2 - 6x + 8 < 0\). Como \(a > 0\), é negativa **entre** as raízes: \(2 < x < 4\).

### 8. Lançamentos
\(h(t) = -5t^2 + 20t\): altura em metros, tempo em segundos.
- Altura máxima: \(t_v = \tfrac{-20}{-10} = 2\) s; \(h(2) = -20 + 40 = 20\) m.
- Volta ao solo: \(h = 0\) em \(t = 0\) e \(t = 4\) s.

### 9. Crescimento
- \(a > 0\): decresce até o vértice e depois cresce.
- \(a < 0\): cresce até o vértice e depois decresce.

### 10. Bizus finais
- Raízes conhecidas? \(x_v\) é a média.
- \(c\) é onde a parábola corta o eixo \(y\).
- \(\Delta < 0\) e \(a > 0\): a função é **sempre positiva**.
- Reta com \(a = 0\): constante, horizontal.
- "Fixo + por unidade" = 1º grau. "Máximo ou mínimo" = 2º grau.

## Manias da banca

- **Lucro em função do desconto,** já com a fórmula pronta: as alternativas misturam desconto, preço e lucro.
- **\(x_v\) × \(y_v\):** "quando" e "quanto" trocados.
- **Sem alteração no preço:** é \(x = 0\).
- **Área máxima com cerca:** escreva um lado em função do outro.
- **Ponto de equilíbrio:** duas retas iguais (dois planos de preço).
