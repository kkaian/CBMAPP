# PEFIS-01 — Grandezas, SI, notação científica e ordem de grandeza

## Resumo

**As 7 unidades de base do SI**
| Grandeza | Unidade | Símbolo |
|---|---|---|
| comprimento | metro | m |
| massa | **quilograma** | **kg** |
| tempo | segundo | s |
| corrente elétrica | **ampère** | A |
| temperatura termodinâmica | **kelvin** | K |
| quantidade de matéria | mol | mol |
| intensidade luminosa | candela | cd |

**Derivadas que mais caem**
| Grandeza | Unidade | Em unidades de base |
|---|---|---|
| força | newton (N) | kg·m/s² |
| energia, trabalho, calor | joule (J) | kg·m²/s² |
| potência | watt (W) | J/s |
| pressão | pascal (Pa) | N/m² |
| frequência | hertz (Hz) | 1/s |
| carga | coulomb (C) | A·s |
| tensão | volt (V) | J/C |
| resistência | ohm (Ω) | V/A |
| campo magnético | tesla (T) | N/(A·m) |

- **Notação científica:** \(a \times 10^n\), com \(1 \le a < 10\).
- **Ordem de grandeza:** a potência de 10 mais próxima. Se \(a \ge 3{,}16\) (\(\sqrt{10}\)), suba uma.
- **Escalar:** número e unidade. **Vetorial:** também direção e sentido.

## Teoria

### 1. Grandeza, medida e unidade
**Grandeza** é o que se pode medir. **Medir** é comparar com um padrão, a **unidade**. Um resultado sem unidade está incompleto.

- **Escalares:** massa, tempo, temperatura, energia, potência, pressão, carga, densidade.
- **Vetoriais:** força, velocidade, aceleração, deslocamento, impulso, campo elétrico, campo magnético.

### 2. Sistema Internacional
O SI tem **sete** unidades de base, e as outras derivam delas.

**Cuidados que caem:**
- A unidade de **massa** é o **quilograma**, e não o grama.
- A de **temperatura** é o **kelvin**, e não o grau Celsius.
- **kgf, cal, atm, km/h, L e hp** não são do SI. São usadas no dia a dia.
- **mAh** é unidade de **carga** (a da bateria do celular), e não de corrente.

**Escrita correta:** símbolo sem ponto e sem plural: *5 m*, *10 kg*, *3 h*. Unidade com nome de pessoa tem símbolo **maiúsculo** (N, J, W), e o nome por extenso é minúsculo (*newton*).

### 3. Prefixos
| Prefixo | Símbolo | Fator |
|---|---|---|
| giga | G | \(10^9\) |
| mega | M | \(10^6\) |
| quilo | k | \(10^3\) |
| centi | c | \(10^{-2}\) |
| mili | m | \(10^{-3}\) |
| micro | μ | \(10^{-6}\) |
| nano | n | \(10^{-9}\) |

**M** maiúsculo é mega; **m** minúsculo é mili. A diferença é de um bilhão de vezes.

### 4. Notação científica
- \(45.000 = 4{,}5 \times 10^4\): a vírgula andou 4 casas para a **esquerda**, e o expoente é **positivo**.
- \(0{,}0032 = 3{,}2 \times 10^{-3}\): andou 3 para a **direita**, e o expoente é **negativo**.
- \(25 \times 10^3\) **não** está em notação científica. O correto é \(2{,}5 \times 10^4\).

**Contas:**
\[ (3 \times 10^5)(4 \times 10^2) = 12 \times 10^7 = 1{,}2 \times 10^8 \]
\[ \frac{8 \times 10^6}{2 \times 10^{-2}} = 4 \times 10^{8} \]
Para **somar**, iguale os expoentes: \(3 \times 10^4 + 5 \times 10^3 = 3 \times 10^4 + 0{,}5 \times 10^4 = 3{,}5 \times 10^4\).

### 5. Ordem de grandeza
1. Escreva em notação científica: \(a \times 10^n\).
2. Se \(a < 3{,}16\), a ordem é \(10^n\). Se \(a \ge 3{,}16\), é \(10^{n+1}\).

**Exemplos:** \(2 \times 10^5 \to 10^5\); \(7 \times 10^5 \to 10^6\); \(6 \times 10^{-4} \to 10^{-3}\).

**Problema:** quantos segundos há em um dia? \(24 \times 3.600 = 86.400 = 8{,}64 \times 10^4\). Ordem: \(10^5\).

### 6. Análise dimensional
Use **M** (massa), **L** (comprimento) e **T** (tempo).
| Grandeza | Dimensão |
|---|---|
| velocidade | \(LT^{-1}\) |
| aceleração | \(LT^{-2}\) |
| força | \(MLT^{-2}\) |
| energia | \(ML^2T^{-2}\) |
| potência | \(ML^2T^{-3}\) |
| pressão | \(ML^{-1}T^{-2}\) |

**Para que serve:** uma equação correta tem a **mesma dimensão** dos dois lados. Se a "fórmula" diz que \(v = a \cdot t^2\), a dimensão da direita é \(L\), e a da esquerda, \(LT^{-1}\): está errada.

### 7. Algarismos significativos
São os algarismos **certos** mais **um duvidoso**. Zeros à esquerda **não** contam; à direita, contam.
- 0,0450 m: três significativos (4, 5, 0).
- 12,30 g: quatro.

No **produto**, o resultado fica com o menor número de significativos dos fatores.

### 8. Conversões frequentes
| De | Para | Conta |
|---|---|---|
| km/h | m/s | ÷ 3,6 |
| g/cm³ | kg/m³ | × 1.000 |
| cm² | m² | \(\times 10^{-4}\) |
| cm³ | m³ | \(\times 10^{-6}\) |
| kWh | J | \(\times 3{,}6 \times 10^6\) |
| cal | J | ≈ × 4,2 |

### 9. Bizus finais
- Base: **m, kg, s, A, K, mol, cd**.
- Newton, joule e watt são **derivadas**.
- Entre 1 e 10 antes da potência.
- Corte da ordem de grandeza: **3,16**.
- Dimensões diferentes não se somam.

## Manias da banca

- **Unidade usual apresentada como do SI:** km, kgf, mAh, °C.
- **Duas afirmações parecidas:** leia a unidade **e** a grandeza. "Área em m²" está certa; "comprimento em km" não é a unidade do SI.
- **Resposta literal** em que só a análise das unidades já elimina alternativas.
- **mega × mili.**
- **Notação científica com número fora do intervalo** (12 × 10⁷).
