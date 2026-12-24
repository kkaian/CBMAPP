import type { ItemMissao } from '../components/Missoes'
import { concurso, ehDiaLivre } from './concurso'
import { acharTopico, coberturaDoBanco, itensNoBanco } from './conteudo'
import { diaLocal, inicioSemana, somarDias } from './datas'
import { avaliarMeta, descreverMeta, destinoMeta, diaPlanejado, metasPorDia, producaoPorDia, SEM_PRODUCAO, somarMes, topicosLidos } from './plano'
import { ITENS_PARA_CONTAR_MATERIA, META_MATERIAS_SEMANA, metaTrilhaSemanal, metasMensais, montarMissao } from './stats'
import type { IndiceConteudo, MetaPlano, RegistroLeitura, RegistroPlano, RegistroRedacao, RegistroResposta, RegistroRevisao, RegistroSimulado } from './types'

// Missões do dia, da semana e do mês, já cruzadas com o plano. A tela Início e o Plano mostram a mesma lista.
// - o que a pessoa pôs no plano de hoje vira missão e toma o lugar da sugestão automática do mesmo tipo
// - as metas da semana e do mês mostram o dia marcado no plano

export interface EntradaMissoes {
  ind: IndiceConteudo
  respostas: RegistroResposta[]
  todas: RegistroResposta[]
  revisoes: RegistroRevisao[]
  leituras: RegistroLeitura[]
  simulados: RegistroSimulado[]
  redacoes: RegistroRedacao[]
  planos: RegistroPlano[]
  metaDiaria: number
  nav: (para: string) => void
}

