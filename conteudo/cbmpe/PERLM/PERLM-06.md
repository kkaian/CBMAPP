# PERLM-06 — Contagem: permutações, arranjos e combinações

## Complemento

### Na AOCP: equipes com vários grupos
> De 8 soldados, 6 cabos e 5 sargentos, formam-se equipes com 3, 2 e 2, respectivamente.

Cada grupo é uma **combinação**, e as três se **multiplicam**:
\[ C_{8,3} \times C_{6,2} \times C_{5,2} = 56 \times 15 \times 10 = 8.400 \]
**Somar** as três (81) e escolher tudo junto (\(C_{19,7}\)) são as iscas.

### "Mais mulheres que homens"
Liste os casos e **some**. Equipe de 5, com 6 homens e 6 mulheres, e maioria feminina, com pelo menos um homem:
| Mulheres | Homens | Conta |
|---|---|---|
| 3 | 2 | \(20 \times 15 = 300\) |
| 4 | 1 | \(15 \times 6 = 90\) |

Total: **390**. A equipe só de mulheres ficou de fora, porque se exigia homem.

### Porcentagem de anagramas sem calcular o fatorial
Em uma palavra de 10 letras **diferentes**, com 4 vogais:
- começam por vogal: \(\tfrac{4}{10} = 40\%\);
- começam por consoante **e** têm vogal na segunda posição: \(\tfrac{6}{10} \cdot \tfrac{4}{9} \approx 26{,}7\%\);
- estão em ordem alfabética: só **uma**, em 10!.

**A probabilidade de começar por B é igual à de começar por A:** cada letra tem a mesma chance.

## Manias da banca

- **e → multiplica; ou → soma.** É o erro mais explorado.
- **"Obrigatoriamente homens e mulheres":** retire o caso de um grupo só.
- **Porcentagem sobre os anagramas:** use a fração de letras, e não o fatorial.
- **Mesma função × cargos diferentes.**
- **Todas as letras diferentes?** Confira antes de aceitar \(n!\).
