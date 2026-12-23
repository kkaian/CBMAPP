# PEFIS-20 — Gases ideais, termodinâmica e máquinas térmicas

## Resumo

\[ \frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2} \qquad\qquad pV = nRT \qquad\qquad \Delta U = Q - \tau \]
**Temperatura sempre em kelvin:** \(T_K = T_C + 273\).

| Transformação | Constante | Relação |
|---|---|---|
| **isotérmica** (Boyle) | temperatura | \(p_1V_1 = p_2V_2\) |
| **isobárica** (Charles e Gay-Lussac) | pressão | \(\tfrac{V_1}{T_1} = \tfrac{V_2}{T_2}\) |
| **isovolumétrica** (isocórica) | volume | \(\tfrac{p_1}{T_1} = \tfrac{p_2}{T_2}\) |
| **adiabática** | sem troca de calor | \(Q = 0\) |

- **1ª lei:** energia se conserva. **2ª lei:** nenhuma máquina transforma **todo** o calor em trabalho.
- **Rendimento:** \(\eta = \dfrac{\tau}{Q_q} = 1 - \dfrac{Q_f}{Q_q}\). **Máximo (Carnot):** \(\eta = 1 - \dfrac{T_f}{T_q}\).

## Teoria

### 1. Gás ideal e as variáveis de estado
Gás ideal: partículas pontuais, em movimento caótico, que só interagem nos **choques**. Gases reais se aproximam disso em **baixa pressão e alta temperatura**.

- **Pressão:** choques nas paredes. **Temperatura:** agitação média. **Volume:** o do recipiente.
- **CNTP** clássica: 0 °C e 1 atm. Um mol ocupa cerca de **22,4 L**.

### 2. Equação geral
**Exemplo:** cilindro com 10 L a 27 °C e 2 atm. O gás passa a 20 L e 127 °C. Qual a pressão?
1. \(T_1 = 300\) K e \(T_2 = 400\) K.
2. \(\tfrac{2 \cdot 10}{300} = \tfrac{p_2 \cdot 20}{400}\), e \(p_2 = \tfrac{20 \cdot 400}{300 \cdot 20} \approx 1{,}33\) atm.

Pressão e volume podem ficar em qualquer unidade, desde que a **mesma** dos dois lados. Temperatura, não: **só kelvin**.

### 3. Isotérmica
Dobrar o volume **reduz a pressão à metade**. O gráfico \(p \times V\) é uma **hipérbole**.

**Exemplo:** cilindro de mergulho de 10 L a 200 atm. À pressão de 1 atm, o ar ocupa \(10 \cdot 200 = 2.000\) L.

### 4. Isobárica
Aquecer aumenta o volume, na mesma proporção da temperatura **em kelvins**. De 27 °C para 327 °C (300 K → 600 K), o volume **dobra**. É assim que o balão de ar quente fica menos denso e sobe.

### 5. Isovolumétrica: o botijão no fogo
Recipiente rígido: a pressão sobe com a temperatura. De 27 °C para 627 °C (300 K → 900 K), a pressão do **gás** fica **três vezes** maior. Extintores e cilindros podem se romper. (No botijão com GLP líquido, a pressão sobe ainda mais, pela vaporização.)

### 6. Equação de Clapeyron
\[ pV = nRT \qquad R = 0{,}082\ \tfrac{\text{atm·L}}{\text{mol·K}} = 8{,}31\ \tfrac{\text{J}}{\text{mol·K}} \]
**Exemplo:** 2 mol a 300 K em 24,6 L: \(p = \tfrac{2 \cdot 0{,}082 \cdot 300}{24{,}6} = 2\) atm.

### 7. Trabalho de um gás
A pressão constante: \(\tau = p \cdot \Delta V\).
- **Expande:** trabalho **positivo** (o gás empurra). **Comprime:** **negativo**.
- Em geral, é a **área** sob o gráfico \(p \times V\). Volume constante: trabalho **zero**.

**Exemplo:** \(2 \times 10^5\) Pa, de 0,1 m³ para 0,3 m³: \(\tau = 2 \times 10^5 \cdot 0{,}2 = 4 \times 10^4\) J.

### 8. Energia interna e 1ª lei
A energia interna de um gás ideal depende **só da temperatura**.
\[ \Delta U = Q - \tau \]
| Grandeza | Positiva | Negativa |
|---|---|---|
| \(Q\) | o gás **recebe** calor | cede |
| \(\tau\) | o gás **se expande** | é comprimido |
| \(\Delta U\) | **esquenta** | esfria |

**Exemplo:** recebe 500 J e realiza 200 J de trabalho: \(\Delta U = 300\) J. Esquentou.