const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`

// Matérias que o plano ainda vai visitar no intervalo (5 questões ou mais, ou um tópico para ler, que pede 10).
export function materiasPlanejadas(metas: Record<string, MetaPlano[]>, de: string, ate: string): Set<string> {
  const soma: Record<string, number> = {}
  for (const [dia, ms] of Object.entries(metas)) if (dia >= de && dia <= ate) for (const m of ms) {
    const cod = m.materia ?? m.topico?.split('-')[0]
    if (cod && (m.tipo === 'topico' || m.tipo === 'questoes')) soma[cod] = (soma[cod] ?? 0) + (m.tipo === 'topico' ? 10 : m.n ?? 0)
  }
  return new Set(Object.keys(soma).filter((c) => soma[c] >= ITENS_PARA_CONTAR_MATERIA))
}

export function montarMissoes({ ind, respostas, todas, revisoes, leituras, simulados, redacoes, planos, metaDiaria, nav }: EntradaMissoes) {
  const hoje = diaLocal()
  const temBanco = itensNoBanco(ind) > 0
  const cobertura = coberturaDoBanco(ind)
  const livre = ehDiaLivre(hoje, todas.length > respostas.length)
  const cobra = concurso.cobraMetas && hoje <= concurso.dataProva
  const m = montarMissao(ind, respostas, revisoes, leituras, metaDiaria, todas)
  const foco = m.focoTopico ? acharTopico(ind, m.focoTopico) : null
  const leitura = m.leituraTopico ? acharTopico(ind, m.leituraTopico) : null
  const sugerida = m.materiaSugerida ? ind.edital.materias.find((x) => x.codigo === m.materiaSugerida) ?? null : null
  const leituraMarcadaHoje = !!m.leituraTopico && leituras.some((l) => l.topico === m.leituraTopico && diaLocal(new Date(l.criadaEm)) === hoje)
  const mensais = metasMensais(respostas, simulados, redacoes, hoje)
  const trilha = metaTrilhaSemanal(respostas, hoje)
  const mesNome = new Date().toLocaleDateString('pt-BR', { month: 'long' })
  const subMes = (meta: { feitosNoMes: number; pendentes: number }, um: string, varios: string) =>
    meta.pendentes === 0
      ? meta.feitosNoMes ? `feito este mês${meta.feitosNoMes > 1 ? ` (${meta.feitosNoMes})` : ''}` : 'em dia'
      : `${meta.feitosNoMes ? `${meta.feitosNoMes} feito este mês · ` : ''}${plural(meta.pendentes, um, varios)} ${meta.pendentes === 1 ? 'pendente' : 'pendentes'}${meta.pendentes > 1 || meta.feitosNoMes ? ' (acumulado dos meses anteriores)' : ''}`

  // ---- plano ----
  const metas = metasPorDia(planos)
  const deHoje = metas[hoje] ?? []
  const domingo = somarDias(inicioSemana(hoje), 6)
  const fimDoMes = somarDias(`${somarMes(hoje.slice(0, 7), 1)}-01`, -1)
  let doPlano: ItemMissao[] = []
  if (deHoje.length) {
    const itensDoTopico = (t: string) => ind.resumo[t]?.itens ?? 0
    const lidos = topicosLidos(leituras, respostas, itensDoTopico)
    const p = producaoPorDia({ respostas: respostas.filter((r) => diaLocal(new Date(r.criadaEm)) === hoje), leituras: [], simulados, redacoes, lidos })[hoje] ?? SEM_PRODUCAO
    doPlano = deHoje.map((x) => {
      const s = avaliarMeta(x, hoje, p, lidos, itensDoTopico)
      const para = destinoMeta(x)
      return { chave: `plano:${x.id}`, periodo: 'dia', doPlano: true, feita: s.feita, titulo: descreverMeta(ind, x), sub: s.texto, onClick: () => nav(para ?? '/plano') }
    })
  }
  const planejouLer = deHoje.some((x) => x.tipo === 'topico')
  const planejouQuestoes = deHoje.some((x) => x.tipo === 'questoes')
  const noPlanoDaSemana = [...materiasPlanejadas(metas, hoje, domingo)].filter((c) => !m.semanaFeitas.includes(c)).length

  const leituraSugerida: ItemMissao | null = leitura && m.leituraTopico ? {
    chave: 'leitura', periodo: 'dia', feita: m.leituraFeita,
    titulo: `Resumo · ${m.leituraTopico} ${leitura.nome}`,
    sub: !ind.resumo[m.leituraTopico]?.itens ? (m.leituraFeita ? 'lido hoje' : 'leia e marque como lido')
      : m.leituraFeita ? 'lido hoje e confirmado com 10 acertos'
      : m.leituraAcertos > 0 || leituraMarcadaHoje ? `lido · faltam ${Math.max(0, 10 - m.leituraAcertos)} acertos no tópico para contar`
      : 'leia o resumo e depois acerte 10 itens do tópico',
    onClick: () => nav(`/t/${m.leituraTopico}`),
  } : null
  const focoSugerido: ItemMissao | null = foco && m.focoTopico ? {
    chave: 'foco', periodo: 'dia', feita: m.focoFeitos >= m.focoMeta,
    titulo: `${m.focoMeta} itens · ${m.focoTopico} ${foco.nome}`,
    sub: `${Math.min(m.focoFeitos, m.focoMeta)} de ${m.focoMeta} feitos`,
    onClick: () => nav(`/quiz?modo=topico&t=${m.focoTopico}&n=${Math.max(5, m.focoMeta - m.focoFeitos)}`),
  } : null

  const lista: ItemMissao[] = [
    livre
      ? { chave: 'meta', periodo: 'dia', feita: m.itensHoje > 0, titulo: 'Questões livres', sub: `${hoje === concurso.dataProva ? 'dia da prova' : 'dia de descanso'}: sem cobrança${m.itensHoje ? ` · ${m.itensHoje} feitas` : ', faça só se quiser'}`, onClick: () => nav('/questoes') }
      : { chave: 'meta', obrigatoria: true, periodo: 'dia', feita: m.itensHoje >= m.metaItens, titulo: `Meta diária · ${m.metaItens} itens`, sub: `${Math.min(m.itensHoje, m.metaItens)} de ${m.metaItens} hoje`, onClick: () => nav('/questoes') },
    ...doPlano,
    ...(leituraSugerida && !planejouLer && !livre ? [leituraSugerida] : []),
    ...(focoSugerido && !planejouQuestoes && !livre ? [focoSugerido] : []),
    ...(livre ? [] : [{
      chave: 'revisao', periodo: 'dia' as const, feita: m.revisaoPendentes === 0,
      titulo: m.revisaoPendentes ? `Revisão · ${m.revisaoPendentes} itens do caderno de erros` : 'Revisão em dia',
      sub: m.revisaoPendentes ? 'vencem hoje' : m.revisaoFeitas ? `${m.revisaoFeitas} revisados hoje` : 'nada pendente',
      onClick: m.revisaoPendentes ? () => nav('/quiz?modo=revisao&n=20') : undefined,
    }]),
    {
      chave: 'semana', obrigatoria: true, periodo: 'semana', feita: m.semanaFeitas.length >= m.semanaMeta,
      titulo: `${Math.min(m.semanaFeitas.length, m.semanaMeta)} de ${m.semanaMeta} matérias`,
      sub: m.semanaFeitas.length >= m.semanaMeta ? 'meta semanal batida'
        : `${m.semanaMeta - m.semanaFeitas.length} a visitar até domingo${noPlanoDaSemana ? ` · ${noPlanoDaSemana} já no plano` : sugerida ? ` · sugestão de hoje: ${sugerida.nome}` : ''} (5+ itens em cada)`,
      onClick: sugerida ? () => nav(`/m/${sugerida.codigo}`) : undefined,
    },
    {
      chave: 'trilha', obrigatoria: true, periodo: 'semana', feita: trilha.pendentes === 0,
      titulo: '1 trilha de revisão · esta semana',
      sub: trilha.pendentes === 0
        ? trilha.feitosNaSemana ? `feita esta semana${trilha.feitosNaSemana > 1 ? ` (${trilha.feitosNaSemana})` : ''}` : 'em dia'
        : `${trilha.feitosNaSemana ? `${trilha.feitosNaSemana} feita esta semana · ` : ''}${plural(trilha.pendentes, 'trilha', 'trilhas')} ${trilha.pendentes === 1 ? 'pendente' : 'pendentes'} até domingo${trilha.pendentes > 1 || trilha.feitosNaSemana ? ' (acumulado das semanas anteriores)' : ''}`,
      onClick: () => nav('/trilha'), planejavel: { tipo: 'trilha', dia: diaPlanejado(metas, 'trilha', hoje, domingo) },
    },
    {
      chave: 'simulado', obrigatoria: true, periodo: 'mes', feita: mensais.simulado.pendentes === 0,
      titulo: `1 simulado completo · ${mesNome}`, sub: subMes(mensais.simulado, 'simulado', 'simulados'),
      onClick: () => nav('/simulados'), planejavel: { tipo: 'simulado', dia: diaPlanejado(metas, 'simulado', hoje, fimDoMes) },
    },
    {
      chave: 'redacao', obrigatoria: true, periodo: 'mes', feita: mensais.redacao.pendentes === 0,
      titulo: `1 redação corrigida · ${mesNome}`, sub: subMes(mensais.redacao, 'redação', 'redações'),
      onClick: () => nav('/redacao'), planejavel: { tipo: 'redacao', dia: diaPlanejado(metas, 'redacao', hoje, fimDoMes) },
    },
  ]
  // banco vazio ou parcial: só ficam as missões que dá para cumprir; e a obrigatória só existe onde a meta é cobrada
  const itens = lista.filter((x) => (temBanco || !['trilha', 'revisao'].includes(x.chave))
    && (x.chave !== 'semana' || cobertura.materias.length >= META_MATERIAS_SEMANA) && (x.chave !== 'simulado' || cobertura.provaInteira))
    .map((x) => (cobra ? x : { ...x, obrigatoria: false }))
  // sugestões que ainda não entraram no plano de hoje, para a pessoa pôr com um toque
  const sugestoes: Omit<MetaPlano, 'id'>[] = livre ? [] : [
    ...(leituraSugerida && !planejouLer ? [{ tipo: 'topico' as const, topico: m.leituraTopico! }] : []),
    ...(focoSugerido && !planejouQuestoes ? [{ tipo: 'questoes' as const, topico: m.focoTopico!, n: m.focoMeta }] : []),
  ]
  return { itens, itensHoje: m.itensHoje, metaItens: m.metaItens, livre, sugestoes }
}

const ORDEM = { dia: 0, semana: 1, mes: 2 }
const peso = (x: ItemMissao) => (x.obrigatoria ? 0 : x.doPlano ? 1 : x.pessoal ? 3 : 2)
export const ordenarMissoes = (itens: ItemMissao[]) => [...itens].sort((a, b) => ORDEM[a.periodo] - ORDEM[b.periodo] || peso(a) - peso(b))
