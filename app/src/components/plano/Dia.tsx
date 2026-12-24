import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Barra, Card, Pill, Secao } from '../ui'
import { concurso, ehCompleto } from '../../lib/concurso'
import { acharTopico } from '../../lib/conteudo'
import { diaLocal, somarDias } from '../../lib/datas'
import { SEM_PRODUCAO, adicionarMeta, avaliarMeta, descreverMeta, destinoMeta, linhaDoTempo, marcarMeta, marcarPreparo, moverMeta, removerMeta, salvarNota, type Bloco } from '../../lib/plano'
import { agruparPor } from '../../lib/stats'
import type { RegistroResposta } from '../../lib/types'
import { EscolherDia, useMissoesPessoais } from '../Missoes'
import NovaMeta from './NovaMeta'
import { Totais, itensOuQuestoes, nomeMateria, plural, tempoCurto, type DadosPlano } from './comum'

const PREPARO = [
  'Documento original com foto separado',
  'Cartão de inscrição e local de prova conferidos',
  'Duas canetas de corpo transparente, na cor que o edital pede',
  'Trajeto e horário de saída definidos, com folga para o portão',
  'Água e lanche separados, como o edital permite',
  'Roupa separada e despertador ligado',
  'Dormir cedo: hoje não entra assunto novo',
]
const hora = (iso: string) => new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

export default function Dia({ d, dia, xp, outras, todasNoDia, revisoes }: {
  d: DadosPlano; dia: string; xp: number; outras: number; todasNoDia: number; revisoes: number
}) {
  const p = d.producao[dia] ?? SEM_PRODUCAO
  const esp = d.especiais[dia]
  const futuro = dia > d.hoje
  const temProducao = p.respostas.length > 0 || p.leituras.length > 0 || p.topicos.length > 0 || p.simulados.length > 0 || p.redacoes.length > 0

  return (
    <>
      {esp && (
        <Card className={`border ${esp.tipo === 'prova' ? 'border-destaque' : 'border-azul/60'}`}>
          <b>{esp.tipo === 'prova' ? `🎯 Dia da prova do ${esp.sigla}` : '🌙 Descanso e preparativos'}</b>
          <div className="text-suave text-sm">{esp.tipo === 'prova' ? 'Você se preparou para hoje. Vá com calma e boa prova!' : `A prova do ${esp.sigla} é amanhã. Hoje o trabalho é chegar descansado.`}</div>
        </Card>
      )}
      {esp?.tipo === 'vespera' && <Preparativos d={d} dia={dia} />}

      <Metas d={d} dia={dia} todasNoDia={todasNoDia} descanso={!!esp} revisoes={revisoes} />

      {!futuro && (
        <>
          <Secao>Produção do dia</Secao>
          <Totais itens={[
            { valor: String(p.topicos.length), rotulo: p.topicos.length === 1 ? 'tópico' : 'tópicos', cor: 'text-[#8ab4ff]' },
            { valor: String(p.respostas.length), rotulo: 'questões', cor: 'text-amarelo' },
            { valor: String(p.certas), rotulo: 'acertos', cor: 'text-verde' },
            { valor: String(p.erradas), rotulo: 'erros', cor: 'text-destaque' },
          ]} />
          {p.respostas.length > 0 && (
            <Card>
              <div className="flex h-2.5 rounded-full overflow-hidden bg-card2">
                <div className="bg-verde" style={{ width: `${(p.certas / p.respostas.length) * 100}%` }} />
                <div className="bg-destaque" style={{ width: `${(p.erradas / p.respostas.length) * 100}%` }} />
              </div>
              <div className="text-sm mt-2 flex flex-wrap gap-x-3">
                <span><b>{p.certas + p.erradas ? Math.round((p.certas / (p.certas + p.erradas)) * 100) : 0}%</b> <span className="text-suave">de acerto</span></span>
                {p.brancos > 0 && <span><b>{p.brancos}</b> <span className="text-suave">em branco</span></span>}
                <span><b>{tempoCurto(p.tempoMs)}</b> <span className="text-suave">respondendo</span></span>
                <span><b className={xp < 0 ? 'text-destaque' : ''}>{xp > 0 ? '+' : ''}{xp.toLocaleString('pt-BR')}</b> <span className="text-suave">XP</span></span>
              </div>
            </Card>
          )}
          {outras > 0 && <div className="text-suave text-[13px] mb-2.5">Mais {plural(outras, 'questão', 'questões')} neste dia no outro concurso.</div>}
          {!temProducao && <Card className="text-suave text-sm">{dia === d.hoje ? 'Nada feito ainda hoje. O que você estudar aparece aqui sozinho.' : 'Nenhum estudo registrado neste dia.'}</Card>}
          <Leituras d={d} dia={dia} />
          {p.simulados.map((s) => <Simulado key={s.id} s={s} />)}
          <PorMateria d={d} respostas={p.respostas} />
          <LinhaTempo d={d} blocos={linhaDoTempo(p)} />
        </>
      )}

      {futuro && !esp && revisoes > 0 && <Card className="text-sm">📕 {plural(revisoes, 'questão', 'questões')} do caderno de erros {revisoes === 1 ? 'vence' : 'vencem'} neste dia.</Card>}

      <Secao>Diário</Secao>
      <Diario key={dia} dia={dia} nota={d.notas[dia] ?? ''} />
    </>
  )
}