### 9. A 1ª lei em cada transformação
| Transformação | Consequência |
|---|---|
| isotérmica | \(\Delta U = 0\), então \(Q = \tau\) |
| isovolumétrica | \(\tau = 0\), então \(\Delta U = Q\) |
| **adiabática** | \(Q = 0\), então \(\Delta U = -\tau\) |

**Expansão adiabática esfria:** o spray e o CO₂ do extintor saem gelados. **Compressão adiabática esquenta:** a bomba de bicicleta e o motor a diesel.

### 10. Ciclos e máquinas térmicas

<div class="figura"><svg viewBox="0 0 300 162" role="img" aria-label="Ciclo retangular no gráfico pressão por volume, percorrido no sentido horário; a área interna é o trabalho" fill="none" stroke="currentColor" stroke-width="1.6" font-size="13"><line x1="40" y1="140" x2="40" y2="12" stroke="currentColor"/><line x1="40" y1="12" x2="43.6" y2="18.0" stroke="currentColor"/><line x1="40" y1="12" x2="36.4" y2="18.0" stroke="currentColor"/><line x1="40" y1="140" x2="285" y2="140" stroke="currentColor"/><line x1="285" y1="140" x2="279.0" y2="143.6" stroke="currentColor"/><line x1="285" y1="140" x2="279.0" y2="136.4" stroke="currentColor"/><text x="26" y="18" fill="currentColor" stroke="none" text-anchor="middle">p</text><text x="280" y="156" fill="currentColor" stroke="none" text-anchor="middle">V</text><rect x="90" y="40" width="130" height="65" stroke="#5b9dff" fill="#5b9dff" fill-opacity="0.15"/><line x1="140" y1="40" x2="165" y2="40" stroke="#5b9dff"/><line x1="165" y1="40" x2="159.0" y2="43.6" stroke="#5b9dff"/><line x1="165" y1="40" x2="159.0" y2="36.4" stroke="#5b9dff"/><line x1="220" y1="65" x2="220" y2="80" stroke="#5b9dff"/><line x1="220" y1="80" x2="216.4" y2="74.0" stroke="#5b9dff"/><line x1="220" y1="80" x2="223.6" y2="74.0" stroke="#5b9dff"/><line x1="170" y1="105" x2="145" y2="105" stroke="#5b9dff"/><line x1="145" y1="105" x2="151.0" y2="101.4" stroke="#5b9dff"/><line x1="145" y1="105" x2="151.0" y2="108.6" stroke="#5b9dff"/><line x1="90" y1="80" x2="90" y2="65" stroke="#5b9dff"/><line x1="90" y1="65" x2="93.6" y2="71.0" stroke="#5b9dff"/><line x1="90" y1="65" x2="86.4" y2="71.0" stroke="#5b9dff"/><text x="155" y="77" fill="#f5b83d" stroke="none" text-anchor="middle">área = trabalho</text></svg></div>

Em um **ciclo**, o gás volta ao início: \(\Delta U = 0\), e o trabalho é a **área interna**. Sentido **horário**: máquina térmica (produz trabalho). **Anti-horário**: refrigerador (consome trabalho).

\[ Q_q = \tau + Q_f \]
**Exemplo:** recebe 1.000 J da fonte quente e rejeita 700 J: \(\tau = 300\) J e \(\eta = 30\%\).

### 11. Segunda lei e entropia
- O calor passa **espontaneamente** do quente para o frio. O contrário exige trabalho: é o que faz a **geladeira**.
- **Não existe** máquina com 100% de rendimento.
- **Entropia** mede a desordem: em sistema isolado, nunca diminui.

### 12. Ciclo de Carnot
É o ideal, com o **maior** rendimento possível entre duas temperaturas: duas isotérmicas e duas adiabáticas.

**Exemplo:** entre 400 K e 300 K: \(\eta = 1 - \tfrac{300}{400} = 25\%\). Quem promete 40% entre essas temperaturas está mentindo.

### 13. Geladeira e ar-condicionado
Retiram calor de **dentro** e jogam **fora**, com gasto de trabalho do compressor. Geladeira aberta **não** esfria a cozinha: o calor rejeitado atrás é maior que o retirado.

### 14. Bizus finais
- **Kelvin** antes de tudo.
- Isotérmica: \(\Delta U = 0\), e não \(Q = 0\).
- Adiabática: sem **calor**, mas a temperatura **muda**.
- Área do \(p \times V\) = trabalho.
- Rendimento de Carnot é o **teto**.

## Manias da banca

- **Celsius na equação:** a resposta errada está nas alternativas.
- **"Dobrou de 20 °C para 40 °C":** em kelvins, subiu só de 293 para 313.
- **Isotérmica × adiabática.**
- **Rendimento de 100%** ou acima do de Carnot.
- **Sinal do trabalho** na compressão.
- **Aerossol no fogo:** pressão sobe a volume constante.
