# CBMAPP — regras para o Claude

App pessoal de estudos para o concurso **CBM/AL 2026 — Cargo 2: Praça Combatente**. Banca **Cebraspe** (certo/errado, item errado anula um certo). **Prova em 24/01/2027** (Edital nº 7, de 4/9/2026).

Desde 23/12/2026 atende também o **CBMPE 2026 — Soldado (código 201)**. Banca **Instituto AOCP** (múltipla escolha de A a E, erro não anula acerto). **Prova em 28/02/2027** (Portaria Conjunta SAD/SDS nº 300, de 29/9/2026). As regras do CBMPE estão na seção própria, abaixo; o resto deste arquivo vale para o CBMAL.

## Leia antes de qualquer tarefa
1. `PROGRESSO.md`: estado atual, última sessão, próximos passos.
2. `docs/PROJETO.md`: especificação completa (árvore do edital, funcionalidades, formato das questões, arquitetura).

## Idioma
Tudo em **português do Brasil**: conversa, conteúdo, comentários de questão e textos da interface. Nomes de variáveis e funções no código podem ser em inglês.

## Restrições fixas
- **Custo zero.** Só planos gratuitos (Supabase free, Vercel, Gemini free, GitHub).
- **Login:** usuário + senha (sem e-mail real), com código de convite e aprovação pelo admin; detalhes em `docs/PROJETO.md` §6.6. Mudanças no banco: editar `supabase/schema.sql` e aplicar com `scripts/aplicar-schema.mjs` (pooler `aws-0-us-east-1`).
- **Conteúdo e questões ficam em arquivos no repositório** (`conteudo/`). O Supabase guarda **só o progresso** do usuário.
- O app precisa ser **bom no celular e funcionar offline**.
- Toda questão, resumo e flashcard pendura num **código de tópico** da árvore em `docs/PROJETO.md` (ex.: `FIS-12`). Não inventar tópicos fora do edital.

## Material de origem
`D:\CBM\MATERIAL\CBMAL` (somente leitura, não alterar): apostilas `E-*`, questões `Q-*`, simulados, edital (`D-CBMAL EDITAL.pdf`) e provas 2021. Inventário e qualidade: `docs/PROJETO.md` §5.1.

## Regras das questões
- Formato JSON de `docs/PROJETO.md` §6.4. Campos obrigatórios: `id`, `topico`, `enunciado`, `gabarito`, `comentario`, `dificuldade`, `tipo`, `origem`, `status`.
- Estilo Cebraspe: afirmação para julgar C/E. Itens errados plausíveis, com o erro num detalhe.
- Por tópico: gabarito ~50% C / 50% E; dificuldade ~20% fácil / 50% média / 30% difícil.
- Contas que fecham sem calculadora; g = 10 m/s² salvo indicação.
- Comentário explica **por quê**; nos errados, dá a versão correta; nas contas, resolução passo a passo.
- Dúvida real sobre o gabarito → `status: "revisar"`. Nunca chutar gabarito como `ok`.
- **Legislação só com o texto oficial da lei**, em `conteudo/_fontes/leis/` (ver o `LEIAME.md` de lá: quais textos são originais e quais leis posteriores alteram cada um). Sem o texto, não gerar itens de LEG com números, prazos ou artigos. O material de Legislação do Drive tem erros já confirmados (critérios e datas de promoção).
- Matemática 2026 **não** tem geometria: itens de geometria de 2021 ficam fora.
- Rodar `npm run validar` depois de gerar ou editar questões.
- Questões já existentes no Drive: importar seguindo `docs/PROJETO.md` §5.3.1 (extrair → classificar → gabaritar → filtrar → reescrever → completar), registrando a origem exata em `origem`.

## Redação
- Matéria `RED` (P3) tem conteúdo de estudo, itens de técnica e `conteudo/RED/temas.json` (30 temas com comandos, ganchos e textos motivadores).
- **Citação coringa do usuário: Darcy Ribeiro, *O Povo Brasileiro*** (desigualdade estrutural). Preferir paráfrase; aspas só com frase conferida.
- Fórmula do edital: NPD = NC − 6 × NE ÷ TL, mínimo 15 (o guia antigo do Drive diz "fator 2 ou 3": está errado, é 6).
- Não inventar números nos temas: marcar `[confirme]` quando o dado muda com o tempo.