// ---------- metas ----------

function Metas({ d, dia, todasNoDia, descanso, revisoes }: { d: DadosPlano; dia: string; todasNoDia: number; descanso: boolean; revisoes: number }) {
  const nav = useNavigate()
  const [aberto, setAberto] = useState(false)
  const [menu, setMenu] = useState<string | null>(null)
  useEffect(() => { setAberto(false); setMenu(null) }, [dia])
  const p = d.producao[dia] ?? SEM_PRODUCAO
  const metas = (d.planos[dia]?.metas ?? []).map((m) => ({ m, s: avaliarMeta(m, dia, p, d.lidos, d.itensDoTopico) }))
  const feitas = metas.filter((x) => x.s.feita).length
  const passado = dia < d.hoje
  const pessoais = useMissoesPessoais(dia).itens.filter((x) => x.periodo === 'dia')
  const pede = metas.length + pessoais.length
  const cumpridas = feitas + pessoais.filter((x) => x.feita).length

  return (
    <>
      <Secao>Metas do dia{pede ? ` · ${cumpridas} de ${pede}` : ''}</Secao>
      <Card>
        {descanso && <Linha feita={todasNoDia > 0} titulo="Questões livres" sub={todasNoDia ? `${todasNoDia} feitas · sem cobrança neste dia` : 'sem cobrança neste dia: faça só se quiser'} progresso={0} onAbrir={dia === d.hoje ? () => nav('/questoes') : undefined} />}
        {!descanso && (
          <Linha feita={todasNoDia >= d.meta} titulo={`Meta diária · ${d.meta} ${itensOuQuestoes}`} sub={dia > d.hoje ? 'todos os dias; muda em Perfil' : `${todasNoDia} de ${d.meta} feitas`} progresso={todasNoDia / d.meta} onAbrir={dia === d.hoje ? () => nav('/questoes') : undefined} />
        )}
        {dia === d.hoje && !descanso && revisoes > 0 && <Linha feita={false} titulo={`Revisão · ${plural(revisoes, 'questão', 'questões')} do caderno de erros`} sub="vencem hoje" progresso={0} onAbrir={() => nav('/quiz?modo=revisao&n=20')} />}
        {metas.map(({ m, s }) => (
          <div key={m.id}>
            <Linha
              feita={s.feita} atraso={passado && !s.feita} titulo={descreverMeta(d.ind, m)} sub={s.depois ? s.texto : passado && !s.feita ? `não cumprida · ${s.texto}` : s.texto} progresso={s.progresso}
              onMarcar={m.tipo === 'livre' ? () => void marcarMeta(dia, m.id, !m.feito) : undefined}
              onAbrir={destinoMeta(m) ? () => nav(destinoMeta(m)!) : undefined}
              onMenu={() => setMenu(menu === m.id ? null : m.id)}
            />
            {menu === m.id && (
              <div className="flex flex-wrap gap-2 items-center pb-3 pl-[34px] text-sm">
                {dia !== d.hoje && !s.feita && <button type="button" onClick={() => void moverMeta(dia, d.hoje, m)} className="px-3 py-1.5 rounded-lg bg-card2">Passar para hoje</button>}
                {dia === d.hoje && somarDias(dia, 1) < d.prova && <button type="button" onClick={() => void moverMeta(dia, somarDias(dia, 1), m)} className="px-3 py-1.5 rounded-lg bg-card2">Passar para amanhã</button>}
                <EscolherDia rotulo="Outro dia" min={d.hoje} max={d.prova} onEscolher={(v) => void moverMeta(dia, v, m)} />
                <button type="button" onClick={() => void removerMeta(dia, m.id)} className="px-3 py-1.5 rounded-lg bg-card2 text-[#ff8a8d]">Excluir</button>
              </div>
            )}
          </div>
        ))}
        {pessoais.map((x) => <Linha key={x.chave} feita={x.feita} atraso={passado && !x.feita} titulo={x.titulo} sub={x.feita ? 'missão sua · feita' : passado ? 'missão sua · não marcada' : 'missão sua · repete todo dia'} progresso={0} onMarcar={dia > d.hoje ? undefined : x.onMarcar} />)}
        {dia === d.hoje && !aberto && d.sugestoes.length > 0 && (
          <div className="pt-3 mt-1 border-t border-linha">
            <div className="text-suave text-[12px] font-semibold mb-1.5">Sugestões para hoje</div>
            {d.sugestoes.map((x) => (
              <div key={x.tipo} className="flex items-center gap-2 py-1.5">
                <span className="flex-1 min-w-0 text-sm">{descreverMeta(d.ind, { ...x, id: '' })}</span>
                <button type="button" onClick={() => void adicionarMeta([dia], x)} className="shrink-0 px-3 py-1.5 rounded-lg bg-card2 text-azul text-sm font-semibold">＋ Pôr no plano</button>
              </div>
            ))}
          </div>
        )}
        {aberto
          ? <NovaMeta d={d} dia={dia} fechar={() => setAberto(false)} />
          : !passado && <button type="button" onClick={() => setAberto(true)} className="w-full text-left text-azul text-sm font-semibold pt-3 mt-1 border-t border-linha">＋ Planejar tópico, questões, simulado…</button>}
      </Card>
    </>
  )
}

