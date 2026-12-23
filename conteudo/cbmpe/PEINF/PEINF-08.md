# PEINF-08 — Windows 11, Painel de Controle e Prompt de Comando

## Complemento

### O que muda no Windows 11
| Recurso | Como é |
|---|---|
| **menu Iniciar e ícones** | **centralizados** na barra de tarefas por padrão; dá para alinhar à esquerda |
| **layouts de ajuste (Snap)** | passe o mouse no botão **maximizar** ou tecle **Win+Z** e escolha a divisão da tela |
| **áreas de trabalho virtuais** | **Win+Tab**; cada uma pode ter seu papel de parede |
| **Configurações rápidas** | **Win+A**: Wi-Fi, Bluetooth, volume, brilho |
| **notificações e calendário** | **Win+N** |
| **widgets** | **Win+W**: notícias, clima, agenda |
| **menu do botão direito** | mais curto; o antigo está em **Mostrar mais opções** (**Shift+F10**) |
| **Explorador com abas** | **Ctrl+T** abre outra aba (versões atualizadas) |
| **navegador** | **Edge**; o Internet Explorer foi retirado |

**Requisitos mínimos:** processador de **64 bits** compatível, **4 GB** de RAM, **64 GB** de armazenamento, **UEFI com Inicialização Segura** e **TPM 2.0** (chip que protege chaves de criptografia). Não existe edição de 32 bits do Windows 11.

**Ficou no Windows 10:** a *Linha do Tempo* (atividades passadas na Visão de Tarefas) saiu no 11. As provas de 2023 cobravam o Windows 10; o edital de 2026 pede o **11**.

### Painel de Controle × Configurações
**Configurações (Win+I)** é a interface atual. O **Painel de Controle** é o antigo, ainda presente. Para abrir: pesquise pelo nome ou tecle **Win+R** e digite `control`.
| Categoria do Painel | O que há nela |
|---|---|
| **Sistema e Segurança** | firewall, Histórico de Arquivos, opções de energia, ferramentas do Windows |
| **Rede e Internet** | Central de Rede e Compartilhamento, opções da Internet |
| **Hardware e Sons** | dispositivos e impressoras, som |
| **Programas** | **desinstalar** programa, ativar recursos do Windows |
| **Contas de Usuário** | tipo de conta, Gerenciador de Credenciais |
| **Aparência e Personalização** | opções do Explorador, fontes |
| **Relógio e Região** | data, hora, formatos |
| **Facilidade de Acesso** | recursos de acessibilidade |

Exibição por **Categoria**, **Ícones grandes** ou **Ícones pequenos**.

### Prompt de Comando: pastas e arquivos
Abra com **Win+R** › `cmd`. Os comandos **não** diferenciam maiúsculas de minúsculas.
| Comando | O que faz | Exemplo |
|---|---|---|
| `dir` | **lista** arquivos e pastas | `dir C:\Dados` |
| `cd` | **muda** de pasta | `cd Escalas` |
| `cd ..` | sobe **um** nível | |
| `cd \` | vai à **raiz** da unidade | |
| `md` ou `mkdir` | **cria** pasta | `md Fotos` |
| `rd` ou `rmdir` | **remove** pasta vazia (`/s` remove com o conteúdo) | `rd Fotos` |
| `copy` | copia arquivos | `copy a.txt D:\` |
| `xcopy`, `robocopy` | copiam **pastas inteiras** | |
| `move` | move | `move a.txt Arquivo` |
| `ren` | **renomeia** | `ren a.txt b.txt` |
| `del` | **apaga** arquivos, **sem** Lixeira | `del *.tmp` |
| `type` | mostra o conteúdo de um texto | `type a.txt` |
| `tree` | mostra a árvore de pastas | |
| `cls` | **limpa a tela** | |
| `exit` | fecha o Prompt | |

**Curingas:** `*` vale por qualquer sequência; `?` vale por **um** caractere. `rel?.txt` acha *rel1.txt*, mas não *rel10.txt*.

**Ajuda:** `help` lista os comandos; `dir /?` explica um deles.

### Prompt de Comando: rede e sistema
| Comando | O que faz |
|---|---|
| `ipconfig` | mostra o **IP** da máquina (`/all` detalha; `/flushdns` limpa o cache de DNS) |
| `ping` | **testa** se outro equipamento responde |
| `tracert` | mostra o **caminho** até o destino |
| `nslookup` | consulta o **DNS** |
| `netstat` | mostra as **conexões** de rede |
| `tasklist` / `taskkill` | lista / **encerra** processos |
| `chkdsk` | verifica o **disco** |
| `sfc /scannow` | verifica e repara **arquivos do sistema** |
| `systeminfo` | resumo do computador |
| `shutdown /s` / `/r` | **desliga** / **reinicia** (`/t 0` faz na hora) |
| `format` | formata a unidade (**apaga** os dados) |

### Questão resolvida no padrão AOCP
> No Prompt, na pasta `C:\Escalas\Dezembro`, um soldado quer criar a pasta *Backup* em `C:\Escalas`. A sequência correta é<br>
> (A) `cd \` e `md Backup`. (B) `cd ..` e `md Backup`. (C) `dir ..` e `rd Backup`. (D) `cls` e `md Backup`. (E) `cd ..` e `ren Backup`.

**Resolução:** é preciso subir **um** nível (`cd ..`) e **criar** (`md`). `cd \` iria para `C:\`, um nível acima do desejado. `rd` remove e `ren` renomeia. Resposta: **B**.

## Manias da banca

- **"Não permite" e "não suporta"** sobre recurso que existe (áreas de trabalho virtuais, por exemplo).
- **Atalhos trocados:** Win+A, Win+N, Win+W, Win+Z.
- **`cd` × `md` × `rd`:** mudar, criar, remover.
- **`cls` "apaga arquivos":** só limpa a tela.
- **`ping` × `ipconfig` × `tracert`:** testar, mostrar o próprio IP, mostrar o caminho.
- **"Modo Deus":** pasta especial que reúne muitas configurações em um só lugar. Apareceu em prova de 2023.
