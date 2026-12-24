import { Card, Secao } from '../ui'
import { concurso, ehCompleto } from '../../lib/concurso'
import { inicioSemana, somarDias } from '../../lib/datas'
import { materiasPlanejadas } from '../../lib/missoes'
import { diaPlanejado, diasDoMes, intervalo, mesesEntre, planejado, planejarUnica, somarProducao } from '../../lib/plano'
import { ITENS_PARA_CONTAR_MATERIA, ITENS_POR_TRILHA, META_MATERIAS_SEMANA } from '../../lib/stats'
import { LinhaMissao, useMissoesPessoais, type ItemMissao } from '../Missoes'
import { SELO, Totais, ddmm, diaSemana, fundoProducao, nomeMes, plural, type DadosPlano } from './comum'

const SEMANA = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D']
const vaziosAntes = (primeiroDia: string) => intervalo(inicioSemana(primeiroDia), 7).indexOf(primeiroDia)

// ---------- missões da semana e do mês, ligadas ao plano ----------

// No período atual, são as mesmas da tela Início. Nos outros, a situação sai do histórico (passado) ou do plano (futuro).
function MetasPeriodo({ d, periodo, dias }: { d: DadosPlano; periodo: 'semana' | 'mes'; dias: string[] }) {
  const de = dias[0], ate = dias[dias.length - 1]
  const atual = de <= d.hoje && d.hoje <= ate
  const futuro = de > d.hoje
  const pessoais = useMissoesPessoais(atual ? d.hoje : de).itens.filter((x) => x.periodo === periodo)
  let itens: ItemMissao[]
  if (atual) itens = d.missoes.filter((x) => x.periodo === periodo)
  else {
    const respostas = dias.flatMap((x) => d.producao[x]?.respostas ?? [])
    const situacao = (feita: boolean) => (feita ? 'feita' : futuro ? 'a fazer' : 'não feita')
    if (periodo === 'semana') {
      const porMateria: Record<string, number> = {}
      for (const r of respostas) porMateria[r.materia] = (porMateria[r.materia] ?? 0) + 1
      const n = futuro ? materiasPlanejadas(d.metasDia, de, ate).size : Object.values(porMateria).filter((x) => x >= ITENS_PARA_CONTAR_MATERIA).length
      const trilha = respostas.filter((r) => r.modo === 'trilha').length >= ITENS_POR_TRILHA
      itens = [
        { chave: 'semana', periodo, obrigatoria: true, feita: !futuro && n >= META_MATERIAS_SEMANA, titulo: `${META_MATERIAS_SEMANA} matérias na semana`, sub: futuro ? `${n} no plano` : `${n} de ${META_MATERIAS_SEMANA} visitadas` },
        { chave: 'trilha', periodo, obrigatoria: true, feita: trilha, titulo: '1 trilha de revisão', sub: situacao(trilha), planejavel: { tipo: 'trilha', dia: futuro ? diaPlanejado(d.metasDia, 'trilha', de, ate) : null } },
      ]
    } else {
      const simulado = dias.some((x) => d.producao[x]?.simulados.some(ehCompleto))
      const redacao = dias.some((x) => d.producao[x]?.redacoes.length)
      itens = [
        { chave: 'simulado', periodo, obrigatoria: true, feita: simulado, titulo: '1 simulado completo', sub: simulado ? 'feito' : futuro ? 'a fazer' : 'não feito', planejavel: { tipo: 'simulado', dia: futuro ? diaPlanejado(d.metasDia, 'simulado', de, ate) : null } },
        { chave: 'redacao', periodo, obrigatoria: true, feita: redacao, titulo: '1 redação corrigida', sub: situacao(redacao), planejavel: { tipo: 'redacao', dia: futuro ? diaPlanejado(d.metasDia, 'redacao', de, ate) : null } },
      ]
    }
    if (!concurso.cobraMetas) itens = itens.map((x) => ({ ...x, obrigatoria: false }))
  }
  // planeja de hoje até o fim do período, sem passar da antevéspera da prova
  const min = de > d.hoje ? de : d.hoje
  const max = [ate, somarDias(concurso.dataProva, -2)].sort()[0]
  return (
    <>
      <Secao>Missões {periodo === 'semana' ? 'da semana' : 'do mês'}</Secao>
      <Card>
        {[...itens, ...pessoais.map((x) => (futuro ? { ...x, onMarcar: undefined, sub: 'a fazer' } : x))].map((x) => (
          <LinhaMissao key={x.chave} m={x} planejar={x.planejavel && min <= max ? { min, max, onEscolher: (v) => void planejarUnica(x.planejavel!.tipo, v, x.planejavel!.dia) } : undefined} />
        ))}
      </Card>
    </>
  )
}

