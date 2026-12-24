import { concurso } from '../../lib/concurso'
import type { ItemMissao } from '../Missoes'
import type { Producao, TopicosLidos } from '../../lib/plano'
import type { IndiceConteudo, MetaPlano, RegistroPlano } from '../../lib/types'

export type Visao = 'dia' | 'semana' | 'mes' | 'geral'

// Dias especiais: as provas (dos dois concursos, para quem estuda para os dois) e a véspera de cada uma.
export interface Especial { tipo: 'prova' | 'vespera'; sigla: string }

export interface DadosPlano {
  ind: IndiceConteudo
  hoje: string
  prova: string
  primeiro: string // primeiro dia com estudo
  producao: Record<string, Producao>
  lidos: TopicosLidos
  planos: Record<string, RegistroPlano> // metas do concurso aberto, por dia
  notas: Record<string, string>
  especiais: Record<string, Especial>
  meta: number
  itensDoTopico: (t: string) => number
  missoes: ItemMissao[] // as de agora, iguais às da tela Início
  sugestoes: Omit<MetaPlano, 'id'>[] // para o dia de hoje
  metasDia: Record<string, MetaPlano[]>
  irPara: (v: Visao, dia: string) => void
}

export const plural = (n: number, um: string, varios: string) => `${n.toLocaleString('pt-BR')} ${n === 1 ? um : varios}`
export const nomeMes = (mes: string, curto = false) => {
  const [a, m] = mes.split('-').map(Number)
  const s = new Date(a, m - 1, 1).toLocaleDateString('pt-BR', curto ? { month: 'long' } : { month: 'long', year: 'numeric' })
  return s[0].toUpperCase() + s.slice(1)
}
export const diaSemana = (dia: string, formato: 'short' | 'long' = 'short') => {
  const [a, m, d] = dia.split('-').map(Number)
  return new Date(a, m - 1, d).toLocaleDateString('pt-BR', { weekday: formato }).replace('.', '')
}
export const ddmm = (dia: string) => `${dia.slice(8)}/${dia.slice(5, 7)}`

// 85 min → "1h25"; menos de um minuto conta como 1
export const tempoCurto = (ms: number) => {
  const min = ms > 0 ? Math.max(1, Math.round(ms / 60_000)) : 0
  return min < 60 ? `${min} min` : `${Math.floor(min / 60)}h${min % 60 ? String(min % 60).padStart(2, '0') : ''}`
}

export const SELO = { prova: { icone: '🎯', texto: 'Prova' }, vespera: { icone: '🌙', texto: 'Descanso' } }

// Verde mais forte quanto mais perto da meta de questões; só leitura também acende.
export function fundoProducao(p: Producao | undefined, meta: number): string | undefined {
  if (!p || (!p.respostas.length && !p.topicos.length)) return undefined
  const f = Math.max(p.respostas.length / meta, p.topicos.length ? 0.5 : 0)
  return `rgba(63,185,112,${f >= 1 ? 0.62 : f >= 0.5 ? 0.36 : 0.18})`
}

export function Totais({ itens }: { itens: { valor: string; rotulo: string; cor?: string }[] }) {
  return (
    <div className="grid gap-2 mb-3" style={{ gridTemplateColumns: `repeat(${itens.length}, minmax(0, 1fr))` }}>
      {itens.map((x) => (
        <div key={x.rotulo} className="bg-card rounded-xl px-1 py-2.5 text-center">
          <div className={`text-lg font-bold leading-tight ${x.cor ?? ''}`}>{x.valor}</div>
          <div className="text-suave text-[11px] leading-tight">{x.rotulo}</div>
        </div>
      ))}
    </div>
  )
}

export const nomeMateria = (ind: IndiceConteudo, cod: string) => ind.edital.materias.find((m) => m.codigo === cod)?.nome ?? cod
export const itensOuQuestoes = concurso.multipla ? 'questões' : 'itens'