## CBMPE
- **Separação:** todo código do CBMPE começa com `PE` (`PEFIS-05`), e nenhum do CBMAL pode começar assim. É o prefixo que separa respostas, revisões e leituras; simulados e redações usam o campo `concurso` (ausente = CBMAL). Regras de cada prova em `app/src/lib/concurso.ts`.
- **Edital e conteúdo:** `conteudo/cbmpe/edital.json` (árvore do Anexo II) e `conteudo/cbmpe/<MATÉRIA>/`. Cada tópico pode ter `reaproveita` (tópicos do CBMAL de onde o build copia resumo e teoria) e `falta` (o que o edital pede e ainda não está coberto). O `.md` próprio na pasta do CBMPE vale seção por seção: `## Resumo`, `## Teoria` e `## Manias da banca` substituem as aproveitadas, e `## Complemento` é somada ao fim da teoria do CBMAL (use para "como a AOCP cobra"). Quando o `.md` cobrir o tópico inteiro, tirar `reaproveita` e `falta`.
- **Editar um tópico do CBMAL muda o do CBMPE que o reaproveita.** As trocas de texto por causa da banca ficam em `ajustes`, no mesmo edital; o validador avisa se uma delas deixar de funcionar.
- **Questões:** não reaproveitar as do CBMAL. Mesmo formato, com `alternativas: { "A": …, "E": … }` e `gabarito` de `"A"` a `"E"` (maiúsculas no arquivo; o build passa para minúsculas). Gabarito distribuído entre as cinco letras. Escrever em rascunho e converter com `scripts/montar-multipla.mjs` (embaralha, equilibra as letras e monta o comentário com o motivo de cada alternativa). A certa não pode ser sempre a mais longa. O enunciado e as justificativas não citam letras. Em questões de conta, pôr no rascunho uma linha `% expressão Python` e rodar `scripts/conferir-contas.py`. Padrão da banca por matéria: `docs/AOCP.md`.
- **Lotes de povoamento:** arquivos com sufixo (`questoes-PEPT-01-b.json`, `grupos-b.json`); o 4º argumento de `montar-multipla.mjs` é o número da primeira questão do lote. Misturar fáceis, médias e difíceis (perto de 20/50/30), pois o simulado por nível (`app/src/lib/nivel.ts`) sorteia pela `dificuldade`.
- **Português:** as sessões da matéria e os simulados abrem com um texto-base (`blocoComTexto`, em `selecao.ts`); por isso, manter questões com `grupo` em volume.
- **Títulos `###` da teoria viram partes que abrem e fecham** no app (`Secoes.tsx`), nos dois concursos: dar a cada um nome que se entenda sozinho.
- **Direito Constitucional, ECA, Estatuto da Juventude e Lei Maria da Penha:** só com o texto vigente do Planalto aberto (páginas em `conteudo/_fontes/leis/LEIAME.md`). O edital é de 29/09/2026: mudança posterior vai em "Mudou depois do edital", sem questão.
- **Figuras:** SVG em uma linha só, dentro de `<div class="figura">`, com `currentColor` nas linhas.
- **Matemática do CBMPE tem geometria, funções e trigonometria**, ao contrário da do CBMAL.
- **Missões e plano andam juntos:** `lib/missoes.ts` monta a lista usada na tela Início e no Plano. Tipo novo de meta: `TipoMeta` + `avaliarMeta`, `descreverMeta` e `destinoMeta` (`lib/plano.ts`). Missões pessoais ficam na tabela `planos`.
- **Véspera e dia da prova** (`DIAS_LIVRES`, em `concurso.ts`) não cobram meta diária nem quebram a sequência; a cobrança acaba na prova. A data fica no edital e em `concurso.ts` (o build confere).
- **Questões de Redação (`PERED`)** treinam a técnica, 20 por tópico, e não entram na prova objetiva (`itensProva` 0).
- **Redação:** 15 a 20 linhas, 40 pontos (4 critérios de 10), mínimo 12. Sem comandos e sem NPD: o tema traz uma palavra-chave (impactos, desafios, obstáculos, importância) que define o tipo de argumento, e o texto defende uma tese. Temas em `PERED/temas-aocp.json` (títulos no formato da banca; `caiu` marca os reais) e modelos em `PERED/modelos-aocp.json` (o build recusa modelo fora de 15 a 20 linhas).
- **Atualidades envelhece:** cada tópico tem "De olho: depois do edital" com a data. Revisar os oito perto da prova; questão só com fato até 29/09/2026.
- Meta não cumprida tira XP também no CBMPE desde 24/12/2026; as datas de início de cada concurso ficam em `inicioMetas` (`concurso.ts`).

## Ao terminar uma tarefa
Atualizar `PROGRESSO.md`: estado atual, o que foi feito nesta sessão (com data), decisões e por quê, próximos passos e pendências.
