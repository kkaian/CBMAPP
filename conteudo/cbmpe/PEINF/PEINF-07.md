# PEINF-07 — Organização de computadores e periféricos

## Resumo

- **Hardware:** a parte física. **Software:** os programas. **Firmware:** programa gravado no próprio equipamento (BIOS/UEFI).
- **Processador (CPU):** executa as instruções. Tem **ULA** (contas e lógica), **UC** (comando) e **registradores**.

| Memória | Volátil? | Papel |
|---|---|---|
| **cache** | sim | guarda o que a CPU usa mais; muito rápida e pequena |
| **RAM** (principal) | **sim** | guarda programas e dados **em uso** |
| **ROM / flash** | não | guarda o firmware |
| **HD, SSD** (secundária) | não | guarda tudo **permanentemente** |

**Velocidade:** registradores > cache > RAM > SSD > HD. **Capacidade e preço por byte:** ordem inversa.

| Periférico | Exemplos |
|---|---|
| **entrada** | teclado, mouse, scanner, microfone, webcam |
| **saída** | monitor, impressora, caixa de som, projetor |
| **entrada e saída** | multifuncional, tela sensível ao toque, headset, pen drive, placa de rede |

**1 byte = 8 bits.** Armazenamento usa **B** (byte); velocidade de internet usa **b** (bit).

## Teoria

### 1. Como o computador funciona
Todo computador faz quatro coisas: **entrada** de dados, **processamento**, **armazenamento** e **saída**. O modelo clássico, de **von Neumann**, guarda **programas e dados na mesma memória**. A CPU busca uma instrução, decodifica, executa e passa para a próxima.

**Exemplo:** você digita "2+3" (entrada), a CPU soma (processamento), o resultado fica na RAM (armazenamento temporário) e aparece na tela (saída).

### 2. O processador (CPU)
| Parte | Função |
|---|---|
| **Unidade Lógica e Aritmética (ULA)** | faz contas e comparações |
| **Unidade de Controle (UC)** | busca as instruções e coordena o resto |
| **Registradores** | guardam os dados da operação em andamento |

- **Clock (GHz):** quantos ciclos por segundo. 3 GHz são 3 bilhões de ciclos.
- **Núcleos (cores):** cada um executa tarefas de forma independente. Vários núcleos ajudam na multitarefa.
- **32 × 64 bits:** o sistema de 32 bits endereça, em regra, até **4 GB** de RAM. O de 64 bits vai muito além.

**Clock maior nem sempre é computador mais rápido.** Pesam também os núcleos, a cache, a arquitetura, a RAM e o disco.

### 3. A hierarquia de memória
Quanto mais **perto da CPU**, mais **rápida, cara e pequena**.
| Nível | Tamanho típico | Volátil |
|---|---|---|
| registradores | bytes | sim |
| cache (L1, L2, L3) | KB a dezenas de MB | sim |
| RAM | GB | sim |
| SSD, HD | centenas de GB a TB | **não** |

- **RAM:** acaba a energia, perde tudo. Por isso, documento não salvo some.
- **ROM:** o conteúdo permanece. Hoje o firmware fica em memória **flash**, que pode ser atualizada.
- **Memória virtual:** parte do disco usada como extensão da RAM. Evita travamento, mas é **mais lenta**.

**Mais RAM** ajuda quem abre muitos programas. **Trocar HD por SSD** acelera a inicialização e a abertura de arquivos.

### 4. Placa-mãe e componentes internos
| Componente | Função |
|---|---|
| **placa-mãe** | liga todos os componentes |
| **chipset** | coordena a comunicação na placa-mãe |
| **barramentos** | caminhos por onde passam dados, endereços e controle |
| **placa de vídeo (GPU)** | gera a imagem; útil em jogos, vídeo e IA |
| **placa de rede** | liga à rede, por cabo ou Wi-Fi |
| **fonte** | converte a energia da tomada (corrente alternada) em corrente contínua |
| **cooler** | resfria a CPU |

**Vídeo integrado (onboard)** usa parte da RAM do sistema. A placa **dedicada (offboard)** tem memória própria.

### 5. BIOS e UEFI
É o firmware da placa-mãe. Ao ligar, ele:
1. testa o hardware (**POST**);
2. localiza o disco de inicialização;
3. entrega o comando ao sistema operacional (**boot**).

A **UEFI** é a versão moderna: aceita discos maiores que 2 TB, inicia mais rápido e tem **Inicialização Segura (Secure Boot)**, exigida pelo Windows 11.

