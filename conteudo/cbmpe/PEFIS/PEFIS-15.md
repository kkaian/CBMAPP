# PEFIS-15 — Óptica geométrica: espelhos, lentes e refração

## Complemento

### Espelhos esféricos
- **Côncavo:** espelha por **dentro** (maquiagem, dentista, farol). **Convexo:** por **fora** (garagem, ônibus, retrovisor externo).
- Centro **C**, foco **F** e vértice **V**: \(f = \tfrac{R}{2}\).

**Raios que resolvem o desenho:**
1. paralelo ao eixo → volta pelo **foco**;
2. pelo foco → volta **paralelo**;
3. pelo centro → volta **sobre si mesmo**.


<div class="figura"><svg viewBox="0 0 300 155" role="img" aria-label="Espelho côncavo com objeto além do centro e imagem real, invertida e menor entre o centro e o foco" fill="none" stroke="currentColor" stroke-width="1.6" font-size="13"><path d="M262 15Q278 80 262 145"/><line x1="20" y1="80" x2="272" y2="80" stroke="currentColor"/><circle cx="210" cy="80" r="2.5" fill="currentColor"/><text x="210" y="72" fill="currentColor" stroke="none" text-anchor="middle">F</text><circle cx="150" cy="80" r="2.5" fill="currentColor"/><text x="150" y="97" fill="currentColor" stroke="none" text-anchor="middle">C</text><circle cx="270" cy="80" r="2.5" fill="currentColor"/><text x="282" y="97" fill="currentColor" stroke="none" text-anchor="middle">V</text><line x1="120" y1="80" x2="120" y2="40" stroke="#5b9dff"/><line x1="120" y1="40" x2="123.6" y2="46.0" stroke="#5b9dff"/><line x1="120" y1="40" x2="116.4" y2="46.0" stroke="#5b9dff"/><text x="112" y="34" fill="#5b9dff" stroke="none" text-anchor="middle">objeto</text><line x1="170.0" y1="80" x2="170.0" y2="106.7" stroke="#f5b83d"/><line x1="170.0" y1="106.7" x2="166.4" y2="100.7" stroke="#f5b83d"/><line x1="170.0" y1="106.7" x2="173.6" y2="100.7" stroke="#f5b83d"/><text x="166.0" y="121.7" fill="#f5b83d" stroke="none" text-anchor="middle">imagem</text><line x1="120" y1="40" x2="268" y2="40" stroke="#5b9dff" stroke-dasharray="4 3"/><line x1="268" y1="40" x2="170.0" y2="106.7" stroke="#5b9dff" stroke-dasharray="4 3"/><line x1="120" y1="40" x2="267" y2="106.7" stroke="#f5b83d" stroke-dasharray="4 3"/><line x1="267" y1="106.7" x2="170.0" y2="106.7" stroke="#f5b83d" stroke-dasharray="4 3"/></svg></div>


| Objeto diante do **côncavo** | Imagem |
|---|---|
| além de C | real, invertida, **menor** |
| em C | real, invertida, **igual** |
| entre C e F | real, invertida, **maior** |
| em F | **não se forma** (raios paralelos) |
| entre F e V | **virtual, direita, maior** |

**Convexo:** sempre **virtual, direita e menor**. Aumenta o campo de visão.

### Equação de Gauss
\[ \frac1f = \frac1p + \frac{1}{p'} \qquad\qquad A = \frac{i}{o} = -\frac{p'}{p} \]
| Grandeza | Positivo | Negativo |
|---|---|---|
| \(f\) | côncavo; lente **convergente** | convexo; lente **divergente** |
| \(p'\) | imagem **real** | imagem **virtual** |
| \(A\) | direita | invertida |

**Exemplo:** côncavo com \(f = 20\) cm, objeto a 60 cm. \(\tfrac{1}{p'} = \tfrac{1}{20} - \tfrac{1}{60} = \tfrac{1}{30}\): \(p' = 30\) cm, real. \(A = -\tfrac{30}{60} = -\tfrac12\): invertida e com metade do tamanho.

A mesma equação vale para **lentes**.

### Índice de refração
\[ n = \frac{c}{v} \qquad\qquad n_1 \operatorname{sen}\theta_1 = n_2 \operatorname{sen}\theta_2 \]
- \(n\) é **sempre \(\ge 1\)** e não tem unidade. Vácuo: 1; água: 1,33; vidro: cerca de 1,5.
- Quanto **maior** \(n\), **menor** a velocidade da luz.
- Entrou em meio **mais** refringente: **aproxima-se** da normal.
- Na refração, a **frequência não muda**; mudam a velocidade e o comprimento de onda.

**Exemplo:** luz a \(2 \times 10^8\) m/s em um vidro: \(n = \tfrac{3 \times 10^8}{2 \times 10^8} = 1{,}5\).

### Reflexão total
Precisa de **duas** condições: ir do meio **mais** para o **menos** refringente e passar do **ângulo limite**.
\[ \operatorname{sen} L = \frac{n_{menor}}{n_{maior}} \]
É o que mantém a luz na **fibra óptica** e o que faz a miragem no asfalto quente.

### Profundidade aparente
Vista de cima, a piscina parece **mais rasa**. Vista de frente: \(\dfrac{h_{aparente}}{h_{real}} = \dfrac{n_{ar}}{n_{água}}\). Com 2 m reais, parece ter cerca de 1,5 m. Para resgatar um objeto no fundo, mire **abaixo** de onde ele parece estar.

### Dispersão
A luz branca se separa em cores porque cada cor tem um índice um pouco diferente. O **violeta** desvia **mais**; o **vermelho**, menos. Acontece no prisma e no arco-íris.

### Instrumentos ópticos
| Instrumento | Lentes ou espelhos | Imagem |
|---|---|---|
| **lupa** | 1 convergente, objeto **antes do foco** | virtual, direita, maior |
| **câmera e olho** | convergente | real, invertida, menor |
| **projetor** | convergente | real, invertida, maior |
| **microscópio** | 2 convergentes | virtual, invertida, muito maior |
| **luneta** | 2 convergentes | virtual, invertida; aproxima o que está longe |
| **telescópio refletor** | espelho côncavo e lente | aproxima o que está longe |

**Vergência:** \(V = \tfrac1f\), com \(f\) em metros, em **dioptrias** (o "grau"). \(f = 0{,}5\) m dá 2 di.

## Manias da banca

- **Convexo que "amplia":** a imagem é sempre **menor**.
- **Índice menor que 1:** impossível.
- **Miopia × hipermetropia:** míope usa **divergente**; hipermetrope, **convergente**.
- **Refração muda a frequência?** Não.
- **Reflexão total do ar para a água:** não ocorre.
- **Imagem real aparece "dentro" do espelho?** Essa é a virtual.
