# PEMAT-07 — Princípios de contagem

## Complemento

### Três perguntas que escolhem a fórmula
1. **Uso todos os elementos?** Sim: **permutação**.
2. **A ordem muda o resultado?** Sim: **arranjo** (ou o princípio multiplicativo).
3. **A ordem não importa?** **Combinação**.

| Situação | Ordem importa? | Conta |
|---|---|---|
| fila de 5 pessoas | sim, com todas | \(5! = 120\) |
| comandante e subcomandante entre 8 | sim | \(8 \times 7 = 56\) |
| dupla de plantão entre 8 | não | \(\tfrac{8 \times 7}{2} = 28\) |

### Anagramas na AOCP
A palavra tem letra repetida? **Divida** pelo fatorial de cada repetição.
- RECIFE: 6 letras, com 2 E: \(\tfrac{6!}{2!} = 360\).
- OLINDA: 6 letras diferentes: \(6! = 720\).

**Começam e terminam por vogal (OLINDA: O, I, A):** \(3 \times 2\) para as pontas e \(4!\) para o meio: \(6 \times 24 = 144\).

**Letras juntas:** trate o bloco como **uma** letra e permute dentro dele. L e N juntas em OLINDA: \(5! \times 2! = 240\).

### "Pelo menos um": conte o contrário
Comissão de 3 entre 5 homens e 4 mulheres, com **pelo menos uma** mulher:
\[ C_{9,3} - C_{5,3} = 84 - 10 = 74 \]

## Manias da banca

- **Anagrama de nome ligado a Pernambuco,** com letra repetida: confira antes de responder \(n!\).
- **Fatorial deixado indicado** nas alternativas: não precisa calcular tudo.
- **Dupla × cargos:** 28 e 56 aparecem juntas nas opções.
- **Senha com ou sem repetição:** uma palavra muda a conta.
- **Zero à esquerda:** número de três algarismos não começa por 0.
