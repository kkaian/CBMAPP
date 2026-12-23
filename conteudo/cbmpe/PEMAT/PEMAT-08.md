# PEMAT-08 — Geometria plana: ângulos, retas, polígonos, circunferências e áreas

## Resumo

| Figura | Área | Perímetro |
|---|---|---|
| **quadrado** | \(\ell^2\) | \(4\ell\) |
| **retângulo** | \(b \cdot h\) | \(2(b + h)\) |
| **paralelogramo** | \(b \cdot h\) | soma dos lados |
| **triângulo** | \(\dfrac{b \cdot h}{2}\) | soma dos lados |
| **triângulo equilátero** | \(\dfrac{\ell^2\sqrt3}{4}\) | \(3\ell\) |
| **losango** | \(\dfrac{D \cdot d}{2}\) | \(4\ell\) |
| **trapézio** | \(\dfrac{(B + b) \cdot h}{2}\) | soma dos lados |
| **círculo** | \(\pi r^2\) | \(2\pi r\) |

- **Soma dos ângulos internos** de um polígono: \((n - 2) \cdot 180°\). Dos **externos**: sempre **360°**.
- **Diagonais:** \(\dfrac{n(n - 3)}{2}\).
- **Ângulo inscrito** = **metade** do central de mesmo arco.
- Dobrou o lado? O perímetro dobra, e a **área quadruplica**.

## Teoria

### 1. Ângulos
| Nome | Medida |
|---|---|
| agudo | menor que 90° |
| reto | 90° |
| obtuso | entre 90° e 180° |
| raso | 180° |

