# PEMAT-13 — Estatística: dados, médias, moda, mediana e dispersão

## Complemento

### Tipos de variável e organização dos dados
| Variável | Exemplo |
|---|---|
| **qualitativa nominal** (nome, sem ordem) | tipo de ocorrência |
| **qualitativa ordinal** (com ordem) | posto, grau de risco |
| **quantitativa discreta** (contagem) | número de chamadas |
| **quantitativa contínua** (medida) | tempo de resposta |

- **Rol:** dados em ordem.
- **Frequência absoluta:** quantas vezes aparece. **Relativa:** a parte do total, em geral em %.
- **Amostra** é parte da **população**.

### Média com frequências
| Chamadas por dia | Dias |
|---|---|
| 2 | 5 |
| 3 | 10 |
| 5 | 5 |

\[ \bar x = \frac{2 \cdot 5 + 3 \cdot 10 + 5 \cdot 5}{5 + 10 + 5} = \frac{65}{20} = 3{,}25 \]
O erro comum é fazer \((2 + 3 + 5) \div 3\), sem os pesos. A **moda** é 3, o valor que aparece em mais dias, e não 10.

### O que acontece se todos os dados mudarem
| Mudança | Média | Desvio-padrão | Variância |
|---|---|---|---|
| somar \(k\) a todos | soma \(k\) | **não muda** | **não muda** |
| multiplicar todos por \(k > 0\) | × \(k\) | × \(k\) | × \(k^2\) |

### Coeficiente de variação
\[ CV = \frac{\text{desvio-padrão}}{\text{média}} \]
Compara a dispersão de grupos com médias diferentes. Desvio 2 com média 10 (20%) é **mais** disperso que desvio 5 com média 100 (5%).

## Manias da banca

- **Mediana sem ordenar** os dados.
- **Média ponderada feita como simples.**
- **Moda × frequência da moda.**
- **Entra ou sai alguém do grupo:** use a **soma** (média × quantidade), e não a média.
- **Desvio-padrão maior = "pior":** só quer dizer mais espalhado.
