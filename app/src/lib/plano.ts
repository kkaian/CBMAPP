import { concurso, ehCompleto, type ConcursoId } from './concurso'
import { acharTopico } from './conteudo'
import { diaLocal, diasEntre, inicioSemana, somarDias } from './datas'
import { db, gravarConfig, lerConfig } from './db'
import { ITENS_POR_TRILHA } from './stats'
import { agendarSincronizacao } from './sync'
import type { IndiceConteudo, MetaPlano, MissaoPessoal, ModoEstudo, RegistroLeitura, RegistroPlano, RegistroRedacao, RegistroResposta, RegistroSimulado } from './types'

// Plano de estudos: o calendário junta o que foi planejado (tabela planos) com o que foi feito,
// que sai do histórico (respostas, leituras, simulados e redações). Nada do que foi feito é gravado de novo.

// ---------- tópicos lidos ----------

// No calendário, um tópico conta quando foi marcado como lido e teve 10 questões respondidas (certas ou erradas)
// do dia da marcação em diante; o dia é o da 10ª. Quem confirma o XP da leitura são 10 acertos (avaliarLeituras).
export const QUESTOES_POR_TOPICO = 10

export interface TopicoEmAndamento { desde: string; feitas: number }
export interface TopicosLidos {
  porDia: Record<string, string[]>
  dias: Record<string, string[]> // tópico → dias em que foi concluído
  andamento: Record<string, TopicoEmAndamento>
}

export function topicosLidos(leituras: RegistroLeitura[], respostas: RegistroResposta[], itensDoTopico: (t: string) => number): TopicosLidos {
  const saida: TopicosLidos = { porDia: {}, dias: {}, andamento: {} }
  const diasLeitura: Record<string, Set<string>> = {}
  for (const l of leituras) (diasLeitura[l.topico] ??= new Set()).add(diaLocal(new Date(l.criadaEm)))
  const diasResposta: Record<string, string[]> = {}
  for (const r of respostas) if (r.resposta !== 'B' && diasLeitura[r.topico]) (diasResposta[r.topico] ??= []).push(diaLocal(new Date(r.criadaEm)))
  for (const [topico, dias] of Object.entries(diasLeitura)) {
    const precisa = Math.min(QUESTOES_POR_TOPICO, itensDoTopico(topico))
    const feitas = (diasResposta[topico] ?? []).sort()
    let ultimo = '' // dia da última conclusão: marcar de novo no mesmo dia não abre outra leitura
    for (const desde of [...dias].sort()) {
      if (saida.andamento[topico] || desde <= ultimo) continue
      const daqui = feitas.filter((d) => d >= desde)
      if (daqui.length < precisa) { saida.andamento[topico] = { desde, feitas: daqui.length }; continue }
      ultimo = precisa ? daqui[precisa - 1] : desde
      ;(saida.porDia[ultimo] ??= []).push(topico)
      ;(saida.dias[topico] ??= []).push(ultimo)
    }
  }
  return saida
}

// ---------- produção de cada dia ----------

export interface Producao {
  respostas: RegistroResposta[] // em ordem de horário
  certas: number
  erradas: number
  brancos: number
  tempoMs: number
  topicos: string[]
  leituras: RegistroLeitura[]
  simulados: RegistroSimulado[]
  redacoes: RegistroRedacao[] // corrigidas
  rascunhos: RegistroRedacao[] // escritas, sem correção
}

const vazia = (): Producao => ({ respostas: [], certas: 0, erradas: 0, brancos: 0, tempoMs: 0, topicos: [], leituras: [], simulados: [], redacoes: [], rascunhos: [] })
export const SEM_PRODUCAO = vazia()

export function producaoPorDia(d: { respostas: RegistroResposta[]; leituras: RegistroLeitura[]; simulados: RegistroSimulado[]; redacoes: RegistroRedacao[]; lidos: TopicosLidos }): Record<string, Producao> {
  const out: Record<string, Producao> = {}
  const em = (iso: string) => (out[diaLocal(new Date(iso))] ??= vazia())
  for (const r of d.respostas) {
    const p = em(r.criadaEm)
    p.respostas.push(r)
    if (r.correta === null) p.brancos++
    else if (r.correta) p.certas++
    else p.erradas++
    p.tempoMs += r.tempoMs
  }
  for (const l of d.leituras) em(l.criadaEm).leituras.push(l)
  for (const s of d.simulados) if (s.concluidoEm) em(s.concluidoEm).simulados.push(s)
  for (const r of d.redacoes) if (!r.excluida) em(r.criadaEm)[r.npd !== null ? 'redacoes' : 'rascunhos'].push(r)
  for (const [dia, ts] of Object.entries(d.lidos.porDia)) (out[dia] ??= vazia()).topicos = ts
  return out
}

