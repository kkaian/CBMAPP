// Valida o conteúdo de conteudo/ e gera os arquivos que o app carrega (app/public/data/).
//
// Uso:
//   node scripts/build-conteudo.mjs           valida e gera
//   node scripts/build-conteudo.mjs --check   só valida (sai com erro se houver problema)
//
// Estrutura esperada por matéria (ex.: conteudo/FIS/):
//   questoes*.json  lista(s) de itens (formato em docs/PROJETO.md §6.4); ex.: questoes-FIS-12.json
//   grupos*.json    lista(s) de { id, texto } com textos-base compartilhados (opcional)
//   FIS-12.md       conteúdo do tópico, com as seções "## Resumo", "## Teoria" e "## Manias da banca" (opcional)
//   temas.json      só na redação (RED): temas com ganchos, comandos e textos motivadores
//   repertorio.json só na redação: autores e obras comentados, com aplicações por tema
//   modelos.json    só na redação: redações-modelo anotadas parágrafo a parágrafo
//
// Dois concursos: CBMAL (conteudo/edital.json, pastas FIS, QUI…) e CBMPE (conteudo/cbmpe/edital.json, pastas PEFIS, PEPT…).
// No CBMPE as questões são de múltipla escolha (campo "alternativas" com A a E, gabarito "A" a "E") e cada tópico pode
// reaproveitar o resumo e a teoria de tópicos do CBMAL ("reaproveita"); um .md próprio, na pasta do CBMPE, tem prioridade seção
// por seção, e a seção "## Complemento" é somada ao fim da teoria aproveitada.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join } from 'node:path'

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
const CONTEUDO = join(ROOT, 'conteudo')
const SAIDA = join(ROOT, 'app', 'public', 'data')
const SO_CHECAR = process.argv.includes('--check')

const TIPOS = ['conceito', 'calculo', 'situacao', 'interpretacao']
const ARMADILHAS = ['numero', 'absoluto', 'inversao', 'competencia', 'excecao', 'outro']
const STATUS = ['ok', 'revisar']
const OBRIGATORIOS = ['id', 'topico', 'enunciado', 'gabarito', 'comentario', 'dificuldade', 'tipo', 'origem', 'status']

const erros = []
const avisos = []
const lerJson = (arq) => JSON.parse(readFileSync(arq, 'utf8'))
const normalizar = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()

