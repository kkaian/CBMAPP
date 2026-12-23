# PEFIS-13 — Corrente, Ohm, circuitos e potência

## Complemento

### Série e paralelo sem confusão
| | **Série** | **Paralelo** |
|---|---|---|
| igual para todos | **corrente** | **tensão** |
| se divide | tensão | corrente |
| \(R_{eq}\) | soma: **maior** que o maior | menor que o **menor** |
| queima um | **todos** apagam | os outros continuam |
| dois iguais | \(2R\) | \(\tfrac{R}{2}\) |
| dois diferentes | \(R_1 + R_2\) | \(\dfrac{R_1R_2}{R_1 + R_2}\) |

A instalação da casa é em **paralelo**. O **fusível** e o disjuntor ficam em **série**.

### Qual fórmula de potência?
| O que é igual | Use | Dissipa mais quem tem |
|---|---|---|
| tensão (paralelo) | \(P = \tfrac{U^2}{R}\) | **menor** \(R\) |
| corrente (série) | \(P = R\,i^2\) | **maior** \(R\) |

**Aparelho 220 V ligado em 110 V:** metade da tensão, **um quarto** da potência.

### Conta de luz
\[ \text{energia (kWh)} = \text{potência (kW)} \times \text{horas} \]
Chuveiro de 5.500 W, 0,5 h por dia, 30 dias: \(5{,}5 \cdot 0{,}5 \cdot 30 = 82{,}5\) kWh.

### Sobrecarga: o incêndio que começa na tomada
Vários aparelhos em um "T" somam **correntes** no mesmo fio. O calor cresce com o **quadrado** da corrente (\(Ri^2\)): dobrar a corrente quadruplica o aquecimento. Fio fino tem mais resistência e esquenta mais.

**Curto-circuito:** resistência quase zero, corrente enorme.

### Gerador real
\(U = \varepsilon - r \cdot i\). Parte da força eletromotriz se perde na resistência interna. Pilha de 9 V com \(r = 1\ \Omega\), alimentando 8 Ω: \(i = \tfrac{9}{9} = 1\) A e \(U = 8\) V.

## Manias da banca

- **Voltímetro e amperímetro trocados:** amperímetro em **série**; voltímetro em **paralelo**.
- **Mais aparelhos em paralelo:** \(R_{eq}\) **cai**, e a corrente total **sobe**.
- **"A corrente se gasta" ao passar pela lâmpada:** não. O que se transforma é a energia.
- **mAh como corrente:** é carga.
- **Disjuntor maior "para não desarmar":** tira a proteção do fio.
