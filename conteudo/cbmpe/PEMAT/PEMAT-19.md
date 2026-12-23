# PEMAT-19 — Ciclo trigonométrico e funções trigonométricas

## Resumo

- **Radianos:** \(180° = \pi\) rad. Graus → rad: \(\times \tfrac{\pi}{180}\).
- No ciclo de raio 1: **cosseno** no eixo **horizontal**, **seno** no **vertical**.

| Quadrante | Ângulos | sen | cos | tg |
|---|---|---|---|---|
| 1º | 0° a 90° | + | + | + |
| 2º | 90° a 180° | **+** | − | − |
| 3º | 180° a 270° | − | − | **+** |
| 4º | 270° a 360° | − | **+** | − |

- \(-1 \le \operatorname{sen} x \le 1\) e \(-1 \le \cos x \le 1\).
- Período de seno e cosseno: \(2\pi\). Da tangente: \(\pi\).
- Em \(y = a + b \operatorname{sen}(cx)\): imagem de \(a - \lvert b \rvert\) a \(a + \lvert b \rvert\); período \(\tfrac{2\pi}{\lvert c \rvert}\).

## Teoria

### 1. Graus e radianos
| Graus | 30° | 45° | 60° | 90° | 180° | 270° | 360° |
|---|---|---|---|---|---|---|---|
| rad | \(\tfrac{\pi}{6}\) | \(\tfrac{\pi}{4}\) | \(\tfrac{\pi}{3}\) | \(\tfrac{\pi}{2}\) | \(\pi\) | \(\tfrac{3\pi}{2}\) | \(2\pi\) |

**Exemplo:** \(150° = 150 \cdot \tfrac{\pi}{180} = \tfrac{5\pi}{6}\).

**Comprimento de arco**, com o ângulo em radianos: \(\ell = \alpha \cdot r\).

### 2. O ciclo trigonométrico

<div class="figura"><svg viewBox="0 0 300 190" role="img" aria-label="Ciclo trigonométrico com cosseno na horizontal e seno na vertical" fill="none" stroke="currentColor" stroke-width="1.6" font-size="13"><circle cx="150" cy="95" r="70" stroke="currentColor" fill="none"/><line x1="60" y1="95" x2="245" y2="95" stroke="currentColor"/><line x1="150" y1="180" x2="150" y2="10" stroke="currentColor"/><line x1="150" y1="95" x2="203.6" y2="50.0" stroke="currentColor"/><line x1="150" y1="95" x2="203.6" y2="95" stroke="#5b9dff"/><line x1="203.6" y1="95" x2="203.6" y2="50.0" stroke="#f5b83d"/><text x="178" y="110" fill="#5b9dff" stroke="none" text-anchor="middle">cos x</text><text x="224" y="66" fill="#f5b83d" stroke="none" text-anchor="start">sen x</text><text x="167" y="90" fill="currentColor" stroke="none" text-anchor="middle">x</text><text x="200" y="28" fill="currentColor" stroke="none" text-anchor="middle">1º</text><text x="95" y="28" fill="currentColor" stroke="none" text-anchor="middle">2º</text><text x="95" y="170" fill="currentColor" stroke="none" text-anchor="middle">3º</text><text x="200" y="170" fill="currentColor" stroke="none" text-anchor="middle">4º</text><text x="238" y="110" fill="currentColor" stroke="none" text-anchor="middle">0°</text><text x="135" y="20" fill="currentColor" stroke="none" text-anchor="middle">90°</text><text x="62" y="110" fill="currentColor" stroke="none" text-anchor="middle">180°</text><text x="170" y="184" fill="currentColor" stroke="none" text-anchor="middle">270°</text></svg></div>

Raio 1, centro na origem, começo no ponto (1, 0), sentido **anti-horário** positivo. Cada ângulo marca um ponto \((\cos x, \operatorname{sen} x)\).

| | 0° | 90° | 180° | 270° |
|---|---|---|---|---|
| sen | 0 | 1 | 0 | −1 |
| cos | 1 | 0 | −1 | 0 |
| tg | 0 | não existe | 0 | não existe |

### 3. Arcos côngruos
Param no mesmo ponto: diferem por voltas de 360°.

**Exemplo:** \(1.110° = 3 \cdot 360° + 30°\). Logo, \(\operatorname{sen} 1.110° = \operatorname{sen} 30° = \tfrac12\).

