import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth'
import { TEXTO_SEM_BANCO } from '../components/Alternativas'
import { CardInstalar } from '../components/Extras'
import { CartaoXp, LinhaMissao, NovaMissao, useMissoesPessoais, type ItemMissao } from '../components/Missoes'
import { Anel, Botao, Card, Carregando, Pill, Secao } from '../components/ui'
import { acharTopico, coberturaDoBanco, itensNoBanco, useIndice } from '../lib/conteudo'
import { concurso } from '../lib/concurso'
import { diaLocal, diasEntre, formatarDia, somarDias } from '../lib/datas'
import { MIN_RESPOSTAS, calcularStreak, condecoracoes, extratoXp, diasComEstudo, metaTrilhaSemanal, metasMensais, montarMissao, patente } from '../lib/stats'
import { SEM_PRODUCAO, idPlano, avaliarMeta, producaoPorDia, topicosLidos } from '../lib/plano'
import { useLeituras, useMetaDiaria, usePlanos, useRedacoes, useRespostas, useRevisoes, useSimuladosConcluidos, useTodasRespostas } from '../lib/useDados'

function saudacao() {
  const h = new Date().getHours()
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'
}

export default function Inicio() {
  const { dados: ind, erro } = useIndice()
  const respostas = useRespostas()
  const revisoes = useRevisoes()
  const leituras = useLeituras()
  const meta = useMetaDiaria()
  const { usuario } = useAuth()
  const nav = useNavigate()
  const simulados = useSimuladosConcluidos()
  const redacoes = useRedacoes()
  const todas = useTodasRespostas()
  const pessoais = useMissoesPessoais()
  const planos = usePlanos()

  if (erro) return <Carregando texto={erro} />
  if (!ind || !respostas || !revisoes || !leituras || !todas) return <Carregando />

  const hoje = diaLocal()
  const faltam = diasEntre(hoje, ind.edital.dataProva)
  const temBanco = itensNoBanco(ind) > 0
  const cobertura = coberturaDoBanco(ind)
  const streak = calcularStreak(diasComEstudo(todas))
  const ext = extratoXp({ respostas, leituras, simulados: simulados ?? [], redacoes: redacoes ?? [], metaDiaria: meta, todas }, hoje)
  const xp = ext.total
  const pat = patente(xp)
  const cond = condecoracoes(xp)
  const m = montarMissao(ind, respostas, revisoes, leituras, meta, todas)
  const foco = m.focoTopico ? acharTopico(ind, m.focoTopico) : null
  const leitura = m.leituraTopico ? acharTopico(ind, m.leituraTopico) : null
  const sugerida = m.materiaSugerida ? ind.edital.materias.find((x) => x.codigo === m.materiaSugerida) ?? null : null
  const leituraMarcadaHoje = !!m.leituraTopico && leituras.some((l) => l.topico === m.leituraTopico && diaLocal(new Date(l.criadaEm)) === hoje)
  const mensais = metasMensais(respostas, simulados ?? [], redacoes ?? [], hoje)
  const trilha = metaTrilhaSemanal(respostas, hoje)
  const mesNome = new Date().toLocaleDateString('pt-BR', { month: 'long' })
  const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`
  const subMes = (meta: { feitosNoMes: number; pendentes: number }, um: string, varios: string) =>
    meta.pendentes === 0
      ? meta.feitosNoMes ? `feito este mês${meta.feitosNoMes > 1 ? ` (${meta.feitosNoMes})` : ''}` : 'em dia'
      : `${meta.feitosNoMes ? `${meta.feitosNoMes} feito este mês · ` : ''}${plural(meta.pendentes, um, varios)} ${meta.pendentes === 1 ? 'pendente' : 'pendentes'}${meta.pendentes > 1 || meta.feitosNoMes ? ' (acumulado dos meses anteriores)' : ''}`
  // só mostra o que venceu há pouco: a meta de ontem e a da última semana ou mês (até 7 dias depois)
  const ontem = somarDias(hoje, -1)
  const metasPerdidas = ext.penalidadesMetas.filter((p) => (p.tipo === 'dia' ? p.dia >= ontem : p.dia >= somarDias(hoje, -7)))
  const missoes: ItemMissao[] = [
    ...(leitura && m.leituraTopico ? [{
      chave: 'leitura', periodo: 'dia' as const, feita: m.leituraFeita,
      titulo: `Resumo · ${m.leituraTopico} ${leitura.nome}`,
      sub: !ind.resumo[m.leituraTopico]?.itens ? (m.leituraFeita ? 'lido hoje' : 'leia e marque como lido')
        : m.leituraFeita ? 'lido hoje e confirmado com 10 acertos'
        : m.leituraAcertos > 0 || leituraMarcadaHoje ? `lido · faltam ${Math.max(0, 10 - m.leituraAcertos)} acertos no tópico para contar`
        : 'leia o resumo e depois acerte 10 itens do tópico',
      onClick: () => nav(`/t/${m.leituraTopico}`),
    }] : []),
    ...(foco && m.focoTopico ? [{
      chave: 'foco', periodo: 'dia' as const, feita: m.focoFeitos >= m.focoMeta,
      titulo: `${m.focoMeta} itens · ${m.focoTopico} ${foco.nome}`,
      sub: `${Math.min(m.focoFeitos, m.focoMeta)} de ${m.focoMeta} feitos`,
      onClick: () => nav(`/quiz?modo=topico&t=${m.focoTopico}&n=${Math.max(5, m.focoMeta - m.focoFeitos)}`),
    }] : []),
    {
      chave: 'meta', obrigatoria: true, periodo: 'dia', feita: m.itensHoje >= m.metaItens,
      titulo: `Meta diária · ${m.metaItens} itens`, sub: `${Math.min(m.itensHoje, m.metaItens)} de ${m.metaItens} hoje`,
    },
    {
      chave: 'revisao', periodo: 'dia', feita: m.revisaoPendentes === 0,
      titulo: m.revisaoPendentes ? `Revisão · ${m.revisaoPendentes} itens do caderno de erros` : 'Revisão em dia',
      sub: m.revisaoPendentes ? 'vencem hoje' : m.revisaoFeitas ? `${m.revisaoFeitas} revisados hoje` : 'nada pendente',
      onClick: m.revisaoPendentes ? () => nav('/quiz?modo=revisao&n=20') : undefined,
    },
    {
      chave: 'semana', obrigatoria: true, periodo: 'semana', feita: m.semanaFeitas.length >= m.semanaMeta,
      titulo: `${Math.min(m.semanaFeitas.length, m.semanaMeta)} de ${m.semanaMeta} matérias`,
      sub: m.semanaFeitas.length >= m.semanaMeta ? 'meta semanal batida'
        : `${m.semanaMeta - m.semanaFeitas.length} a visitar até domingo${sugerida ? ` · sugestão de hoje: ${sugerida.nome}` : ''} (5+ itens em cada)`,
      onClick: sugerida ? () => nav(`/m/${sugerida.codigo}`) : undefined,
    },
    {
      chave: 'simulado', obrigatoria: true, periodo: 'mes', feita: mensais.simulado.pendentes === 0,
      titulo: `1 simulado completo · ${mesNome}`, sub: subMes(mensais.simulado, 'simulado', 'simulados'),
      onClick: () => nav('/simulados'),
    },
    {
      chave: 'trilha', obrigatoria: true, periodo: 'semana', feita: trilha.pendentes === 0,
      titulo: '1 trilha de revisão · esta semana',
      sub: trilha.pendentes === 0
        ? trilha.feitosNaSemana ? `feita esta semana${trilha.feitosNaSemana > 1 ? ` (${trilha.feitosNaSemana})` : ''}` : 'em dia'
        : `${trilha.feitosNaSemana ? `${trilha.feitosNaSemana} feita esta semana · ` : ''}${plural(trilha.pendentes, 'trilha', 'trilhas')} ${trilha.pendentes === 1 ? 'pendente' : 'pendentes'} até domingo${trilha.pendentes > 1 || trilha.feitosNaSemana ? ' (acumulado das semanas anteriores)' : ''}`,
      onClick: () => nav('/trilha'),
    },
    {
      chave: 'redacao', obrigatoria: true, periodo: 'mes', feita: mensais.redacao.pendentes === 0,
      titulo: `1 redação corrigida · ${mesNome}`, sub: subMes(mensais.redacao, 'redação', 'redações'),
      onClick: () => nav('/redacao/escrever'),
    },
    ...pessoais.itens,
  ]
  // banco vazio ou parcial: só ficam as missões que dá para cumprir; e a obrigatória só existe onde a meta é cobrada
  const visiveis = missoes.filter((x) => (temBanco || !['trilha', 'revisao'].includes(x.chave))
    && (x.chave !== 'semana' || cobertura.materias.length >= m.semanaMeta) && (x.chave !== 'simulado' || cobertura.provaInteira))
    .map((x) => (concurso.cobraMetas ? x : { ...x, obrigatoria: false }))
  const ordemPeriodo = { dia: 0, semana: 1, mes: 2 }
  visiveis.sort((a, b) => ordemPeriodo[a.periodo] - ordemPeriodo[b.periodo] || Number(!!a.pessoal) - Number(!!b.pessoal) || Number(!a.obrigatoria) - Number(!b.obrigatoria))
  const metasDoPlano = planos?.find((p) => p.id === idPlano(hoje, concurso.id))?.metas ?? []
  let planoFeitas = 0
  if (metasDoPlano.length) {
    const itensDoTopico = (t: string) => ind.resumo[t]?.itens ?? 0
    const lidos = topicosLidos(leituras, respostas, itensDoTopico)
    const producao = producaoPorDia({ respostas: m.itensHoje ? respostas.filter((r) => diaLocal(new Date(r.criadaEm)) === hoje) : [], leituras: [], simulados: simulados ?? [], redacoes: redacoes ?? [], lidos })[hoje]
    planoFeitas = metasDoPlano.filter((x) => avaliarMeta(x, hoje, producao ?? SEM_PRODUCAO, lidos, itensDoTopico).feita).length
  }
  const nome = usuario && usuario !== 'modo local' ? `, ${usuario}` : ''

  return (
    <>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-suave text-sm"><Link to="/mais" className="text-azul font-semibold">{concurso.sigla}</Link> · <span className="capitalize">{formatarDia(hoje)}</span></div>
          <h2 className="text-[22px] font-bold">{saudacao()}{nome}</h2>
        </div>
        <Pill cor={streak.dias > 0 ? 'orange' : 'gray'}>🔥 {streak.dias} {streak.dias === 1 ? 'dia' : 'dias'}</Pill>
      </div>

      <Card className="flex items-center gap-3 mt-3.5">
        <Anel valor={m.itensHoje / m.metaItens} centro={`${m.itensHoje}/${m.metaItens}`} legenda="itens hoje" />
        <div>
          <div className="text-[28px] font-bold leading-none">{faltam > 0 ? `${faltam} ${faltam === 1 ? 'dia' : 'dias'}` : faltam === 0 ? 'É hoje' : 'Prova feita'}</div>
          <div className="text-suave text-sm">{faltam > 0 ? 'até a prova · ' : ''} {ind.edital.dataProva.split('-').reverse().join('/')}</div>
        </div>
      </Card>

      <CartaoXp
        patenteNome={pat.nome}
        xp={xp}
        base={pat.proximaXp ? pat.base : cond.obtidas[cond.obtidas.length - 1]?.xp ?? pat.base}
        proximaXp={pat.proximaXp ?? cond.proxima.xp}
        proximaNome={pat.proximaNome ?? cond.proxima.nome}
        multiplicador={ext.multiplicadorHoje}
        ganhoHoje={ext.porDia[hoje] ?? 0}
        medalhas={cond.obtidas.map((c) => c.icone).join('')}
      />

      <Card onClick={() => nav('/plano')} className="flex items-center gap-3">
        <span className="text-2xl">🗓️</span>
        <div className="flex-1">
          <b>Plano de hoje</b>
          <div className="text-suave text-[13px]">{metasDoPlano.length ? `${planoFeitas} de ${metasDoPlano.length} ${metasDoPlano.length === 1 ? 'meta feita' : 'metas feitas'}` : 'nada planejado: escolha os tópicos e as questões do dia'}</div>
        </div>
        <span className="text-suave">›</span>
      </Card>

      <Secao>Missões</Secao>
      <Card>
        {visiveis.map((x) => <LinhaMissao key={x.chave} m={x} />)}
        <NovaMissao onAdicionar={pessoais.adicionar} />
      </Card>

      <div className="flex gap-2">
        {temBanco && <Botao to="/quiz?modo=relampago&n=5">⚡ Relâmpago · 5 itens</Botao>}
        <Botao variante="secundario" to="/estudar">Escolher tópico</Botao>
      </div>

      {ext.emRisco > 0 && m.itensHoje === 0 && (
        <Card className="mt-3 border border-laranja/40 text-sm">🔥 Estude hoje para manter a sequência de {streak.dias} {streak.dias === 1 ? 'dia' : 'dias'}. Se ela quebrar, você perde {ext.emRisco} XP.</Card>
      )}
      {metasPerdidas.length > 0 && (
        <Card className="mt-3 border border-destaque/40 text-sm">
          <div>⏰ <b>Meta não cumprida no prazo</b>: −{metasPerdidas.reduce((t, p) => t + p.xp, 0)} XP</div>
          {metasPerdidas.map((p) => <div key={p.tipo + p.dia + p.descricao} className="text-suave text-[13px]">· {p.descricao} (−{p.xp})</div>)}
        </Card>
      )}
      {ext.penalidades.some((p) => p.dia === hoje) && (
        <Card className="mt-3 border border-destaque/40 text-sm">💔 A sequência quebrou: −{ext.penalidades.filter((p) => p.dia === hoje).reduce((t, p) => t + p.xp, 0)} XP. Ela recomeça hoje em ×0,4 e volta ao máximo em 7 dias.</Card>
      )}

      {m.itensHoje >= m.metaItens && (
        <Card className="mt-3 border border-verde/40">✅ Meta de hoje batida. Tudo o que fizer agora é bônus.</Card>
      )}

      {!temBanco && (
        <Card className="mt-3 text-sm text-suave">{TEXTO_SEM_BANCO} A meta diária conta as questões feitas nos dois concursos.</Card>
      )}

      {temBanco && respostas.length === 0 && (
        <>
          <Secao>Primeiros passos</Secao>
          <Card className="text-sm text-suave">
            Responda itens em qualquer tópico. Antes de cada resposta, marque se tem <b className="text-texto">certeza</b>, <b className="text-texto">dúvida</b> ou se é <b className="text-texto">chute</b>: {concurso.erroAnula ? 'é isso que mostra, depois, onde vale arriscar e onde deixar em branco.' : 'é isso que mostra, depois, o que você sabe de verdade e o que acertou na sorte.'}
            O diagnóstico de cada tópico aparece a partir de {MIN_RESPOSTAS} respostas.
          </Card>
        </>
      )}

      <div className="mt-4"><CardInstalar compacto /></div>

      <div className="text-center mt-4"><Link to="/desempenho" className="text-azul text-sm">Ver desempenho ›</Link></div>
    </>
  )
}