export function somarProducao(dias: string[], producao: Record<string, Producao>) {
  const t = { topicos: 0, questoes: 0, certas: 0, erradas: 0, diasComEstudo: 0, simulados: 0 }
  for (const d of dias) {
    const p = producao[d]
    if (!p) continue
    t.topicos += p.topicos.length
    t.questoes += p.respostas.length
    t.certas += p.certas
    t.erradas += p.erradas
    t.simulados += p.simulados.length
    if (p.respostas.length || p.topicos.length) t.diasComEstudo++
  }
  return t
}

// Linha do tempo do dia: questões seguidas da mesma matéria (sem parar mais de 20 min) viram um bloco.
// Trilha, revisão e relâmpago misturam matérias: cada sessão é um bloco só.
export interface Bloco { tipo: 'questoes' | 'leitura' | 'simulado' | 'redacao'; inicio: string; fim?: string; chave?: string; materia?: string; modo?: ModoEstudo; topicos?: string[]; certas?: number; erradas?: number; brancos?: number; simulado?: RegistroSimulado; redacao?: RegistroRedacao; aba?: 'resumo' | 'teoria' }
const PAUSA = 20 * 60_000

export function linhaDoTempo(p: Producao): Bloco[] {
  const blocos: Bloco[] = []
  let atual: Bloco | null = null
  for (const r of p.respostas) {
    if (r.modo === 'simulado') continue // entram todas de uma vez, na entrega: o simulado tem a sua linha
    const comeco = new Date(new Date(r.criadaEm).getTime() - r.tempoMs).toISOString()
    const misturado = r.modo === 'trilha' || r.modo === 'revisao' || r.modo === 'relampago'
    const chave = misturado ? r.modo : r.materia
    if (!atual || atual.chave !== chave || new Date(comeco).getTime() - new Date(atual.fim!).getTime() > PAUSA) {
      atual = { tipo: 'questoes', inicio: comeco, fim: r.criadaEm, chave, ...(misturado ? { modo: r.modo } : { materia: r.materia }), topicos: [], certas: 0, erradas: 0, brancos: 0 }
      blocos.push(atual)
    }
    atual.fim = r.criadaEm
    if (!atual.topicos!.includes(r.topico)) atual.topicos!.push(r.topico)
    if (r.correta === null) atual.brancos!++
    else if (r.correta) atual.certas!++
    else atual.erradas!++
  }
  for (const l of p.leituras) blocos.push({ tipo: 'leitura', inicio: l.criadaEm, topicos: [l.topico], aba: l.aba })
  for (const s of p.simulados) blocos.push({ tipo: 'simulado', inicio: s.concluidoEm!, simulado: s })
  for (const r of p.redacoes) blocos.push({ tipo: 'redacao', inicio: r.criadaEm, redacao: r })
  return blocos.sort((a, b) => a.inicio.localeCompare(b.inicio))
}

// ---------- metas ----------

export interface SituacaoMeta { feita: boolean; depois?: string; progresso: number; texto: string }

