# PEMAT-20 — Geometria analítica: plano cartesiano, retas e circunferências

## Resumo

| O que | Fórmula |
|---|---|
| **distância** entre A e B | \(\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}\) |
| **ponto médio** | \(\left(\tfrac{x_A + x_B}{2},\; \tfrac{y_A + y_B}{2}\right)\) |
| **coeficiente angular** | \(m = \dfrac{y_B - y_A}{x_B - x_A}\) |
| **reta** por um ponto | \(y - y_0 = m(x - x_0)\) |
| **reta reduzida** | \(y = mx + n\) |
| **circunferência** de centro \((a, b)\) | \((x - a)^2 + (y - b)^2 = r^2\) |
| **distância de ponto a reta** \(Ax + By + C = 0\) | \(\dfrac{\lvert Ax_0 + By_0 + C \rvert}{\sqrt{A^2 + B^2}}\) |

- **Paralelas:** mesmo \(m\). **Perpendiculares:** \(m_1 \cdot m_2 = -1\).
- Reta e circunferência: compare a distância do centro à reta (\(d\)) com o raio.

## Teoria

### 1. O plano cartesiano
\((x, y)\): primeiro o horizontal (**abscissa**), depois o vertical (**ordenada**).
| Quadrante | \(x\) | \(y\) |
|---|---|---|
| 1º | + | + |
| 2º | − | + |
| 3º | − | − |
| 4º | + | − |

Ponto no eixo \(x\): \(y = 0\). No eixo \(y\): \(x = 0\).

### 2. Distância entre dois pontos
É **Pitágoras**. De (1, 2) a (4, 6): diferenças 3 e 4, distância **5**.

### 3. Ponto médio
É a **média** das coordenadas. Entre (2, 8) e (6, −2): (4, 3).

**Achar a outra ponta:** se M = (4, 3) é médio de A = (1, 5) e B, então \(B = (2 \cdot 4 - 1,\; 2 \cdot 3 - 5) = (7, 1)\).

### 4. Coeficiente angular
Mede quanto a reta sobe a cada passo para a direita. É a **tangente** do ângulo com o eixo \(x\).
- \(m > 0\): sobe. \(m < 0\): desce. \(m = 0\): horizontal. **Vertical:** \(m\) **não existe**.

### 5. Equação da reta
**Exemplo:** por (1, 3) e (3, 7). \(m = \tfrac{4}{2} = 2\). \(y - 3 = 2(x - 1) \Rightarrow y = 2x + 1\).

- **Geral:** \(2x - y + 1 = 0\).
- **Corta o eixo \(y\)** em \(n = 1\). **Corta o eixo \(x\)** quando \(y = 0\): \(x = -\tfrac12\).

**Um ponto está na reta?** Substitua. (5, 11): \(2 \cdot 5 + 1 = 11\). Sim.

### 6. Paralelas e perpendiculares
**Exemplo:** reta \(y = 2x + 1\) e ponto (4, 3).
- Paralela: \(y - 3 = 2(x - 4) \Rightarrow y = 2x - 5\).
- Perpendicular: \(m = -\tfrac12\): \(y - 3 = -\tfrac12(x - 4) \Rightarrow y = -\tfrac12 x + 5\).

**Perpendicular:** inverta a fração **e** troque o sinal.

### 7. Encontro de retas
Resolva o sistema. \(y = x + 1\) e \(y = -x + 5\): \(x + 1 = -x + 5\), e \(x = 2\), \(y = 3\).

### 8. Área de triângulo por coordenadas
Se um lado é horizontal ou vertical, use base e altura. A = (1, 1), B = (7, 1), C = (3, 5): base 6, altura 4, área **12**.

**Caso geral:** \(\text{área} = \tfrac12 \lvert x_A(y_B - y_C) + x_B(y_C - y_A) + x_C(y_A - y_B) \rvert\). Se der **zero**, os pontos estão **alinhados**.

### 9. Circunferência
\((x - 2)^2 + (y + 3)^2 = 25\): centro **(2, −3)** e raio **5**. O sinal troca, e o 25 é o raio **ao quadrado**.

