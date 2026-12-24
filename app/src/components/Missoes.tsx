import { useEffect, useState } from 'react'
import { Card, Pill } from './ui'
import { diaLocal, inicioSemana } from '../lib/datas'
import { migrarMissoesPessoais, salvarMissaoPessoal } from '../lib/plano'
import { usePlanos } from '../lib/useDados'
import type { MissaoPessoal } from '../lib/types'

// ---------- tipos de missão e cores ----------

export type Periodo = 'dia' | 'semana' | 'mes'

export const PERIODO: Record<Periodo, { rotulo: string; pill: string; faixa: string }> = {
  dia: { rotulo: 'Dia', pill: 'blue', faixa: 'bg-azul' },
  semana: { rotulo: 'Semana', pill: 'orange', faixa: 'bg-laranja' },
  mes: { rotulo: 'Mês', pill: 'yellow', faixa: 'bg-amarelo' },
}

export interface ItemMissao {
  chave: string
  periodo: Periodo
  titulo: string
  sub: string
  feita: boolean
  onClick?: () => void
  pessoal?: boolean
  doPlano?: boolean // posta pela pessoa no plano de hoje
  planejavel?: { tipo: 'trilha' | 'simulado' | 'redacao'; dia: string | null } // dá para marcar o dia no plano; dia já marcado
  obrigatoria?: boolean // não cumprir no prazo tira XP; as outras são sugestão
  onRemover?: () => void
  onMarcar?: () => void
}

const rotuloDia = (dia: string) => {
  const [a, m, d] = dia.split('-').map(Number)
  return new Date(a, m - 1, d).toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' })
}

// Botão que abre o calendário do aparelho.
export function EscolherDia({ rotulo, min, max, onEscolher }: { rotulo: string; min: string; max: string; onEscolher: (dia: string) => void }) {
  return (
    <label className="relative inline-block px-3 py-1.5 rounded-lg bg-card2 text-sm whitespace-nowrap">{rotulo}
      <input type="date" aria-label={rotulo} min={min} max={max} onChange={(e) => { const v = e.target.value; if (v >= min && v <= max) onEscolher(v) }}
        onClick={(e) => { try { e.currentTarget.showPicker() } catch { /* navegador sem showPicker */ } }} className="absolute inset-0 opacity-0 w-full" />
    </label>
  )
}

export function LinhaMissao({ m, planejar }: { m: ItemMissao; planejar?: { min: string; max: string; onEscolher: (dia: string) => void } }) {
  const p = PERIODO[m.periodo]
  const clicavel = m.onClick || m.onMarcar
  return (
    <div className="flex gap-3 items-center py-3 border-t border-linha first:border-t-0 first:pt-1 last:pb-1">
      <div className={`w-1 self-stretch rounded-full ${p.faixa} ${m.feita ? 'opacity-40' : ''}`} />
      <button
        type="button"
        aria-label={m.feita ? 'feita' : 'marcar como feita'}
        onClick={m.onMarcar}
        disabled={!m.onMarcar}
        className={`w-[22px] h-[22px] rounded-full border-2 shrink-0 flex items-center justify-center text-[12px] text-white ${m.feita ? 'bg-verde border-verde' : 'border-cinza'} ${m.onMarcar ? '' : 'cursor-default'}`}
      >
        {m.feita ? '✓' : ''}
      </button>
      <div onClick={m.onClick ?? m.onMarcar} className={`flex-1 min-w-0 ${clicavel ? 'cursor-pointer' : ''}`}>
        <div className="flex items-center gap-1.5 mb-0.5">
          <Pill cor={p.pill}>{p.rotulo}</Pill>
          {m.pessoal
            ? <span className="text-suave text-[11px]">✎ sua</span>
            : m.doPlano
            ? <span className="text-[#8ab4ff] text-[11px] font-semibold">🗓️ do seu plano</span>
            : m.obrigatoria
              ? <span className="text-destaque/90 text-[11px] font-semibold">obrigatória</span>
              : <span className="text-suave text-[11px]">sugestão</span>}
        </div>
        <div className={`font-semibold leading-snug ${m.feita ? 'text-suave line-through decoration-1' : ''}`}>{m.titulo}</div>
        {m.sub && <div className="text-suave text-[13px]">{m.sub}</div>}
        {m.planejavel?.dia && !m.feita && <div className="text-[#8ab4ff] text-[13px]">🗓️ no plano: {rotuloDia(m.planejavel.dia)}</div>}
        {planejar && m.planejavel && !m.feita && <div className="mt-1.5" onClick={(e) => e.stopPropagation()}><EscolherDia rotulo={m.planejavel.dia ? 'Mudar o dia' : 'Marcar o dia'} {...planejar} /></div>}
      </div>
      {m.onRemover
        ? <button type="button" onClick={m.onRemover} aria-label="remover missão" className="text-suave px-1 text-lg leading-none">×</button>
        : m.onClick && <span className="text-suave">›</span>}
    </div>
  )
}