- **Complementares** somam **90°**. **Suplementares** somam **180°**.
- **Opostos pelo vértice** são **iguais**.
- **Bissetriz** divide o ângulo ao meio.
- \(1° = 60'\) e \(1' = 60''\). Assim, \(30{,}5° = 30°30'\).

### 2. Retas paralelas cortadas por uma transversal

<div class="figura"><svg viewBox="0 0 300 160" role="img" aria-label="Duas retas paralelas cortadas por uma transversal, com ângulos a e b" fill="none" stroke="currentColor" stroke-width="1.6" font-size="13"><line x1="15" y1="50" x2="285" y2="50" stroke="#5b9dff"/><line x1="15" y1="115" x2="285" y2="115" stroke="#5b9dff"/><line x1="90" y1="155" x2="215" y2="10" stroke="currentColor"/><text x="202" y="44" fill="#f5b83d" stroke="none" text-anchor="middle">a</text><text x="166" y="44" fill="currentColor" stroke="none" text-anchor="middle">b</text><text x="152" y="66" fill="#f5b83d" stroke="none" text-anchor="middle">a</text><text x="200" y="66" fill="currentColor" stroke="none" text-anchor="middle">b</text><text x="146" y="109" fill="#f5b83d" stroke="none" text-anchor="middle">a</text><text x="110" y="109" fill="currentColor" stroke="none" text-anchor="middle">b</text><text x="96" y="131" fill="#f5b83d" stroke="none" text-anchor="middle">a</text><text x="144" y="131" fill="currentColor" stroke="none" text-anchor="middle">b</text><text x="275" y="44" fill="#5b9dff" stroke="none" text-anchor="middle">r</text><text x="275" y="109" fill="#5b9dff" stroke="none" text-anchor="middle">s</text></svg></div>

Aparecem oito ângulos com só **duas** medidas, \(a\) e \(b\), e \(a + b = 180°\).
- **Correspondentes** e **alternos** (internos ou externos): **iguais**.
- **Colaterais** (mesmo lado da transversal): somam **180°**.

**Atalho:** agudo com agudo, iguais; obtuso com obtuso, iguais; agudo com obtuso, somam 180°.

### 3. Polígonos
| \(n\) | Nome | Soma dos internos | Ângulo interno (regular) |
|---|---|---|---|
| 3 | triângulo | 180° | 60° |
| 4 | quadrilátero | 360° | 90° |
| 5 | pentágono | 540° | 108° |
| 6 | hexágono | 720° | 120° |
| 8 | octógono | 1.080° | 135° |

**Regular:** lados e ângulos iguais. Cada ângulo externo mede \(\tfrac{360°}{n}\), e o interno é \(180°\) menos o externo.

**Exemplo:** cada ângulo externo mede 40°. Então, \(n = 360 \div 40 = 9\) lados, com \(\tfrac{9 \cdot 6}{2} = 27\) diagonais.

### 4. Quadriláteros
- **Paralelogramo:** lados opostos paralelos e iguais; as diagonais se cortam ao meio.
- **Retângulo:** paralelogramo com ângulos retos; diagonais **iguais**.
- **Losango:** paralelogramo com lados iguais; diagonais **perpendiculares**.
- **Quadrado:** é retângulo **e** losango. Diagonal: \(\ell\sqrt2\).
- **Trapézio:** só um par de lados paralelos.

### 5. Áreas com exemplos
- Triângulo de base 10 e altura 6: \(\tfrac{10 \cdot 6}{2} = 30\).
- Trapézio de bases 12 e 8 e altura 5: \(\tfrac{(12 + 8) \cdot 5}{2} = 50\).
- Losango de diagonais 16 e 10: \(\tfrac{16 \cdot 10}{2} = 80\).
- Equilátero de lado 6: \(\tfrac{36\sqrt3}{4} = 9\sqrt3\).

**Altura não é o lado inclinado.** Ela é **perpendicular** à base.

**Hexágono regular** = 6 triângulos equiláteros: área \(\tfrac{6\ell^2\sqrt3}{4}\).

### 6. Circunferência e círculo
**Circunferência** é a linha; **círculo** é a região.
- Comprimento: \(2\pi r\). Área: \(\pi r^2\).
- **Arco** de ângulo \(\alpha\): \(\tfrac{\alpha}{360°} \cdot 2\pi r\). **Setor:** \(\tfrac{\alpha}{360°} \cdot \pi r^2\).
- **Coroa** (entre dois círculos): \(\pi(R^2 - r^2)\).

**Exemplo:** setor de 90° em círculo de raio 8: \(\tfrac14 \cdot 64\pi = 16\pi\).

### 7. Ângulos na circunferência

<div class="figura"><svg viewBox="0 0 300 165" role="img" aria-label="Ângulo central de 110 graus e inscrito de 55 graus sobre o mesmo arco" fill="none" stroke="currentColor" stroke-width="1.6" font-size="13"><circle cx="150" cy="85" r="65" stroke="currentColor" fill="none"/><line x1="150" y1="85" x2="96.8" y2="122.3" stroke="#5b9dff"/><line x1="150" y1="85" x2="203.2" y2="122.3" stroke="#5b9dff"/><line x1="150.0" y1="20.0" x2="96.8" y2="122.3" stroke="#f5b83d"/><line x1="150.0" y1="20.0" x2="203.2" y2="122.3" stroke="#f5b83d"/><circle cx="150" cy="85" r="2" stroke="#5b9dff" fill="#5b9dff"/><text x="150" y="106" fill="#5b9dff" stroke="none" text-anchor="middle">110°</text><text x="150" y="50" fill="#f5b83d" stroke="none" text-anchor="middle">55°</text><text x="60" y="60" fill="#f5b83d" stroke="none" text-anchor="middle">inscrito</text><text x="245" y="150" fill="#5b9dff" stroke="none" text-anchor="middle">central</text></svg></div>

- **Central:** vértice no centro; mede o mesmo que o arco.
- **Inscrito:** vértice na circunferência; mede **metade** do arco.
- Inscrito em **semicircunferência**: sempre **90°**.
- **Tangente** é perpendicular ao raio no ponto de contato.

### 8. Figuras compostas e regiões sombreadas
1. Divida em figuras conhecidas, ou
2. calcule a maior e **subtraia** o que falta.

**Exemplo:** quadrado de lado 10 com um círculo inscrito (raio 5). Cantos: \(100 - 25\pi\). Com \(\pi = 3{,}14\): \(100 - 78{,}5 = 21{,}5\).

### 9. Se o lado muda, o que acontece?
Multiplicou os comprimentos por \(k\): o perímetro é multiplicado por \(k\), e a área, por \(k^2\).

Aumentar o lado do quadrado em 20% aumenta a área em \(1{,}2^2 = 1{,}44\): **44%**.

### 10. Bizus finais
- Externos somam **360°**, qualquer que seja o polígono.
- Mesmo perímetro **não** garante mesma área.
- Diâmetro = 2 × raio: confira qual foi dado.
- Inscrito é metade do central.
- Quadrado é retângulo, mas nem todo retângulo é quadrado.

## Manias da banca

- **Pista ao redor de um campo:** a conta é de **perímetro**, e não de área. Desenhe e marque as medidas.
- **Ponto sobre um lado:** chame a distância de \(x\) e monte a equação do percurso.
- **Afirmações de classificação** (isósceles, ponto médio, número inteiro) depois da conta.
- **Área com unidade errada:** m² e m trocados.
- **Diâmetro dado, raio usado.**