// ---------- semana: um cartão por dia, só com tópicos e questões ----------

export function Semana({ d, dia }: { d: DadosPlano; dia: string }) {
  const dias = intervalo(inicioSemana(dia), 7)
  const t = somarProducao(dias, d.producao)
  return (
    <>
      <Totais itens={[
        { valor: String(t.topicos), rotulo: t.topicos === 1 ? 'tópico lido' : 'tópicos lidos', cor: 'text-[#8ab4ff]' },
        { valor: t.questoes.toLocaleString('pt-BR'), rotulo: 'questões', cor: 'text-amarelo' },
      ]} />
      {dias.map((x) => {
        const p = d.producao[x]
        const esp = d.especiais[x]
        const plano = planejado(d.planos[x]?.metas ?? [])
        const futuro = x > d.hoje
        const q = p?.respostas.length ?? 0
        const fora = x > d.prova
        return (
          <button key={x} type="button" disabled={fora} onClick={() => d.irPara('dia', x)}
            className={`w-full text-left flex items-center gap-3 rounded-2xl p-3 mb-2 bg-card active:bg-card2 border disabled:opacity-30 ${x === d.hoje ? 'border-destaque' : esp ? 'border-azul/50' : 'border-transparent'}`}>
            <div className="w-10 text-center shrink-0">
              <div className="text-suave text-[11px] uppercase">{diaSemana(x)}</div>
              <div className={`text-xl font-bold leading-tight ${x === d.hoje ? 'text-destaque' : ''}`}>{Number(x.slice(8))}</div>
            </div>
            <div className="flex-1 min-w-0">
              {esp && <div className="text-[#8ab4ff] text-[13px] font-semibold">{SELO[esp.tipo].icone} {esp.tipo === 'prova' ? `Prova do ${esp.sigla}` : 'Descanso e preparativos'}</div>}
              {futuro
                ? (plano.topicos || plano.questoes
                  ? <div className="text-sm text-suave">planejado: {[plano.topicos && plural(plano.topicos, 'tópico', 'tópicos'), plano.questoes && plural(plano.questoes, 'questão', 'questões')].filter(Boolean).join(' · ')}</div>
                  : !esp && <div className="text-sm text-cinza">nada planejado</div>)
                : <>
                    <div className="text-sm">
                      <b className="text-[#8ab4ff]">{p?.topicos.length ?? 0}</b> <span className="text-suave">{p?.topicos.length === 1 ? 'tópico' : 'tópicos'}</span>
                      <span className="text-cinza"> · </span>
                      <b className="text-amarelo">{q}</b> <span className="text-suave">{q === 1 ? 'questão' : 'questões'}</span>
                    </div>
                    <div className="h-1.5 bg-card2 rounded-full overflow-hidden mt-1.5">
                      <div className={`h-full rounded-full ${q >= d.meta ? 'bg-verde' : 'bg-amarelo'}`} style={{ width: `${Math.min(1, q / d.meta) * 100}%` }} />
                    </div>
                  </>}
            </div>
            <span className="text-suave">›</span>
          </button>
        )
      })}
      <MetasPeriodo d={d} periodo="semana" dias={dias} />
    </>
  )
}

// ---------- mês: a grade do calendário ----------