// ---------- missões pessoais (lembretes do próprio usuário) ----------

function chavePeriodo(periodo: Periodo, dia: string) {
  return periodo === 'dia' ? dia : periodo === 'semana' ? inicioSemana(dia) : dia.slice(0, 7)
}

// Missões pessoais vistas de um dia: sem data, as de agora; o Plano passa outros dias, semanas e meses.
export function useMissoesPessoais(dia = diaLocal()): { itens: ItemMissao[]; adicionar: (texto: string, periodo: Periodo) => void } {
  useEffect(() => { void migrarMissoesPessoais() }, [])
  const planos = usePlanos() ?? []
  const lista = planos.flatMap((p) => (p.missao && !p.missao.excluida ? [p.missao] : [])).sort((a, b) => a.criadaEm.localeCompare(b.criadaEm))
  const atual = (x: MissaoPessoal) => chavePeriodo(x.periodo, dia) === chavePeriodo(x.periodo, diaLocal())
  const itens = lista.filter((x) => chavePeriodo(x.periodo, dia) >= chavePeriodo(x.periodo, diaLocal(new Date(x.criadaEm)))).map((x): ItemMissao => {
    const chave = chavePeriodo(x.periodo, dia)
    const feita = x.concluidas.includes(chave)
    return {
      chave: x.id,
      periodo: x.periodo,
      titulo: x.texto,
      sub: feita ? 'feita' : !atual(x) ? 'não marcada' : x.periodo === 'dia' ? 'toque para marcar hoje' : x.periodo === 'semana' ? 'toque para marcar nesta semana' : 'toque para marcar neste mês',
      feita,
      pessoal: true,
      onMarcar: () => void salvarMissaoPessoal({ ...x, concluidas: feita ? x.concluidas.filter((c) => c !== chave) : [...x.concluidas, chave].slice(-120) }),
      onRemover: () => { if (confirm(`Remover a missão "${x.texto}"?`)) void salvarMissaoPessoal({ ...x, excluida: true }) },
    }
  })
  const adicionar = (texto: string, periodo: Periodo) =>
    void salvarMissaoPessoal({ id: crypto.randomUUID(), texto, periodo, criadaEm: new Date().toISOString(), concluidas: [] })
  return { itens, adicionar }
}