function Linha({ feita, atraso, titulo, sub, progresso, onMarcar, onAbrir, onMenu }: {
  feita: boolean; atraso?: boolean; titulo: string; sub: string; progresso: number; onMarcar?: () => void; onAbrir?: () => void; onMenu?: () => void
}) {
  const parcial = !feita && progresso > 0
  return (
    <div className="flex gap-3 items-center py-2.5 border-t border-linha first:border-t-0">
      <button type="button" disabled={!onMarcar} onClick={onMarcar} aria-label={feita ? 'feita' : onMarcar ? 'marcar como feita' : 'não feita'}
        className={`w-[22px] h-[22px] rounded-full border-2 shrink-0 flex items-center justify-center text-[12px] text-white ${feita ? 'bg-verde border-verde' : atraso ? 'border-destaque' : 'border-cinza'} ${onMarcar ? '' : 'cursor-default'}`}>{feita ? '✓' : ''}</button>
      <div className={`flex-1 min-w-0 ${onAbrir || onMarcar ? 'cursor-pointer' : ''}`} onClick={onAbrir ?? onMarcar}>
        <div className={`font-semibold leading-snug ${feita ? 'text-suave' : ''}`}>{titulo}</div>
        <div className="text-suave text-[13px]">{sub}</div>
        {parcial && <div className="mt-1.5"><Barra valor={progresso} cor="yellow" /></div>}
      </div>
      {onMenu && <button type="button" onClick={onMenu} aria-label="opções da meta" className="text-suave px-2 py-1 text-lg leading-none">⋯</button>}
    </div>
  )
}

function Preparativos({ d, dia }: { d: DadosPlano; dia: string }) {
  const ok = d.planos[dia]?.preparo ?? []
  return (
    <>
      <Secao>Preparativos · {PREPARO.filter((x) => ok.includes(x)).length} de {PREPARO.length}</Secao>
      <Card>
        {PREPARO.map((x) => (
          <label key={x} className="flex gap-3 items-start py-2 text-sm cursor-pointer">
            <input type="checkbox" checked={ok.includes(x)} onChange={(e) => void marcarPreparo(dia, x, e.target.checked)} className="w-5 h-5 shrink-0 accent-verde" />
            <span className={ok.includes(x) ? 'text-suave line-through' : ''}>{x}</span>
          </label>
        ))}
      </Card>
    </>
  )
}

