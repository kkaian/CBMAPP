# PERLM-02 — Quantificadores e diagramas lógicos

## Resumo

| Frase | Diagrama | Negação |
|---|---|---|
| **Todo** A é B | A **dentro** de B | **Algum** A **não** é B |
| **Nenhum** A é B | A e B **separados** | **Algum** A é B |
| **Algum** A é B | A e B têm parte **comum** | **Nenhum** A é B |
| **Algum** A **não** é B | parte de A **fora** de B | **Todo** A é B |

- **Negar "todo" não dá "nenhum".** Basta **um** contraexemplo.
- "Todo A é B" **não** garante "todo B é A".
- "Nenhum A é B" vale nos **dois sentidos**. "Algum A é B" também.
- "Algum" quer dizer **pelo menos um**, e pode ser todos.
- **Conclusão certa:** a que vale em **todos** os desenhos possíveis.

## Teoria

### 1. Quantificador universal e existencial
| Símbolo | Leitura | Exemplo |
|---|---|---|
| \(\forall x\) | para **todo** x, qualquer que seja x | \(\forall x \in \mathbb{R},\; x^2 \ge 0\) |
| \(\exists x\) | **existe** x, há pelo menos um | \(\exists x \in \mathbb{N},\; x + 2 = 5\) |
| \(\exists! x\) | existe **um único** x | \(\exists! x \in \mathbb{N},\; 2x = 6\) |

**"x é par"** não é proposição: depende de \(x\). É uma **sentença aberta**. Com o quantificador, passa a ser: "todo natural é par" (falsa).

**Como julgar:**
- "Para todo" é falsa se houver **um** contraexemplo.
- "Existe" é verdadeira se houver **um** exemplo.

### 2. Os quatro tipos de frase

<div class="figura"><svg viewBox="0 0 300 255" role="img" aria-label="Quatro diagramas: A dentro de B; A e B separados; x na parte comum; x em A fora de B" fill="none" stroke="currentColor" stroke-width="1.6" font-size="13"><circle cx="75" cy="55" r="42" stroke="#f5b83d"/><circle cx="75" cy="62" r="22" stroke="#5b9dff"/><text x="75" y="67" fill="#5b9dff" stroke="none" text-anchor="middle">A</text><text x="75" y="30" fill="#f5b83d" stroke="none" text-anchor="middle">B</text><text x="75" y="118" fill="currentColor" stroke="none" text-anchor="middle">Todo A é B</text><circle cx="195" cy="55" r="26" stroke="#5b9dff"/><circle cx="255" cy="55" r="26" stroke="#f5b83d"/><text x="195" y="60" fill="#5b9dff" stroke="none" text-anchor="middle">A</text><text x="255" y="60" fill="#f5b83d" stroke="none" text-anchor="middle">B</text><text x="225" y="118" fill="currentColor" stroke="none" text-anchor="middle">Nenhum A é B</text><circle cx="58" cy="185" r="34" stroke="#5b9dff"/><circle cx="95" cy="185" r="34" stroke="#f5b83d"/><text x="42" y="190" fill="#5b9dff" stroke="none" text-anchor="middle">A</text><text x="111" y="190" fill="#f5b83d" stroke="none" text-anchor="middle">B</text><text x="76" y="190" fill="currentColor" stroke="none" text-anchor="middle">x</text><text x="75" y="245" fill="currentColor" stroke="none" text-anchor="middle">Algum A é B</text><circle cx="208" cy="185" r="34" stroke="#5b9dff"/><circle cx="245" cy="185" r="34" stroke="#f5b83d"/><text x="208" y="170" fill="#5b9dff" stroke="none" text-anchor="middle">A</text><text x="261" y="190" fill="#f5b83d" stroke="none" text-anchor="middle">B</text><text x="192" y="195" fill="currentColor" stroke="none" text-anchor="middle">x</text><text x="225" y="245" fill="currentColor" stroke="none" text-anchor="middle">Algum A não é B</text></svg></div>

| Outros jeitos de dizer | Tipo |
|---|---|
| "Qualquer A é B", "Cada A é B", "Se é A, é B", "A está contido em B" | **todo** |
| "Não existe A que seja B", "Todo A não é B" | **nenhum** |
| "Existe A que é B", "Pelo menos um A é B", "Há A que são B" | **algum** |
| "Nem todo A é B", "Existe A que não é B" | **algum não** |

### 3. "Todo A é B": o que garante e o que não garante
Todo bombeiro sabe nadar. Então:
- Quem é bombeiro sabe nadar. ✔
- Quem **não** sabe nadar não é bombeiro. ✔
- Quem sabe nadar é bombeiro. ✘ Pode ser um surfista.
- Quem não é bombeiro não sabe nadar. ✘

É a mesma lógica da **condicional** e da **contrapositiva**.

**Subconjunto:** se \(S \subset A\), pode acontecer \(S = A\). Por isso, não se garante que exista alguém em A fora de S.

