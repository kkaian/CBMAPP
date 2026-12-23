# PEMAT-02 — Divisibilidade e fatoração

## Resumo

**Divisível** = a divisão tem **resto zero**.
| Por | Critério |
|---|---|
| **2** | termina em algarismo par |
| **3** | soma dos algarismos divisível por 3 |
| **4** | dois últimos algarismos formam múltiplo de 4 |
| **5** | termina em 0 ou 5 |
| **6** | divisível por 2 **e** por 3 |
| **8** | três últimos formam múltiplo de 8 |
| **9** | soma dos algarismos divisível por 9 |
| **10** | termina em 0 |
| **11** | soma alternada dos algarismos divisível por 11 |

- **Primo:** tem **exatamente dois** divisores positivos: 1 e ele mesmo. O **1 não é primo**; o **2** é o único primo par.
- **Quantidade de divisores:** some 1 a cada expoente da fatoração e multiplique. \(72 = 2^3 \cdot 3^2 \to 4 \cdot 3 = 12\).
- **MMC:** todos os fatores, com o **maior** expoente. "Quando se encontram de novo?"
- **MDC:** só os fatores **comuns**, com o **menor** expoente. "Maior tamanho igual, sem sobra?"
- \(\text{MMC}(a, b) \times \text{MDC}(a, b) = a \times b\)

## Teoria

### 1. Múltiplo, divisor e resto
\[ D = d \times q + r \qquad (0 \le r < d) \]
O dividendo é igual ao divisor vezes o quociente, mais o resto. **O resto é sempre menor que o divisor.**

**Exemplo:** 47 dividido por 6 dá 7 e resto 5, pois \(47 = 6 \times 7 + 5\).

Para o número ficar divisível por 6, tire o resto (\(47 - 5 = 42\)) ou some o que falta (\(6 - 5 = 1\), e \(47 + 1 = 48\)).

### 2. Critérios de divisibilidade com exemplos
| Número | Teste | Conclusão |
|---|---|---|
| 1.314 | \(1+3+1+4 = 9\) | divisível por 3 e por 9 |
| 5.732 | \(32 = 4 \times 8\) | divisível por 4 |
| 2.574 | par, e \(2+5+7+4 = 18\) | divisível por 6 |
| 2.728 | \(2 - 7 + 2 - 8 = -11\) | divisível por 11 |

**Critérios combinados:** para 12, teste **3 e 4**; para 15, **3 e 5**; para 18, **2 e 9**. Os dois números do teste não podem ter fator comum. Para 12, testar 2 e 6 **não** basta: 18 passa nos dois e não é múltiplo de 12.

### 3. Números primos
Primos até 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.

**Como testar:** divida pelos primos até a **raiz quadrada** do número. Para 97, \(\sqrt{97} < 10\): teste 2, 3, 5 e 7. Nenhum divide, então 97 é primo.

**Cuidados:** \(51 = 3 \times 17\), \(57 = 3 \times 19\) e \(91 = 7 \times 13\) parecem primos, mas não são.

**Primos entre si:** o único divisor comum é 1. Exemplo: 8 e 15. Nenhum dos dois precisa ser primo.

### 4. Fatoração em primos
Divida pelo menor primo possível até chegar a 1:
\[ 360 = 2 \cdot 180 = 2^2 \cdot 90 = 2^3 \cdot 45 = 2^3 \cdot 3^2 \cdot 5 \]

**Quadrado perfeito:** todos os expoentes são **pares**. \(144 = 2^4 \cdot 3^2\) é. O 360 não é: para virar, falta multiplicar por \(2 \cdot 5 = 10\), o que dá \(3.600 = 60^2\).

### 5. Quantidade de divisores
Se \(N = a^x \cdot b^y \cdot c^z\), o número de divisores positivos é \((x+1)(y+1)(z+1)\).

**Exemplo:** \(360 = 2^3 \cdot 3^2 \cdot 5^1\) tem \(4 \cdot 3 \cdot 2 = 24\) divisores.

**Por que somar 1:** cada divisor escolhe um expoente do 2 entre 0, 1, 2 e 3: são quatro opções.

### 6. MMC: coisas que se repetem
**Exemplo:** três sirenes tocam a cada 12, 15 e 20 minutos. Tocaram juntas às 8h. Quando tocarão juntas de novo?
1. \(12 = 2^2 \cdot 3\); \(15 = 3 \cdot 5\); \(20 = 2^2 \cdot 5\).
2. \(\text{MMC} = 2^2 \cdot 3 \cdot 5 = 60\) minutos.
3. Às **9h**.

### 7. MDC: dividir em partes iguais e máximas
**Exemplo:** cordas de 72 m e 120 m serão cortadas em pedaços iguais, do maior tamanho possível, sem sobra. Quantos pedaços?
1. \(72 = 2^3 \cdot 3^2\); \(120 = 2^3 \cdot 3 \cdot 5\).
2. \(\text{MDC} = 2^3 \cdot 3 = 24\) m por pedaço.
3. \(72 \div 24 + 120 \div 24 = 3 + 5 = \mathbf{8}\) pedaços.

**Cuidado:** a pergunta costuma ser a **quantidade** de pedaços, e o tamanho aparece como isca.

### 8. MMC com resto
"Contando de 4 em 4, de 5 em 5 ou de 6 em 6, sobram sempre 3." O número é múltiplo do MMC **mais 3**: \(60 + 3 = 63\), \(120 + 3 = 123\)…

"Faltam sempre 2": múltiplo do MMC **menos 2**.

### 9. Fatoração de expressões
| Caso | Fórmula | Exemplo |
|---|---|---|
| fator comum | \(ax + ay = a(x + y)\) | \(6x^2 + 9x = 3x(2x + 3)\) |
| agrupamento | \(ax + bx + ay + by = (a+b)(x+y)\) | \(x^2 + 2x + 3x + 6 = (x+2)(x+3)\) |
| diferença de quadrados | \(a^2 - b^2 = (a+b)(a-b)\) | \(x^2 - 25 = (x+5)(x-5)\) |
| quadrado da soma | \(a^2 + 2ab + b^2 = (a+b)^2\) | \(x^2 + 6x + 9 = (x+3)^2\) |
| quadrado da diferença | \(a^2 - 2ab + b^2 = (a-b)^2\) | \(x^2 - 10x + 25 = (x-5)^2\) |

**Conta rápida:** \(103^2 - 97^2 = (103 + 97)(103 - 97) = 200 \times 6 = 1.200\).

### 10. Bizus finais
- 1 não é primo. 2 é primo.
- "De novo juntos" = **MMC**. "Maior pedaço igual" = **MDC**.
- Primos entre si: MDC = 1 e MMC = produto.
- Resto é sempre menor que o divisor.
- Número de divisores: expoentes **mais 1**, multiplicados.

## Manias da banca

- **MMC e MDC em cenário:** rondas, manutenções e kits. A pergunta final pode ser o horário, a quantidade ou o tamanho.
- **"Kits iguais com todos os itens":** MDC dá o número **máximo de kits**, e não os itens por kit.
- **Quantos encontros no período:** decida se o primeiro conta.
- **Critério do 6 e do 12** testado pela metade.
- **1 tratado como primo.**