function secoesMarkdown(md) {
  const secoes = {}
  const mapa = { resumo: 'resumo', teoria: 'teoria', 'manias da banca': 'manias', complemento: 'complemento' }
  let atual = null
  for (const linha of md.split(/\r?\n/)) {
    const m = linha.match(/^##\s+(.+?)\s*$/)
    if (m && mapa[m[1].toLowerCase()]) { atual = mapa[m[1].toLowerCase()]; secoes[atual] = []; continue }
    if (atual) secoes[atual].push(linha)
  }
  return Object.fromEntries(Object.entries(secoes).map(([k, v]) => [k, v.join('\n').trim()]))
}

const LETRAS = ['A', 'B', 'C', 'D', 'E']
const editalAL = lerJson(join(CONTEUDO, 'edital.json'))
const editalPE = lerJson(join(CONTEUDO, 'cbmpe', 'edital.json'))
const CONCURSOS = [
  { id: 'cbmal', edital: editalAL, pasta: CONTEUDO, indice: 'index.json', multipla: false },
  { id: 'cbmpe', edital: editalPE, pasta: join(CONTEUDO, 'cbmpe'), indice: 'index-cbmpe.json', multipla: true },
]
// a data da prova também fica no código do app: as duas têm de bater
const codigoConcursos = readFileSync(join(ROOT, 'app', 'src', 'lib', 'concurso.ts'), 'utf8')
for (const c of CONCURSOS) if (!codigoConcursos.includes(`indice: '/data/${c.indice}', dataProva: '${c.edital.dataProva}'`)) erros.push(`${c.id}: dataProva do edital difere da de app/src/lib/concurso.ts`)
const topicoDaMateria = new Map()
const nomeDoTopico = new Map()
for (const { id, edital } of CONCURSOS) for (const m of edital.materias) {
  // o app separa os concursos pelo prefixo do código
  if ((id === 'cbmpe') !== m.codigo.startsWith('PE')) erros.push(`${m.codigo}: só as matérias do CBMPE começam com "PE"`)
  for (const t of m.topicos) { topicoDaMateria.set(t.codigo, m.codigo); nomeDoTopico.set(t.codigo, t.nome) }
}

const idsVistos = new Set()
const enunciadosVistos = new Map()
const contagem = {} // topico -> { ok, revisar, conteudo }
const porMateria = {}

// Múltipla escolha: no arquivo as letras são maiúsculas; no app ficam minúsculas, para não confundir com C/E/B (certo, errado, branco).
function normalizarMultipla(q, onde) {
  const alt = q.alternativas ?? {}
  for (const l of LETRAS) if (!alt[l]) erros.push(`${onde}: falta a alternativa ${l}`)
  // "3.", "- x" e "# x" virariam lista ou título no Markdown e sumiriam da tela
  for (const l of LETRAS) if (/^(\d+[.)](\s|$)|[-+*#]\s|[-+*#]$)/.test(alt[l] ?? '')) erros.push(`${onde}: a alternativa ${l} seria lida como lista ou título: "${alt[l]}"`)
  if (Object.keys(alt).some((l) => !LETRAS.includes(l))) erros.push(`${onde}: alternativas devem ser de A a E`)
  if (!LETRAS.includes(q.gabarito)) erros.push(`${onde}: gabarito deve ser uma letra de A a E`)
  q.alternativas = Object.fromEntries(LETRAS.filter((l) => alt[l]).map((l) => [l.toLowerCase(), alt[l]]))
  q.gabarito = String(q.gabarito ?? '').toLowerCase()
}

// Junta o resumo e a teoria dos tópicos do CBMAL indicados, com os ajustes de banca de conteudo/cbmpe/edital.json.
function reaproveitar(t) {
  const partes = t.reaproveita.map((cod) => {
    const origem = porMateria[topicoDaMateria.get(cod)]?.conteudos[cod]
    if (!origem) { erros.push(`${t.codigo}: não há conteúdo em ${cod} para reaproveitar`); return { nome: cod } }
    const limpar = (texto) => {
      let s = texto ?? ''
      for (const [de, para] of editalPE.ajustes[cod] ?? []) {
        if (s.includes(de)) { s = s.replaceAll(de, para); ajustesUsados.add(cod + de) }
      }
      // referência a outro tópico do CBMAL vira o nome dele
      return s.replace(/\b[A-Z]{2,3}-\d{2}\b/g, (c) => (nomeDoTopico.has(c) ? `“${nomeDoTopico.get(c)}”` : c))
    }
    return { nome: nomeDoTopico.get(cod), resumo: limpar(origem.resumo), teoria: limpar(origem.teoria) }
  })
  const juntar = (aba) => partes.filter((p) => p[aba]).map((p) => (partes.length > 1 ? `### ▸ ${p.nome}\n\n${p[aba]}` : p[aba])).join('\n\n')
  return { resumo: juntar('resumo'), teoria: juntar('teoria') }
}
const ajustesUsados = new Set()

for (const { id, edital, pasta: base, multipla } of CONCURSOS) {
  for (const materia of edital.materias) {
    const pasta = join(base, materia.codigo)
    // aceita um arquivo único (questoes.json) ou vários (questoes-MAT-01.json…); idem para grupos
    const arquivos = (prefixo) => (existsSync(pasta) ? readdirSync(pasta).filter((a) => a.startsWith(prefixo) && a.endsWith('.json')).sort() : [])
    const questoes = arquivos('questoes').flatMap((a) => lerJson(join(pasta, a)))
    if (multipla) for (const q of questoes) normalizarMultipla(q, `${materia.codigo} ${q.id ?? ''}`)
    const grupos = arquivos('grupos').flatMap((a) => lerJson(join(pasta, a)))
    const opcional = (arq) => (existsSync(join(pasta, arq)) ? lerJson(join(pasta, arq)) : undefined) // só na redação
    const temas = opcional('temas.json')
    const repertorio = opcional('repertorio.json')
    const modelos = opcional('modelos.json')
    const idsGrupos = new Set(grupos.map((g) => g.id))
    const conteudos = {}

    if (existsSync(pasta)) {
      for (const arq of readdirSync(pasta).filter((a) => a.endsWith('.md'))) {
        const topico = arq.replace(/\.md$/, '')
        if (topicoDaMateria.get(topico) !== materia.codigo) { erros.push(`${materia.codigo}/${arq}: tópico ${topico} não existe nesta matéria`); continue }
        conteudos[topico] = secoesMarkdown(readFileSync(join(pasta, arq), 'utf8'))
      }
    }

    // CBMPE: com "reaproveita", o resumo e a teoria vêm do CBMAL (sem as manias, que são do Cebraspe).
    // O .md próprio do tópico entra por cima: a seção que ele traz substitui a aproveitada, e "## Complemento" vai para o fim da teoria.
    if (id === 'cbmpe') for (const t of materia.topicos) {
      const { complemento, ...proprio } = conteudos[t.codigo] ?? {}
      const c = { ...(t.reaproveita ? reaproveitar(t) : {}), ...proprio }
      if (complemento) c.teoria = [c.teoria, complemento].filter(Boolean).join('\n\n')
      if (Object.keys(c).length) conteudos[t.codigo] = c
    }

    for (const [i, q] of questoes.entries()) {
      const onde = `${materia.codigo}/questoes.json [${i}] ${q.id ?? ''}`
      for (const campo of OBRIGATORIOS) {
        if (q[campo] === undefined || q[campo] === null || q[campo] === '') erros.push(`${onde}: falta o campo "${campo}"`)
      }
      if (idsVistos.has(q.id)) erros.push(`${onde}: id repetido`)
      idsVistos.add(q.id)
      if (topicoDaMateria.get(q.topico) !== materia.codigo) erros.push(`${onde}: tópico "${q.topico}" não pertence a ${materia.codigo}`)
      if (q.id && q.topico && !q.id.startsWith(q.topico + '-')) erros.push(`${onde}: id deve começar com o tópico (${q.topico}-)`)
      if (!multipla && !['C', 'E'].includes(q.gabarito)) erros.push(`${onde}: gabarito deve ser "C" ou "E"`)
      if (![1, 2, 3].includes(q.dificuldade)) erros.push(`${onde}: dificuldade deve ser 1, 2 ou 3`)
      if (q.tipo && !TIPOS.includes(q.tipo)) erros.push(`${onde}: tipo inválido "${q.tipo}"`)
      if (q.armadilha != null && !ARMADILHAS.includes(q.armadilha)) erros.push(`${onde}: armadilha inválida "${q.armadilha}"`)
      if (q.status && !STATUS.includes(q.status)) erros.push(`${onde}: status inválido "${q.status}"`)
      if (q.grupo && !idsGrupos.has(q.grupo)) erros.push(`${onde}: grupo "${q.grupo}" não existe em grupos*.json`)
      if (q.enunciado) {
        const chave = normalizar(q.enunciado)
        if (enunciadosVistos.has(chave)) avisos.push(`${onde}: enunciado igual a ${enunciadosVistos.get(chave)}`)
        else enunciadosVistos.set(chave, q.id)
      }
      const c = (contagem[q.topico] ??= { ok: 0, revisar: 0, C: 0, dif: [0, 0, 0] })
      c[q.status === 'revisar' ? 'revisar' : 'ok']++
      if (q.gabarito === 'C') c.C++
      if (multipla) (c.letras ??= {})[q.gabarito] = (c.letras[q.gabarito] ?? 0) + 1
      if (q.dificuldade && q.status !== 'revisar') c.dif[q.dificuldade - 1]++
    }

    for (const t of temas ?? []) {
      if (!t.titulo || !Array.isArray(t.comandos) || !t.comandos.length) erros.push(`${materia.codigo}/temas.json: tema ${t.id} sem título ou comandos`)
      if (!Array.isArray(t.motivadores) || t.motivadores.length < 2 || t.motivadores.some((m) => !m.texto || !m.fonte)) erros.push(`${materia.codigo}/temas.json: tema ${t.id} precisa de ao menos 2 textos motivadores com fonte`)
      if (t.eixo && topicoDaMateria.get(t.eixo) !== materia.codigo) erros.push(`${materia.codigo}/temas.json: tema ${t.id} com eixo inválido "${t.eixo}"`)
    }

    for (const r of repertorio ?? []) {
      if (!r.id || !r.nome || !r.obra || !r.ideia || !Array.isArray(r.aplicacoes)) erros.push(`${materia.codigo}/repertorio.json: entrada ${r.id ?? '?'} incompleta (id, nome, obra, ideia, aplicacoes)`)
    }
    const idsTemas = new Set((temas ?? []).map((t) => t.id))
    for (const m of modelos ?? []) {
      if (!m.titulo || !Array.isArray(m.paragrafos) || m.paragrafos.some((p) => !p.texto || !p.papel)) erros.push(`${materia.codigo}/modelos.json: modelo ${m.id} incompleto`)
      if (m.tema != null && !idsTemas.has(m.tema)) erros.push(`${materia.codigo}/modelos.json: modelo ${m.id} aponta para tema ${m.tema}, que não existe`)
    }

    // Redação do CBMPE: aproveita repertório, ganchos e textos de apoio do CBMAL. Os comandos ficam de fora (a AOCP dá só o tema),
    // os títulos são reescritos no formato dela e as redações-modelo são próprias (temas-aocp.json e modelos-aocp.json).
    if (materia.codigo === 'PERED') {
      const red = porMateria.RED
      const { titulos, novos } = opcional('temas-aocp.json')
      const temasPE = [...novos, ...red.temas.map((t) => ({ ...t, titulo: titulos[t.id], eixo: `PE${t.eixo}` }))].map((t) => ({ ...t, comandos: [] }))
      for (const t of temasPE) {
        if (!t.titulo) erros.push(`PERED/temas-aocp.json: tema ${t.id} sem título no formato da AOCP`)
        if (topicoDaMateria.get(t.eixo) !== 'PERED') erros.push(`PERED/temas-aocp.json: tema ${t.id} com eixo inválido "${t.eixo}"`)
        if ((t.motivadores?.length ?? 0) < 2) erros.push(`PERED/temas-aocp.json: tema ${t.id} precisa de ao menos 2 textos de apoio`)
      }
      if (new Set(temasPE.map((t) => t.id)).size !== temasPE.length) erros.push('PERED/temas-aocp.json: id de tema repetido')
      const modelosPE = opcional('modelos-aocp.json')
      for (const m of modelosPE) {
        // ~11 palavras por linha manuscrita, e cada parágrafo começa em linha nova
        const linhas = m.paragrafos.reduce((n, x) => n + Math.ceil(x.texto.split(/\s+/).length / 11), 0)
        if (linhas < 15 || linhas > 20) erros.push(`PERED/modelos-aocp.json: modelo ${m.id} ocupa cerca de ${linhas} linhas (o edital pede de 15 a 20)`)
        if (!temasPE.some((t) => t.id === m.tema)) erros.push(`PERED/modelos-aocp.json: modelo ${m.id} aponta para tema ${m.tema}, que não existe`)
      }
      porMateria.PERED = { questoes, grupos, conteudos, repertorio: red.repertorio, temas: temasPE, modelos: modelosPE }
      continue
    }

    porMateria[materia.codigo] = { questoes, grupos, conteudos, ...(temas ? { temas } : {}), ...(repertorio ? { repertorio } : {}), ...(modelos ? { modelos } : {}) }
  }
}
for (const [cod, lista] of Object.entries(editalPE.ajustes)) for (const [de] of lista) if (!ajustesUsados.has(cod + de)) avisos.push(`ajuste do CBMPE sem efeito em ${cod}: "${de.slice(0, 50)}"`)

// balanceamento por tópico (só avisa quando já há volume)
for (const [topico, c] of Object.entries(contagem)) {
  const total = c.ok + c.revisar
  if (total < 20 || c.letras) continue
  const pctC = c.C / total
  if (pctC < 0.4 || pctC > 0.6) avisos.push(`${topico}: gabarito desbalanceado (${Math.round(pctC * 100)}% C)`)
}

const totalItens = Object.values(contagem).reduce((s, c) => s + c.ok + c.revisar, 0)
const totalRevisar = Object.values(contagem).reduce((s, c) => s + c.revisar, 0)
console.log(`Itens: ${totalItens} (${totalRevisar} para revisar) em ${Object.keys(contagem).length} tópicos`)
for (const { edital } of CONCURSOS) for (const m of edital.materias) {
  const n = m.topicos.reduce((s, t) => s + (contagem[t.codigo] ? contagem[t.codigo].ok + contagem[t.codigo].revisar : 0), 0)
  const meta = m.topicos.length * m.metaPorTopico
  const comConteudo = Object.keys(porMateria[m.codigo].conteudos).length
  console.log(`  ${m.codigo.padEnd(5)} ${String(n).padStart(5)} / ${meta} itens · conteúdo em ${comConteudo}/${m.topicos.length} tópicos`)
}
for (const a of avisos) console.warn('AVISO  ' + a)
for (const e of erros) console.error('ERRO   ' + e)
if (erros.length) { console.error(`\n${erros.length} erro(s). Corrija antes de publicar.`); process.exit(1) }
if (SO_CHECAR) { console.log('\nConteúdo válido.'); process.exit(0) }

mkdirSync(SAIDA, { recursive: true })
const hash = createHash('sha1')
for (const [cod, dados] of Object.entries(porMateria)) {
  const json = JSON.stringify(dados)
  hash.update(json)
  writeFileSync(join(SAIDA, `${cod}.json`), json)
}
const versao = hash.digest('hex').slice(0, 10)
for (const { edital, indice } of CONCURSOS) {
  const codigos = new Set(edital.materias.flatMap((m) => m.topicos.map((t) => t.codigo)))
  const resumo = Object.fromEntries(Object.entries(contagem).filter(([t]) => codigos.has(t)).map(([t, c]) => [t, { itens: c.ok + c.revisar, revisar: c.revisar, dif: c.dif }]))
  const temConteudo = Object.fromEntries(edital.materias.flatMap((m) => Object.keys(porMateria[m.codigo].conteudos).map((t) => [t, true])))
  const { ajustes: _, ...publico } = edital
  writeFileSync(join(SAIDA, indice), JSON.stringify({ versao, edital: publico, resumo, temConteudo }))
}
console.log(`\nGerado em app/public/data/`)
