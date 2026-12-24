# PROGRESSO — CBMAPP





















> Diário do projeto. Atualizado ao fim de cada sessão.










> Provas: **CBMAL 24/01/2027** · **CBMPE 28/02/2027**. App no ar: **https://cbmapp-sand.vercel.app**










> Ao retomar: leia este arquivo e `docs/PROJETO.md`; regras em `CLAUDE.md`.





















## Estado atual (28/10/2026)





















### Infraestrutura — pronta










| Peça | Situação |










|---|---|










| App (PWA) | React + Vite + Tailwind, offline, instalável; publicado na Vercel (deploy automático a cada push na `main`) |










| GitHub | `kkaian/CBMAPP` (**público**), secrets cadastrados |










| Supabase | projeto `iewnzzitsrsqnqxazkyc` (us-east-1); tabelas aplicadas via `scripts/aplicar-schema.mjs` (pooler `aws-0-us-east-1`, a conexão direta é só IPv6) |










| Login | usuário + senha, **código de convite** (padrão `BOMBEIRO2026`) + aprovação pelo admin; conta admin `kaian` criada |










| Rotinas | GitHub Actions: manter Supabase acordado (3 em 3 dias) e lembretes Web Push (de hora em hora); ambas testadas |










| Vercel CLI | logado; no PowerShell usar `npx.cmd` (scripts `.ps1` bloqueados) |





















### Telas — prontas










Início (missão do dia, meta, streak, patente) · Estudar (mapa do edital) · Matéria · Tópico (resumo/teoria/manias/questões) · Questão (confiança + C/E/branco + comentário) · Desempenho · Caderno de erros · Redação (estudo, 30 temas, calculadora NPD) · Perfil (patentes, conquistas) · Mais (instalar app, lembrete diário, administração) · Login/cadastro · Aguardando aprovação.





















### Conteúdo










| Matéria | Itens / meta | Conteúdo (tópicos) | Situação |










|---|---|---|---|










| **MAT** | **489 / 480** | **8 / 8** | ✅ completa |










| **RED** | 20 / 90 | **9 / 9** | conteúdo completo; itens de técnica |










| **RLM** | **553 / 550** | **11 / 11** | ✅ completa |










| **FIS** | **1.173 / 1.100** | **22 / 22** | ✅ completa |










| **QUI** | **886 / 810** | **18 / 18** | ✅ completa |










| **MEC** | **414 / 400** | **8 / 8** | ✅ completa |










| **BIO** | **937 / 880** | **22 / 22** | ✅ completa |










| **INF** | **507 / 455** | **13 / 13** | ✅ completa |










| **PT** | **648 / 525** | **15 / 15** | ✅ completa |










| **ING** | **328 / 240** | **4 / 4** | ✅ completa |










| **CDH** | **310 / 280** | **7 / 7** | ✅ completa |










| **LEG** | **489 / 450** | **10 / 10** | ✅ completa |










| **Total** | **6.754** | **147 / 147** | 0 itens em revisão |





















## O que ainda falta





















### 1. Conteúdo (prioridade — exatas primeiro)










Ordem: ~~MAT~~ → ~~RLM~~ → ~~FIS~~ → ~~QUI~~ → ~~MEC~~ → ~~BIO~~ → ~~INF~~ → ~~PT~~ → ~~ING~~ → ~~CDH~~ → ~~LEG~~. **Todas as matérias com conteúdo completo**; agora são as funcionalidades (simulados feitos; próximas: plano de estudos, flashcards, correção de redação).










Para cada matéria (método em `docs/PROJETO.md` §5.3.1, igual ao de MAT):










1. Extrair os itens dos PDFs do Drive (`D:\CBM\MATERIAL\CBMAL`: `Q-<Matéria>_100_Questoes(1)/(2)`, itens da matéria nos simulados 01–05, prova 2021) com `pdftotext`.










2. Ler a apostila `E-CBMAL_<Matéria>.pdf` como base do conteúdo.