export function NovaMissao({ onAdicionar }: { onAdicionar: (texto: string, periodo: Periodo) => void }) {
  const [aberto, setAberto] = useState(false)
  const [texto, setTexto] = useState('')
  const [periodo, setPeriodo] = useState<Periodo>('dia')
  if (!aberto) {
    return <button type="button" onClick={() => setAberto(true)} className="w-full text-left text-azul text-sm pt-3 mt-1 border-t border-linha">＋ Adicionar missão própria</button>
  }
  const ok = texto.trim().length > 0
  return (
    <div className="pt-3 mt-1 border-t border-linha space-y-2">
      <input
        autoFocus
        value={texto}
        maxLength={80}
        onChange={(e) => setTexto(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' && ok) { onAdicionar(texto.trim(), periodo); setTexto(''); setAberto(false) } }}
        placeholder="Ex.: revisar o Estatuto, ler 1 redação-modelo…"
        className="w-full bg-card2 border border-linha rounded-lg px-3 py-2 text-sm"
      />
      <div className="flex gap-1.5 items-center">
        {(Object.keys(PERIODO) as Periodo[]).map((p) => (
          <button key={p} type="button" onClick={() => setPeriodo(p)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border ${periodo === p ? 'border-texto' : 'border-linha opacity-60'}`}>
            <Pill cor={PERIODO[p].pill}>{PERIODO[p].rotulo}</Pill>
          </button>
        ))}
        <div className="flex-1" />
        <button type="button" onClick={() => { setAberto(false); setTexto('') }} className="text-suave text-sm px-2">Cancelar</button>
        <button type="button" disabled={!ok} onClick={() => { onAdicionar(texto.trim(), periodo); setTexto(''); setAberto(false) }}
          className="bg-destaque text-white rounded-lg px-3 py-1.5 text-sm font-bold disabled:opacity-40">Adicionar</button>
      </div>
    </div>
  )
}

// ---------- barra de XP da tela inicial ----------

export function CartaoXp({ patenteNome, xp, base, proximaXp, proximaNome, multiplicador, ganhoHoje, medalhas }: {
  patenteNome: string; xp: number; base: number; proximaXp: number; proximaNome: string
  multiplicador: number; ganhoHoje: number; medalhas: string
}) {
  const frac = Math.max(0, Math.min(1, (xp - base) / (proximaXp - base)))
  const fmt = (n: number) => n.toLocaleString('pt-BR')
  const maximo = multiplicador >= 1
  return (
    <Card className="mt-3.5">
      <div className="flex justify-between items-baseline">
        <div>
          <div className="text-suave text-[11px] uppercase tracking-wide">Patente</div>
          <div className="text-lg font-bold leading-tight">🎖️ {patenteNome} {medalhas && <span className="text-base">{medalhas}</span>}</div>
        </div>
        <div className="text-right">
          <div className="font-bold">{fmt(xp)} XP</div>
          <div className={`text-[12px] ${ganhoHoje > 0 ? 'text-verde' : ganhoHoje < 0 ? 'text-destaque' : 'text-suave'}`}>
            {ganhoHoje > 0 ? '+' : ''}{fmt(ganhoHoje)} hoje
          </div>
        </div>
      </div>
      <div className="relative h-3.5 bg-card2 rounded-full overflow-hidden mt-2.5">
        <div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-amarelo to-laranja transition-all duration-700" style={{ width: `${frac * 100}%` }} />
        <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white/90 drop-shadow">{Math.floor(frac * 100)}%</div>
      </div>
      <div className="flex justify-between items-center mt-1.5 text-[12px]">
        <span className="text-suave">faltam <b className="text-texto">{fmt(Math.max(0, proximaXp - xp))}</b> para {proximaNome}</span>
        <Pill cor={maximo ? 'green' : 'orange'}>🔥 ×{multiplicador.toLocaleString('pt-BR', { minimumFractionDigits: 1 })}{maximo ? ' máx.' : ''}</Pill>
      </div>
      <div className="flex items-center gap-2 mt-2">
        <div className="flex gap-1">
          {Array.from({ length: 7 }, (_, k) => (
            <div key={k} className={`w-5 h-1.5 rounded-full ${k < Math.round((multiplicador - 0.4) / 0.1) + 1 ? 'bg-laranja' : 'bg-card2'}`} />
          ))}
        </div>
        <span className="text-suave text-[11px]">{maximo ? 'sequência no máximo: mantenha!' : 'cada dia seguido rende mais XP'}</span>
      </div>
    </Card>
  )
}
