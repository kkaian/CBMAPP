# PEINF-05 — Armazenamento e backup

## Complemento

### Dispositivos que a AOCP compara
| | HD (HDD) | SSD | Memória flash removível |
|---|---|---|---|
| como guarda | discos magnéticos que **giram** | chips, **sem partes móveis** | chips |
| velocidade | menor | **maior** | varia |
| impacto e queda | sensível | resiste mais | resiste, mas se perde fácil |
| preço por GB | menor | maior | maior |
| uso | grande volume, menor custo | sistema e programas | transporte de arquivos |

**Pen drive não é bom arquivo permanente.** As células de memória se desgastam, e o aparelho some com facilidade.

### RAID: vários discos trabalhando juntos
| Nível | Como funciona | Mínimo de discos | Suporta falha? |
|---|---|---|---|
| **RAID 0** | divide os dados entre os discos (desempenho) | 2 | **não** |
| **RAID 1** | espelha: cópia idêntica | 2 | sim, 1 disco |
| **RAID 5** | divide e guarda **paridade** | 3 | sim, **1 disco** |
| **RAID 6** | divide com paridade dupla | 4 | sim, 2 discos |
| **RAID 10** | espelha e divide | 4 | sim, 1 por par |

**RAID não é backup.** Se você apagar um arquivo, ele some de todos os discos.

### DAS, NAS e SAN
- **DAS:** disco ligado **direto** ao computador (HD externo).
- **NAS:** "servidor de arquivos" ligado à **rede**, com usuários e **permissões** diferentes.
- **SAN:** rede **só para armazenamento**, usada em grandes centros de dados.

### Exemplo resolvido: o que restaurar
Backup completo no domingo. O sistema falha na quinta de manhã, e a última cópia é a de quarta à noite.
- **Incremental diário:** domingo + segunda + terça + quarta (**4** conjuntos).
- **Diferencial diário:** domingo + quarta (**2** conjuntos).

O incremental é mais **rápido de fazer**. O diferencial é mais **rápido de restaurar**.

## Manias da banca

- **SSD "menos confiável por não ter partes móveis":** a falta de partes móveis **reduz** a falha mecânica.
- **RAID 5 "sem tolerância a falhas":** quem não tem é o RAID 0.
- **NAS "sem controle de usuários":** tem.
- **Solução de backup do próprio Windows** quando o enunciado pede algo "integrado ao sistema".
- **Incremental × diferencial:** troca do que cada um copia.
