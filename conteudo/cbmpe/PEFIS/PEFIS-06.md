# PEFIS-06 — Quantidade de movimento e impulso

## Resumo

\[ \vec Q = m\vec v \qquad\qquad \vec I = \vec F \cdot \Delta t \qquad\qquad \vec I = \Delta\vec Q \]
- As duas são **vetoriais** e têm unidades equivalentes: **kg·m/s = N·s**.
- **Teorema do impulso:** o impulso da resultante é igual à **variação** da quantidade de movimento.
- **Conservação:** sem força externa (ou desprezível no choque), \(\vec Q_{antes} = \vec Q_{depois}\).

| Colisão | Quantidade de movimento | Energia cinética | \(e\) |
|---|---|---|---|
| **elástica** | conserva | **conserva** | 1 |
| **parcialmente elástica** | conserva | perde parte | entre 0 e 1 |
| **inelástica** (saem juntos) | conserva | **perda máxima** | 0 |

**Mais tempo, menos força:** airbag, colete e colchão de salvamento **aumentam o tempo** da parada.

## Teoria

### 1. Quantidade de movimento (momento linear)
Mede a dificuldade de parar um corpo: junta **massa e velocidade**.

**Exemplo:** caminhão de 8.000 kg a 5 m/s: 40.000 kg·m/s. Carro de 1.000 kg a 40 m/s: também 40.000. São igualmente difíceis de parar no mesmo tempo.

**Tem sentido:** adote um lado como positivo. Quem vai para o outro lado tem \(Q\) **negativa**.

**Relação com a energia:** \(E_c = \tfrac{Q^2}{2m}\).

### 2. Impulso
Uma força agindo por um intervalo de tempo.

**Exemplo:** 50 N durante 0,2 s: 10 N·s.

**Força variável:** o impulso é a **área** do gráfico \(F \times t\). Um triângulo de base 0,1 s e altura 600 N dá \(\tfrac{0{,}1 \cdot 600}{2} = 30\) N·s.

### 3. Teorema do impulso
\[ F \cdot \Delta t = m \cdot v - m \cdot v_0 \]
**Exemplo:** bola de 0,4 kg chega a 10 m/s e volta a 15 m/s, em sentido contrário. O contato dura 0,02 s.
1. Positivo na volta: \(\Delta Q = 0{,}4 \cdot 15 - 0{,}4 \cdot (-10) = 10\) kg·m/s.
2. Força média: \(F = \tfrac{10}{0{,}02} = 500\) N.

**Erro comum:** fazer \(15 - 10\). O sentido mudou, então as velocidades se **somam**.

### 4. Por que o colchão de salvamento funciona
A pessoa cai com uma velocidade e precisa chegar a zero. A \(\Delta Q\) é a **mesma** no chão ou no colchão. O que muda é o **tempo**:
\[ F = \frac{\Delta Q}{\Delta t} \]
Tempo 20 vezes maior, força 20 vezes menor. O colchão **não** diminui a variação da quantidade de movimento.

### 5. Conservação
Em um **sistema isolado**, as forças internas (ação e reação) não mudam a quantidade de movimento total.

**Recuo:** um canhão parado de 500 kg dispara um projétil de 5 kg a 200 m/s.
\[ 0 = 5 \cdot 200 + 500 \cdot V \Rightarrow V = -2 \text{ m/s} \]
O sinal mostra que ele vai para trás.

**A mangueira empurra o bombeiro para trás** pelo mesmo motivo: a água ganha quantidade de movimento para a frente.

### 6. Força do jato d'água
\[ F = \text{vazão em massa} \times \text{velocidade} \]
**Exemplo:** 10 L/s (10 kg/s), com a água acelerada do repouso a 30 m/s: \(F = 10 \cdot 30 = 300\) N. É a força que os bombeiros têm de segurar.

### 7. Colisão inelástica: saem juntos
**Exemplo:** carro de 1.000 kg a 20 m/s bate em outro parado, de 1.500 kg, e os dois seguem presos.
\[ 1.000 \cdot 20 = 2.500 \cdot V \Rightarrow V = 8 \text{ m/s} \]
**Energia:** antes, 200.000 J; depois, \(\tfrac{2.500 \cdot 64}{2} = 80.000\) J. Perdem-se 120.000 J em deformação, calor e som.

### 8. Colisão elástica e coeficiente de restituição
\[ e = \frac{\text{velocidade relativa de afastamento}}{\text{velocidade relativa de aproximação}} \]
**Massas iguais em choque elástico frontal:** os corpos **trocam** de velocidade.

**Exemplo:** aproximam-se a 10 m/s, um em relação ao outro, e se afastam a 6 m/s: \(e = 0{,}6\).

### 9. Colisão em duas dimensões
Conserve **cada eixo** separadamente.

**Exemplo:** dois carros iguais, a 30 km/h (leste) e 40 km/h (norte), batem e saem juntos. Cada componente cai à metade: 15 e 20. Velocidade: \(\sqrt{15^2 + 20^2} = 25\) km/h.

### 10. Bizus finais
- Rebateu? **Some** as velocidades.
- \(Q\) se conserva em **toda** colisão; a energia cinética, só na **elástica**.
- Junto = inelástica = perda máxima (e não total).
- Área de \(F \times t\) = impulso. Área de \(F \times d\) = trabalho.
- N·s e kg·m/s são a mesma unidade.

## Manias da banca

- **"O colchão reduz a quantidade de movimento":** não. Aumenta o tempo e reduz a **força**.
- **Energia e quantidade de movimento trocadas** nas colisões.
- **Sinal ignorado** em sentidos opostos.
- **Massa do conjunto** esquecida quando saem juntos.
- **Gramas na conta:** passe para kg.
