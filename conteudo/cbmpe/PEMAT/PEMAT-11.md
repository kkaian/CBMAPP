# PEMAT-11 — Triângulos: congruência, semelhança, Tales e relações métricas

## Resumo

- **Existência:** cada lado é **menor que a soma** dos outros dois.
- **Ângulos internos** somam 180°. **Ângulo externo** = soma dos dois internos **não vizinhos**.
- **Congruentes:** mesma forma **e** tamanho. **Semelhantes:** mesma forma, lados **proporcionais**.
- **Razão de semelhança \(k\):** perímetros na razão \(k\); **áreas na razão \(k^2\)**.
- **Tales:** paralelas cortam transversais em segmentos **proporcionais**.
- **Pitágoras:** \(a^2 = b^2 + c^2\), com \(a\) sendo a hipotenusa.

| No triângulo retângulo (altura \(h\), projeções \(m\) e \(n\)) |
|---|
| \(b^2 = a \cdot m\) e \(c^2 = a \cdot n\) |
| \(h^2 = m \cdot n\) |
| \(a \cdot h = b \cdot c\) |

**Trios de Pitágoras:** 3-4-5, 5-12-13, 8-15-17 e múltiplos (6-8-10, 9-12-15).

## Teoria

### 1. Classificação dos triângulos
| Quanto aos lados | Quanto aos ângulos |
|---|---|
| **equilátero:** 3 iguais (e 3 ângulos de 60°) | **acutângulo:** todos agudos |
| **isósceles:** 2 iguais (e os ângulos da base iguais) | **retângulo:** um de 90° |
| **escaleno:** todos diferentes | **obtusângulo:** um maior que 90° |

O maior lado fica **oposto ao maior ângulo**.

### 2. Condição de existência
Lados 3, 4 e 8 **não** formam triângulo: \(3 + 4 < 8\). Basta testar o **maior** lado contra a soma dos outros.

**Exemplo:** dois lados medem 5 e 9. O terceiro fica entre \(9 - 5 = 4\) e \(9 + 5 = 14\), sem incluir os extremos.

### 3. Ângulos do triângulo
**Exemplo:** dois internos medem 50° e 70°. O terceiro mede 60°, e o externo ao lado dele, \(50° + 70° = 120°\).

### 4. Segmentos importantes
| Segmento | O que faz | Encontro |
|---|---|---|
| **mediana** | vértice ao ponto **médio** do lado | baricentro (divide na razão 2:1) |
| **bissetriz** | divide o **ângulo** ao meio | incentro |
| **altura** | perpendicular ao lado | ortocentro |
| **mediatriz** | perpendicular no ponto médio | circuncentro |

No equilátero, os quatro pontos coincidem.

### 5. Congruência
Casos: **LLL**, **LAL**, **ALA** e **LAA\(_o\)** (lado, ângulo e ângulo oposto). Três ângulos iguais (AAA) garantem **semelhança**, e não congruência.

### 6. Semelhança
Basta provar **dois ângulos iguais (AA)**.

**Exemplo da sombra:** um poste faz sombra de 6 m, enquanto uma pessoa de 1,80 m faz sombra de 1,20 m.
\[ \frac{H}{1{,}80} = \frac{6}{1{,}20} \;\Rightarrow\; H = 9 \text{ m} \]

**Áreas:** se os lados estão na razão 2:3, as áreas estão na razão **4:9**.

**Base média:** liga os pontos médios de dois lados; é **paralela** ao terceiro e mede a **metade** dele.

### 7. Teorema de Tales

<div class="figura"><svg viewBox="0 0 300 170" role="img" aria-label="Três paralelas cortadas por duas transversais nos pontos A, B, C e D, E, F" fill="none" stroke="currentColor" stroke-width="1.6" font-size="13"><line x1="20" y1="30" x2="280" y2="30" stroke="#5b9dff"/><line x1="20" y1="78" x2="280" y2="78" stroke="#5b9dff"/><line x1="20" y1="150" x2="280" y2="150" stroke="#5b9dff"/><line x1="110" y1="15" x2="60" y2="165" stroke="currentColor"/><line x1="180" y1="15" x2="235" y2="165" stroke="currentColor"/><text x="93" y="25" fill="currentColor" stroke="none" text-anchor="middle">A</text><text x="77" y="73" fill="currentColor" stroke="none" text-anchor="middle">B</text><text x="53" y="145" fill="currentColor" stroke="none" text-anchor="middle">C</text><text x="198" y="25" fill="currentColor" stroke="none" text-anchor="middle">D</text><text x="215" y="73" fill="currentColor" stroke="none" text-anchor="middle">E</text><text x="242" y="145" fill="currentColor" stroke="none" text-anchor="middle">F</text><text x="78" y="57" fill="#f5b83d" stroke="none" text-anchor="middle">4</text><text x="60" y="117" fill="#f5b83d" stroke="none" text-anchor="middle">6</text><text x="208" y="57" fill="#f5b83d" stroke="none" text-anchor="middle">5</text><text x="236" y="117" fill="#f5b83d" stroke="none" text-anchor="middle">x</text></svg></div>

