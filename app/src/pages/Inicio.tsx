import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth'
import { TEXTO_SEM_BANCO } from '../components/Alternativas'
import { CardInstalar } from '../components/Extras'
import { CartaoXp, LinhaMissao, NovaMissao, useMissoesPessoais } from '../components/Missoes'
import { Anel, Botao, Card, Carregando, Pill, Secao } from '../components/ui'
import { itensNoBanco, useIndice } from '../lib/conteudo'
import { concurso } from '../lib/concurso'
import { diaLocal, diasEntre, formatarDia, somarDias } from '../lib/datas'
import { MIN_RESPOSTAS, calcularStreak, condecoracoes, extratoXp, diasComEstudo, patente } from '../lib/stats'
import { montarMissoes, ordenarMissoes } from '../lib/missoes'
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
  const streak = calcularStreak(diasComEstudo(todas))
  const ext = extratoXp({ respostas, leituras, simulados: simulados ?? [], redacoes: redacoes ?? [], metaDiaria: meta, todas }, hoje)
  const xp = ext.total
  const pat = patente(xp)
  const cond = condecoracoes(xp)
  const m = montarMissoes({ ind, respostas, todas, revisoes, leituras, simulados: simulados ?? [], redacoes: redacoes ?? [], planos: planos ?? [], metaDiaria: meta, nav })
  const visiveis = ordenarMissoes([...m.itens, ...pessoais.itens])
  // só mostra o que venceu há pouco: a meta de ontem e a da última semana ou mês (até 7 dias depois)
  const ontem = somarDias(hoje, -1)
  const metasPerdidas = ext.penalidadesMetas.filter((p) => (p.tipo === 'dia' ? p.dia >= ontem : p.dia >= somarDias(hoje, -7)))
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

      <div className="flex justify-between items-baseline">
        <Secao>Missões</Secao>
        <Link to="/plano" className="text-azul text-sm font-semibold">🗓️ Planejar ›</Link>
      </div>
      <Card>
        {visiveis.map((x) => <LinhaMissao key={x.chave} m={x} />)}
        <NovaMissao onAdicionar={pessoais.adicionar} />
      </Card>

      <div className="flex gap-2">
        {temBanco && <Botao to="/quiz?modo=relampago&n=5">⚡ Relâmpago · 5 itens</Botao>}
        <Botao variante="secundario" to="/estudar">Escolher tópico</Botao>
      </div>

      {ext.emRisco > 0 && m.itensHoje === 0 && !m.livre && (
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

      {m.livre && m.itensHoje === 0 && (
        <Card className="mt-3 border border-azul/50 text-sm">🌙 Hoje não há cobrança: a sequência e o XP ficam guardados. Se quiser fazer questões, elas valem normalmente. <Link to="/plano" className="text-azul">Ver preparativos ›</Link></Card>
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
