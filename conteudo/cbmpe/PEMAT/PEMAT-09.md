# PEMAT-09 — Geometria espacial: áreas e volumes

## Resumo

| Sólido | Volume | Área total |
|---|---|---|
| **cubo** | \(a^3\) | \(6a^2\) |
| **paralelepípedo** | \(a \cdot b \cdot c\) | \(2(ab + ac + bc)\) |
| **prisma** | área da base × altura | laterais + 2 bases |
| **cilindro** | \(\pi r^2 h\) | \(2\pi r h + 2\pi r^2\) |
| **pirâmide** | \(\dfrac{A_b \cdot h}{3}\) | laterais + base |
| **cone** | \(\dfrac{\pi r^2 h}{3}\) | \(\pi r g + \pi r^2\) |
| **esfera** | \(\dfrac{4\pi r^3}{3}\) | \(4\pi r^2\) |

- **Ponta = um terço:** cone e pirâmide têm \(\tfrac13\) do volume do cilindro e do prisma de mesma base e altura.
- **1 m³ = 1.000 L** e **1 dm³ = 1 L**.
- Dobrou todas as medidas? Área **×4**, volume **×8**.

## Teoria

### 1. Área lateral, área total e volume
- **Área:** superfície. Serve para tinta, chapa, revestimento. Unidade: m².
- **Volume:** espaço interno. Serve para água, areia, concreto. Unidade: m³.

**Relação de Euler** (poliedros convexos): \(V - A + F = 2\), com vértices, arestas e faces. Cubo: \(8 - 12 + 6 = 2\).

### 2. Cubo e paralelepípedo
- Diagonal do cubo: \(a\sqrt3\). Do paralelepípedo: \(\sqrt{a^2 + b^2 + c^2}\).

**Exemplo:** cisterna de 4 m × 3 m × 2 m: \(V = 24\) m³ = **24.000 litros**.

**Sem tampa:** tire uma face da área. Caixa de 4 × 3 × 2 aberta em cima: \(2(4 \cdot 2 + 3 \cdot 2) + 4 \cdot 3 = 28 + 12 = 40\) m².

### 3. Prisma
Duas bases iguais e paralelas, e faces laterais retangulares (no prisma reto).

**Exemplo:** prisma de base triangular retângula com catetos 3 e 4 e altura 10: base \(= 6\), volume \(= 60\).

### 4. Cilindro

<div class="figura"><svg viewBox="0 0 300 140" role="img" aria-label="Cilindro e sua lateral aberta em um retângulo de lados 2πr e h" fill="none" stroke="currentColor" stroke-width="1.6" font-size="13"><ellipse cx="60" cy="30" rx="35" ry="10"/><path d="M25 30V110A35 10 0 0 0 95 110V30"/><line x1="60" y1="30" x2="95" y2="30" stroke="#f5b83d"/><text x="77" y="14" fill="#f5b83d" stroke="none" text-anchor="middle">r</text><text x="108" y="74" fill="#5b9dff" stroke="none" text-anchor="middle">h</text><text x="135" y="74" fill="currentColor" stroke="none" text-anchor="middle">→</text><rect x="160" y="30" width="115" height="80" stroke="#5b9dff"/><text x="217" y="128" fill="currentColor" stroke="none" text-anchor="middle">2πr</text><text x="286" y="74" fill="#5b9dff" stroke="none" text-anchor="middle">h</text></svg></div>

Aberta, a lateral vira um **retângulo** de lados \(2\pi r\) e \(h\).

**Exemplo:** tanque de raio 2 m e altura 5 m, com \(\pi = 3\): \(V = 3 \cdot 4 \cdot 5 = 60\) m³ = 60.000 L.

**Equilátero:** altura igual ao **diâmetro**.

### 5. Mudar de recipiente: o volume não muda
> Um cilindro de raio \(R\) tem líquido até a altura de 9 m. Todo o líquido passa para outro de raio \(3R\). Que altura atinge?

\[ \pi R^2 \cdot 9 = \pi (3R)^2 \cdot h \;\Rightarrow\; 9R^2 = 9R^2 h \;\Rightarrow\; h = 1 \text{ m} \]
Raio **3** vezes maior, altura **9** vezes menor: a altura cai com o **quadrado** do raio.

### 6. Pirâmide e cone
- **Pirâmide:** \(V = \tfrac{A_b \cdot h}{3}\). A altura cai no centro da base; o **apótema** é a altura da face lateral.
- **Cone:** geratriz \(g\), raio \(r\) e altura \(h\) formam um triângulo retângulo: \(g^2 = r^2 + h^2\).

**Exemplo:** cone de raio 3 e altura 4: \(g = 5\); \(V = \tfrac{9\pi \cdot 4}{3} = 12\pi\); área lateral \(= \pi \cdot 3 \cdot 5 = 15\pi\).

### 7. Esfera
**Exemplo:** raio 3: \(V = \tfrac{4\pi \cdot 27}{3} = 36\pi\) e área \(= 36\pi\). Os números coincidem só nesse raio.

**Semiesfera:** metade do volume. A área total é \(3\pi r^2\): metade da casca mais o círculo.

### 8. Objeto mergulhado
O nível sobe o equivalente ao **volume do objeto**.

**Exemplo:** aquário de base 50 cm × 40 cm. Uma pedra faz a água subir 3 cm. Volume da pedra: \(50 \cdot 40 \cdot 3 = 6.000\) cm³ = 6 L.

### 9. Escala nas medidas
Comprimentos × \(k\): área × \(k^2\), volume × \(k^3\).

Só o **raio** do cilindro dobrou: volume × 4. Só a **altura** dobrou: volume × 2.

### 10. Bizus finais
- Tem ponta? **Divida por 3**.
- m³ para litros: **× 1.000**.
- cm³ = mL.
- Transferiu líquido: **iguale os volumes**.
- \(\pi\) some quando aparece dos dois lados.

## Manias da banca

- **Líquido que passa de um reservatório para outro:** iguale os volumes. O erro é dividir pela razão dos raios, sem elevar ao quadrado.
- **Diâmetro × raio.**
- **m³ × litros** nas alternativas.
- **"Sem tampa"** escondido no enunciado.
- **Terço esquecido** no cone e na pirâmide.
