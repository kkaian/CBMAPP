# PEMAT-06 — Sequências e progressões (PA e PG)

## Resumo

| | **PA** (soma sempre o mesmo) | **PG** (multiplica sempre pelo mesmo) |
|---|---|---|
| razão | \(r = a_2 - a_1\) | \(q = a_2 \div a_1\) |
| termo geral | \(a_n = a_1 + (n-1)r\) | \(a_n = a_1 \cdot q^{\,n-1}\) |
| soma | \(S_n = \dfrac{(a_1 + a_n)\,n}{2}\) | \(S_n = \dfrac{a_1(q^n - 1)}{q - 1}\) |
| três termos seguidos | o do meio é a **média** | o do meio ao **quadrado** é o produto dos outros |
| soma infinita | não há | \(S = \dfrac{a_1}{1 - q}\), se \(-1 < q < 1\) |

**Erro campeão:** usar \(n\) no lugar de \(n - 1\) no termo geral.

## Teoria

### 1. Sequências e leis de formação
Sequência é uma lista **em ordem**. O índice diz a posição: \(a_1\) é o primeiro termo, \(a_n\) é o que ocupa a posição \(n\).
- **Pela posição:** \(a_n = 2n + 1\) gera 3, 5, 7, 9…
- **Por recorrência** (depende do anterior): \(a_1 = 2\) e \(a_{n+1} = 3a_n - 1\) gera 2, 5, 14, 41…
- **Fibonacci:** cada termo é a soma dos dois anteriores: 1, 1, 2, 3, 5, 8, 13…

### 2. Progressão aritmética
Cada termo é o anterior **mais** a razão.
- \(r > 0\): crescente. \(r < 0\): decrescente. \(r = 0\): constante.

**De onde vem a fórmula:** para chegar ao 10º termo saindo do 1º, dão-se **9** passos. Por isso, \(a_{10} = a_1 + 9r\).

**Exemplo:** 20º termo de 4, 7, 10…: \(a_{20} = 4 + 19 \cdot 3 = 61\).

**Entre dois termos quaisquer:** \(a_n = a_k + (n - k)r\). Se \(a_3 = 10\) e \(a_8 = 30\), então \(5r = 20\) e \(r = 4\).

### 3. Quantos termos há?
\[ n = \frac{a_n - a_1}{r} + 1 \]
**Exemplo:** quantos múltiplos de 7 há entre 100 e 200? O primeiro é 105, e o último, 196: \(n = \tfrac{196 - 105}{7} + 1 = 13 + 1 = \mathbf{14}\).

### 4. Soma dos termos da PA
O primeiro e o último somam o mesmo que o segundo e o penúltimo. São \(\tfrac{n}{2}\) pares iguais.

**Exemplo:** \(1 + 2 + \dots + 100 = \tfrac{(1 + 100) \cdot 100}{2} = 5.050\).

### 5. Exemplo resolvido: o fogo que perde força
> Na 1ª meia hora, o fogo avança 2,0 km; na 2ª, 1,9 km; na 3ª, 1,8 km; e assim por diante. Quando para, e quanto avançou no total?

1. PA com \(a_1 = 2{,}0\) e \(r = -0{,}1\).
2. Avanço nulo: \(2{,}0 - 0{,}1(n - 1) = 0 \Rightarrow n = 21\). O último avanço positivo é o **20º** (0,1 km).
3. Total: \(S_{20} = \tfrac{(2{,}0 + 0{,}1) \cdot 20}{2} = \mathbf{21}\) km.
4. Tempo até o fim do 20º período: \(20 \times 0{,}5 = \mathbf{10}\) horas.

### 6. Progressão geométrica
Cada termo é o anterior **vezes** a razão.
- \(q > 1\), com \(a_1 > 0\): crescente. \(0 < q < 1\): decrescente. \(q < 0\): alternante.

**Exemplo:** 6º termo de 3, 6, 12…: \(a_6 = 3 \cdot 2^5 = 96\).

**Aumento percentual fixo é PG:** crescer 10% ao mês é multiplicar por 1,1. Juros compostos formam PG; juros simples formam PA.

### 7. Soma da PG
**Finita:** \(2 + 6 + 18 + 54 = \tfrac{2(3^4 - 1)}{3 - 1} = \tfrac{2 \cdot 80}{2} = 80\).

**Infinita**, com a razão entre −1 e 1: \(8 + 4 + 2 + 1 + \dots = \tfrac{8}{1 - \frac12} = 16\).

### 8. Truque dos três termos
Em problemas com a **soma** de três termos em PA, chame-os de \(x - r,\; x,\; x + r\). A razão some na soma.

**Exemplo:** três números em PA somam 27, e o maior é 13. O do meio é \(27 \div 3 = 9\); a razão é 4; os números são 5, 9 e 13.

### 9. Bizus finais
- **PA soma; PG multiplica.**
- Do 1º ao \(n\)-ésimo há \(n - 1\) passos.
- Termo do meio da PA = média. A soma de PA com quantidade ímpar é **termo do meio × quantidade**.
- Crescimento percentual constante = PG.
- Soma infinita só com \(q\) entre −1 e 1.

## Manias da banca

- **Situação com valores que diminuem sempre o mesmo tanto:** PA de razão negativa. Uma alternativa pergunta quando zera; outra, o total.
- **\(n\) × \(n - 1\):** as duas respostas aparecem nas opções.
- **Período em meia hora, pergunta em horas.**
- **"Dobra a cada…":** PG de razão 2. Conte quantos períodos cabem no tempo dado.
- **Avançar × parar × apagar:** o texto fala que o fogo para de avançar, e a alternativa diz que ele foi extinto.