### 4. Negar um quantificador
1. Troque **todo** por **existe** (e vice-versa).
2. Negue o que vem depois.

| Frase | Negação |
|---|---|
| Todo hidrante funciona. | **Algum** hidrante **não** funciona. |
| Nenhuma viatura está parada. | **Alguma** viatura está parada. |
| Alguma porta está aberta. | **Nenhuma** porta está aberta. |
| Existe aluno que não estudou. | **Todo** aluno estudou. |
| Todo recruta corre **e** nada. | Algum recruta não corre **ou** não nada. |

**Cuidado com o par bem × mal.** A negação de "toda mulher canta bem" é "alguma mulher **não** canta bem". Se o enunciado trata *mal* como o contrário exato de *bem*, vale "alguma mulher canta mal".

### 5. Diagramas: o método
1. Desenhe primeiro o **todo** e o **nenhum**, que são firmes.
2. Depois, o **algum**: marque um **x** na parte comum.
3. Se o x pode ficar em dois lugares, **desenhe os dois**.
4. A conclusão só vale se aparecer em **todos** os desenhos.

### 6. Exemplo resolvido: todo com todo
> Todo mergulhador é nadador. Todo nadador é atleta.


<div class="figura"><svg viewBox="0 0 300 150" role="img" aria-label="Mergulhador dentro de nadador, dentro de atleta" fill="none" stroke="currentColor" stroke-width="1.6" font-size="13"><ellipse cx="150" cy="75" rx="140" ry="68"/><ellipse cx="150" cy="85" rx="95" ry="46" stroke="#f5b83d"/><ellipse cx="150" cy="95" rx="55" ry="24" stroke="#5b9dff"/><text x="150" y="100" fill="#5b9dff" stroke="none" text-anchor="middle">mergulhador</text><text x="150" y="60" fill="#f5b83d" stroke="none" text-anchor="middle">nadador</text><text x="150" y="28" fill="currentColor" stroke="none" text-anchor="middle">atleta</text></svg></div>

- Todo mergulhador é atleta. ✔
- Algum atleta é nadador. ✔ (se houver nadadores)
- Todo atleta é mergulhador. ✘

### 7. Exemplo resolvido: algum com nenhum
> Algum socorrista é médico. Nenhum médico é piloto.

1. Médico e piloto: separados.
2. O **x** fica em socorrista **e** médico. Logo, está fora de piloto.
3. Conclusão: **algum socorrista não é piloto**. ✔
4. "Nenhum socorrista é piloto" ✘: outros socorristas podem ser pilotos.

### 8. Exemplo resolvido: algum com algum não conclui
> Algum A é B. Algum B é C.

Os dois "alguns" podem ser pessoas **diferentes** dentro de B. Nada se garante entre A e C.

### 9. Regras rápidas
| Premissas | Conclusão certa |
|---|---|
| todo A é B + todo B é C | todo A é C |
| todo A é B + nenhum B é C | nenhum A é C |
| algum A é B + todo B é C | algum A é C |
| algum A é B + nenhum B é C | algum A **não** é C |
| algum + algum | **nada** |
| nenhum + nenhum | **nada** |

### 10. Quando há números
> De 50 pessoas, 35 falam inglês e 25 falam espanhol. Todas falam ao menos um dos dois. Quantas falam os dois?

\(35 + 25 - 50 = \mathbf{10}\). A soma passa do total porque quem fala os dois foi contado duas vezes.

**Mínimo garantido:** em um grupo de 30, se 20 têm curso A e 18 têm curso B, **pelo menos** \(20 + 18 - 30 = 8\) têm os dois.

### 11. Questão resolvida no padrão AOCP
> A negação de "Todos os quartéis têm gerador" é<br>
> (A) Nenhum quartel tem gerador. (B) Todos os quartéis não têm gerador. (C) Existe quartel que não tem gerador. (D) Alguns quartéis têm gerador. (E) Quem tem gerador é quartel.

**Resolução:** para derrubar "todos", basta **um** que não tenha. Resposta: **C**. A e B dizem a mesma coisa e exageram. A D pode ser verdadeira junto com a frase original, então não é negação.

### 12. Bizus finais
- Negação: **todo** vira **algum não**; **nenhum** vira **algum**.
- "Nem todo" = "algum não".
- Dois "alguns": não conclua.
- "Nenhum" se lê nos dois sentidos.
- Desenhe o caso que **estraga** a conclusão.

## Manias da banca

- **"Nenhum" como negação de "todo":** a isca de sempre.
- **Par de proposições em que uma nega a outra:** procure **todo** com **algum não**, ou **nenhum** com **algum**.
- **Subconjunto e elemento:** "sempre existirá alguém em A fora de S" não é garantido.
- **Conjunto de hipóteses que falha:** se a conclusão deu errado, **pelo menos uma** hipótese é falsa. Não todas.
- **"Mal" como contrário de "bem"** nas alternativas.
