# PEMAT-12 — Trigonometria do ângulo agudo

## Resumo

\[ \operatorname{sen} = \frac{\text{oposto}}{\text{hipotenusa}} \qquad \cos = \frac{\text{adjacente}}{\text{hipotenusa}} \qquad \operatorname{tg} = \frac{\text{oposto}}{\text{adjacente}} \]

| | 30° | 45° | 60° |
|---|---|---|---|
| **sen** | \(\tfrac12\) | \(\tfrac{\sqrt2}{2}\) | \(\tfrac{\sqrt3}{2}\) |
| **cos** | \(\tfrac{\sqrt3}{2}\) | \(\tfrac{\sqrt2}{2}\) | \(\tfrac12\) |
| **tg** | \(\tfrac{\sqrt3}{3}\) | \(1\) | \(\sqrt3\) |

- \(\operatorname{sen}^2 x + \cos^2 x = 1\) e \(\operatorname{tg} x = \dfrac{\operatorname{sen} x}{\cos x}\)
- **Complementares:** \(\operatorname{sen} 30° = \cos 60°\).
- **SOH-CAH-TOA:** seno = O/H; cosseno = A/H; tangente = O/A.

## Teoria

### 1. Os lados mudam de nome conforme o ângulo

<div class="figura"><svg viewBox="0 0 300 165" role="img" aria-label="Triângulo retângulo com hipotenusa, cateto oposto e cateto adjacente ao ângulo x" fill="none" stroke="currentColor" stroke-width="1.6" font-size="13"><polygon points="40,135 240,135 240,25" stroke="currentColor"/><path d="M228 135V123H240"/><path d="M75 135A35 35 0 0 0 70.7 118.1"/><text x="88" y="128" fill="#f5b83d" stroke="none" text-anchor="middle">x</text><text x="110" y="62" fill="currentColor" stroke="none" text-anchor="middle">hipotenusa</text><text x="140" y="155" fill="#5b9dff" stroke="none" text-anchor="middle">adjacente a x</text><text x="246" y="84" fill="#f5b83d" stroke="none" text-anchor="start">oposto</text></svg></div>

- **Hipotenusa:** oposta ao ângulo reto. Não muda.
- **Cateto oposto:** de frente para o ângulo escolhido.
- **Cateto adjacente:** encosta no ângulo e não é a hipotenusa.

Trocou o ângulo agudo, oposto e adjacente trocam de papel. Por isso, o seno de um é o cosseno do outro.

### 2. Seno, cosseno e tangente
**Exemplo:** catetos 3 e 4, hipotenusa 5. Para o ângulo oposto ao 3:
\[ \operatorname{sen} = \tfrac35 = 0{,}6 \qquad \cos = \tfrac45 = 0{,}8 \qquad \operatorname{tg} = \tfrac34 = 0{,}75 \]
Em ângulo agudo, seno e cosseno ficam **entre 0 e 1**. A tangente pode passar de 1.

### 3. De onde vem a tabela
- **30° e 60°:** corte um triângulo equilátero de lado 2 pela altura. Sobram os lados 1, \(\sqrt3\) e 2.
- **45°:** corte um quadrado de lado 1 pela diagonal. Sobram os lados 1, 1 e \(\sqrt2\).

**Como lembrar:** no seno, 1, 2, 3 (sob raiz) sobre 2. No cosseno, 3, 2, 1.

### 4. Que razão usar?
| Tenho | Quero | Uso |
|---|---|---|
| hipotenusa | oposto | **seno** |
| hipotenusa | adjacente | **cosseno** |
| adjacente | oposto | **tangente** |

### 5. Exemplo: escada mecânica
> Uma escada de 30 m forma 60° com o solo, e sua base está a 2 m de altura. Que altura alcança? Use \(\sqrt3 = 1{,}7\).

1. A escada é a hipotenusa, e quero o oposto: seno.
2. \(h = 30 \cdot \tfrac{\sqrt3}{2} = 15 \cdot 1{,}7 = 25{,}5\) m.
3. Some a base: \(25{,}5 + 2 = \mathbf{27{,}5}\) m.

### 6. Exemplo: ângulo de elevação
> A 40 m de uma torre, vê-se o topo sob ângulo de 45°. Qual a altura, se os olhos estão a 1,6 m do chão?

\(\operatorname{tg} 45° = 1\), então a parte acima dos olhos mede 40 m. Total: **41,6 m**.

**Elevação:** olhar para cima, a partir da horizontal. **Depressão:** olhar para baixo, também a partir da **horizontal**.

### 7. Duas observações do mesmo alvo
> De um ponto, vê-se o topo sob 30°. Andando 20 m na direção dele, sob 60°. Qual a altura?

O triângulo formado pelos dois pontos e o topo tem ângulos de 30°, 120° e 30°: é **isósceles**. A distância do segundo ponto ao topo é 20 m. Então, \(h = 20 \cdot \operatorname{sen} 60° = 10\sqrt3\) m.

### 8. Relação fundamental
Dado \(\operatorname{sen} x = 0{,}6\), com \(x\) agudo:
\[ \cos x = \sqrt{1 - 0{,}36} = 0{,}8 \qquad \operatorname{tg} x = \tfrac{0{,}6}{0{,}8} = 0{,}75 \]

### 9. Rampas e inclinação
**Inclinação** = subida ÷ avanço horizontal = **tangente** do ângulo. Rampa de 8% sobe 8 cm a cada 100 cm na horizontal.

### 10. Bizus finais
- Ângulo maior: seno maior e cosseno **menor**.
- tg 45° = 1: altura igual à distância.
- 30°: o cateto oposto é **metade** da hipotenusa.
- \(\sqrt2 \approx 1{,}4\) e \(\sqrt3 \approx 1{,}7\).
- Some a altura de onde se observa.

## Manias da banca

- **Escada, mangueira esticada ou cabo:** é a **hipotenusa**.
- **Altura do caminhão ou do observador** esquecida: a conta sem ela aparece nas opções.
- **Seno e cosseno trocados** quando o ângulo é com a parede, e não com o solo.
- **Resposta com raiz** × valor aproximado: veja se o enunciado dá \(\sqrt3\).
- **Ângulo de depressão** medido com a vertical, por engano.