A **bateria** da placa-mãe mantém a data e a hora. Se o relógio volta sempre à mesma data antiga, ela é a suspeita.

### 6. Periféricos
**Entrada** leva dados **para** o computador. **Saída** leva **do** computador para fora.
| Tipo | Exemplos |
|---|---|
| entrada | teclado, mouse, scanner, leitor de código de barras, leitor biométrico, microfone, webcam |
| saída | monitor comum, impressora, projetor, caixa de som, fone sem microfone |
| os dois | **multifuncional** (imprime e digitaliza), **tela touch**, **headset**, modem, placa de rede, pen drive |

**Driver** é o programa que ensina o sistema operacional a usar o periférico. **Plug and play** é o reconhecimento automático ao conectar.

### 7. Impressoras
| Tipo | Como imprime | Uso |
|---|---|---|
| **jato de tinta** | gotas de tinta líquida | fotos, baixo volume |
| **laser** | **toner** (pó) fixado por calor | alto volume, rápida |
| **térmica** | calor sobre papel especial | cupom, etiqueta |
| **matricial** | agulhas batem na fita | formulário de várias **vias com carbono** |
| **3D** | camadas de material | peças |

**PPM** é a velocidade (páginas por minuto). **DPI** é a resolução (pontos por polegada).

### 8. Conexões
| Conexão | Transmite |
|---|---|
| **USB** (A, B, C) | dados e energia |
| **HDMI** e **DisplayPort** | vídeo **e áudio**, digitais |
| **VGA** | **só vídeo**, analógico |
| **RJ-45** | rede cabeada (Ethernet) |
| **P2** | áudio |
| **SATA** | disco interno |
| **M.2 / NVMe** | SSD de alto desempenho |
| **Bluetooth** | sem fio, curta distância |

**USB-C** é o **formato** do conector, que encaixa dos dois lados. A velocidade depende da versão do USB.

### 9. Unidades de medida
| Unidade | Vale (binário) |
|---|---|
| 1 byte (B) | 8 bits (b) |
| 1 KB | 1.024 B |
| 1 MB | 1.024 KB |
| 1 GB | 1.024 MB |
| 1 TB | 1.024 GB |

**Exemplo resolvido:** com internet de 80 **Mbps**, quanto demora, no ideal, um arquivo de 200 **MB**?
1. Converta a velocidade: \(80 \div 8 = 10\) MB por segundo.
2. Divida: \(200 \div 10 = 20\) segundos.

### 10. Energia
- **Estabilizador:** corrige variação de tensão.
- **Filtro de linha:** protege contra surtos e multiplica tomadas.
- **Nobreak (UPS):** tem **bateria** e mantém o aparelho ligado por um tempo quando falta luz.

### 11. Questão resolvida no padrão AOCP
> Um computador do quartel demora a ligar e a abrir arquivos, embora tenha 16 GB de RAM pouco usados. A troca que mais tende a resolver é<br>
> (A) o monitor VGA por HDMI. (B) o HD por um SSD. (C) o teclado com fio por um sem fio. (D) a fonte por um estabilizador. (E) a RAM por outra de mesma capacidade.

**Resolução:** a lentidão está em **ler do disco**, e a RAM sobra. O SSD lê muito mais rápido que o HD. Resposta: **B**. As outras trocas não mexem no gargalo.

### 12. Bizus finais
- **RAM** apaga ao desligar; **HD e SSD** guardam.
- **ULA** calcula; **UC** controla.
- **Cache** é mais rápida que a RAM.
- **Touch, headset e multifuncional:** entrada **e** saída.
- **Laser = toner.** **Matricial = vias com carbono.**
- **HDMI** leva som; **VGA** não.
- **Mbps ÷ 8 = MB/s.**
- **Nobreak** segura a queda de energia; estabilizador, não.

## Manias da banca

- **RAM "permanente"** e **ROM "volátil"**: características trocadas.
- **Memória virtual "mais rápida que a RAM"**: é mais lenta.
- **Periférico de entrada e saída** classificado como só um deles.
- **Cenário de compra:** o enunciado descreve o problema, e a alternativa certa ataca o **gargalo**.
- **Mb × MB:** bit e byte trocados na conta.
- **Câmera IP com cabeamento dedicado:** quando se pede estabilidade, a rede cabeada e exclusiva vence o Wi-Fi compartilhado.
