import { useEffect, useMemo, useRef } from 'react'
import { useNavigate, useNavigationType, useSearchParams } from 'react-router-dom'
import Dia from '../components/plano/Dia'
import { Geral, Mes, Semana } from '../components/plano/Visoes'
import { SELO, ddmm, diaSemana, fundoProducao, nomeMes, type DadosPlano, type Especial, type Visao } from '../components/plano/comum'
import { Carregando } from '../components/ui'
import { concurso, concursoDoCodigo, outroConcurso } from '../lib/concurso'
import { useIndice } from '../lib/conteudo'
import { diaLocal, diasEntre, inicioSemana, somarDias } from '../lib/datas'
import { montarMissoes } from '../lib/missoes'
import { idPlano, intervalo, metasPorDia, producaoPorDia, somarMes, topicosLidos } from '../lib/plano'
import { estaNoCaderno, extratoXp, revisoesPendentes } from '../lib/stats'
import { useLeituras, useMetaDiaria, usePlanos, useRedacoes, useRespostas, useRevisoes, useSimuladosConcluidos, useTodasRespostas } from '../lib/useDados'

const VISOES: { id: Visao; rotulo: string }[] = [{ id: 'dia', rotulo: 'Dia' }, { id: 'semana', rotulo: 'Semana' }, { id: 'mes', rotulo: 'Mês' }, { id: 'geral', rotulo: 'Geral' }]