// ---------- o que foi feito ----------

function Leituras({ d, dia }: { d: DadosPlano; dia: string }) {
  const nav = useNavigate()
  const p = d.producao[dia] ?? SEM_PRODUCAO
  const pendentes = [...new Set(p.leituras.map((l) => l.topico))].filter((t) => !p.topicos.includes(t) && d.lidos.andamento[t]?.desde === dia)
  if (!p.topicos.length && !pendentes.length) return null
  const linha = (t: string, feito: boolean) => (
    <button key={t} type="button" onClick={() => nav(`/t/${t}`)} className="w-full text-left flex gap-2 items-start py-2 border-t border-linha first:border-t-0">
      <span className="flex-1 min-w-0 text-sm"><span className="text-suave">{t}</span> {acharTopico(d.ind, t)?.nome}</span>
      {feito ? <Pill cor="green">✓ concluído</Pill> : <Pill cor="yellow">{d.lidos.andamento[t].feitas}/{Math.min(10, d.itensDoTopico(t))} questões</Pill>}
    </button>
  )
  return (
    <Card>
      <div className="text-suave text-[12px] font-semibold mb-1">📖 Tópicos lidos</div>
      {p.topicos.map((t) => linha(t, true))}
      {pendentes.map((t) => linha(t, false))}
      {pendentes.length > 0 && <div className="text-suave text-[12px] pt-1">O tópico conta quando está marcado como lido e tem 10 questões feitas.</div>}
    </Card>
  )
}

function Simulado({ s }: { s: DadosPlano['producao'][string]['simulados'][number] }) {
  const nav = useNavigate()
  return (
    <Card onClick={() => nav(`/simulado/${s.id}`)} className="flex items-center gap-3">
      <span className="text-2xl">📝</span>
      <div className="flex-1 min-w-0">
        <b>{s.titulo}</b>
        <div className="text-suave text-[13px]">{s.itens.length} {itensOuQuestoes}{ehCompleto(s) ? ' · completo' : ''} · {tempoCurto(s.gastoMs)}</div>
      </div>
      {s.resumo && <Pill cor={s.resumo.passou ? 'green' : 'red'}>{s.resumo.nota.toLocaleString('pt-BR')} de {s.resumo.itens}</Pill>}
      <span className="text-suave">›</span>
    </Card>
  )
}

function PorMateria({ d, respostas }: { d: DadosPlano; respostas: RegistroResposta[] }) {
  const [aberta, setAberta] = useState<string | null>(null)
  if (!respostas.length) return null
  const contar = (rs: RegistroResposta[]) => ({ certas: rs.filter((r) => r.correta === 1).length, erradas: rs.filter((r) => r.correta === 0).length })
  const placar = (rs: RegistroResposta[]) => {
    const c = contar(rs)
    return <span className="text-[13px] whitespace-nowrap"><b>{rs.length}</b> <span className="text-verde">✓{c.certas}</span> <span className="text-[#ff8a8d]">✗{c.erradas}</span></span>
  }
  const materias = Object.entries(agruparPor(respostas, (r) => r.materia)).sort((a, b) => b[1].length - a[1].length)
  return (
    <Card>
      <div className="text-suave text-[12px] font-semibold mb-1">✅ Questões por matéria</div>
      {materias.map(([m, rs]) => (
        <div key={m} className="border-t border-linha first:border-t-0">
          <button type="button" aria-expanded={aberta === m} onClick={() => setAberta(aberta === m ? null : m)} className="w-full text-left flex items-center gap-2 py-2.5">
            <span className="flex-1 min-w-0 font-semibold text-sm">{nomeMateria(d.ind, m)}</span>{placar(rs)}
            <span className={`text-suave transition-transform ${aberta === m ? 'rotate-90' : ''}`}>›</span>
          </button>
          {aberta === m && (
            <div className="pb-2 pl-3">
              {Object.entries(agruparPor(rs, (r) => r.topico)).sort((a, b) => b[1].length - a[1].length).map(([t, ts]) => (
                <div key={t} className="flex gap-2 py-1.5 text-[13px]"><span className="flex-1 min-w-0"><span className="text-suave">{t}</span> {acharTopico(d.ind, t)?.nome}</span>{placar(ts)}</div>
              ))}
            </div>
          )}
        </div>
      ))}
    </Card>
  )
}