**Da forma geral:** \(x^2 + y^2 - 6x + 4y - 12 = 0\).
1. Centro: metade dos coeficientes, com sinal trocado: (3, −2).
2. \(r^2 = 3^2 + (-2)^2 + 12 = 25\), e \(r = 5\).

### 10. Ponto e circunferência
Compare a distância ao centro com o raio: menor, **interno**; igual, **pertence**; maior, **externo**.

### 11. Reta e circunferência

<div class="figura"><svg viewBox="0 0 300 150" role="img" aria-label="Reta secante, tangente e externa a uma circunferência" fill="none" stroke="currentColor" stroke-width="1.6" font-size="13"><circle cx="55" cy="60" r="38" stroke="currentColor" fill="none"/><circle cx="55" cy="60" r="2" stroke="currentColor" fill="currentColor"/><line x1="10" y1="78" x2="100" y2="78" stroke="#f5b83d"/><line x1="55" y1="60" x2="55" y2="78" stroke="#5b9dff" stroke-dasharray="3 3"/><text x="55" y="140" fill="currentColor" stroke="none" text-anchor="middle">secante</text><text x="64" y="73.0" fill="#5b9dff" stroke="none" text-anchor="middle">d</text><circle cx="150" cy="60" r="38" stroke="currentColor" fill="none"/><circle cx="150" cy="60" r="2" stroke="currentColor" fill="currentColor"/><line x1="105" y1="98" x2="195" y2="98" stroke="#f5b83d"/><line x1="150" y1="60" x2="150" y2="98" stroke="#5b9dff" stroke-dasharray="3 3"/><text x="150" y="140" fill="currentColor" stroke="none" text-anchor="middle">tangente</text><text x="159" y="83.0" fill="#5b9dff" stroke="none" text-anchor="middle">d</text><circle cx="245" cy="60" r="38" stroke="currentColor" fill="none"/><circle cx="245" cy="60" r="2" stroke="currentColor" fill="currentColor"/><line x1="200" y1="114" x2="290" y2="114" stroke="#f5b83d"/><line x1="245" y1="60" x2="245" y2="114" stroke="#5b9dff" stroke-dasharray="3 3"/><text x="245" y="140" fill="currentColor" stroke="none" text-anchor="middle">externa</text><text x="254" y="91.0" fill="#5b9dff" stroke="none" text-anchor="middle">d</text></svg></div>

| Comparação | Posição | Pontos comuns |
|---|---|---|
| \(d < r\) | secante | 2 |
| \(d = r\) | **tangente** | 1 |
| \(d > r\) | externa | 0 |

**Exemplo:** \(3x + 4y - 25 = 0\) e \(x^2 + y^2 = 25\): \(d = \tfrac{\lvert -25 \rvert}{5} = 5 = r\). É tangente.

**Tangente aos eixos:** se a circunferência toca os dois eixos no 1º quadrante, o centro é \((r, r)\). Quando toca o eixo \(x\) em (3, 0) e o eixo \(y\) em (0, 3), o raio é 3 e o centro, (3, 3).

### 12. Retas que passam pela origem
Têm a forma \(y = mx\). Para a circunferência que tangencia os dois eixos no 1º quadrante, as retas pela origem com \(m > 0\) **cortam** a circunferência; com \(m < 0\), passam pelo 2º e pelo 4º quadrantes e **não a tocam**; com \(m = 0\) (o próprio eixo \(x\)), há **tangência**.

### 13. Bizus finais
- Distância = Pitágoras. Médio = média.
- Centro: sinais **trocados**. Raio: tire a **raiz**.
- Perpendicular: produto **−1**.
- Tangente: distância do centro = raio.
- Três pontos alinhados: mesmo \(m\) entre dois pares.

## Manias da banca

- **Intervalo do coeficiente angular** para a reta não tocar a circunferência: faça o desenho antes da conta.
- **\(r^2\) lido como \(r\).**
- **Sinal do centro.**
- **Extremo do intervalo:** tangência é contato, então o extremo **não** entra em "não se encontram".
- **Mapa em coordenadas:** a menor distância entre dois quartéis é a distância entre pontos.
