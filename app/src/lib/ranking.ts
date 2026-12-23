import { calcularConquistas } from './conquistas'
import { concurso, doConcurso, ehCompleto, registrosDoConcurso } from './concurso'
import { carregarIndice } from './conteudo'
import { diaLocal, inicioSemana } from './datas'
import { db, gravarConfig, lerConfig } from './db'
import { calcularStreak, condecoracoes, extratoXp, xpDesde, diagnosticoPorMateria, diasComEstudo, patente } from './stats'
import { supabase } from './supabase'

// Resumo que cada pessoa publica para os colegas verem (tabela "ranking").
// Só números agregados: nada de respostas item a item.
export interface ResumoPublico {
  versao: 1
  semana?: string // segunda-feira da semana de xpSemana (resumos antigos não têm)
  xp: number
  xpSemana: number
  patente: string
  nivel: number
  condecoracoes?: number
  streak: number
  diasEstudo: number
  itens: number
  itensSemana: number
  acertoSemana: number | null
  materias: { codigo: string; itens: number; acerto: number | null }[]
  conquistas: { icone: string; nome: string }[]
  totalConquistas: number
  simulados: { feitos: number; melhorCompleto: number | null; ultimo: { titulo: string; nota: number; itens: number; passou: boolean; em: string } | null }
  ultimaAtividade: string | null
}

// Na tabela há uma linha por pessoa: o resumo do CBMAL na raiz (como sempre foi) e o do CBMPE dentro de "cbmpe".
type DadosRanking = ResumoPublico & { cbmpe?: ResumoPublico }

const VAZIO: ResumoPublico = {
  versao: 1, xp: 0, xpSemana: 0, patente: 'Soldado', nivel: 0, streak: 0, diasEstudo: 0, itens: 0, itensSemana: 0, acertoSemana: null,
  materias: [], conquistas: [], totalConquistas: 0, simulados: { feitos: 0, melhorCompleto: null, ultimo: null }, ultimaAtividade: null,
}
const CHAVE_ENVIADO = concurso.id === 'cbmal' ? 'ranking.enviado' : `ranking.enviado.${concurso.id}`

export interface LinhaRanking {
  userId: string
  usuario: string
  visivel: boolean
  dados: ResumoPublico
  atualizadoEm: string
}

export async function montarResumo(): Promise<ResumoPublico> {
  const ind = await carregarIndice()
  const todas = await db.respostas.orderBy('criadaEm').toArray()
  const respostas = doConcurso(todas)
  const leituras = doConcurso(await db.leituras.toArray())
  const revisoes = doConcurso(await db.revisoes.toArray())
  const simulados = registrosDoConcurso(await db.simulados.where('status').equals('concluido').toArray())
    .sort((a, b) => (a.concluidoEm ?? '').localeCompare(b.concluidoEm ?? ''))

  const semana = inicioSemana(diaLocal())
  const daSemana = <T extends { criadaEm: string }>(xs: T[]) => xs.filter((x) => diaLocal(new Date(x.criadaEm)) >= semana)
  const respSemana = daSemana(respostas)
  const julgadasSemana = respSemana.filter((r) => r.correta !== null)
  const redacoes = registrosDoConcurso(await db.redacoes.toArray())
  const metaDiaria = await lerConfig<number>(concurso.chaveMeta, concurso.metaPadrao)
  const extrato = extratoXp({ respostas, leituras, simulados, redacoes, metaDiaria, todas })
  const xp = extrato.total
  const p = patente(xp)
  const diag = diagnosticoPorMateria(respostas)
  const conquistas = calcularConquistas({ ind, respostas, leituras, revisoes, simulados, redacoes, metaDiaria, todas }).flatMap((g) => g.itens)
  const completos = simulados.filter((s) => ehCompleto(s) && s.resumo)
  const ultimo = simulados[simulados.length - 1]

  return {
    versao: 1,
    semana,
    xp,
    xpSemana: Math.max(0, xpDesde(extrato, semana)),
    patente: p.nome,
    nivel: p.nivel,
    condecoracoes: condecoracoes(xp).obtidas.length,
    streak: calcularStreak(diasComEstudo(todas)).dias,
    diasEstudo: diasComEstudo(respostas).size,
    itens: respostas.length,
    itensSemana: respSemana.length,
    acertoSemana: julgadasSemana.length ? julgadasSemana.filter((r) => r.correta === 1).length / julgadasSemana.length : null,
    materias: ind.edital.materias
      .filter((m) => diag[m.codigo])
      .map((m) => ({ codigo: m.codigo, itens: diag[m.codigo].respondidas, acerto: diag[m.codigo].acerto })),
    conquistas: conquistas.filter((c) => c.ok).map(({ icone, nome }) => ({ icone, nome })),
    totalConquistas: conquistas.length,
    simulados: {
      feitos: simulados.length,
      melhorCompleto: completos.length ? Math.max(...completos.map((s) => s.resumo!.nota)) : null,
      ultimo: ultimo?.resumo ? { titulo: ultimo.titulo, nota: ultimo.resumo.nota, itens: ultimo.resumo.itens, passou: ultimo.resumo.passou, em: ultimo.concluidoEm ?? ultimo.iniciadoEm } : null,
    },
    ultimaAtividade: respostas[respostas.length - 1]?.criadaEm ?? null,
  }
}

export async function lerVisivel(): Promise<boolean> {
  return lerConfig<boolean>('ranking.visivel', true)
}

export async function definirVisivel(v: boolean) {
  await gravarConfig('ranking.visivel', v)
  await gravarConfig(CHAVE_ENVIADO, null) // força reenviar
  await publicarResumo()
}

// Chamado pela sincronização: só envia quando o resumo mudou.
export async function publicarResumo() {
  if (!supabase) return
  const dados = await montarResumo()
  const visivel = await lerVisivel()
  const assinatura = JSON.stringify({ dados, visivel })
  if ((await lerConfig<string | null>(CHAVE_ENVIADO, null)) === assinatura) return
  // junta com o resumo do outro concurso, que já está na linha
  const { data: sessao } = await supabase.auth.getSession()
  const { data: linha, error: erroLer } = await supabase.from('ranking').select('dados').eq('user_id', sessao.session?.user.id ?? '').maybeSingle()
  if (erroLer) throw erroLer
  const anterior = (linha?.dados as DadosRanking | undefined) ?? null
  const juntos: DadosRanking = concurso.id === 'cbmal'
    ? { ...dados, ...(anterior?.cbmpe ? { cbmpe: anterior.cbmpe } : {}) }
    : { ...(anterior ?? VAZIO), cbmpe: dados }
  const { error } = await supabase.from('ranking').upsert({ dados: juntos, visivel }, { onConflict: 'user_id' })
  if (error) throw error
  await gravarConfig(CHAVE_ENVIADO, assinatura)
}

export async function buscarRanking(): Promise<LinhaRanking[]> {
  if (!supabase) return []
  const { data, error } = await supabase.from('ranking').select('user_id, usuario, visivel, dados, atualizado_em')
  if (error) throw error
  // cada concurso tem o seu ranking; quem não estuda por ele fica de fora
  return (data ?? []).flatMap((l) => {
    const todos = l.dados as DadosRanking
    const dados = concurso.id === 'cbmal' ? todos : todos.cbmpe
    if (!dados || (todos.cbmpe && !dados.itens && concurso.id === 'cbmal')) return []
    return [{ userId: l.user_id as string, usuario: l.usuario as string, visivel: l.visivel as boolean, dados, atualizadoEm: l.atualizado_em as string }]
  })
}
