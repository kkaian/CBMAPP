import { concurso } from '../lib/concurso'
import type { Letra, Questao, Resposta } from '../lib/types'
import { Rico } from './Rico'

export const LETRAS: Letra[] = ['a', 'b', 'c', 'd', 'e']

export function rotuloResposta(r: Resposta): string {
  return r === 'B' ? 'branco' : r === 'C' ? 'CERTO' : r === 'E' ? 'ERRADO' : r.toUpperCase()
}

// Alternativas da múltipla escolha. Com "gabarito", mostra a certa e a errada marcada.
// Com "bloqueio", elas ficam legíveis e com cadeado; tocar numa delas só chama a função.
export function Alternativas({ q, marcada, onMarcar, bloqueio, gabarito = false }: {
  q: Questao; marcada: Resposta | null; onMarcar?: (l: Letra) => void; bloqueio?: () => void; gabarito?: boolean
}) {
  if (!q.alternativas) return null
  return (
    <div className="space-y-2">
      {LETRAS.map((l) => {
        const cor = gabarito
          ? l === q.gabarito ? 'border-verde bg-[#173324]' : l === marcada ? 'border-destaque bg-[#3a1d20]' : 'border-linha bg-card'
          : l === marcada ? 'border-azul bg-[#1b2740]' : 'border-linha bg-card'
        return (
          <button key={l} type="button" disabled={!onMarcar} aria-disabled={!!bloqueio} onClick={() => (bloqueio ? bloqueio() : onMarcar?.(l))} aria-pressed={l === marcada}
            className={`w-full flex gap-3 items-start text-left p-3 rounded-xl border-2 ${cor}`}>
            <b className="shrink-0">{l.toUpperCase()}</b>
            <Rico texto={q.alternativas![l]} className="text-[15px] min-w-0 [&_p]:!my-0" />
            {bloqueio && <span className="ml-auto shrink-0 text-[12px] opacity-60" aria-hidden>🔒</span>}
          </button>
        )
      })}
    </div>
  )
}

// Aviso das telas de questões enquanto o banco do concurso está vazio
export const TEXTO_SEM_BANCO = `As questões do ${concurso.sigla} ainda estão em produção. Por enquanto dá para estudar os resumos e a teoria já disponíveis.`
