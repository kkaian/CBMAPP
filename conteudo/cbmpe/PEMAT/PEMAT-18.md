# PEMAT-18 — Equações, inequações e sistemas

## Resumo

- **Equação do 1º grau:** isole \(x\). O que soma passa subtraindo; o que multiplica passa dividindo.
- **Equação do 2º grau:** \(x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}\). Soma \(-\tfrac{b}{a}\), produto \(\tfrac{c}{a}\).
- **Sistema:** **adição** (some para sumir uma letra) ou **substituição** (isole e troque).
- **Inequação:** igual à equação, mas dividir por **negativo inverte** o sinal.
- **Produto ou quociente:** quadro de sinais. No quociente, o denominador **nunca** é zero.
- **Módulo:** \(\lvert x \rvert = k \to x = \pm k\); \(\lvert x \rvert < k \to -k < x < k\); \(\lvert x \rvert > k \to x < -k\) ou \(x > k\).

## Teoria

### 1. Do texto para a equação
| Texto | Conta |
|---|---|
| o dobro de um número, mais 5 | \(2x + 5\) |
| a terça parte | \(\tfrac{x}{3}\) |
| três números consecutivos | \(x,\; x+1,\; x+2\) |
| A supera B em 3 unidades | \(A = B + 3\) |
| a soma de dois é 40 | \(x\) e \(40 - x\) |
| daqui a 5 anos | idade \(+ 5\), para **todos** |

### 2. Equação do 1º grau
**Exemplo:** \(\tfrac{x}{2} + \tfrac{x}{3} = 10\). Multiplique tudo por 6: \(3x + 2x = 60\), e \(x = 12\).

**Casos especiais:** \(0x = 5\) não tem solução; \(0x = 0\) tem infinitas.

### 3. Equação do 2º grau
**Exemplo:** \(2x^2 - 7x + 3 = 0\). \(\Delta = 49 - 24 = 25\); \(x = \tfrac{7 \pm 5}{4}\): **3** e **\(\tfrac12\)**.

**Incompletas:**
- \(x^2 - 49 = 0 \Rightarrow x = \pm 7\).
- \(x^2 - 5x = 0 \Rightarrow x(x - 5) = 0 \Rightarrow x = 0\) ou \(5\). Não divida por \(x\): perderia o zero.

**Biquadrada:** \(x^4 - 5x^2 + 4 = 0\). Com \(y = x^2\): \(y = 1\) ou \(4\). Logo, \(x = \pm 1\) ou \(\pm 2\).

### 4. Equação com raiz ou fração: confira
- \(\sqrt{x + 6} = x\). Eleve ao quadrado: \(x^2 - x - 6 = 0\), com \(x = 3\) ou \(-2\). O −2 não serve: \(\sqrt4 = 2 \ne -2\). Só **3**.
- Em fração, descarte o que **zera o denominador**.

### 5. Sistemas do 1º grau
**Exemplo:** carros e motos somam 20 veículos e 64 rodas.
\[ \begin{cases} c + m = 20 \\ 4c + 2m = 64 \end{cases} \]
1. Multiplique a primeira por −2: \(-2c - 2m = -40\).
2. Some: \(2c = 24\), e \(c = 12\). Logo, \(m = 8\).

**Por suposição:** se fossem 20 motos, seriam 40 rodas. Faltam 24, e cada carro acrescenta 2: 12 carros.

**Classificação:** retas que se cortam: **uma** solução; paralelas: **nenhuma**; coincidentes: **infinitas**.

### 6. Exemplo: dois tipos de caminhão
> Caminhões P levam 5 m³; caminhões G, 8 m³. Há 2 P a mais que G, e juntos levam 62 m³. Quantos há?

\(P = G + 2\). Então, \(5(G + 2) + 8G = 62 \Rightarrow 13G = 52 \Rightarrow G = 4\) e \(P = 6\). Total: **10**.

### 7. Sistemas com 2º grau
\(x + y = 10\) e \(xy = 21\): são as raízes de \(t^2 - 10t + 21 = 0\), ou seja, **3 e 7**.

### 8. Inequações
**1º grau:** \(5 - 2x \ge 1 \Rightarrow -2x \ge -4 \Rightarrow x \le 2\) (inverteu).

**2º grau:** ache as raízes e use o sinal de \(a\). \(x^2 - 3x - 4 \le 0\): raízes −1 e 4; negativa **entre** elas: \(-1 \le x \le 4\).

### 9. Inequação produto e quociente
\(\dfrac{x - 1}{x - 4} \le 0\)
| | \(x < 1\) | \(1 < x < 4\) | \(x > 4\) |
|---|---|---|---|
| \(x - 1\) | − | + | + |
| \(x - 4\) | − | − | + |
| quociente | + | **−** | + |

Solução: \(1 \le x < 4\). O 1 entra (zera o numerador); o 4 **não** (zera o denominador).

### 10. Cancelar com cuidado
\(\dfrac{x \cdot x \cdot x}{x + x + x} = \dfrac{x^3}{3x} = \dfrac{x^2}{3}\), desde que \(x \ne 0\).

O zero sai da conta, porque zerava o denominador **original**. Numa contagem de soluções inteiras, isso muda o resultado.

### 11. Módulo
- \(\lvert x - 3 \rvert = 5\): \(x = 8\) ou \(x = -2\).
- \(\lvert x \rvert \le 4\): de −4 a 4, são **9** inteiros.

### 12. Bizus finais
- Leia o que a questão pede: \(x\), o total ou a diferença.
- Substitua a resposta no enunciado.
- Dividiu por negativo: **inverta**.
- Denominador zero: **fora**.
- Não divida por \(x\) sem saber se ele é zero.

## Manias da banca

- **Expressão escrita por extenso** (\(x \cdot x \cdot x\) sobre \(x + x + x\)): simplifique e **exclua o zero**.
- **Sistema em história** com cinco afirmações: resolva e teste cada uma.
- **"Supera em 3":** quem supera é o **maior**.
- **Capacidade "suficiente para":** arredonde **para cima**.
- **Raiz estranha** em equação com raiz quadrada.