export function Mes({ d, mes }: { d: DadosPlano; mes: string }) {
  const dias = diasDoMes(mes)
  const t = somarProducao(dias, d.producao)
  const julgadas = t.certas + t.erradas
  const notas = dias.filter((x) => d.notas[x]?.trim())
  return (
    <>
      <Totais itens={[
        { valor: String(t.topicos), rotulo: t.topicos === 1 ? 'tópico' : 'tópicos', cor: 'text-[#8ab4ff]' },
        { valor: t.questoes.toLocaleString('pt-BR'), rotulo: 'questões', cor: 'text-amarelo' },
        { valor: julgadas ? `${Math.round((t.certas / julgadas) * 100)}%` : '—', rotulo: 'de acerto', cor: 'text-verde' },
        { valor: String(t.diasComEstudo), rotulo: t.diasComEstudo === 1 ? 'dia de estudo' : 'dias de estudo' },
      ]} />
      <Card className="!p-2">
        <div className="grid grid-cols-7 gap-1 text-center text-suave text-[11px] pb-1">{SEMANA.map((s, i) => <div key={i}>{s}</div>)}</div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: vaziosAntes(dias[0]) }, (_, i) => <div key={`v${i}`} />)}
          {dias.map((x) => {
            const p = d.producao[x]
            const esp = d.especiais[x]
            const futuro = x > d.hoje
            const plano = futuro ? planejado(d.planos[x]?.metas ?? []) : null
            const topicos = plano ? plano.topicos : p?.topicos.length ?? 0
            const questoes = plano ? plano.questoes : p?.respostas.length ?? 0
            const outras = futuro && !topicos && !questoes && !!d.planos[x]?.metas.length
            return (
              <button key={x} type="button" disabled={x > d.prova} onClick={() => d.irPara('dia', x)}
                aria-label={`${ddmm(x)}${esp ? `, ${esp.tipo === 'prova' ? 'prova' : 'descanso'} ${esp.sigla}` : ''}: ${topicos} tópicos, ${questoes} questões${futuro ? ' planejadas' : ''}`}
                style={{ background: esp ? undefined : fundoProducao(p, d.meta) }}
                className={`h-[62px] min-w-0 rounded-lg p-1 flex flex-col items-center border overflow-hidden disabled:opacity-25 ${esp ? (esp.tipo === 'prova' ? 'bg-destaque text-white' : 'bg-[#1b2740]') : 'bg-card2'} ${x === d.hoje ? 'border-texto' : futuro && plano && (topicos || questoes || outras) ? 'border-dashed border-cinza' : 'border-transparent'}`}>
                <span className="w-full flex justify-between items-center leading-none">
                  <span className={`text-[12px] ${x === d.hoje ? 'font-bold' : ''}`}>{Number(x.slice(8))}</span>
                  <span className="text-[8px]">{p?.simulados.length ? '📝' : ''}{d.notas[x]?.trim() ? '✏️' : ''}</span>
                </span>
                {esp && <span className="text-[15px] leading-tight mt-0.5">{SELO[esp.tipo].icone}</span>}
                <span className="mt-auto flex flex-col items-center">
                  {!esp && topicos > 0 && <span className={`text-[10px] leading-[1.25] font-semibold ${futuro ? 'text-suave' : 'text-[#a9c8ff]'}`}>{topicos} tóp</span>}
                  {!esp && questoes > 0 && <span className={`text-[10px] leading-[1.25] font-semibold ${futuro ? 'text-suave' : 'text-[#ffe08a]'}`}>{questoes} q</span>}
                  {outras && !esp && <span className="text-[10px] text-suave">meta</span>}
                  {esp && <span className="text-[9px] leading-tight">{esp.tipo === 'prova' ? esp.sigla : 'descanso'}</span>}
                </span>
              </button>
            )
          })}
        </div>
        <div className="text-suave text-[11px] mt-2 px-1">tóp = tópicos lidos · q = questões · tracejado = planejado · 📝 = simulado · ✏️ = anotação</div>
      </Card>
      <MetasPeriodo d={d} periodo="mes" dias={dias} />
      {notas.length > 0 && (
        <>
          <Secao>Diário do mês</Secao>
          <Card>
            {notas.map((x) => (
              <button key={x} type="button" onClick={() => d.irPara('dia', x)} className="w-full text-left flex gap-3 py-2 border-t border-linha first:border-t-0">
                <span className="text-suave text-[13px] shrink-0 w-11">{ddmm(x)}</span>
                <span className="text-sm line-clamp-2 min-w-0 [overflow-wrap:anywhere]">{d.notas[x]}</span>
              </button>
            ))}
          </Card>
        </>
      )}
    </>
  )
}

