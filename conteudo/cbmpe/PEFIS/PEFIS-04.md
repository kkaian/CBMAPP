# PEFIS-04 — Projéteis e movimento circular

## Complemento

### Na AOCP: o jato que precisa atingir um alvo alto
> O jato sai com \(\operatorname{sen}\theta = 0{,}8\) e \(\cos\theta = 0{,}6\). O alvo está a 30 m de distância e 20 m de altura. Qual a velocidade?

1. Horizontal (MRU): \(30 = v \cdot 0{,}6 \cdot t\), então \(v \cdot t = 50\).
2. Vertical (MUV): \(20 = v \cdot 0{,}8 \cdot t - 5t^2\).
3. Troque \(vt\) por 50: \(20 = 40 - 5t^2\), e \(t = 2\) s.
4. \(v = 50 \div 2 = \mathbf{25}\) m/s.

**Truque:** isole \(vt\) na horizontal e leve o bloco inteiro para a vertical.

### Fórmulas do lançamento oblíquo
| Grandeza | Fórmula |
|---|---|
| tempo de subida | \(\dfrac{v_0 \operatorname{sen}\theta}{g}\) |
| altura máxima | \(\dfrac{(v_0 \operatorname{sen}\theta)^2}{2g}\) |
| alcance, no mesmo nível | \(\dfrac{v_0^2 \operatorname{sen} 2\theta}{g}\) |

- Alcance máximo: **45°**. Ângulos complementares (30° e 60°) têm o **mesmo** alcance.
- No ponto mais alto, a velocidade **não** é zero: sobra a horizontal.

### Partícula em campo magnético também faz MCU
O caminho em \(n\) voltas é \(n \cdot 2\pi R\). Questões misturam os dois assuntos (veja *Magnetismo*).

## Manias da banca

- **Alvo acima da saída do jato:** a fórmula do alcance não serve.
- **Seno e cosseno dados prontos:** use-os, sem procurar o ângulo.
- **Velocidade nula no topo:** só a vertical.
- **Aceleração no MCU:** existe e aponta para o centro.
- **rpm × Hz:** divida por 60.
