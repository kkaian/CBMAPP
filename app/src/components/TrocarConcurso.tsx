import { useState } from 'react'
import { useAuth } from '../auth'
import { CONCURSOS, abrirConcurso, concurso, lerPrincipal, type ConcursoId } from '../lib/concurso'
import { Card, Pill } from './ui'

// Mais › Concurso: abre o outro concurso e escolhe qual abre sempre (o principal).
export default function TrocarConcurso() {
  const { definirPrincipal } = useAuth()
  const [principal, setPrincipal] = useState<ConcursoId>(lerPrincipal())

  function escolher(id: ConcursoId) {
    setPrincipal(id)
    void definirPrincipal(id)
  }

  return (
    <Card>
      <div className="font-semibold">🎯 Concurso</div>
      <div className="text-suave text-[13px] mb-2">Cada um tem edital, questões, desempenho e XP próprios. O principal abre sempre que você entra.</div>
      {Object.values(CONCURSOS).map((c) => {
        const aberto = c.id === concurso.id
        return (
          <div key={c.id} className={`rounded-xl border p-3 mt-2 ${aberto ? 'border-azul bg-[#1b2740]' : 'border-linha bg-card2'}`}>
            <div className="flex justify-between items-center gap-2">
              <b>{c.sigla}</b>
              <div className="flex gap-1 shrink-0">
                {principal === c.id && <Pill cor="yellow">★ principal</Pill>}
                {aberto && <Pill cor="blue">aberto</Pill>}
              </div>
            </div>
            <div className="text-suave text-[13px]">{c.cargo} · {c.nome} · {c.banca}</div>
            {(!aberto || principal !== c.id) && (
              <div className="flex gap-2 mt-2.5">
                {!aberto && <button type="button" onClick={() => abrirConcurso(c.id)} className="flex-1 py-2.5 rounded-xl bg-destaque text-white font-bold text-sm">Abrir {c.sigla}</button>}
                {principal !== c.id && <button type="button" onClick={() => escolher(c.id)} className="flex-1 py-2.5 rounded-xl border border-linha bg-card text-[13px]">Deixar como principal</button>}
              </div>
            )}
          </div>
        )
      })}
    </Card>
  )
}