export function avaliarMeta(m: MetaPlano, dia: string, p: Producao, lidos: TopicosLidos, itensDoTopico: (t: string) => number): SituacaoMeta {
  switch (m.tipo) {
    case 'topico': {
      const dias = lidos.dias[m.topico!] ?? []
      if (dias.includes(dia)) return { feita: true, progresso: 1, texto: 'lido e com as questões feitas' }
      const depois = dias.find((d) => d > dia)
      if (depois) return { feita: true, depois, progresso: 1, texto: `concluído em ${depois.slice(8)}/${depois.slice(5, 7)}` }
      const precisa = Math.min(QUESTOES_POR_TOPICO, itensDoTopico(m.topico!))
      const a = lidos.andamento[m.topico!]
      if (a) return { feita: false, progresso: 0.3 + 0.7 * (a.feitas / precisa), texto: `lido · ${a.feitas} de ${precisa} questões` }
      return { feita: false, progresso: 0, texto: precisa ? `ler, marcar como lido e fazer ${precisa} questões` : 'ler e marcar como lido' }
    }
    case 'questoes': {
      const n = p.respostas.filter((r) => (m.topico ? r.topico === m.topico : m.materia ? r.materia === m.materia : true)).length
      return { feita: n >= m.n!, progresso: n / m.n!, texto: `${n} de ${m.n} feitas` }
    }
    case 'trilha': {
      const n = p.respostas.filter((r) => r.modo === 'trilha').length
      return { feita: n >= ITENS_POR_TRILHA, progresso: n / ITENS_POR_TRILHA, texto: n ? `${n} de ${ITENS_POR_TRILHA} questões` : '6 resumos e 30 questões' }
    }
    case 'simulado': {
      const feita = p.simulados.some((s) => !m.completo || ehCompleto(s))
      return { feita, progresso: feita ? 1 : 0, texto: feita ? 'entregue' : m.completo ? `${concurso.itensProva} itens` : 'qualquer tamanho' }
    }
    case 'redacao': {
      const doTema = (r: RegistroRedacao) => m.tema === undefined || r.temaId === m.tema
      const feita = p.redacoes.some(doTema)
      const escrita = p.rascunhos.some(doTema)
      return { feita, progresso: feita ? 1 : escrita ? 0.5 : 0, texto: feita ? 'corrigida' : escrita ? 'escrita, falta corrigir' : 'escrever e corrigir' }
    }
    case 'livre':
      return { feita: !!m.feito, progresso: m.feito ? 1 : 0, texto: m.feito ? 'feita' : 'toque no círculo para marcar' }
  }
}

export function descreverMeta(ind: IndiceConteudo, m: MetaPlano): string {
  const nome = m.topico ? `${m.topico} ${acharTopico(ind, m.topico)?.nome ?? ''}` : ''
  const de = nome || (m.materia ? ind.edital.materias.find((x) => x.codigo === m.materia)?.nome ?? m.materia : '')
  switch (m.tipo) {
    case 'topico': return `Ler · ${nome}`
    case 'questoes': return `${m.n} ${concurso.multipla ? 'questões' : 'itens'}${de ? ` · ${de}` : ''}`
    case 'trilha': return 'Trilha de revisão'
    case 'simulado': return m.completo ? 'Simulado completo' : 'Fazer um simulado'
    case 'redacao': return m.texto ? `Redação · ${m.texto}` : 'Escrever uma redação'
    case 'livre': return m.texto ?? ''
  }
}

export function destinoMeta(m: MetaPlano): string | null {
  switch (m.tipo) {
    case 'topico': return `/t/${m.topico}`
    case 'questoes': return m.topico ? `/quiz?modo=topico&t=${m.topico}&n=${Math.min(60, m.n!)}` : m.materia ? `/m/${m.materia}` : '/questoes'
    case 'trilha': return '/trilha'
    case 'simulado': return '/simulados'
    case 'redacao': return m.tema !== undefined ? `/redacao/escrever?tema=${m.tema}` : '/redacao/escrever'
    case 'livre': return null
  }
}

export const metasPorDia = (planos: RegistroPlano[]): Record<string, MetaPlano[]> =>
  Object.fromEntries(planos.filter((r) => r.dia && r.id === idPlano(r.dia, concurso.id)).map((r) => [r.dia, r.metas]))

// Primeiro dia do intervalo que tem no plano uma meta deste tipo (o simulado do mês é o completo).
export function diaPlanejado(metas: Record<string, MetaPlano[]>, tipo: 'trilha' | 'simulado' | 'redacao', de: string, ate: string): string | null {
  return Object.keys(metas).filter((d) => d >= de && d <= ate && metas[d].some((m) => m.tipo === tipo && (tipo !== 'simulado' || m.completo))).sort()[0] ?? null
}

export function planejado(metas: MetaPlano[]) {
  return {
    topicos: metas.filter((m) => m.tipo === 'topico').length,
    questoes: metas.reduce((s, m) => s + (m.tipo === 'questoes' ? m.n ?? 0 : 0), 0),
  }
}

// ---------- gravação ----------

export const idPlano = (dia: string, escopo: ConcursoId | 'geral') => `${escopo}:${dia}`