export default function Plano() {
  const { dados: ind, erro } = useIndice()
  const nav = useNavigate()
  const respostas = useRespostas()
  const todas = useTodasRespostas()
  const leituras = useLeituras()
  const simulados = useSimuladosConcluidos()
  const redacoes = useRedacoes()
  const revisoes = useRevisoes()
  const registros = usePlanos()
  const meta = useMetaDiaria()
  const [params, setParams] = useSearchParams()
  const hoje = diaLocal()

  const base = useMemo(() => {
    if (!ind || !respostas || !leituras || !simulados || !redacoes) return null
    const itensDoTopico = (t: string) => ind.resumo[t]?.itens ?? 0
    const lidos = topicosLidos(leituras, respostas, itensDoTopico)
    return { itensDoTopico, lidos, producao: producaoPorDia({ respostas, leituras, simulados, redacoes, lidos }) }
  }, [ind, respostas, leituras, simulados, redacoes])
  const xp = useMemo(() => (respostas && leituras && todas ? extratoXp({ respostas, leituras, simulados: simulados ?? [], redacoes: redacoes ?? [], metaDiaria: meta, todas }, hoje).porDia : {}), [respostas, leituras, simulados, redacoes, meta, todas, hoje])
  const porDiaTodas = useMemo(() => {
    const c: Record<string, { todas: number; outro: number }> = {}
    for (const r of todas ?? []) {
      const x = (c[diaLocal(new Date(r.criadaEm))] ??= { todas: 0, outro: 0 })
      x.todas++
      if (concursoDoCodigo(r.topico) !== concurso.id) x.outro++
    }
    return c
  }, [todas])

  // o botão voltar do aparelho refaz o caminho geral → mês → dia, e cada visão nova começa do topo
  const tipoNav = useNavigationType()
  const visao = (VISOES.find((v) => v.id === params.get('v'))?.id ?? 'dia') as Visao
  useEffect(() => { if (tipoNav !== 'POP') window.scrollTo(0, 0) }, [visao, tipoNav])
  const toque = useRef<{ x: number; y: number } | null>(null)

  if (erro) return <Carregando texto={erro} />
  if (!ind || !base || !todas || !registros || !revisoes) return <Carregando />

  const prova = concurso.dataProva
  const primeiro = Object.keys(base.producao).sort()[0] ?? hoje
  const ultimo = prova > hoje ? prova : hoje
  const inicio = `${(primeiro < hoje ? primeiro : hoje).slice(0, 7)}-01`
  const limitar = (d: string) => (d < inicio ? inicio : d > ultimo ? ultimo : d)
  const pedido = params.get('d') ?? ''
  const dia = limitar(/^\d{4}-\d\d-\d\d$/.test(pedido) ? pedido : hoje)
  const ir = (v: Visao, d: string, trocar = false) => setParams({ v, d: limitar(d) }, { replace: trocar })

  const planos: DadosPlano['planos'] = {}
  const notas: DadosPlano['notas'] = {}
  for (const r of registros) {
    if (r.id === idPlano(r.dia, concurso.id)) planos[r.dia] = r
    else if (r.id === idPlano(r.dia, 'geral')) notas[r.dia] = r.nota
  }
  const especiais: Record<string, Especial> = {}
  const marcar = (data: string, sigla: string) => {
    especiais[somarDias(data, -1)] = { tipo: 'vespera', sigla }
    especiais[data] = { tipo: 'prova', sigla }
  }
  // a prova do outro concurso só aparece para quem também estuda para ele
  if (todas.length > (respostas?.length ?? 0)) marcar(outroConcurso.dataProva, outroConcurso.sigla)
  marcar(prova, concurso.sigla)

  const { itens: missoes, sugestoes } = montarMissoes({ ind, respostas: respostas!, todas, revisoes, leituras: leituras!, simulados: simulados!, redacoes: redacoes!, planos: registros, metaDiaria: meta, nav })
  const d: DadosPlano = { missoes, sugestoes, metasDia: metasPorDia(registros), ind, hoje, prova: ultimo, primeiro: inicio, producao: base.producao, lidos: base.lidos, planos, notas, especiais, meta, itensDoTopico: base.itensDoTopico, irPara: ir }

  const semana = inicioSemana(dia)
  const mes = dia.slice(0, 7)
  const passo = (n: number) => {
    if (visao === 'dia') return somarDias(dia, n)
    if (visao === 'semana') return somarDias(dia, 7 * n)
    const alvo = somarMes(mes, n)
    return alvo === hoje.slice(0, 7) ? hoje : `${alvo}-01`
  }
  const pode = (n: number) => {
    if (visao === 'dia') return n < 0 ? dia > inicio : dia < ultimo
    if (visao === 'semana') return n < 0 ? semana > inicio : somarDias(semana, 6) < ultimo
    if (visao === 'mes') return n < 0 ? mes > inicio.slice(0, 7) : mes < ultimo.slice(0, 7)
    return false
  }
  const mudar = (n: number) => { if (pode(n)) ir(visao, passo(n), true) }
  const titulo = visao === 'dia' ? `${diaSemana(dia, 'long')}, ${ddmm(dia)}` : visao === 'semana' ? `${ddmm(semana)} a ${ddmm(somarDias(semana, 6))}` : visao === 'mes' ? nomeMes(mes) : 'Até a prova'
  const naAtual = visao === 'dia' ? dia === hoje : visao === 'semana' ? semana === inicioSemana(hoje) : mes === hoje.slice(0, 7)
  const faltam = diasEntre(hoje, prova)

  return (
    <div
      onTouchStart={(e) => { const alvo = e.target as HTMLElement; toque.current = alvo.closest('textarea, input, select') ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY } }}
      onTouchEnd={(e) => {
        const t = toque.current
        toque.current = null
        if (!t) return
        const dx = e.changedTouches[0].clientX - t.x, dy = e.changedTouches[0].clientY - t.y
        if (Math.abs(dx) > 70 && Math.abs(dx) > 2.5 * Math.abs(dy)) mudar(dx < 0 ? 1 : -1)
      }}
    >
      <div className="flex justify-between items-baseline mb-3">
        <h2 className="text-[22px] font-bold">Plano</h2>
        <span className="text-suave text-sm">{faltam > 0 ? <><b className="text-texto">{faltam}</b> {faltam === 1 ? 'dia' : 'dias'} até o {concurso.sigla}</> : faltam === 0 ? 'A prova é hoje' : 'Prova feita'}</span>
      </div>

      <div className="grid grid-cols-4 bg-card rounded-xl p-1 mb-3">
        {VISOES.map((v) => (
          <button key={v.id} type="button" aria-pressed={visao === v.id} onClick={() => ir(v.id, dia)} className={`py-2 rounded-lg text-sm font-semibold ${visao === v.id ? 'bg-destaque text-white' : 'text-suave'}`}>{v.rotulo}</button>
        ))}
      </div>

      {visao !== 'geral' && (
        <div className="flex items-center gap-1 mb-3">
          <button type="button" aria-label="anterior" disabled={!pode(-1)} onClick={() => mudar(-1)} className="w-10 h-10 rounded-xl bg-card text-xl disabled:opacity-30">‹</button>
          <div className="flex-1 text-center font-bold first-letter:uppercase">{titulo}</div>
          {!naAtual && <button type="button" onClick={() => ir(visao, hoje, true)} className="h-10 px-3 rounded-xl bg-card text-azul text-sm font-semibold">Hoje</button>}
          <button type="button" aria-label="próximo" disabled={!pode(1)} onClick={() => mudar(1)} className="w-10 h-10 rounded-xl bg-card text-xl disabled:opacity-30">›</button>
        </div>
      )}

      {visao === 'dia' && (
        <>
          <div className="grid grid-cols-7 gap-1 mb-3">
            {intervalo(semana, 7).map((x) => (
              <button key={x} type="button" disabled={x < inicio || x > ultimo} aria-label={`ir para ${ddmm(x)}`} aria-pressed={x === dia} onClick={() => ir('dia', x, true)}
                style={{ background: x === dia ? undefined : fundoProducao(base.producao[x], meta) }}
                className={`rounded-xl py-1.5 text-center disabled:opacity-25 border ${x === dia ? 'bg-destaque text-white border-destaque' : `bg-card ${x === hoje ? 'border-destaque' : 'border-transparent'}`}`}>
                <div className="text-[10px] uppercase opacity-70">{diaSemana(x)}</div>
                <div className="font-bold leading-tight">{especiais[x] ? SELO[especiais[x].tipo].icone : Number(x.slice(8))}</div>
              </button>
            ))}
          </div>
          <Dia d={d} dia={dia} xp={xp[dia] ?? 0} outras={porDiaTodas[dia]?.outro ?? 0} todasNoDia={porDiaTodas[dia]?.todas ?? 0} revisoes={(dia === hoje ? revisoesPendentes(revisoes) : revisoes.filter((r) => estaNoCaderno(r) && r.proxima === dia)).length} />
        </>
      )}
      {visao === 'semana' && <Semana d={d} dia={dia} />}
      {visao === 'mes' && <Mes d={d} mes={mes} />}
      {visao === 'geral' && <Geral d={d} />}
    </div>
  )
}
