# PEINF-10 — Planilhas: Excel 2019 e Calc 7

## Complemento

### Na AOCP: leia a fórmula por dentro
> `=SE(MÉDIA(B2:D2)>=7;"Apto";"Inapto")` com B2 = 6, C2 = 7 e D2 = 8

1. Comece pela função **de dentro**: a média é \((6+7+8) \div 3 = 7\).
2. Teste: \(7 \ge 7\) é **verdadeiro**.
3. Resultado: o **segundo** argumento, "Apto".

### Funções que mais caem
| Função | O que devolve |
|---|---|
| `SOMA(A1:A5)` | soma do intervalo |
| `SOMA(A1;A5)` | soma **só** das duas células |
| `MÉDIA` | média; **ignora** células vazias e textos |
| `CONT.NÚM` | quantas têm **número** |
| `CONT.VALORES` | quantas **não estão vazias** |
| `CONT.SE(A1:A9;">5")` | quantas atendem ao critério |
| `SOMASE(A1:A9;"SP";B1:B9)` | soma B onde A é "SP" |
| `PROCV(valor;tabela;coluna;FALSO)` | procura na **primeira coluna** e devolve outra |
| `MAIOR(A1:A9;2)` | o **segundo** maior |
| `SEERRO(x;y)` | y, se x der erro |

**O Excel 2019** já traz `SES`, `CONCAT`, `UNIRTEXTO` e `MÁXIMOSES`. O **PROCX** é de versões posteriores e **não** existe nele.

### Dois-pontos × ponto e vírgula
- **`:`** significa **até**: `A1:A3` são três células.
- **`;`** significa **e**: `A1;A3` são duas.

### Excel × Calc
| | Excel 2019 | Calc 7 |
|---|---|---|
| formato | **.xlsx** | **.ods** |
| outra planilha | `Plan2!A1` | `$Plan2.A1` |
| tabela dinâmica, macros, gráficos | sim | sim |

## Manias da banca

- **`:` trocado por `;`**: muda o resultado.
- **Referência com `$`:** o que tem cifrão **trava** ao copiar.
- **Média com célula vazia:** a vazia **não conta** como zero.
- **Recurso exagerado:** o Calc faz gráficos, inclusive 3D, mas "com animações interativas" é invenção da alternativa.
- **PROCV procura à direita:** o valor procurado precisa estar na primeira coluna da tabela.