function LinhaTempo({ d, blocos }: { d: DadosPlano; blocos: Bloco[] }) {
  if (!blocos.length) return null
  const cor = { questoes: 'bg-amarelo', leitura: 'bg-azul', simulado: 'bg-destaque', redacao: 'bg-laranja' }
  return (
    <>
      <Secao>Linha do tempo</Secao>
      <Card>
        {blocos.map((b, i) => (
          <div key={i} className="flex gap-3">
            <div className="w-11 shrink-0 text-right text-suave text-[12px] pt-0.5">{hora(b.inicio)}</div>
            <div className="flex flex-col items-center"><i className={`w-2.5 h-2.5 rounded-full mt-1.5 ${cor[b.tipo]}`} />{i < blocos.length - 1 && <i className="w-px flex-1 bg-linha" />}</div>
            <div className="flex-1 min-w-0 pb-3 text-sm">
              {b.tipo === 'questoes' && <><b>{b.materia ? nomeMateria(d.ind, b.materia) : b.modo === 'trilha' ? 'Trilha de revisão' : b.modo === 'revisao' ? 'Caderno de erros' : 'Relâmpago'}</b><div className="text-suave text-[13px]">{plural(b.certas! + b.erradas! + b.brancos!, 'questão', 'questões')} · <span className="text-verde">{plural(b.certas!, 'acerto', 'acertos')}</span> · <span className="text-[#ff8a8d]">{plural(b.erradas!, 'erro', 'erros')}</span> · até {hora(b.fim!)}</div><div className="text-suave text-[12px]">{b.topicos!.slice(0, 6).join(', ')}{b.topicos!.length > 6 ? ` e mais ${b.topicos!.length - 6}` : ''}</div></>}
              {b.tipo === 'leitura' && <><b>Marcou como lido</b><div className="text-suave text-[13px]">{b.aba} · {b.topicos![0]} {acharTopico(d.ind, b.topicos![0])?.nome}</div></>}
              {b.tipo === 'simulado' && <><b>Entregou {b.simulado!.titulo}</b><div className="text-suave text-[13px]">{tempoCurto(b.simulado!.gastoMs)} de prova</div></>}
              {b.tipo === 'redacao' && <><b>Redação</b><div className="text-suave text-[13px]">{b.redacao!.tema} · nota {b.redacao!.npd!.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} de {concurso.redacao.max}</div></>}
            </div>
          </div>
        ))}
      </Card>
    </>
  )
}

// ---------- diário ----------

function Diario({ dia, nota }: { dia: string; nota: string }) {
  const [texto, setTexto] = useState(nota)
  const [estado, setEstado] = useState<'' | 'digitando' | 'salvo'>('')
  const pendente = useRef<string | null>(null)
  const guardar = () => {
    if (pendente.current === null) return
    const t = pendente.current
    pendente.current = null
    void salvarNota(dia, t).then(() => setEstado('salvo'))
  }
  // texto que chegou de outro aparelho entra se não houver nada digitado aqui
  useEffect(() => { if (pendente.current === null) setTexto(nota) }, [nota])
  useEffect(() => {
    if (estado !== 'digitando') return
    const t = setTimeout(guardar, 700)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [texto])
  // trocar de dia, sair da tela ou minimizar o app não perde o que foi digitado
  useEffect(() => {
    const oculto = () => { if (document.visibilityState === 'hidden') guardar() }
    document.addEventListener('visibilitychange', oculto)
    return () => { document.removeEventListener('visibilitychange', oculto); guardar() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <Card>
      <textarea
        value={texto} maxLength={5000} aria-label="diário do dia" onBlur={guardar}
        onChange={(e) => { setTexto(e.target.value); pendente.current = e.target.value; setEstado('digitando') }}
        rows={Math.min(14, Math.max(4, texto.split('\n').length + 1))}
        placeholder={dia === diaLocal() ? 'Como foi o estudo hoje? O que ficou difícil, o que revisar amanhã…' : 'Anote algo sobre este dia…'}
        className="w-full bg-transparent resize-none outline-none text-[16px] leading-relaxed placeholder:text-cinza"
      />
      <div className="text-suave text-[11px] text-right h-4">{estado === 'digitando' ? 'salvando…' : estado === 'salvo' ? '✓ salvo' : ''}</div>
    </Card>
  )
}