// ---------- geral: todos os meses até a prova ----------

export function Geral({ d }: { d: DadosPlano }) {
  const meses = mesesEntre(d.primeiro.slice(0, 7), (d.prova > d.hoje ? d.prova : d.hoje).slice(0, 7))
  const todos = somarProducao(Object.keys(d.producao), d.producao)
  const totalTopicos = d.ind.edital.materias.reduce((s, m) => s + m.topicos.length, 0)
  const lidos = d.ind.edital.materias.reduce((s, m) => s + m.topicos.filter((t) => d.lidos.dias[t.codigo]?.length).length, 0)
  return (
    <>
      <Totais itens={[
        { valor: `${lidos}/${totalTopicos}`, rotulo: 'tópicos do edital', cor: 'text-[#8ab4ff]' },
        { valor: todos.questoes.toLocaleString('pt-BR'), rotulo: 'questões', cor: 'text-amarelo' },
      ]} />
      <div className="grid grid-cols-2 gap-2.5">
        {meses.map((mes) => {
          const dias = diasDoMes(mes)
          const futuro = mes > d.hoje.slice(0, 7)
          const t = futuro ? planejado(dias.flatMap((x) => d.planos[x]?.metas ?? [])) : somarProducao(dias, d.producao)
          return (
            <div key={mes} className="bg-card rounded-2xl p-2.5 min-w-0">
              <button type="button" onClick={() => d.irPara('mes', mes === d.hoje.slice(0, 7) ? d.hoje : `${mes}-01`)} className="w-full flex justify-between items-baseline mb-1.5">
                <b className="text-sm">{nomeMes(mes, true)}</b><span className="text-suave text-[11px]">{mes.slice(0, 4)} ›</span>
              </button>
              <div className="grid grid-cols-7 gap-[3px]">
                {Array.from({ length: vaziosAntes(dias[0]) }, (_, i) => <div key={`v${i}`} />)}
                {dias.map((x) => {
                  const esp = d.especiais[x]
                  const temPlano = x > d.hoje && !!d.planos[x]?.metas.length
                  return (
                    <button key={x} type="button" disabled={x > d.prova} aria-label={ddmm(x)} onClick={() => d.irPara('dia', x)}
                      style={{ background: esp ? undefined : fundoProducao(d.producao[x], d.meta) }}
                      className={`aspect-square rounded-[5px] text-[9px] leading-none flex items-center justify-center border disabled:opacity-20 ${esp ? (esp.tipo === 'prova' ? 'bg-destaque text-white font-bold' : 'bg-azul/50') : 'bg-card2'} ${x === d.hoje ? 'border-texto' : temPlano ? 'border-dashed border-cinza' : 'border-transparent'}`}>
                      {Number(x.slice(8))}
                    </button>
                  )
                })}
              </div>
              <div className="text-[11px] text-suave mt-2">{futuro && !t.topicos && !t.questoes ? 'nada planejado' : `${futuro ? 'planejado: ' : ''}${plural(t.topicos, 'tópico', 'tópicos')} · ${plural(t.questoes, 'questão', 'questões')}`}</div>
            </div>
          )
        })}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-suave text-[11px] mt-3">
        <span className="flex items-center gap-1"><i className="w-3 h-3 rounded-[3px]" style={{ background: 'rgba(63,185,112,.18)' }} /><i className="w-3 h-3 rounded-[3px]" style={{ background: 'rgba(63,185,112,.36)' }} /><i className="w-3 h-3 rounded-[3px]" style={{ background: 'rgba(63,185,112,.62)' }} /> até bater a meta do dia</span>
        <span className="flex items-center gap-1"><i className="w-3 h-3 rounded-[3px] bg-azul/50" /> descanso</span>
        <span className="flex items-center gap-1"><i className="w-3 h-3 rounded-[3px] bg-destaque" /> prova</span>
      </div>
    </>
  )
}