Retas paralelas determinam em duas transversais segmentos proporcionais:
\[ \frac{AB}{BC} = \frac{DE}{EF} \]
**Exemplo:** \(AB = 4\), \(BC = 6\), \(DE = 5\): \(EF = \tfrac{6 \cdot 5}{4} = 7{,}5\).

### 8. Pitágoras
**Exemplo:** escada de 10 m com o pé a 6 m da parede alcança \(\sqrt{100 - 36} = 8\) m.

**Teste do ângulo** (com \(a\) o maior lado):
- \(a^2 = b^2 + c^2\): retângulo;
- \(a^2 < b^2 + c^2\): acutângulo;
- \(a^2 > b^2 + c^2\): obtusângulo.

**Altura do equilátero:** \(\tfrac{\ell\sqrt3}{2}\).

### 9. Relações métricas no triângulo retângulo

<div class="figura"><svg viewBox="0 0 300 165" role="img" aria-label="Triângulo retângulo com altura h relativa à hipotenusa e projeções m e n" fill="none" stroke="currentColor" stroke-width="1.6" font-size="13"><polygon points="30,135 270,135 116.4,19.8" stroke="currentColor"/><line x1="116.4" y1="19.8" x2="116.4" y2="135" stroke="#f5b83d" stroke-dasharray="4 3"/><text x="128" y="88" fill="#f5b83d" stroke="none" text-anchor="middle">h</text><text x="73" y="130" fill="currentColor" stroke="none" text-anchor="middle">m</text><text x="190" y="130" fill="currentColor" stroke="none" text-anchor="middle">n</text><text x="62" y="72" fill="currentColor" stroke="none" text-anchor="middle">b</text><text x="205" y="72" fill="currentColor" stroke="none" text-anchor="middle">c</text><text x="150" y="155" fill="#5b9dff" stroke="none" text-anchor="middle">a = m + n</text><path d="M108.6 30.2L119 38L126.8 27.6"/></svg></div>

A altura relativa à hipotenusa divide o triângulo em dois **semelhantes** ao original.

**Exemplo:** catetos 6 e 8.
1. Hipotenusa: \(a = 10\).
2. Altura: \(h = \tfrac{6 \cdot 8}{10} = 4{,}8\).
3. Projeções: \(m = \tfrac{36}{10} = 3{,}6\) e \(n = \tfrac{64}{10} = 6{,}4\).
4. Confira: \(3{,}6 \cdot 6{,}4 = 23{,}04 = 4{,}8^2\). ✔

### 10. Lei dos cossenos e lei dos senos
Para triângulos que **não** são retângulos:
\[ a^2 = b^2 + c^2 - 2bc \cos \hat A \qquad\qquad \frac{a}{\operatorname{sen} \hat A} = \frac{b}{\operatorname{sen} \hat B} \]
**Exemplo:** lados 5 e 8, com 60° entre eles: \(a^2 = 25 + 64 - 2 \cdot 40 \cdot \tfrac12 = 49\), e \(a = 7\).

### 11. Bizus finais
- Hipotenusa é o **maior** lado, oposto ao ângulo reto.
- Áreas: razão **ao quadrado**.
- Externo = soma dos **outros** dois.
- Viu 6 e 8? A hipotenusa é 10.
- Sombra, rampa e escada: semelhança ou Pitágoras.

## Manias da banca

- **Escada do caminhão e prédio:** Pitágoras, com a altura do caminhão somada **depois**.
- **Razão dos lados usada como razão das áreas.**
- **AAA tratado como congruência.**
- **Cateto calculado com soma** em vez de subtração dos quadrados.
- **Segmentos de Tales trocados de lado:** mantenha a mesma ordem nas duas frações.
