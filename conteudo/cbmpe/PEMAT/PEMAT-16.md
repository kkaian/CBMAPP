# PEMAT-16 — Funções polinomiais e racionais

## Resumo

- **Polinômio:** soma de termos \(a_n x^n\), com expoentes **naturais**. O **grau** é o maior expoente com coeficiente não nulo.
- **Teorema do resto:** o resto da divisão de \(P(x)\) por \(x - a\) é \(P(a)\).
- **Teorema do fator (D'Alembert):** \(P(a) = 0\) equivale a \(P(x)\) ser divisível por \(x - a\).
- Um polinômio de grau \(n\) tem **no máximo \(n\)** raízes reais.
- **Função racional:** \(\dfrac{P(x)}{Q(x)}\). O **denominador não pode ser zero**.
- **Assíntota vertical:** onde só o denominador zera. **Horizontal:** valor de que \(y\) se aproxima quando \(x\) fica muito grande.

## Teoria

### 1. Polinômio, grau e valor numérico
\(P(x) = 2x^3 - 5x + 1\) tem grau 3 e termo independente 1. \(P(2) = 16 - 10 + 1 = 7\).

**Não são polinômios:** \(\sqrt x\), \(\tfrac1x\) e \(x^{-2}\).

**Soma dos coeficientes:** é \(P(1)\). **Termo independente:** é \(P(0)\).

**Identidade:** dois polinômios são iguais quando **todos** os coeficientes são iguais.

### 2. Operações
- **Soma:** junte termos de mesmo expoente.
- **Produto:** distributiva. O grau do produto é a **soma** dos graus.

**Exemplo:** \((x + 2)(x^2 - x + 3) = x^3 - x^2 + 3x + 2x^2 - 2x + 6 = x^3 + x^2 + x + 6\).

### 3. Divisão
\[ P(x) = D(x) \cdot Q(x) + R(x) \]
O grau do resto é **menor** que o do divisor. O grau do quociente é a **diferença** dos graus.

### 4. Briot-Ruffini: dividir por \(x - a\)
**Exemplo:** \(x^3 - 4x^2 + x + 6\) por \(x - 2\). Use os coeficientes 1, −4, 1 e 6 e o número **2**:
| 2 | 1 | −4 | 1 | 6 |
|---|---|---|---|---|
| | 1 | −2 | −3 | **0** |

Baixe o 1. Multiplique por 2 e some com o próximo: \(2 - 4 = -2\). Repita: \(-4 + 1 = -3\); \(-6 + 6 = 0\).

Quociente: \(x^2 - 2x - 3\). Resto: **0**. Logo, 2 é raiz.

### 5. Teorema do resto
**Exemplo:** resto de \(x^{10} - 3x + 5\) por \(x - 1\): \(P(1) = 1 - 3 + 5 = 3\). Sem fazer a divisão.

Por \(x + 2\): calcule \(P(-2)\). Por \(2x - 6\): iguale a zero e calcule \(P(3)\).

### 6. Raízes e fatoração
\[ P(x) = a(x - r_1)(x - r_2)\cdots(x - r_n) \]
**Exemplo:** \(x^3 - 4x^2 + x + 6\): já se sabe que 2 é raiz, e \(x^2 - 2x - 3 = 0\) dá 3 e −1. Logo, \((x - 2)(x - 3)(x + 1)\).

**Raízes inteiras possíveis:** se os coeficientes são inteiros e o primeiro é 1, elas são **divisores do termo independente**. Para o 6: ±1, ±2, ±3 e ±6.

**Relações de Girard (grau 3)**, em \(ax^3 + bx^2 + cx + d\): soma das raízes \(= -\tfrac{b}{a}\); produto \(= -\tfrac{d}{a}\).

### 7. Gráfico das funções polinomiais
- Corta o eixo \(x\) nas raízes. Raiz **simples** atravessa; raiz **dupla** só encosta.
- **Grau ímpar:** as pontas vão para lados opostos, e há **ao menos uma** raiz real.
- **Grau par:** as pontas vão para o mesmo lado, e pode não haver raiz real.

### 8. Função racional: domínio
Iguale o denominador a zero e **exclua** esses valores.

**Exemplo:** \(f(x) = \tfrac{x + 1}{x^2 - 9}\). \(x^2 - 9 = 0\) em \(x = \pm 3\). Domínio: reais diferentes de 3 e de −3.

**Raiz** da função: zere o **numerador**, desde que o denominador não zere junto. Aqui, \(x = -1\).

### 9. Assíntotas
Para \(f(x) = \tfrac{2x + 1}{x - 3}\):
- **Vertical:** \(x = 3\).
- **Horizontal:** graus iguais, então é a razão dos coeficientes principais: \(y = \tfrac21 = 2\).

| Grau do numerador | Assíntota horizontal |
|---|---|
| menor que o do denominador | \(y = 0\) |
| igual | razão dos coeficientes principais |
| maior | não há |

**Buraco no gráfico:** \(\tfrac{x^2 - 4}{x - 2}\) é igual a \(x + 2\), **exceto** em \(x = 2\), onde não existe.

### 10. Aplicação: custo médio
Custo de \(x\) uniformes: \(C(x) = 600 + 40x\). Custo **por unidade**: \(\tfrac{600 + 40x}{x}\). Com 100 unidades: R$ 46. Quanto maior a quantidade, mais perto de R$ 40, sem nunca chegar lá: é a assíntota horizontal.

### 11. Bizus finais
- Resto por \(x - a\): calcule \(P(a)\). Atenção ao **sinal**.
- Denominador zero: fora do domínio.
- \(P(1)\) = soma dos coeficientes.
- Grau ímpar sempre tem raiz real.

## Manias da banca

- **Sinal trocado no teorema do resto:** por \(x + 1\), usa-se −1.
- **Simplificar e esquecer o domínio.**
- **Número de raízes:** "no máximo", e não "exatamente".
- **Coeficiente desconhecido:** "é divisível por \(x - 2\)" quer dizer \(P(2) = 0\).
- **Inequação com \(x\) no denominador:** não multiplique cruzado sem saber o sinal.
