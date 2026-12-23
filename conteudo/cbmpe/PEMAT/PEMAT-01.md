# PEMAT-01 — Conjuntos numéricos, operações e desigualdades

## Complemento

### Operações entre conjuntos
Considere \(A = \{1, 2, 3, 4\}\) e \(B = \{3, 4, 5\}\).
| Operação | Símbolo | O que reúne | Resultado |
|---|---|---|---|
| **união** | \(A \cup B\) | quem está em A **ou** em B | \(\{1, 2, 3, 4, 5\}\) |
| **interseção** | \(A \cap B\) | quem está **nos dois** | \(\{3, 4\}\) |
| **diferença** | \(A - B\) | quem está em A e **não** em B | \(\{1, 2\}\) |
| **complementar** | \(A^c\) | quem está no universo e **não** em A | depende do universo |

**Pertence × contido:** elemento **pertence** (\(3 \in A\)); conjunto está **contido** (\(\{3, 4\} \subset A\)).

**Quantidade de subconjuntos:** um conjunto com \(n\) elementos tem \(2^n\) subconjuntos, contando o vazio e ele mesmo.

### Diagrama de Venn: comece pelo meio

<div class="figura"><svg viewBox="0 0 300 150" role="img" aria-label="Dois círculos que se cruzam: 20 só em Física, 10 nas duas, 15 só em Química, 5 fora" fill="none" stroke="currentColor" stroke-width="1.6" font-size="13"><rect x="5" y="5" width="290" height="140" rx="8"/><circle cx="115" cy="75" r="55" stroke="#5b9dff" fill="none"/><circle cx="185" cy="75" r="55" stroke="#f5b83d" fill="none"/><text x="88" y="80" fill="currentColor" stroke="none" text-anchor="middle">20</text><text x="150" y="80" fill="currentColor" stroke="none" text-anchor="middle">10</text><text x="212" y="80" fill="currentColor" stroke="none" text-anchor="middle">15</text><text x="275" y="135" fill="currentColor" stroke="none" text-anchor="middle">5</text><text x="50" y="24" fill="#5b9dff" stroke="none" text-anchor="middle">Física</text><text x="250" y="24" fill="#f5b83d" stroke="none" text-anchor="middle">Química</text></svg></div>

\[ n(A \cup B) = n(A) + n(B) - n(A \cap B) \]
**Exemplo resolvido:** de 50 candidatos, 30 estudam Física, 25 estudam Química e 10 estudam as duas. Quantos não estudam nenhuma?
1. Meio: **10**.
2. Só Física: \(30 - 10 = 20\). Só Química: \(25 - 10 = 15\).
3. Pelo menos uma: \(20 + 10 + 15 = 45\).
4. Nenhuma: \(50 - 45 = \mathbf{5}\).

### Intervalos reais
| Notação | Significa | Na reta |
|---|---|---|
| \([2, 5]\) | \(2 \le x \le 5\) | bolinhas cheias |
| \(]2, 5[\) | \(2 < x < 5\) | bolinhas vazias |
| \([2, 5[\) | \(2 \le x < 5\) | cheia no 2, vazia no 5 |
| \([2, +\infty[\) | \(x \ge 2\) | o infinito é **sempre** aberto |

Também se escreve \((2, 5)\) no lugar de \(]2, 5[\).

### Desigualdades: o que pode e o que inverte
- **Somar ou subtrair** o mesmo número: o sinal **não** muda.
- **Multiplicar ou dividir por positivo:** não muda.
- **Multiplicar ou dividir por negativo:** o sinal **inverte**.

\[ -2x < 6 \;\Rightarrow\; x > -3 \]

**Elevar ao quadrado** só preserva a ordem entre números positivos: \(-3 < 2\), mas \(9 > 4\).

**Entre 0 e 1, a potência diminui:** se \(x = 0{,}5\), então \(x^2 = 0{,}25 < x\).

### Questão no estilo da AOCP
> Quantos números inteiros satisfazem \(x^2 < 10\)?

**Resolução:** \(-\sqrt{10} < x < \sqrt{10}\), e \(\sqrt{10} \approx 3{,}16\). Os inteiros são −3, −2, −1, 0, 1, 2 e 3: **sete**. Quem esquece os negativos e o zero responde 3.

## Manias da banca

- **História com cinco afirmações:** a conta é uma só, e cada alternativa interpreta o resultado. Resolva tudo antes de ler as opções.
- **"Números inteiros que satisfazem":** inclua negativos e zero.
- **Inversão esquecida** ao dividir por negativo.
- **"Exatamente" × "pelo menos":** no Venn, *só Física* não é o mesmo que *Física*.
- **Frações do total + resto:** some as frações, veja quanto falta e iguale ao resto.