async function alterar(id: string, mudar: (r: RegistroPlano) => Partial<RegistroPlano>) {
  await db.transaction('rw', db.planos, async () => {
    const atual: RegistroPlano = (await db.planos.get(id)) ?? { id, dia: id.split(':')[1], metas: [], nota: '', preparo: [], atualizadaEm: '', sincronizada: 0 }
    await db.planos.put({ ...atual, ...mudar(atual), atualizadaEm: new Date().toISOString(), sincronizada: 0 })
  })
  agendarSincronizacao()
}

export async function adicionarMeta(dias: string[], meta: Omit<MetaPlano, 'id'>) {
  for (const dia of dias) await alterar(idPlano(dia, concurso.id), (r) => ({ metas: [...r.metas, { ...meta, id: crypto.randomUUID() }] }))
}
export const removerMeta = (dia: string, id: string) => alterar(idPlano(dia, concurso.id), (r) => ({ metas: r.metas.filter((m) => m.id !== id) }))
export const marcarMeta = (dia: string, id: string, feito: boolean) => alterar(idPlano(dia, concurso.id), (r) => ({ metas: r.metas.map((m) => (m.id === id ? { ...m, feito } : m)) }))
export async function moverMeta(de: string, para: string, meta: MetaPlano) {
  if (de === para) return
  await alterar(idPlano(para, concurso.id), (r) => ({ metas: [...r.metas.filter((m) => m.id !== meta.id), meta] }))
  await removerMeta(de, meta.id)
}
// Marca o dia de uma meta única do período (a trilha da semana, o simulado ou a redação do mês): escolher outro dia muda o dela.
export async function planejarUnica(tipo: 'trilha' | 'simulado' | 'redacao', dia: string, atual: string | null) {
  const antiga = atual ? (await db.planos.get(idPlano(atual, concurso.id)))?.metas.find((m) => m.tipo === tipo && (tipo !== 'simulado' || m.completo)) : undefined
  if (atual && antiga) await moverMeta(atual, dia, antiga)
  else await adicionarMeta([dia], { tipo, ...(tipo === 'simulado' ? { completo: true } : {}) })
}

// ---------- missões pessoais ----------

// Ficavam só no aparelho (config); agora vão para a tabela planos, uma linha por missão, e aparecem em todos.
const CHAVE_ANTIGA = 'missoes.pessoais'
export async function migrarMissoesPessoais() {
  const antigas = await lerConfig<MissaoPessoal[]>(CHAVE_ANTIGA, [])
  if (!antigas.length) return
  for (const m of antigas) await salvarMissaoPessoal(m)
  await gravarConfig(CHAVE_ANTIGA, [])
}
export const salvarMissaoPessoal = (m: MissaoPessoal) => alterar(`missao:${m.id}`, () => ({ dia: '', missao: m }))

export const marcarPreparo = (dia: string, item: string, ok: boolean) =>
  alterar(idPlano(dia, concurso.id), (r) => ({ preparo: ok ? [...new Set([...r.preparo, item])] : r.preparo.filter((x) => x !== item) }))
// o diário é um só, nos dois concursos
export const salvarNota = (dia: string, nota: string) => alterar(idPlano(dia, 'geral'), () => ({ nota }))

// ---------- calendário ----------

export type Repeticao = 'nao' | 'semana' | 'diaria' | 'semanal'

// Dias em que a meta entra. A repetição pula a véspera (descanso) e para antes da prova.
export function diasDaRepeticao(dia: string, r: Repeticao, prova: string): string[] {
  if (r === 'nao') return [dia]
  const fim = r === 'semana' ? somarDias(inicioSemana(dia), 6) : prova
  const passo = r === 'semanal' ? 7 : 1
  const out: string[] = []
  for (let d = dia; d <= fim && d < somarDias(prova, -1); d = somarDias(d, passo)) out.push(d)
  return out.length ? out : [dia]
}

export const intervalo = (de: string, n: number) => Array.from({ length: n }, (_, i) => somarDias(de, i))
export const diasDoMes = (mes: string) => intervalo(`${mes}-01`, diasEntre(`${mes}-01`, `${somarMes(mes, 1)}-01`))
export function somarMes(mes: string, n: number): string {
  const [a, m] = mes.split('-').map(Number)
  return diaLocal(new Date(a, m - 1 + n, 1)).slice(0, 7)
}
export function mesesEntre(de: string, ate: string): string[] {
  const out: string[] = []
  for (let m = de; m <= ate; m = somarMes(m, 1)) out.push(m)
  return out
}
