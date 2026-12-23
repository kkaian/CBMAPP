import { carregarIndice, carregarMateria, carregarTodas, materiaDoTopico } from './conteudo'
import { concurso, doConcurso } from './concurso'
import { db } from './db'
import { registrarResposta } from './estudo'
import { diagnosticoPorTopico } from './stats'
import { contarNiveis, cotasPorMateria, maximoComMistura, repartir, rotuloMistura, type Mistura } from './nivel'
import { blocoComTexto, fatiaComTexto, MATERIA_COM_TEXTO } from './selecao'
import { agendarSincronizacao } from './sync'
import type { Edital, Questao, RegistroResposta, RegistroSimulado, TipoSimulado } from './types'

// Distribuição, tempos e ordem do caderno de cada prova: lib/concurso.ts
export const LIMITE_COMPLETO = concurso.limiteCompletoMs
export const LIMITE_MINI = concurso.mini.limiteMs
export const POR_ITEM = concurso.porItemMs
export const DRIVE = [1, 2, 3, 4, 5]

function embaralhar<T>(lista: T[]): T[] {
  const a = [...lista]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Nunca respondidos → errados (ou em branco) na última vez → acertados.
async function porPrioridade(questoes: Questao[]): Promise<Questao[]> {
  const respostas = await db.respostas.where('itemId').anyOf(questoes.map((q) => q.id)).sortBy('criadaEm')
  const ultima = new Map<string, number | null>()
  for (const r of respostas) ultima.set(r.itemId, r.correta)
  return [
    ...embaralhar(questoes.filter((q) => !ultima.has(q.id))),
    ...embaralhar(questoes.filter((q) => ultima.has(q.id) && ultima.get(q.id) !== 1)),
    ...embaralhar(questoes.filter((q) => ultima.get(q.id) === 1)),
  ]
}

// Escolhe n itens mantendo juntos os do mesmo texto-base (até 5 por texto), como na prova.
// Com "cota" (quantas fáceis, médias e difíceis), nenhum nível passa do pedido; "ordem" troca a prioridade padrão.
async function sortear(questoes: Questao[], n: number, cota?: number[], ordem?: Questao[]): Promise<Questao[]> {
  ordem ??= await porPrioridade(questoes.filter((q) => q.status === 'ok'))
  const resta = cota ? [...cota] : null
  const usados = new Set<string>()
  const saida: Questao[] = []
  const pegar = (x: Questao) => {
    if (saida.length >= n || usados.has(x.id) || (resta && resta[x.dificuldade - 1] <= 0)) return
    if (resta) resta[x.dificuldade - 1]--
    usados.add(x.id)
    saida.push(x)
  }
  const comTexto = ordem.length > 0 && materiaDoTopico(ordem[0].topico) === MATERIA_COM_TEXTO
  if (n >= 2 && comTexto) for (const x of await blocoComTexto(ordem, fatiaComTexto(n), resta)) pegar(x)
  // o texto da matéria já entrou: completa com as avulsas antes de abrir um segundo texto
  if (saida.length) for (const q of ordem) if (!q.grupo) pegar(q)
  for (const q of ordem) {
    if (saida.length >= n) break
    if (usados.has(q.id)) continue
    if (q.grupo) for (const x of ordem.filter((x) => x.grupo === q.grupo && !usados.has(x.id)).slice(0, 5)) pegar(x)
    else pegar(q)
  }
  return saida
}

// Alterna os tópicos dentro de cada nível, para a mistura de dificuldade não concentrar o simulado em poucos tópicos.
async function alternarTopicos(questoes: Questao[]): Promise<Questao[]> {
  const vez = new Map<string, number>()
  return embaralhar(await porPrioridade(questoes.filter((q) => q.status === 'ok')).then((l) => l.map((q) => {
    const k = q.topico + q.dificuldade
    vez.set(k, (vez.get(k) ?? 0) + 1)
    return { q, v: vez.get(k)! }
  }))).sort((a, b) => a.v - b.v).map((x) => x.q)
}

// Simulado por tópicos (fracos ou por matérias) com mistura: se faltar questão de um nível, o simulado encolhe em vez de trocar o nível.
async function sortearComMistura(questoes: Questao[], n: number, mistura: Mistura): Promise<Questao[]> {
  const ordem = await alternarTopicos(questoes)
  const total = maximoComMistura(n, contarNiveis(ordem), mistura)
  const cota = repartir(total, mistura)
  return ordem.filter((q) => cota[q.dificuldade - 1]-- > 0)
}

function posicaoNoCaderno(edital: Edital): Map<string, number> {
  const ordemMateria = new Map<string, number>()
  concurso.ordemCaderno.forEach((m, i) => ordemMateria.set(m, i))
  edital.materias.forEach((m, i) => { if (!ordemMateria.has(m.codigo)) ordemMateria.set(m.codigo, 100 + i) })
  return ordemMateria
}

function ordenarComoProva(questoes: Questao[], edital: Edital): Questao[] {
  const ordemMateria = posicaoNoCaderno(edital)
  return questoes
    .map((q, i) => ({ q, i }))
    .sort((a, b) => (ordemMateria.get(materiaDoTopico(a.q.topico))! - ordemMateria.get(materiaDoTopico(b.q.topico))!) || a.i - b.i)
    .map((x) => x.q)
}

export interface Montagem {
  tipo: TipoSimulado
  titulo: string
  itens: Questao[]
  limiteMs: number
}

export async function montarDrive(numero: number): Promise<Montagem> {
  const todas = Object.values(await carregarTodas()).flatMap((d) => d.questoes)
  const prefixo = `simulado-${String(numero).padStart(2, '0')}-`
  const itens = todas
    .filter((q) => q.origem.startsWith(prefixo))
    .sort((a, b) => Number(a.origem.slice(prefixo.length)) - Number(b.origem.slice(prefixo.length)))
  return { tipo: 'drive', titulo: `Simulado ${String(numero).padStart(2, '0')}`, itens, limiteMs: LIMITE_COMPLETO }
}

// Tamanho fixo por matéria. A ordem é sorteada para o arredondamento dos níveis não cair sempre nas mesmas matérias.
async function sortearProva(tamanhos: [string, number][], mistura: Mistura | null): Promise<Questao[]> {
  const lista = embaralhar(tamanhos)
  const cotas = mistura ? cotasPorMateria(lista.map(([, n]) => n), mistura) : null
  const partes: Questao[] = []
  for (const [i, [cod, n]] of lista.entries()) partes.push(...(await sortear((await carregarMateria(cod)).questoes, n, cotas?.[i])))
  return partes
}

export async function montarCompleto(mistura: Mistura | null = null): Promise<Montagem | null> {
  const ind = await carregarIndice()
  const partes = await sortearProva(ind.edital.materias.filter((m) => m.itensProva > 0).map((m) => [m.codigo, m.itensProva]), mistura)
  if (partes.length < concurso.itensProva) return null // banco ainda incompleto
  return { tipo: 'completo', titulo: `Simulado completo${rotuloMistura(mistura)}`, itens: ordenarComoProva(partes, ind.edital), limiteMs: LIMITE_COMPLETO }
}

export async function montarMini(mistura: Mistura | null = null): Promise<Montagem | null> {
  const ind = await carregarIndice()
  const partes = await sortearProva(Object.entries(concurso.mini.dist), mistura)
  if (partes.length < 30) return null
  return { tipo: 'mini', titulo: `Mini-simulado${rotuloMistura(mistura)}`, itens: ordenarComoProva(partes, ind.edital), limiteMs: LIMITE_MINI }
}

export async function topicosFracos(): Promise<string[]> {
  const diag = diagnosticoPorTopico(doConcurso(await db.respostas.orderBy('criadaEm').toArray()))
  return Object.entries(diag).filter(([, d]) => d.status === 'critico' || d.status === 'construcao').map(([t]) => t)
}

export async function montarFracos(mistura: Mistura | null = null, n = 30): Promise<Montagem | null> {
  const fracos = new Set(await topicosFracos())
  if (!fracos.size) return null
  const ind = await carregarIndice()
  const todas = Object.values(await carregarTodas()).flatMap((d) => d.questoes).filter((q) => fracos.has(q.topico))
  const titulo = `Pontos fracos${rotuloMistura(mistura)}`
  if (mistura) {
    const itens = ordenarComoProva(await sortearComMistura(todas, n, mistura), ind.edital)
    return { tipo: 'fracos', titulo, itens, limiteMs: itens.length * POR_ITEM }
  }
  // reparte os itens entre os tópicos fracos para nenhum dominar o simulado
  const porTopico = new Map<string, Questao[]>()
  for (const q of todas) porTopico.set(q.topico, [...(porTopico.get(q.topico) ?? []), q])
  const cota = Math.max(3, Math.ceil(n / porTopico.size))
  const partes: Questao[] = []
  for (const qs of porTopico.values()) partes.push(...(await sortear(qs, cota)))
  const itens = ordenarComoProva(embaralharBlocos(partes).slice(0, n), ind.edital)
  return { tipo: 'fracos', titulo, itens, limiteMs: itens.length * POR_ITEM }
}

// Mini por matérias: mistura itens de todos os tópicos das matérias escolhidas,
// repartindo a quantidade entre os tópicos (inéditos primeiro em cada um).
export async function montarPorMaterias(codigos: string[], n: number, mistura: Mistura | null = null): Promise<Montagem | null> {
  const ind = await carregarIndice()
  const materias = ind.edital.materias.filter((m) => codigos.includes(m.codigo))
  if (!materias.length) return null
  const porTopico = new Map<string, Questao[]>()
  for (const m of materias) {
    for (const q of (await carregarMateria(m.codigo)).questoes) porTopico.set(q.topico, [...(porTopico.get(q.topico) ?? []), q])
  }
  const topicos = embaralhar([...porTopico.keys()])
  if (!topicos.length) return null
  const base = Math.floor(n / topicos.length)
  const sobra = n % topicos.length
  const partes: Questao[] = []
  if (!mistura) for (const [i, t] of topicos.entries()) {
    const cota = base + (i < sobra ? 1 : 0)
    if (cota > 0) partes.push(...(await sortear(porTopico.get(t)!, cota)))
  }
  const itens = embaralharBlocos(mistura ? await sortearComMistura([...porTopico.values()].flat(), n, mistura) : partes).slice(0, n)
  const nomes = materias.map((m) => m.nome)
  const titulo = (nomes.length <= 2 ? `Mini · ${nomes.join(' + ')}` : `Mini · ${nomes.length} matérias`) + rotuloMistura(mistura)
  return { tipo: 'materias', titulo, itens, limiteMs: itens.length * POR_ITEM }
}

// embaralha mantendo os itens de um mesmo texto-base juntos
function embaralharBlocos(questoes: Questao[]): Questao[] {
  const blocos = new Map<string, Questao[]>()
  for (const q of questoes) { const k = q.grupo ?? q.id; blocos.set(k, [...(blocos.get(k) ?? []), q]) }
  return embaralhar([...blocos.values()]).flat()
}

export async function iniciarSimulado(m: Montagem): Promise<string> {
  const agora = new Date().toISOString()
  const reg: RegistroSimulado = {
    id: crypto.randomUUID(), concurso: concurso.id, tipo: m.tipo, titulo: m.titulo, itens: m.itens.map((q) => q.id), respostas: {}, tempos: {},
    limiteMs: m.limiteMs, gastoMs: 0, atual: 0, status: 'andamento', iniciadoEm: agora, concluidoEm: null, atualizadaEm: agora, sincronizada: 0,
  }
  await db.simulados.add(reg)
  agendarSincronizacao()
  return reg.id
}

// Salva a prova em andamento; nunca sobrescreve um simulado já entregue ou descartado.
export async function salvarSimulado(s: RegistroSimulado) {
  const salvo = await db.transaction('rw', db.simulados, async () => {
    const atual = await db.simulados.get(s.id)
    if (atual && atual.status !== 'andamento') return false
    await db.simulados.put({ ...s, status: 'andamento', atualizadaEm: new Date().toISOString(), sincronizada: 0 })
    return true
  })
  if (salvo) agendarSincronizacao(10_000)
}

// Ao entregar: cada item vira uma resposta normal (modo "simulado"), que alimenta o diagnóstico e o caderno de erros.
export async function entregarSimulado(s: RegistroSimulado, questoes: Questao[]) {
  const agora = new Date().toISOString()
  const nota = calcularNota(s, questoes, (await carregarIndice()).edital)
  const resumo = { nota: nota.total.nota, itens: nota.total.itens, passou: nota.passou }
  await db.simulados.put({ ...s, status: 'concluido', concluidoEm: agora, resumo, atualizadaEm: agora, sincronizada: 0 })
  const porId = new Map(questoes.map((q) => [q.id, q]))
  for (const id of s.itens) {
    const q = porId.get(id)
    if (!q) continue
    const r = s.respostas[id]
    await registrarResposta(q, r?.r ?? 'B', r?.r === 'B' ? null : r?.c ?? null, s.tempos[id] ?? 0, 'simulado')
  }
  agendarSincronizacao(500)
}

// Só simulados em andamento (o concluído já virou respostas no histórico).
// Fica marcado como descartado, e não apagado, para a sincronização levar a mudança ao outro aparelho.
export async function descartarSimulado(id: string) {
  const s = await db.simulados.get(id)
  if (!s || s.status !== 'andamento') return
  await db.simulados.put({ ...s, status: 'descartado', respostas: {}, atualizadaEm: new Date().toISOString(), sincronizada: 0 })
  agendarSincronizacao()
}

// ---------- nota pela regra do edital ----------

export interface Placar { certos: number; errados: number; brancos: number; itens: number; nota: number }

export interface NotaSimulado {
  provas: { codigo: string; nome: string; placar: Placar; minimo: number }[]
  total: Placar
  minimoTotal: number
  proporcional: boolean // mínimos ajustados ao tamanho do simulado
  zeradas: string[] // AOCP: matéria zerada elimina (só no simulado completo)
  passou: boolean
  materias: { codigo: string; nome: string; placar: Placar }[]
}

function placar(ids: string[], s: RegistroSimulado, porId: Map<string, Questao>): Placar {
  const p: Placar = { certos: 0, errados: 0, brancos: 0, itens: ids.length, nota: 0 }
  for (const id of ids) {
    const r = s.respostas[id]?.r ?? 'B'
    if (r === 'B') p.brancos++
    else if (r === porId.get(id)?.gabarito) p.certos++
    else p.errados++
  }
  p.nota = concurso.erroAnula ? p.certos - p.errados : p.certos
  return p
}

export function calcularNota(s: RegistroSimulado, questoes: Questao[], edital: Edital): NotaSimulado {
  const porId = new Map(questoes.map((q) => [q.id, q]))
  const ids = s.itens.filter((id) => porId.has(id))
  const provaDe = new Map(edital.materias.map((m) => [m.codigo, m.prova]))
  const objetivas = edital.provas.filter((p) => p.itens > 0)
  const completo = ids.length === objetivas.reduce((t, p) => t + p.itens, 0)
  const provas = objetivas.map((p) => {
    const daProva = ids.filter((id) => provaDe.get(materiaDoTopico(id)) === p.codigo)
    const minimo = completo ? p.minimo : Math.round(((p.minimo * daProva.length) / p.itens) * 10) / 10
    return { codigo: p.codigo, nome: p.nome, placar: placar(daProva, s, porId), minimo }
  })
  const total = placar(ids, s, porId)
  const minimoTotal = completo ? edital.minimoTotal : Math.round(((edital.minimoTotal * ids.length) / concurso.itensProva) * 10) / 10
  const posicao = posicaoNoCaderno(edital)
  const materias = edital.materias
    .map((m) => ({ codigo: m.codigo, nome: m.nome, placar: placar(ids.filter((id) => materiaDoTopico(id) === m.codigo), s, porId) }))
    .filter((m) => m.placar.itens > 0)
    .sort((a, b) => posicao.get(a.codigo)! - posicao.get(b.codigo)!)
  const zeradas = completo && !concurso.erroAnula ? materias.filter((m) => m.placar.certos === 0).map((m) => m.nome) : []
  return {
    provas, total, minimoTotal, proporcional: !completo, materias, zeradas,
    passou: !zeradas.length && provas.every((p) => p.placar.nota >= p.minimo) && total.nota >= minimoTotal,
  }
}

// Brancos: compensaria chutar? Usa o acerto histórico dos chutes (fora deste simulado).
export function valeChutar(respostas: RegistroResposta[]): { acerto: number; n: number } | null {
  const chutes = respostas.filter((r) => r.confianca === 'chute' && r.correta !== null)
  if (chutes.length < 10) return null
  return { acerto: chutes.filter((r) => r.correta === 1).length / chutes.length, n: chutes.length }
}

// ---------- diagnóstico pós-prova ----------

export type Seguranca = 'certeza' | 'duvida' | 'chute' | 'sem'

export interface LinhaTopicoSimulado {
  codigo: string
  materia: string
  itens: number
  certos: number
  errados: number
  brancos: number
  errosCerteza: number // errou achando que sabia
  inseguros: number // acertou na dúvida ou no chute
}

export interface DiagnosticoSimulado {
  seguranca: Record<Seguranca, { certos: number; errados: number }>
  topicos: LinhaTopicoSimulado[] // do que mais pede revisão para o que menos pede
  errosCerteza: string[]
  inseguros: string[]
  tempoMaterias: { codigo: string; ms: number; itens: number }[]
  maisLentos: { id: string; numero: number; topico: string; ms: number }[]
}

// peso de revisão: errar com certeza é o pior sinal, e acertar sem segurança ainda pede atenção
function pesoRevisao(t: LinhaTopicoSimulado) {
  return t.errados * 2 + t.errosCerteza + t.brancos + t.inseguros
}

export function diagnosticarSimulado(s: RegistroSimulado, questoes: Questao[]): DiagnosticoSimulado {
  const seguranca: DiagnosticoSimulado['seguranca'] = {
    certeza: { certos: 0, errados: 0 }, duvida: { certos: 0, errados: 0 }, chute: { certos: 0, errados: 0 }, sem: { certos: 0, errados: 0 },
  }
  const topicos = new Map<string, LinhaTopicoSimulado>()
  const tempo = new Map<string, { ms: number; itens: number }>()
  const errosCerteza: string[] = []
  const inseguros: string[] = []
  questoes.forEach((q) => {
    const resp = s.respostas[q.id]
    const r = resp?.r ?? 'B'
    const materia = materiaDoTopico(q.topico)
    const t = topicos.get(q.topico) ?? { codigo: q.topico, materia, itens: 0, certos: 0, errados: 0, brancos: 0, errosCerteza: 0, inseguros: 0 }
    t.itens++
    if (r === 'B') t.brancos++
    else {
      const faixa = seguranca[resp?.c ?? 'sem']
      if (r === q.gabarito) {
        t.certos++
        faixa.certos++
        if (resp?.c === 'duvida' || resp?.c === 'chute') { t.inseguros++; inseguros.push(q.id) }
      } else {
        t.errados++
        faixa.errados++
        if (resp?.c === 'certeza') { t.errosCerteza++; errosCerteza.push(q.id) }
      }
    }
    topicos.set(q.topico, t)
    const m = tempo.get(materia) ?? { ms: 0, itens: 0 }
    m.ms += s.tempos[q.id] ?? 0
    m.itens++
    tempo.set(materia, m)
  })
  return {
    seguranca,
    topicos: [...topicos.values()].sort((a, b) => pesoRevisao(b) - pesoRevisao(a) || a.codigo.localeCompare(b.codigo)),
    errosCerteza,
    inseguros,
    tempoMaterias: [...tempo.entries()].map(([codigo, v]) => ({ codigo, ...v })),
    maisLentos: questoes
      .map((q, i) => ({ id: q.id, numero: i + 1, topico: q.topico, ms: s.tempos[q.id] ?? 0 }))
      .filter((x) => x.ms > 0)
      .sort((a, b) => b.ms - a.ms)
      .slice(0, 3),
  }
}

export function formatarDuracao(ms: number): string {
  const s = Math.max(0, Math.round(ms / 1000))
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), seg = s % 60
  return h ? `${h}h${String(m).padStart(2, '0')}` : `${m}:${String(seg).padStart(2, '0')}`
}
