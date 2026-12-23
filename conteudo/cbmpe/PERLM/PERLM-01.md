# PERLM-01 — Proposições e conectivos lógicos

## Complemento

### Na AOCP: a condicional dentro da história
A banca raramente pede a tabela-verdade. Ela dá uma frase e pergunta o que se pode concluir. Tenha a condicional na ponta da língua:
| Antecedente | Consequente | "Se P, então Q" |
|---|---|---|
| V | V | V |
| V | **F** | **F** |
| F | V | V |
| F | F | V |

**Só é falsa quando promete e não cumpre:** V seguido de F.

### Traduzir sem errar o sentido
| Frase | Forma |
|---|---|
| P, **se** Q | \(Q \to P\) (o "se" introduz o antecedente) |
| P **somente se** Q | \(P \to Q\) |
| **sempre que** P, Q | \(P \to Q\) |
| P **é suficiente** para Q | \(P \to Q\) |
| P **é necessário** para Q | \(Q \to P\) |
| **ou** P **ou** Q | \(P \veebar Q\) (um só) |
| P **a menos que** Q | \(\lnot Q \to P\) |
| **nem** P **nem** Q | \(\lnot P \land \lnot Q\) |

### Condicional com duas condições
> "Se o sistema estiver ligado, sempre que houver fumaça, o alarme tocará."

Forma: \((L \land F) \to A\). Um dia, o alarme **não** tocou. O que se conclui?

Contrapositiva: \(\lnot A \to (\lnot L \lor \lnot F)\). O sistema estava desligado **ou** não houve fumaça. Não dá para saber **qual** dos dois.

## Manias da banca

- **"É possível concluir com certeza":** se há um caso em que a afirmação falha, ela não serve.
- **"Ou… ou" (exclusivo) × "ou" (inclusivo):** com o exclusivo, exatamente um é verdadeiro.
- **"Se" × "somente se":** a posição do "se" muda o antecedente.
- **Conjunto escrito por extenso:** "S é subconjunto de A" é o mesmo que "todo S é A".
- **Pergunta, ordem e exclamação** não são proposições.