Negativo: \(-60°\) equivale a \(300°\).

### 4. Redução ao 1º quadrante
Ache o ângulo de referência e ponha o **sinal do quadrante**.
| Quadrante | Referência | Exemplo |
|---|---|---|
| 2º | \(180° - x\) | \(\operatorname{sen} 150° = +\operatorname{sen} 30° = \tfrac12\) |
| 3º | \(x - 180°\) | \(\cos 240° = -\cos 60° = -\tfrac12\) |
| 4º | \(360° - x\) | \(\operatorname{sen} 300° = -\operatorname{sen} 60° = -\tfrac{\sqrt3}{2}\) |

### 5. Relação fundamental com sinal
**Exemplo:** \(\operatorname{sen} x = \tfrac35\), com \(x\) no **2º** quadrante. \(\cos^2 x = 1 - \tfrac{9}{25} = \tfrac{16}{25}\). No 2º, o cosseno é negativo: \(\cos x = -\tfrac45\), e \(\operatorname{tg} x = -\tfrac34\).

### 6. Função seno e função cosseno
| | seno | cosseno |
|---|---|---|
| em \(x = 0\) | 0 | 1 |
| máximo em | \(\tfrac{\pi}{2}\) | \(0\) |
| período | \(2\pi\) | \(2\pi\) |
| simetria | ímpar: \(\operatorname{sen}(-x) = -\operatorname{sen} x\) | par: \(\cos(-x) = \cos x\) |

O cosseno é o seno **adiantado** em \(\tfrac{\pi}{2}\).

### 7. Função tangente
Não existe onde o cosseno é zero (90°, 270°…). O período é \(\pi\), e a imagem, todos os reais.

### 8. Amplitude, deslocamento e período
\[ y = a + b \operatorname{sen}(cx) \]
- \(a\): sobe ou desce o gráfico (valor médio).
- \(\lvert b \rvert\): **amplitude**.
- \(c\): muda o período, que vale \(\tfrac{2\pi}{\lvert c \rvert}\).

**Exemplo:** \(y = 3 + 2\operatorname{sen}(4x)\): vai de 1 a 5, com período \(\tfrac{2\pi}{4} = \tfrac{\pi}{2}\).

### 9. Exemplo: a maré
> A altura da maré, em metros, é \(h(t) = 1{,}5 + 0{,}8 \cos\left(\tfrac{\pi t}{6}\right)\), com \(t\) em horas.

- Máxima: \(1{,}5 + 0{,}8 = 2{,}3\) m. Mínima: \(1{,}5 - 0{,}8 = 0{,}7\) m.
- Período: \(2\pi \div \tfrac{\pi}{6} = 12\) horas.
- Em \(t = 3\): \(\cos \tfrac{\pi}{2} = 0\), e \(h = 1{,}5\) m.

### 10. Equações simples
\(\operatorname{sen} x = \tfrac12\), de 0° a 360°: **30°** e **150°**. O seno é positivo no 1º e no 2º quadrantes.

\(\cos x = -\tfrac12\): **120°** e **240°**.

### 11. Soma de arcos
\[ \operatorname{sen}(a + b) = \operatorname{sen} a \cos b + \operatorname{sen} b \cos a \qquad \cos(a + b) = \cos a \cos b - \operatorname{sen} a \operatorname{sen} b \]
**Arco duplo:** \(\operatorname{sen} 2a = 2 \operatorname{sen} a \cos a\) e \(\cos 2a = \cos^2 a - \operatorname{sen}^2 a\).

### 12. Bizus finais
- Sinais positivos: 1º **todos**, 2º **seno**, 3º **tangente**, 4º **cosseno**.
- Máximo de \(a + b\operatorname{sen}\): \(a + \lvert b \rvert\).
- Período: \(2\pi\) dividido pelo número que multiplica \(x\).
- \(\pi\) rad = 180°. O número \(\pi\) é 3,14; o ângulo \(\pi\) é meia-volta.
- Duas soluções por volta, em geral.

## Manias da banca

- **Fenômeno periódico** (maré, roda-gigante, temperatura): pede máximo, mínimo ou período.
- **Sinal do quadrante esquecido.**
- **Período calculado com multiplicação** em vez de divisão.
- **Só a solução do 1º quadrante.**
- **Seno maior que 1:** impossível.
