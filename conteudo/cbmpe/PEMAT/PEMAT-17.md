# PEMAT-17 — Funções exponenciais e logarítmicas

## Resumo

| Potências | Logaritmos |
|---|---|
| \(a^m \cdot a^n = a^{m+n}\) | \(\log (M \cdot N) = \log M + \log N\) |
| \(a^m \div a^n = a^{m-n}\) | \(\log (M \div N) = \log M - \log N\) |
| \((a^m)^n = a^{mn}\) | \(\log M^k = k \log M\) |
| \(a^{-n} = \tfrac{1}{a^n}\) | \(\log_a 1 = 0\) e \(\log_a a = 1\) |
| \(a^{1/n} = \sqrt[n]{a}\) | \(\log_a b = \tfrac{\log b}{\log a}\) |

- **Definição:** \(\log_a b = x \iff a^x = b\). "A que expoente elevo \(a\) para dar \(b\)?"
- **Condições:** \(b > 0\), \(a > 0\) e \(a \ne 1\).
- **Base maior que 1:** crescente. **Base entre 0 e 1:** decrescente, e a desigualdade **inverte**.

## Teoria

### 1. Potências: o que sustenta tudo
- \(2^5 \cdot 2^3 = 2^8 = 256\).
- \(3^{-2} = \tfrac19\).
- \(8^{2/3} = (\sqrt[3]{8})^2 = 4\).

**Cuidado:** \(2^3 + 2^3 = 2 \cdot 2^3 = 2^4\), e não \(2^6\). Somar potências **não** soma expoentes.

### 2. Usar uma potência conhecida
> Se \(5^x = 9\), quanto vale \(5^{0{,}5x + 1}\)?

\[ 5^{0{,}5x} \cdot 5^1 = (5^x)^{0{,}5} \cdot 5 = \sqrt9 \cdot 5 = 15 \]
Não é preciso achar \(x\). Separe o expoente e troque a parte conhecida.

### 3. Função exponencial
\(f(x) = a^x\), com \(a > 0\) e \(a \ne 1\).
- Passa por **(0, 1)**, pois \(a^0 = 1\).
- É **sempre positiva**: não corta o eixo \(x\).
- Cresce se \(a > 1\); decresce se \(0 < a < 1\).

### 4. Equação exponencial
Escreva os dois lados na **mesma base**.
- \(2^{x+1} = 32 = 2^5 \Rightarrow x = 4\).
- \(9^x = 27 \Rightarrow 3^{2x} = 3^3 \Rightarrow x = 1{,}5\).

**Troca de variável:** \(4^x - 6 \cdot 2^x + 8 = 0\). Com \(y = 2^x\): \(y^2 - 6y + 8 = 0\), e \(y = 2\) ou \(4\). Logo, \(x = 1\) ou \(2\).

### 5. Inequação exponencial
- \(2^x > 8 \Rightarrow x > 3\) (base maior que 1: mantém).
- \(\left(\tfrac12\right)^x > \tfrac18 \Rightarrow x < 3\) (base menor que 1: **inverte**).

### 6. Logaritmo
| Pergunta | Resposta |
|---|---|
| \(\log_2 32\) | 5, pois \(2^5 = 32\) |
| \(\log 1.000\) (base 10) | 3 |
| \(\log_3 \tfrac19\) | −2 |
| \(\log_4 8\) | \(\tfrac32\), pois \(4^{3/2} = 8\) |

Base não escrita é **10**. \(\ln\) é o logaritmo de base \(e \approx 2{,}718\).

### 7. Propriedades na prática
Com \(\log 2 = 0{,}30\) e \(\log 3 = 0{,}48\):
- \(\log 6 = 0{,}30 + 0{,}48 = 0{,}78\).
- \(\log 5 = \log \tfrac{10}{2} = 1 - 0{,}30 = 0{,}70\).
- \(\log 8 = 3 \cdot 0{,}30 = 0{,}90\).

**Não existe** propriedade para \(\log (M + N)\).

### 8. Função logarítmica
\(f(x) = \log_a x\) é a **inversa** da exponencial.
- Domínio: \(x > 0\). Imagem: todos os reais.
- Passa por **(1, 0)**.
- Cresce se \(a > 1\); decresce se \(0 < a < 1\).

**Domínio de \(\log (x - 4)\):** \(x - 4 > 0\), ou seja, \(x > 4\).

### 9. Equação logarítmica: teste a resposta
\(\log_2 (x - 1) + \log_2 (x + 1) = 3\)
1. \(\log_2 (x^2 - 1) = 3 \Rightarrow x^2 - 1 = 8 \Rightarrow x = \pm 3\).
2. Com \(x = -3\), haveria logaritmo de número negativo. **Só \(x = 3\)** serve.

### 10. Crescimento e decaimento
\[ Q(t) = Q_0 \cdot b^{\,t/T} \]
**Exemplo:** bactérias dobram a cada 3 h. De 500, em 12 h: \(500 \cdot 2^{12/3} = 500 \cdot 16 = 8.000\).

**Meia-vida:** \(b = \tfrac12\). De 80 mg, com meia-vida de 6 h, restam em 18 h: \(80 \cdot \left(\tfrac12\right)^3 = 10\) mg.

**Quando usar log:** se a incógnita está no **expoente** e as bases não se igualam. \(1{,}5^t = 3 \Rightarrow t = \tfrac{\log 3}{\log 1{,}5} = \tfrac{0{,}48}{0{,}18} \approx 2{,}7\).

### 11. Bizus finais
- Log é **expoente**.
- Base entre 0 e 1: **inverte** o sinal.
- Log de zero ou de negativo não existe.
- Produto vira soma; potência vira multiplicação.
- Teste as soluções da equação logarítmica.

## Manias da banca

- **Expoente separado em partes:** \(a^{0{,}5x + 1} = \sqrt{a^x} \cdot a\).
- **Raiz esquecida:** 0,5 no expoente é raiz quadrada, e não metade.
- **Solução que não respeita o domínio** do logaritmo.
- **Desigualdade não invertida** com base entre 0 e 1.
- **"Dobra a cada T":** o expoente é **tempo ÷ T**.