3. Escrever `conteudo/<COD>/<COD-XX>.md` (## Resumo / ## Teoria / ## Manias da banca) por tópico.










4. Escrever `questoes-<COD-XX>.json` (+ `grupos-*.json` para textos-base); gabaritar e comentar tudo; reescrever itens do Drive para equilibrar C/E (o Drive vem quase todo "C"); itens de simulado com `origem: simulado-NN-item`.










5. `npm run validar` e `node scripts/balanco.mjs <COD>` (meta: ~50% C, ~20–30% difíceis); commit + push.










- Itens de simulado ficam com grupos `<COD>-SIMnn-*` para remontar os simulados depois.










- **LEG:** usar só os textos oficiais; o material do Drive tem erros já confirmados (ver `conteudo/_fontes/leis/LEIAME.md`).










- **Gráficos ausentes nos PDFs:** itens que dependem deles ficam de fora ou ganham tabela nova (feito assim em MAT).





















### 2. Funcionalidades










- [x] **Simulados** (25/10): completo, mini, pontos fracos e 01–05; nota pela regra do edital. Falta: simulado **por matéria** e **tempo por item** no resultado (o tempo já é gravado em `tempos`).










- [x] **Correção de redação por IA** (25/10) + histórico de NPD. Falta: testar com a conta real (não posso entrar com a senha).










- [ ] **Plano de estudos** (fases até 26/01, horas por dia, peso por matéria × desempenho).










- [ ] **Flashcards** com revisão espaçada (previsto no PROJETO, ainda não feito).










- [ ] Reportes de questão: hoje ficam só no aparelho (Perfil); levar ao Supabase.










- [ ] Lembrete usa meta fixa de 40 itens; sincronizar a meta escolhida no Perfil.










- [ ] (Opcional) domínio mais curto na Vercel; áudio dos resumos; TAF.





















### 3. Pendências do usuário










- [ ] Testar no celular, com a conta real: sincronização entre aparelhos, uso offline (modo avião), instalação e **Lembrete diário** (botão Testar).










- [ ] Decidir se o repositório fica **público** (código e questões visíveis; segredos protegidos) ou vira privado (Settings › General).










- [ ] (Recomendado) trocar a senha do banco do Supabase, que foi escrita na conversa; depois atualizar o secret `SUPABASE_DB_URL` no GitHub.










- [ ] Trocar o código de convite padrão em **Mais › Administração** (antes de passar o link ao amigo) e aprovar a conta dele lá.










- [ ] (Recomendado) a chave do Gemini foi colada na conversa: se quiser, gere outra no AI Studio e troque em Vercel › Settings › Environment Variables (`GEMINI_API_KEY`).





















## Histórico resumido
- **23/12** — **Diagnóstico do CBMPE corrigido** (o pedido anterior tinha sido entendido ao contrário): o status volta a aparecer com **10** respostas no tópico, e a porcentagem usa as **20** mais recentes (`minRespostas` e `janela`, em `concurso.ts`). O CBMAL segue com 10 e 30.
- **23/12** — Desempenho passou a ser o primeiro item das listas de Mais e de Questões.
- **23/12** — **Missões e plano ligados:** a tela Início e o Plano usam a mesma lista (`lib/missoes.ts`); a meta posta no plano de hoje vira missão e substitui a sugestão do mesmo tipo; a trilha da semana e o simulado e a redação do mês ganham dia marcado; missões pessoais passaram do aparelho para a tabela `planos` (sincronizam). **Véspera e dia da prova** sem cobrança da meta diária e sem quebrar a sequência; depois da prova, nada mais vence naquele concurso; o lembrete da véspera fala em descanso. **Redação do CBMPE** ganhou 180 questões de técnica (20 por tópico). **Desempenho** saiu da barra e está em Mais e em Questões. **Testado** com dados fictícios e relógio simulado (26/02 a 04/03/2027). **Não testado:** conta real, sincronização entre aparelhos, envio real do lembrete da véspera.
- **23/12** — **Plano de estudos no ar** (aba 🗓️ Plano, no lugar do "em breve"): calendário Dia, Semana, Mês e Geral até a prova, com véspera de descanso e lista de preparativos. A produção sai do histórico (`lib/plano.ts`), sem gravar de novo; metas e diário ficam na tabela nova `planos` (uma linha por dia; o diário é um só nos dois concursos), já criada no Supabase e em `schema.sql`. No calendário, tópico conta com leitura marcada + 10 questões **respondidas**; o XP da leitura segue pedindo 10 **acertos**. Semana e Geral mostram só tópicos e questões. **Testado:** com dados fictícios em 320, 360 e 390 px, nos dois concursos; gravação e isolamento da tabela no banco. **Não testado:** conta real, sincronização entre aparelhos. **Em aberto:** a véspera da prova ainda cobra a meta diária (−20 XP).
- **23/12** — **Informática a 60 por tópico** (660 questões). **Todas as matérias objetivas do CBMPE chegaram à meta final: 8.100 questões, 60 em cada um dos 135 tópicos.** Falta: professor conferir gabaritos por amostra; revisar Atualidades perto da prova.
- **23/12** — **Raciocínio Lógico a 60 por tópico** (420 questões), com tabelas-verdade e contas conferidas por script.
- **23/12** — **Matemática a 60 por tópico** (1.200 questões), com todas as contas novas conferidas por script.
- **23/12** — **Português a 60 por tópico** (1.080 questões), com 12 textos-base inéditos (T35 a T46): agora são 46.
- **23/12** — **Física a 60 por tópico** (1.260 questões), com todas as contas conferidas por script.
- **23/12** — **Biologia a 60 por tópico** (1.440 questões).
- **23/12** — **Atualidades a 60 por tópico** (480 questões), só com fatos até 29/09/2026.
- **23/12** — **História de Pernambuco a 60 por tópico** (480 questões).
- **23/12** — **CBMPE rumo a 60 por tópico.** Meta de todas as matérias passou de 40 para 60. Direito Constitucional pronto (1.080 questões), artigos de ECA, Estatuto da Juventude, Maria da Penha e Constituição conferidos no Planalto.
- **23/12** — **`cobraMetas` ligado no CBMPE** (pedido do usuário): meta não cumprida tira XP como no CBMAL (−20 dia, −100 matérias da semana, −50 trilha, −150 cada meta do mês). Sem retroativo: dias desde 24/12/2026, semanas desde 28/12, meses desde janeiro de 2027. As datas de início agora ficam por concurso, em `inicioMetas`. Testado com histórico simulado; o CBMAL não mudou.
- **23/12** — **Atualidades do CBMPE na meta: 320 questões, 40 em cada um dos 8 tópicos; com isso, todas as matérias do CBMPE (menos Redação) têm 40 questões por tópico.** Lote b com 224, só com fato até 29/09/2026, a partir da teoria pesquisada em 23/12. 300 das 320 respondidas na tela, sem erro. Falta decidir com o usuário se liga `cobraMetas` do CBMPE (tira XP de meta não cumprida).
- **23/12** — **História de Pernambuco do CBMPE na meta: 320 questões, 40 em cada um dos 8 tópicos.** Lote b com 224 (48 fáceis, 104 médias, 72 difíceis), com erradas que são a descrição de outro episódio, ordem cronológica e colunas. 298 das 320 respondidas na tela, sem erro.
- **23/12** — **Direito Constitucional do CBMPE na meta: 720 questões, 40 em cada um dos 18 tópicos.** Lote b com 504 (108 fáceis, 234 médias, 162 difíceis), com a Constituição do Planalto reaberta e artigos relidos no dia; ECA, Estatuto da Juventude, Maria da Penha e súmulas pela teoria conferida em 23/12. Nada posterior ao edital (Emendas 141 a 143) é cobrado. Cerca de 60% respondida na tela, sem erro.
- **23/12** — **Biologia do CBMPE na meta: 960 questões, 40 em cada um dos 24 tópicos.** Lote b com 672 (144 fáceis, 312 médias, 216 difíceis). Cerca de metade respondida na tela, sem erro; os 24 tópicos abrem 40 itens.
- **23/12** — **Física do CBMPE na meta: 840 questões, 40 em cada um dos 21 tópicos.** Lote b com 588 (126 fáceis, 273 médias, 189 difíceis), contas conferidas por script. Cerca de metade respondida na tela, sem erro; os 21 tópicos abrem 40 itens.
- **23/12** — **Informática do CBMPE na meta: 440 questões, 40 em cada um dos 11 tópicos.** Lote b com 308 (66 fáceis, 143 médias, 99 difíceis). 438 das 440 respondidas na tela, sem erro.
- **23/12** — **Raciocínio Lógico do CBMPE na meta: 280 questões, 40 em cada um dos 7 tópicos.** Lote b com 196; equivalências, negações e argumentos conferidos por tabela-verdade em script, contagem e probabilidade por enumeração. Testado na tela.
- **23/12** — **Matemática do CBMPE na meta: 800 questões, 40 em cada um dos 20 tópicos.** Lote b com 560 (120 fáceis, 260 médias, 180 difíceis), cada conta conferida por script. `metaPorTopico` passou a 40 em todas as matérias, menos Redação, por decisão do usuário (povoar disciplina a disciplina e publicar cada uma ao fechar). Testado na tela: os 20 tópicos abrem 40 itens e 400 questões respondidas sem erro.
- **23/12** — **Português do CBMPE fechado na meta: 720 questões, 40 em cada um dos 18 tópicos** (CBMPE: 2.124). O usuário aprovou o lote anterior e pediu para chegar aos 40.
  - **Lote c:** 324 questões em 18 textos inéditos (T17 a T34), uma por tópico em cada texto: crônica, conto, fábula, carta aberta, notícia, reportagem, entrevista, editorial, resenha, artigo, instrução e divulgação científica. Arquivos `questoes-PEPT-NN-c.json` e `grupos-c.json`.
  - **Equilíbrio do lote:** 82 fáceis, 146 médias, 96 difíceis; 62 a 67 gabaritos por letra; a certa é a alternativa mais longa em 57 de 324.
  - **Testado em largura de celular:** os 18 tópicos abrem 40 itens; completo em "só difíceis" e "equilibrado"; 330 questões diferentes de Português conferidas na tela. **Não testado:** conta real.
  - **Próxima:** povoar Matemática ou Constitucional (10 questões cada na prova), no mesmo padrão. `cobraMetas` do CBMPE segue desligado: só Português está na meta.
- **23/12** — **Simulado por nível e 1º povoamento de Português do CBMPE.** Português foi de 216 para **396 questões** (22 por tópico; meta 40) e o CBMPE, de 1.620 para **1.800**.
  - **Nível das questões** (`lib/nivel.ts`, tela Simulados): Livre, Leve 50/40/10, Equilibrado 20/50/30, Puxado 0/40/60, Só difíceis e "Montar", de 10 em 10. Vale para completo, mini, pontos fracos e mini por matérias, nos dois concursos. Fica salvo no aparelho. Se faltar questão do nível, o simulado encolhe em vez de trocar de nível. O resultado mostra "Acerto por nível".
  - **Texto-base recolhível** (`TextoBase.tsx`): abre sozinho no começo do bloco e quando o enunciado fala do texto.
  - **Português:** 10 textos inéditos (T7 a T16), cada um com 18 questões, uma por tópico, porque na prova da AOCP a matéria inteira sai de um texto. Lote novo: 45 fáceis, 80 médias, 55 difíceis; gabarito com 36 em cada letra. Arquivos `questoes-PEPT-NN-b.json` e `grupos-b.json`.
  - **Testado em largura de celular:** todos os níveis no completo do CBMPE, mini montado, pontos fracos, mini por matéria sem questões suficientes, e completo do CBMAL em "só difíceis" e "equilibrado". **Não testado:** conta real.
  - **Próxima:** o usuário avalia o lote de Português; depois seguir o povoamento (sugestão: Matemática e Constitucional).
- **23/12** — **Atualidades do CBMPE (8 tópicos, 96 questões) e revisão da redação.** Todas as matérias objetivas têm questões: **1.620** no CBMPE. O **simulado completo e o mini abriram**; testado do início ao resultado.
  - **Atualidades:** fatos pesquisados em 23/12/2026. O que é posterior ao edital fica em "De olho: depois do edital", sem questão. **Revisar perto da prova (28/02/2027).** PEATU-03 e 04 deixaram de reaproveitar RED-06 e RED-07.
  - **Redação, diagnóstico:** a estrutura já era a certa (tese, dois argumentos, conclusão, sem comandos), mas o app não tinha modelo próprio, os temas estavam no formato de Alagoas e parágrafos de exemplo abriam como resposta a comando.
  - **Redação, mudanças:** PERED-01 e 02 reescritos (Alagoas × Pernambuco, passo a passo pela palavra-chave); 34 temas no formato da AOCP, 4 deles reais; 4 redações-modelo de 18 a 19 linhas; checklist; corretor por IA e prompt manual cobram tese compatível com o tema.
  - **Não testado:** correção por IA real no formato da AOCP (precisa do login do usuário).
  - **Próxima:** povoar. Hoje são 12 questões por tópico; metas no `edital.json`. `cobraMetas` do CBMPE segue desligado até haver volume.
- **23/12** — **História de Pernambuco do CBMPE: 8 tópicos e 96 questões** (12 por tópico; meta 30). Banco do CBMPE: **1.524 questões**.
  - **Teoria:** PEHIS-05 abre com linha do tempo desenhada das revoltas, com o período de cada uma, e traz quadro comparativo. PEHIS-04 separa as três fases holandesas; PEHIS-07 separa o que é do Iphan e o que é da UNESCO.
  - **Depois do edital:** o Maracatu Nação entrou na UNESCO em 02/12/2026, e a governadora foi reeleita em 10/2026. Estão na teoria, sem questão.
  - **Conferido na internet:** datas e nomes das revoltas, Cabanos, Praieira, bolo Souza Leão (lei estadual de 2008), Catucá, Pai Adão, Xambá, Ave Libertas, bandeira (1917), Noronha. **Escrito sem abrir fonte:** anos de registro do mamulengo (2015) e do caboclinho (2016) e parte dos detalhes da República (Agamenon, 1945, cangaço); reler ao povoar.
  - **Divergência conhecida:** "primeira república" de Bernardo Vieira de Melo (1710) é tradição, tratada como "teria proposto".
  - **Próxima:** Atualidades (8 tópicos), a última matéria. Com ela o simulado completo abre; então avaliar ligar `cobraMetas`.
- **23/12** — **Direito Constitucional do CBMPE: 18 tópicos e 216 questões** (12 por tópico; meta 40), incluindo ECA, Estatuto da Juventude e Maria da Penha.
  - **Fonte:** texto vigente lido direto no Planalto pelo navegador em 23/12 (páginas, artigos e data em `conteudo/_fontes/leis/LEIAME.md`). O usuário não precisa mais enviar as leis.
  - **Data de corte:** o edital é de 29/09/2026 e não trata de lei posterior. As Emendas 141, 142 e 143 e as Leis 15.555 e 15.556 vieram depois: a teoria avisa ("Mudou depois do edital") e nenhuma questão cobra. Se sair retificação do edital, rever.
  - **Súmulas (PEDCO-15):** conferidas em fonte: vinculantes 5, 11, 13, 14, 18, 21, 25, 37, 43 e 55; STJ 500, 536, 542, 588, 589, 600 e 605. As outras e os julgados do STF foram escritos sem abrir o tribunal: conferir ao povoar.
  - **CDH-04 deixou de ser reaproveitado** em PEDCO-08, que agora tem teoria própria.
  - **Testado:** as 216 questões e os 18 tópicos na tela, em largura de celular. **Não testado:** conta real.
  - **Próxima:** História de Pernambuco (8 tópicos) e Atualidades (8). Com elas, o banco cobre a prova e o simulado completo abre.
- **23/12** — **CBMPE: status por tópico a partir de 20 respostas e meta diária de 20** (pedido do usuário; o CBMAL segue com 10 e 40). Valores em `concurso.ts` (`minRespostas`, `metaPadrao`). Cada concurso guarda a sua meta no aparelho (`chaveMeta`), então mudar uma não mexe na outra; as questões contadas seguem somando os dois. Com 12 questões por tópico, chegar a 20 ainda exige repetir; ao povoar, deixa de exigir. A missão de foco do dia passou de 25 para 20 no CBMPE, para não passar da meta. **Parado aqui: esperando o usuário enviar as leis.**
- **23/12** — **Biologia do CBMPE: 24 tópicos e 288 questões** (12 por tópico; meta 40). **Fecha o Bloco II.**
  - **Conteúdo:** 10 tópicos escritos do zero (02 a 05, 11, 19, 20, 22, 23 e 24); os outros 14 mantêm a teoria do CBMAL com complemento.
  - **CBMAL também mudou:** BIO-07 passou a ensinar o desengasgo da AHA de 2025 (5 golpes nas costas + 5 compressões abdominais), com nota em BIO-07-0036 e BIO-07-0053. Os gabaritos não mudaram.
  - **Conferido em fonte:** desengasgo (AHA), IDH (PNUD, dez/2026), filariose (OMS), Código Florestal, SNUC e Lei das Águas (pontos usados nas questões). O resto do PEBIO-19 (saneamento, resíduos, crimes ambientais, patrimônio genético) foi escrito sem o texto oficial em mãos.
  - **Próxima:** Bloco III. História de Pernambuco e Atualidades não dependem de ninguém; Constitucional, ECA, Juventude e Maria da Penha dependem dos textos oficiais em `conteudo/_fontes/leis/` (o shell não acessa o Planalto, e a leitura de páginas só devolve resumo).
- **23/12** — **Física do CBMPE: 21 tópicos e 252 questões** (12 por tópico; meta 40).
  - **Conteúdo:** PEFIS-01 (SI e ordem de grandeza), PEFIS-06 (impulso e colisões) e PEFIS-20 (gases e termodinâmica) são novos. Os outros 18 mantêm a teoria do CBMAL com complemento; as lacunas do edital foram cobertas nele (referenciais não inerciais, centro de massa, marés e origem do universo, potencial e capacitores, espelhos esféricos e instrumentos, fenômenos ondulatórios, ciclo da água). Três figuras: espelho côncavo, onda e ciclo no gráfico p × V.
  - **Conferência:** questões de conta conferidas por programa; as conceituais dependem de leitura.
  - **Testado:** as 252 questões e os 21 tópicos na tela, em largura de celular. **Não testado:** conta real.
  - **Próxima:** Biologia (24 tópicos, 10 sem teoria aproveitada), que fecha o Bloco II.
- **23/12** — **Raciocínio Lógico do CBMPE: 7 tópicos e 84 questões** (12 por tópico; meta 50). Com ele, o Bloco I (30 questões da prova) tem conteúdo e questões em todas as matérias.
  - **Conteúdo:** PERLM-02 (quantificadores e diagramas) é novo, com duas figuras; os outros 6 mantêm a teoria do CBMAL com um complemento sobre a AOCP.
  - **Conferência:** tabelas-verdade, contagens e probabilidades conferidas por programa; `conferir-contas.py` ganhou `conclui()` e `equivale()`. Falácias, diagramas e definições não têm conta: dependem de leitura.
  - **Testado:** as 84 questões e os 7 tópicos na tela, em largura de celular. **Não testado:** conta real.
  - **Próxima:** Física (21 tópicos, 3 sem teoria aproveitada) e Biologia (24, 10 sem teoria aproveitada).
- **23/12** — **Matemática do CBMPE: 20 tópicos e 240 questões** (12 por tópico; meta 50).
  - **Conteúdo:** 13 tópicos com texto próprio completo (PEMAT-02, 06, 08 a 12 e 15 a 20); os outros 7 mantêm a teoria do CBMAL com um complemento sobre a AOCP. Dez figuras em SVG (Venn, paralelas, ângulo inscrito, cilindro, Tales, relações métricas, trigonometria, parábola, ciclo, reta e circunferência).
  - **Contas:** gabaritos com conta conferidos por programa (`scripts/conferir-contas.py`). As explicações das alternativas erradas não passam por essa conferência.
  - **Correção:** os títulos retráteis da teoria passavam por cima do menu de baixo (o menu agora fica acima).
  - **Validador:** recusa alternativa que o Markdown leria como lista ou título (`3.`), porque sumiria da tela.
  - **Testado:** as 240 questões e os 20 tópicos na tela, em largura de celular. **Não testado:** conta real.
  - **Próxima:** Raciocínio Lógico (7 tópicos), na ordem do caderno. Depois, Física e Biologia. Constitucional, atualidades jurídicas e afins esperam os textos oficiais.
- **23/12** — **Informática do CBMPE e três ajustes pedidos pelo usuário.**
  - **Informática:** 11 tópicos com conteúdo e 132 questões inéditas (12 por tópico; meta 35). PEINF-07 (hardware e periféricos) é novo; Windows 11, Painel de Controle e Prompt entraram como complemento do PEINF-08; os outros 9 mantêm a teoria do CBMAL com um complemento sobre a AOCP.
  - **Teoria em partes:** cada título abre e fecha ao toque, com "Expandir tudo". Vale para o CBMAL também.
  - **Cadeado:** antes de marcar a segurança, as respostas ficam legíveis, com 🔒; tocar nelas mostra o que falta marcar. Vale para os dois concursos.
  - **Textos de Português:** existiam 41 questões com texto em 216, então 5 ao acaso muitas vezes vinham sem nenhum. Agora a sessão da matéria e os simulados abrem com um texto e até metade das questões sobre ele; no relâmpago, com 2 ou mais de Português, uma traz texto.
  - **Tabelas:** não partem mais palavras no celular; as largas rolam para o lado.
  - **Testado:** as 132 questões e os 11 tópicos na tela, em largura de celular. **Não testado:** conta real.
  - **Decisão do usuário:** primeiro passar por todas as matérias no volume de 12 por tópico; depois aumentar cada tópico. **Próxima:** Matemática (20 tópicos, 12 sem teoria), na ordem do caderno.
- **23/12** — **Português do CBMPE: conteúdo nos 18 tópicos e primeiro lote de questões.**
  - **Banca:** padrão da AOCP tirado de quatro provas de 2023 (CBMPE e PMPE, soldado e 2º tenente), em `docs/AOCP.md`. Os cadernos não têm gabarito, então só o estilo foi usado.
  - **Conteúdo:** 8 tópicos com texto próprio completo (PEPT-01, 03, 04, 05, 06, 10, 16 e 18); os outros 10 mantêm resumo e teoria do CBMAL e ganharam um complemento sobre a AOCP. Os 18 têm "Manias da banca".
  - **Questões:** 216 inéditas, 12 por tópico (meta: 40 por tópico, 720). De A a E, com o motivo de cada alternativa no comentário; gabarito dividido entre as letras; 6 textos-base próprios. Sem revisão humana: conferir pelo uso e pelo botão de reporte.
  - **Ferramentas:** `scripts/montar-multipla.mjs` converte rascunho em JSON; o build passou a combinar o `.md` próprio com o aproveitado, seção por seção.
  - **Banco parcial:** a missão das 7 matérias e a do simulado completo, e os simulados Completo e Mini, só aparecem quando há questões suficientes (`coberturaDoBanco`). No CBMAL nada muda.
  - **Testado:** os 18 tópicos e 48 questões na tela, em largura de celular, sem erro no console. **Não testado:** conta real.
  - **Próximos passos:** segundo lote de Português (+28 por tópico) ou a próxima matéria, à escolha do usuário.
- **23/12** — **Segundo concurso: CBMPE Soldado (AOCP).** Só a funcionalidade; as questões serão feitas aos poucos, com provas de exemplo que o usuário vai mandar.
  - **Troca:** Mais › Concurso abre o outro concurso (recarrega o app) e define o **principal**, que abre sempre. O principal fica nos metadados da conta (`concurso_principal`), então vale em todos os aparelhos; feito sem internet, sobe depois. O cadastro pergunta o concurso. Contas antigas continuam no CBMAL sem fazer nada.
  - **Conteúdo:** 144 tópicos do Anexo II; 81 aproveitam resumo e teoria do CBMAL e 2 de redação foram escritos do edital. Os outros 61 estão vazios. As lacunas de cada tópico aparecem na tela ("Ainda falta"). As manias da banca não foram aproveitadas.
  - **Regras da AOCP:** alternativas de A a E, erro e branco valem 0 (na nota e no XP), blocos com mínimo de 30%, matéria zerada elimina, simulado de 60 questões em 4h (a prova tem 5h com a redação; reservar 1h é escolha nossa).
  - **Redação:** 4 critérios de 10, 15 a 20 linhas, mínimo 12. `api/corrigir.ts` tem instrução e esquema próprios. Temas (sem comandos) e repertório são os mesmos; as redações-modelo de 30 linhas ficaram de fora.
  - **Decisões:** diagnóstico, XP, patente, conquistas, cadernos e ranking separados; **sequência de dias e meta diária somam os dois**, para quem estuda para ambos não ser punido em um por estudar o outro. No CBMPE, meta não cumprida não tira XP enquanto o banco não estiver pronto (`cobraMetas`).
  - **Banco:** `respostas.resposta` passou a aceitar letras de a a e. Ranking continua com uma linha por pessoa, com o resumo do CBMPE dentro de `dados.cbmpe`. O lembrete diário conta os dias para a prova do concurso principal.
  - **Testado:** 150 históricos aleatórios do CBMAL com XP, conquistas e missões idênticos aos da versão anterior; telas dos dois concursos com questões fictícias; cadastro, login e troca com servidor simulado. **Não testado:** conta real e correção pela IA de verdade no formato da AOCP.
  - **Próximos passos:** provas de exemplo da AOCP → questões por matéria; escrever os 61 tópicos vazios (Constitucional, História de Pernambuco e parte de Matemática e Biologia são os maiores buracos).
  - **Pendências achadas na leitura do código, ainda não corrigidas:** sair da conta apaga respostas não enviadas se a sincronização falhar; a sincronização pagina sem ordem definida; reportes, meta e missões próprias ficam só no aparelho.
- **04/11** — **Trilha semanal e caderno de erros por fases.**
  - Trilha de revisão: a meta passou de mensal para **semanal** (1 por semana, de segunda a domingo, cumulativa como as mensais; `metaTrilhaSemanal`), contada a partir da semana de 2/11. Simulado e redação continuam mensais. A meta não cumprida tira **50 XP** no domingo (`PENALIDADE_META.trilha`). O valor foi escolhido por mim; a regra mensal tirava 150.
  - Caderno de erros: certeza **ou dúvida** avançam uma fase (a dúvida também aparece no caderno de dúvidas, que é montado pelas respostas); o **chute repete a fase**; só erro e branco voltam à fase 1. Fora do caderno, o acerto no chute continua entrando na fase 1. Regra em `atualizarRevisao` (estudo.ts), espelhada em `proximoEstado` (stats.ts).
  - XP do caderno: passa a depender da **fase** (1/3, 2/3 e cheio na 3ª; `fatorCaderno(etapa)`) e não mais do número de voltas. Como o XP é recalculado pelo histórico, o total de quem já tinha voltas no caderno pode mudar um pouco.
  - Tela do caderno: quantos itens há em cada fase e quantos vencem hoje em cada uma, mais o texto das regras novas. O aviso depois da resposta no quiz diz se avançou, se repetiu a fase ou se foi para o caderno de dúvidas.
  - Testado no modo local (cenários de cada regra, XP por fase, meta e penalidade da trilha), não com a conta real.
- **03/11** — **Itens nível de prova, 10 por tópico** (`questoes-prova-*.json` e `grupos-prova-*.json`; grupo `<TÓPICO>-PROVA`; 5 C e 5 E por tópico; em cada tópico, cerca de 6 itens sobre uma situação hipotética e 4 avulsos). Modelo: prova de praça do CBM/AL 2021 (mesma banca e cargo), com contas de limiar ("mais de", "menor que"), "Situação hipotética… Assertiva…" e erro escondido em palavra absoluta ou troca de conceito. Itens inéditos, sem copiar provas de outras bancas. Script em `scratchpad/lote.py` (confere 10 por tópico, 5 C/5 E e enunciado repetido). Feito: todos os 147 tópicos, **1.470 itens** (FIS 220, QUI 180, BIO 220, MEC 80, MAT 80, RLM 110, INF 130, PT 150, ING 40, CDH 70, LEG 100, RED 90); banco com **8.470 itens**. LEG com os trechos de cada artigo conferidos por script nos textos oficiais de `conteudo/_fontes/leis/`, evitando os arts. 54 e 71 do Estatuto (alterados pela Lei 9.392/2024) e as licenças que leis posteriores podem ter mudado; MAT e RLM com contas e o problema de lógica conferidos por script. Os itens tendem a ser mais difíceis que a meta de 20/50/30, com quase nenhum fácil, de propósito. Sem revisão humana: gabaritos a confirmar pelo uso e pelo botão de reporte. O aviso do validador entre RLM-03-0066 e RLM-03-0069 é falso positivo (∧ × ∨ somem na normalização).<!--lote-prova-->
- **03/11** — **Aviso de conquista desbloqueada** (`components/AvisoConquista.tsx`, montado na raiz, junto do roteador, para aparecer também no quiz e no simulado). Ele mostra uma conquista por vez, com "Próxima (+n)", e "Ver todas as conquistas" abre o Perfil. Os nomes já vistos ficam guardados no aparelho (`conquistas.vistas`). Na primeira abertura, ele só registra as conquistas existentes, sem avisar. Com login, espera a primeira sincronização da sessão, para o histórico baixado de outro aparelho não virar aviso. Espera 1,5 s sem mudanças antes de comparar, porque a entrega de simulado grava 120 respostas seguidas. Testado no modo local (porta 5180, porque a 5173 estava ocupada por outro projeto do usuário), não com a conta real.
- **02/11** — Ranking: a aba Geral mostra os itens no total, e Esta semana continua com os itens da semana. Verificado só com a checagem de tipos, porque o ranking não abre no modo local.
- **01/11** — **Banco fechado em 7.000 itens:** mais 120 no estilo Cebraspe, em blocos com texto-base (`questoes-cebraspe.json`, grupos `<COD>-CEB-*`): LEG 51, RED 37 e ING 32. Em LEG, as contas e os trechos-chave foram conferidos por script nos textos oficiais de `conteudo/_fontes/leis/`, já com as mudanças da Lei 9.392/2024; o que depende das Leis 6.544 e do Decreto 37.042 segue a ressalva do LEIAME (alterações posteriores não verificadas). Em ING, textos em inglês escritos para o treino e itens em português, como no restante do banco. RED passou de 20 para 57 itens, ainda abaixo da meta antiga de 90, e RED-08 e RED-09 deixaram de ficar sem itens.
- **01/11** — **126 itens novos no estilo Cebraspe** (`questoes-cebraspe.json` e `grupos-cebraspe.json`, grupos `<COD>-CEB-*`, origem `inedita`): 21 blocos com texto-base e situação hipotética, em FIS 27, QUI 18, BIO 17, RLM 15, INF 13, MEC 12, PT 11, MAT 7 e CDH 6. Banco agora com 6.880 itens; 64 C e 62 E; dificuldade 12 fáceis, 82 médias e 32 difíceis, com menos fáceis que a meta de propósito. As contas foram conferidas por script. Legislação ficou de fora porque já tem texto oficial próprio e não era o ponto fraco, e Inglês por falta de texto-base adequado. O XP do histórico não muda, porque nenhum id antigo foi alterado. Itens novos entram primeiro no treino do tópico (prioridade dos nunca respondidos). As metas "Metade do banco" e "Banco inteiro" ficam um pouco mais distantes.
- **01/11** — Tirada a conquista "100 dias de estudo": faltam 84 dias para a prova, então ela não seria alcançável. Agora são 95 conquistas.
- **01/11** — **Conquistas e caderno de erros.** Agora são 96 conquistas.
  - Simulado completo: nota 70+, 80+, 90+ e 100+. Só contam os de 120 itens, porque o mini não tem como comparar a nota.
  - Redação: NPD 15+, 18+, 22+ e 28+, além de 5 e 10 redações acima do mínimo.
  - Novo grupo Tópicos: 10, 25, 50, 75, 100 e todos os 138 estudados, um por matéria completa e 5, 20, 50 e 100 dominados. Estudado = 10+ itens julgados, o mesmo critério do diagnóstico; Redação fica de fora porque o banco dela é pequeno. "50 tópicos estudados" substituiu "Diagnóstico em 50 tópicos".
  - Caderno de erros: intervalos de 1, 3 e 7 dias, sem os 15, porque a espera é longa para o tempo até a prova. Item que já esperava os 15 dias conta como concluído (`estaNoCaderno`, sem migrar o banco, o que também cobre dados vindos de outro aparelho). Se errar esse item de novo, ele volta ao começo.
  - Sem mudar o `fatorCaderno`: a última volta com certeza agora paga 75%; os 100% só aparecem em quem repete o intervalo na dúvida. Testado no modo local com dados de exemplo.
- **01/11** — **Correção de redação por IA mais rigorosa**, com as regras do PDF enviado pelo usuário ("Regras de correção - Redação Cebraspe CBM-AL"; a divisão 6 + 24 é referência de treino, não do edital).
  - Comandos: quatro níveis (atendido, parcial, superficial, não atendido) com faixa de nota; o servidor (`normalizar`) corrige a nota que sair da faixa. Estrutura: começa em 6 e o servidor desconta 0,5 a 1 por falha listada. A IA também lista as partes de cada comando, o que faltou e erros de conteúdo, e agora recebe os textos motivadores.
  - Erros: cada ocorrência conta; o que os corretores divergem vai para "Riscos", fora do NE, e a tela mostra como ficaria o NPD se contassem. Prioridades com reescrita (até 3) e margem em relação ao corte. O prompt de "Copiar para correção" recebeu as mesmas regras, resumidas.
  - Correção de regra: TL limitado a 30 na fórmula (antes, linhas a mais diluíam o desconto) e só as 30 primeiras linhas escritas vão para a IA.
  - Decisão: o PDF pede conclusão separada e o usuário prefere o parágrafo final com comando 3 + fechamento. A correção desconta exatamente 0,5 nesse formato, desde que o comando esteja desenvolvido; o 0,5 é escolha nossa, dentro da faixa do PDF. Avisado no RED-02.
  - Testado: `normalizar` e o texto da instrução com script local; tela com avaliação de exemplo, em largura de celular. **Falta testar com o Gemini real:** a chave fica só na Vercel, então o esquema novo só roda de verdade na primeira correção do usuário.
- **31/10** — **Redação no formato de 2 desenvolvimentos:** a pedido do usuário, as 5 redações-modelo passaram a ter introdução, 2 desenvolvimentos e um parágrafo final com o comando 3 e o fechamento (27 a 29 linhas estimadas). O RED-02 traz o esqueleto para prova com 2 e com 3 comandos e o alerta de não esconder o terceiro comando no fim. Decisão: os 30 temas continuam com 3 comandos, porque a quantidade é definida pela banca e a discursiva de 2021 (Oficial) teve 3, com 12, 13 e 13 pontos. O formato sem conclusão separada foi testado na correção por IA pelo usuário, mas não há confirmação de como o Cebraspe pontua isso.
- **31/10** — **Histórico de redações:** a tela de Redação ganhou as abas "Estudar e escrever" e "Histórico", como em Simulados. O histórico traz média, melhor nota, quantas ficaram acima de 15, evolução do NPD, de onde vem a nota (NC médio, erros por redação, pontos perdidos com erros, comandos atendidos, temas escritos), erros mais frequentes com atalho para o tópico de Português (`TOPICO_DO_ERRO`) e todas as redações corrigidas, sem o corte antigo de 8. Rascunhos ficam na primeira aba, com Continuar e Excluir, no lugar de simulado em andamento. A correção de cada redação ganhou o bloco "O que revisar", que acompanha o "não é erro". Acentuação aponta para PT-03 porque o conteúdo de acentuação está nesse tópico; propriedade vocabular fica sem atalho porque não tem tópico no edital. Testado no modo local com dados de exemplo (largura de celular incluída), não com a conta real.
- **31/10** — **Simulado:** ao marcar Certo ou Errado o item fica parado; ele avança ao marcar certeza, dúvida ou chute. Branco avança direto, desmarcar a segurança não avança e "Próximo" continua passando sem marcar (a resposta fica como "sem marcar" no diagnóstico). Um novo toque cancela o avanço anterior, para dois toques rápidos não pularem um item.
- **30/10** — **Caderno de dúvidas e revisita fora do caderno.**
  - Caderno de dúvidas (`/duvidas`, em Questões e em Mais): itens cuja última resposta foi acerto marcado como dúvida. Sem prazo, sem missão e sem contador na tela inicial. Dá para voltar ao acaso, por matéria ou por tópico (até 20 por vez). Modo `duvidas`.
  - XP nele: certo com certeza dá só a diferença (10 − 6 = 4, 4,8 em Física e Química) e o item sai; certo com dúvida ou chute dá 0; errado tira o valor normal (sem a metade de repetido) e o item vai para o caderno de erros.
  - Decisão: erro na dúvida não entra, pois já está no caderno de erros; a regra da diferença só vale dentro desse modo.
  - Revisita: o acerto em qualquer modo já avançava a etapa; agora o XP acompanha (`proximoEstado` espelha `atualizarRevisao`), pagando como volta do caderno em vez de metade, e o Quiz avisa ("agora volta só em 15 dias"). Acerto com dúvida repete o intervalo, como no caderno.
  - Decisão: revisita não conta no mesmo dia em que o item mudou, para errar e acertar em seguida não esvaziar o caderno. Item na 1ª volta paga 25% (antes 50% fora do caderno). O XP é recalculado do histórico, então respostas antigas nessa situação mudam um pouco.
  - Testado em modo local com dados sintéticos (etapa 2 → 3, próxima em 15 dias), depois apagados. Sem teste com a conta real.
- **30/10** — **Histórico e diagnóstico de simulados, e textos motivadores.**
  - Simulados agora tem duas abas: "Fazer simulado" e "Histórico" (`?aba=historico`), com a evolução e os simulados entregues.
  - O resultado virou diagnóstico (`diagnosticarSimulado`, em `simulado.ts`): leitura geral, tabela de segurança (certeza, dúvida, chute), matérias que abrem em tópicos, tempo por matéria e itens mais lentos, e "O que revisar" por prioridade (erro pesa 2, erro com certeza mais 1, branco e acerto inseguro 1).
  - Filtros novos na revisão de itens: erros com certeza e acertos inseguros; cada item mostra a segurança marcada e o tempo.
  - 30 temas com 2 textos motivadores cada (`motivadores` em `conteudo/RED/temas.json`), na lista de temas e na tela de correção. O build exige ao menos 2, com fonte.
  - Decisão: os textos são paráfrases escritas para o treino, sem aspas e sem números que mudam com o tempo; a fonte diz a lei ou o caso de origem. Foram escritos de memória: **não conferidos com os originais**, conferir antes de citar uma lei ou dado na prova.
  - XP de item repetido: já valia metade (`valorResposta`), para ganhar e para perder, em qualquer modo fora do caderno. Conferido, sem mudança.
  - Testado em modo local com simulado sintético de 30 itens, depois apagado. Sem teste com a conta real.
- **29/10** — **Mini por matérias** (Simulados › 🧪): a pessoa escolhe uma ou mais matérias objetivas e o tamanho (10, 20, 30 ou 50 itens).
  - Os itens são repartidos entre todos os tópicos das matérias, com os inéditos primeiro em cada tópico, e vêm misturados (os de um mesmo texto-base ficam juntos). Tempo de 80 s por item. Tipo `materias` (`montarPorMaterias`).
- **29/10** — **Missões:** sem aviso fixo de prazo; o cartão "Meta não cumprida" só aparece depois que uma meta vence. Cada missão é marcada como obrigatória (tira XP) ou sugestão: a meta diária de itens é obrigatória, a matéria do dia e o resumo são sugestão.
- **28/10** — **Quantidade de itens regulável e nova escala de patentes:**










  - No tópico e na matéria, um seletor define quantos itens treinar: 5, 10, 20, 30, 50, "Todos" ou um número digitado. A última escolha fica guardada no aparelho (`app/src/components/Quantidade.tsx`).










  - **XP refeito para premiar o acerto:** acerto 10, erro 2, branco 1, leitura 10 (antes: 10 por item respondido, mais bônus). O XP de todos foi recalculado com a regra nova, inclusive no ranking.










  - **Patentes:** Coronel aos **50.000 XP** (≈ 5.000 acertos), com 13 patentes progressivas (Cabo 1.000 … Tenente-Coronel 40.000).










  - **Condecorações** depois de Coronel, todas em `stats.ts` (`condecoracoes`):










    - 9 fixas, de 55.000 XP (Medalha do Mérito · Bronze) a 200.000 XP (Grã-Cruz do Mérito);










    - depois, uma Estrela de Honra a cada 50.000 XP.










    - Aparecem no Perfil, na Início, no ranking e no perfil dos colegas (campo opcional `condecoracoes` no resumo público).










  - Testado no modo local com 6.300 acertos de teste, depois apagados: Coronel, 2 condecorações e a próxima indicada.










- **25–28/10** — **Teoria aprofundada** (pedido: "física bem raso… quero realmente conteúdo para estudar"). Só a seção **Teoria** foi reescrita; o Resumo, as Manias da banca e as questões ficaram iguais.










  - **FIS**, 22 tópicos (de ~2,6 mil para 5 a 9 mil caracteres cada): cada fórmula vem com o significado e a unidade de cada símbolo, de onde vem, exemplos resolvidos e bizus.










  - **QUI-02/11/12** (mol, estequiometria, concentração) e **RLM-08/09/11** (contagem, probabilidade, estatística): mesmo padrão, com roteiros de resolução.










  - **BIO**, 22 tópicos (de ~1,4 mil para 6,5 a 10 mil caracteres cada): tabelas comparativas, mecanismos explicados (contração muscular, impulso nervoso, néfron, hematose, coagulação, resposta imune), contas (débito cardíaco, regra dos 9, regra dos 10%, ventilação) e uma seção **"Aplicações ao serviço"** em cada tópico (APH, queimaduras, trauma, CO e fumaça, peçonhentos, enchentes e leptospirose, precauções-padrão).










  - Fórmulas conferidas com KaTeX (0 erros) e `npm run validar` ok.










  - **MEC**, 8 tópicos (de ~2,1 mil para 6,8 a 9,9 mil caracteres cada): a física por trás de cada sistema, com símbolos e exemplos numéricos:










    - cilindrada, taxa de compressão, \(P = \tau\omega\), Carnot;










    - compressão adiabática do Diesel e rendimento do ciclo Otto;










    - relação de engrenagens e velocidade da roda;










    - Pascal no freio, \(d = v^2/2\mu g\) e atrito estático × cinético;










    - Hooke e frequência da suspensão, tombamento e superfície livre;










    - Ohm, baterias em série e em paralelo, 24 V;










    - \(Q = mc\Delta T\) no arrefecimento;










    - lambda e \(pV = nRT\) no turbo e no intercooler.










    - Cada tópico liga o conteúdo à viatura: TDF, bombeamento parado, freio a ar com molas, GNV e elétricos.










  - **MAT** foi avaliada e considerada adequada.










  - **QUI**, os 15 tópicos restantes (de ~1,5–2,5 mil para 5,5 a 8,7 mil caracteres cada), também com o *porquê* de cada regra e contas resolvidas: massa atômica média, meia-vida, distribuição passo a passo, propriedades periódicas explicadas, Lewis e geometria, forças intermoleculares, Nox, pH, hidrólise, fila de reatividade, fórmulas gerais e balanceamento de combustão.










    - Aplicações ao serviço: classe D, água × equipamento energizado, densidade de gases em relação ao ar (M vs. 29), LII/LSI, pós BC e ABC, espuma AR, backdraft, oxidantes, aramidas.










    - Agora **todas as 18 de QUI** estão no padrão novo.










  - **28/10, segunda rodada** (pedido: "para o resto, mesma coisa"): Teoria reescrita em **INF** (13), **PT** (15), **CDH** (7), **ING** (4), **RLM** (os 8 restantes) e **MAT** (8). Cada tópico tem agora de 5 a 11 mil caracteres.










    - **INF:** como cada coisa funciona (SO, permissões Linux, referências do Excel, pilha TCP/IP, POP3 × IMAP, nuvem, malware, criptografia, tipos de backup), atalhos e exemplos.










    - **PT:** regras com o porquê e testes práticos (troca pelo masculino na crase, "isso" nas substantivas, "o qual" nas adjetivas), exemplos resolvidos estilo Cebraspe, redação oficial.










    - **CDH:** correntes éticas, regras × princípios, LIMPE e improbidade (Lei 8.429 com a 14.230/2021), características e fundamentação dos DH, hierarquia dos tratados, gerações e marcos, art. 37, § 6º, sistema interamericano, IDC.










    - **ING:** estratégias de leitura, armadilhas, falsos cognatos ampliados, tempos e modais com sentido, conectivos e referência, exemplos resolvidos.










    - **RLM e MAT:** tabelas-verdade completas, métodos passo a passo e fórmulas deduzidas com exemplos.










    - KaTeX sem erros e `npm run validar` ok.










    - **Não mexidas:** **LEG** (a teoria já tem 3 a 7 mil caracteres por tópico e só pode ser ampliada com o texto oficial das leis) e **RED** (já tem modelos, repertório e correção por IA).










- **25/10** — **Correção de redação por IA** (Redação › Corrigir uma redação):










  - **Como funciona:** o usuário digita o texto linha a linha como na folha (TL contado sozinho) e escolhe um dos 30 temas ou digita um tema próprio. A função `api/corrigir.ts` da **Vercel** chama o **Gemini**.










  - **Segurança:** a chave fica só no servidor (`GEMINI_API_KEY`); a função confere o login e a aprovação no Supabase.










  - **Limite:** **3 correções por pessoa por dia** (tabela `correcoes_ia`; muda com `LIMITE_CORRECOES_DIA`).










  - **Modelos:** tenta, em ordem, `gemini-3.5-flash`, `gemini-flash-latest` e `gemini-flash-lite-latest` (variável `GEMINI_MODELOS`). O `gemini-2.5-flash` não está mais disponível para chaves novas, e o `flash-latest` devolvia "muita demanda" no teste.










  - **O que volta:** NC por comando (estrutura 0–6 + 24 divididos entre os comandos), lista de erros com linha, correção e explicação, comentário de repertório (sabe que a coringa é Darcy Ribeiro), pontos fortes, melhorias e 2 trechos reescritos.










  - **Nota:** o usuário marca "não é erro" no que discordar, e NE e NPD são recalculados.










  - **Reserva sem cota:** "Copiar para correção" (prompt pronto para Claude/ChatGPT) + lançar NC e NE à mão.










  - **Histórico:** tabela `redacoes` sincronizada; gráfico de NPD e erros mais frequentes (crase, concordância, regência, pontuação, acentuação…).










  - **Teste local da IA** com uma redação-modelo e 4 erros plantados: achou os 4, sem falso positivo, em ~15 s. **Ainda não testado com a conta real.**










- **25/10** — **Redação aprofundada:**










  - **5 redações-modelo completas** (~28–30 linhas cada), comentadas parágrafo por parágrafo, com modo "texto corrido": desastres (tema 1), incêndio em edificações (11), desigualdade (15), segurança hídrica (7) e desinformação (17).










  - **Repertório comentado** com 9 autores: Darcy Ribeiro (coringa, bem completo), José Murilo de Carvalho, Milton Santos, Sérgio Buarque de Holanda, Ulrich Beck, Bauman, Paulo Freire, Ailton Krenak e Hannah Arendt. Cada um tem quem foi, contexto da obra, ideia central, conceitos, onde encaixa, frases prontas em paráfrase por tema, citações literais com aviso e cuidados.










  - **RED-05** ganhou uma tabela de fatos citáveis (Kiss, Mariana, Brumadinho, Petrópolis, RS 2024, Maceió, COP30).










  - **Arquivos novos:** `conteudo/RED/repertorio.json` e `modelos.json` (o build valida os dois).










  - **Conferência na web:** "Moinhos de gastar gente" é título de capítulo de *O Povo Brasileiro*. "Povo em ser, impedido de sê-lo" é muito citada, mas sem página conferida; "a crise da educação… é um projeto" é de palestra de 1977 (versões com "programa"). As duas estão marcadas para usar só em paráfrase.










- **25/10** — **Ranking entre colegas** (Mais › Ranking, e atalho no Perfil):










  - XP **da semana** (segunda a domingo) e **geral**. Tocar num colega abre o perfil dele comparado ao seu: XP, itens, acerto da semana, sequência, dias de estudo, conquistas, simulados e acerto por matéria.










  - Cada aparelho publica, ao sincronizar, só **totais** na nova tabela `ranking` (nunca as respostas). O nome vem do perfil no banco, então ninguém aparece com o nome de outro.










  - Só contas **aprovadas** veem o ranking. No Perfil há a opção "Aparecer no ranking" para ficar oculto.










  - Se o resumo de alguém é de uma semana anterior, o XP da semana dele conta 0.










  - As conquistas foram para `lib/conquistas.ts` (usadas no Perfil e no ranking).










  - Testado em modo local com colegas fictícios; **com contas reais, ainda não**.










  - Para o amigo entrar: ele cria a conta com o **código de convite** e o admin aprova em Mais › Administração.










- **25/10** — Resultado do simulado ganhou **Impacto nos tópicos**: quantos itens foram ao caderno de erros, e para cada tópico com erro, branco ou chute, o status do diagnóstico já atualizado e a recomendação (os simulados já alimentavam diagnóstico e caderno desde a entrega; agora isso aparece na tela). **Conquistas** passaram de 14 para 32, em 4 grupos (Volume, Constância, Domínio, Simulados), todas ligadas a progresso real.










- **25/10** — **Simulados** no app (Questões › Simulados):










  - **Tipos:** **completo** (120 itens na distribuição do edital, 4h30); **mini** (30 itens proporcionais, 40 min); **pontos fracos** (30 itens dos tópicos 🔴🟠, 40 min); **simulados 01–05** do Drive, na ordem do caderno.










  - **Sorteio:** prioriza itens nunca respondidos, depois os errados, e mantém juntos até 5 itens do mesmo texto-base.










  - **Prova:** folha de respostas, troca de resposta, confiança opcional e relógio que só corre com a tela aberta. Sair salva para continuar depois; com o tempo esgotado, entrega sozinho.










  - **Resultado:** nota P1, P2 e total (certos − errados) contra os mínimos 10/21/36, proporcionais nos simulados menores; tabela por matéria; tópicos onde mais perdeu pontos; análise dos brancos pelo acerto histórico dos chutes; revisão dos itens com gabarito e comentário; histórico com gráfico de evolução.










  - **Entrega:** cada item vira resposta normal (modo `simulado`), que entra no diagnóstico e no caderno de erros.










  - **Supabase:** nova tabela `simulados` (uma linha por tentativa, vence a versão mais recente), aplicada pelo novo workflow **Aplicar schema**, que roda sozinho quando o `schema.sql` muda no main.










  - **Conquistas novas:** 1º simulado completo; simulado completo acima do mínimo.










  - **Matemática dos simulados 04 e 05:** os 9 itens que dependiam de gráfico (04: 25–28; 05: 25–29) entraram com o gráfico reconstituído em tabela (grupos `MAT-SIM04-A/05-A`, coerentes com o gabarito escolhido). Agora os 5 simulados têm os 120 itens.










  - **Testado no navegador em modo local:** 04 completo, mini, completo sorteado, pontos fracos e entrega por tempo. Um bug achado no teste foi corrigido: ao sair da prova entregue, o salvamento a revertia para "em andamento".










  - **Não testado:** a sincronização real entre dois aparelhos.










- **25/10** — Legislação completa: conteúdo dos 10 tópicos e 489 itens (49–52% C por tópico). **Tudo conferido no texto oficial** de `conteudo/_fontes/leis/`, com o artigo citado em cada comentário; o material do Drive serviu só de ideia de item (origem `drive-q1/q2-LEG-N` quando adaptado). Alterações aplicadas: **Lei 9.392/2024** na 6.514 (critérios só merecimento e antiguidade; proporções Maj 3/5, TC e Cel 4/5 por merecimento; datas CBM 26/05 e 29/11 com data-limite 26/02 e 29/09; bravura sem interstício nem vaga, prazo decadencial de 5 anos, máximo de 2; invalidez inclui trajeto; post mortem e incapacidade promovem até o último grau habilitado; interstício do 3º Sgt passou de 60 para 36 meses) e no Estatuto (art. 54, VII; art. 71); **Lei 6.544/2004** (3º Sgt todo por antiguidade); **Lei 9.905/2026** (efetivo 2.950, quadros QOEM/QOE/QP, primeiro posto do QOE só por merecimento intelectual ou tempo de serviço) em LEG-08. Os 25 itens dos simulados (41–45) entraram, todos cobertos; de 2021 entraram Praça 111–120 e Oficial 61–64, gabaritados pelo texto da lei (o Oficial 65 virou item próprio sobre o CFP). Pontos de atenção registrados nos resumos: estabilidade "mais de 10 anos" no Estatuto × 3 anos na Lei 14.751; regras de inatividade do Estatuto podem ter sido afetadas pela lei estadual de proteção social (8.671/2022), que não está no edital, por isso os itens dizem "nos termos do Estatuto"; números do anexo da 9.905 (efetivo por posto) ficaram de fora porque a tabela extraída do PDF está desalinhada.










- **23/10** — Ideia, documento do projeto, esboço, app mínimo, Supabase, GitHub, Vercel, lembretes, redação (conteúdo + temas), leis oficiais baixadas e questões de LEG corrigidas (2 gabaritos do Drive estavam errados), código de convite + aprovação.










- **24/10** — Matemática completa: conteúdo dos 8 tópicos e 480 itens; build aceita vários arquivos por matéria; `scripts/balanco.mjs`.










- **24/10** — Cidadania e Direitos Humanos completa: conteúdo dos 7 tópicos e 310 itens (49–51% C por tópico). Fontes: os dois cadernos do Drive, os 25 itens dos simulados (46–50, todos cobertos) e 10 itens de 2021 com gabarito confirmado pela apostila (Praça 101, 102, 103, 105, 109; Oficial 56–60); os demais de 2021 ficaram de fora. Gerações e marcos históricos (DUDH, Pactos) em CDH-06; sistemas de proteção e responsabilidade do Estado em CDH-07; tratados (supralegal × EC 45/2004) em CDH-05. Tabelas do caderno 2 (dimensões e marcos) viraram grupos `CDH-G01/G02`. Itens com dispositivos constitucionais usam só artigos bem conhecidos (arts. 1º, 3º, 5º, 14, 37, 109 § 5º).










- **24/10** — Inglês completo: conteúdo dos 4 tópicos e 328 itens (49–51% C por tópico). 20 textos-base em `grupos-ING.json`: 13 dos cadernos do Drive, os 5 dos simulados (itens 13–18, todos cobertos) e 2 das provas de 2021 (Praça 31–40 e Oficial 16–20, gabaritos da apostila), estes resumidos em inglês com palavras próprias, mantendo só os trechos citados. Ficaram de fora Praça 31 e Oficial 18 (gabarito não confirmado). Itens do caderno 1 seguem em português; os do caderno 2, dos simulados e os inéditos estão em inglês, como na prova da CBM/AL. ING-01 ficou grande (121 itens) porque concentra a interpretação dos 20 textos.










- **24/10** — Português completo: conteúdo dos 15 tópicos e 648 itens (48–53% C por tópico). 22 textos-base em `grupos-PT.json`: os 13 textos dos cadernos do Drive (`PT-G01`…`PT-G13`), os 5 dos simulados (`PT-SIMnn-A`, itens 1–12, todos cobertos) e 4 das provas de 2021 (`PT-2021-A`…`D`). Os textos de 2021 vêm de sites (CBM/AL, National Geographic, Letras Ambientais, BBC); entraram **resumidos com palavras próprias**, mantendo só os trechos citados nos itens, para não reproduzir os originais. A apostila não traz gabarito de PT 2021: usei só os itens em que o gabarito é seguro (cerca de 30 de Praça 1–30 e Oficial 1–15) e deixei de fora os duvidosos. Os itens do Manual de Redação da Presidência (caem na prova, embora o edital fale só em "níveis de formalidade") ficaram em PT-15. Itens gerados por scripts no scratchpad (`pt/ptNN.mjs` + `gen.mjs`).










- **24/10** — Informática completa: conteúdo dos 13 tópicos e 507 itens (48–50% C por tópico). Entraram os 30 itens dos simulados 01–05 (19–24) e os 15 itens oficiais de 2021: Praça 41–50 (origem `cbmal2021-praca-NN`) e Oficial 21–25, com os gabaritos da apostila. As tabelas das provas de 2021 que faltavam no PDF (Excel do Oficial 23 e do Praça 48) foram reconstituídas de forma coerente com o gabarito, com aviso no texto-base (grupos `INF-2021-B/C`). Ponto de atenção: o item 25 do Oficial 2021 (ransomware evitado com antivírus) ficou CERTO conforme a apostila, com ressalva no comentário. Atalhos do Word conferidos na versão em português (Ctrl+B salva, Ctrl+N negrito) × Writer (Ctrl+B negrito).










- **24/10** — Biologia completa: conteúdo dos 22 tópicos e 937 itens (48–51% C por tópico). Os 100 itens de Biologia dos simulados 01–05 (89–108) entraram; a tabela de doenças (sim. 04) e o esquema da circulação (sim. 05) viraram grupos de texto (`BIO-SIMnn-A`). Itens da prova de **Oficial 2021** usados: musgo (briófita, não pteridófita) e DTPa × sarampo (a DTPa protege contra difteria, tétano e coqueluche, e vacina é imunidade ativa); grupos `BIO-2021-A/B`. O item do muçuã (quelônio "carnívoro") ficou de fora por gabarito duvidoso; virou item próprio só sobre a carapaça. Muitos itens ligados ao serviço: queimaduras e regra dos nove, síndrome do esmagamento, fraturas e coluna cervical, CO na fumaça, RCP, hemorragias e choque, evisceração, Glasgow, parto de emergência, acidentes ofídicos e com águas-vivas, leptospirose em enchentes, PEP do HIV, soros. Números de referência usados (FR 12–20, FC 60–100, RCP 100–120/min e 5–6 cm, Glasgow 3–15) são os usuais em APH. Pendência leve: BIO-02 e BIO-03 têm cerca de 40% de itens fáceis.










- **24/10** — Mecânica Geral completa: conteúdo dos 8 sistemas e 414 itens (51–54% C por tópico). Os 60 itens dos simulados 01–05 (109–120) entraram; o esquema de arrefecimento (sim. 04) e as figuras de freios (sim. 05) viraram descrições em texto. Muitas situações de viatura: tomada de força da autobomba, freio a ar e molas acumuladoras, fading em serra, tampa do radiador quente, fusível de amperagem maior, ordem de desconexão da bateria, sangria do diesel após pane seca, ARLA 32, alta tensão em híbridos. Pendência leve: matéria conceitual, com 35–50% de itens fáceis por tópico.










- **24/10** — Química completa: conteúdo dos 18 tópicos e 886 itens (51–54% C por tópico). Os 90 itens de Química dos simulados 01–05 entraram (grupos `QUI-SIMnn-A`, com as tabelas de massas). Itens de Química da prova de **Oficial 2021** adaptados como referência de estilo (pó ABC dos extintores e etilenoglicol: grupos `QUI-2021-A/B`, origem `cbmal2021-oficial-NN`; gabaritos conferidos por cálculo). Fórmulas químicas escritas com subscritos Unicode (H₂SO₄) em vez de LaTeX. Muitos itens de segurança: GLP × gás natural, CO, metais alcalinos (classe D), diluição de ácidos, oxidantes, extintores. Pendência leve: QUI-04 (tabela periódica) tem 51% de itens fáceis.










- **24/10** — Reforço de Física: +55 itens difíceis em FIS-11, 15, 16 e 20 (conversões de escala, curva de aquecimento, dioptrias, espelhos associados, câmara escura, decibéis, ecos, Doppler, força magnética, indução, transformador). Agora têm 31–38% de fáceis e 32–41% de difíceis; FIS-16 ainda tem mais fáceis que a meta.










- **24/10** — Física completa: conteúdo dos 22 tópicos e 1.118 itens (50–56% C por tópico; 53% no geral). Todos os 100 itens de Física dos simulados 01–05 entraram (grupos `FIS-SIMnn-A`); o gráfico v × t e o circuito do simulado 04, ausentes no PDF, viraram tabela e texto. Itens do caderno 2 que dependiam de figura (bloco II, gráfico de velocidade) ganharam tabela. Leis da termodinâmica e impulso/quantidade de movimento ficaram de fora (não estão no edital de Praça). FIS-19 (efeitos fisiológicos) e FIS-21/22 incluem conduta de segurança (socorro a vítima de choque, raios, fonte radioativa).










- **24/10** — Raciocínio Lógico completo: conteúdo dos 11 tópicos e 553 itens (52–56% C por tópico). Itens do Drive que dependiam de figura/gráfico (caderno 2, blocos III e IV) refeitos com tabelas. Itens dos simulados usam os grupos `RLM-SIMnn-A` (texto-base do bloco de RLM de cada simulado). Os PDFs extraídos do Drive estão no scratchpad antigo; se sumirem, reextrair com `pdftotext -layout`.





















## Decisões que valem para todo o projeto










- Custo zero; conteúdo em arquivos no repositório; Supabase só para progresso.










- Exatas primeiro; passar por todos os 147 tópicos (138 do edital + 9 de redação).










- Fórmulas com `\( \)` e `\[ \]` (nunca `$`, por causa de "R$"); nos JSON, barra dobrada.










- Caderno de erros: errou/branco/chute → volta amanhã; acerto com certeza avança (1, 3, 7, 15, 30 dias).










- Diagnóstico: 30 respostas mais recentes do tópico, peso maior para as últimas; status a partir de 10.










- Citação coringa da redação: Darcy Ribeiro, *O Povo Brasileiro* (paráfrase por padrão).










- Fórmula da discursiva: NPD = NC − 6 × NE ÷ TL (o guia antigo do Drive dizia "fator 2 ou 3": errado).










