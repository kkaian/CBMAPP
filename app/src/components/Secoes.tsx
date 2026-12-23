import { useMemo, useState } from 'react'
import { Rico } from './Rico'

// Teoria dividida pelos títulos "###": cada parte abre e fecha ao toque. A primeira já vem aberta.
// "### ▸ Nome" (tópicos com mais de uma fonte) é só um título que separa as partes.
export function Secoes({ texto }: { texto: string }) {
  const partes = useMemo(() => texto.split(/^(?=### )/m).map((p) => {
    const m = p.match(/^### (.+)\n?/)
    return m ? { titulo: m[1].trim(), corpo: p.slice(m[0].length).trim() } : { titulo: null, corpo: p.trim() }
  }).filter((p) => p.titulo || p.corpo), [texto])
  const retrateis = partes.flatMap((p, i) => (p.titulo && !p.titulo.startsWith('▸') ? [i] : []))
  const [abertas, setAbertas] = useState<Set<number>>(() => new Set(retrateis.slice(0, 1)))
  const todas = retrateis.every((i) => abertas.has(i))
  const alternar = (i: number) => setAbertas((a) => { const n = new Set(a); if (!n.delete(i)) n.add(i); return n })
  if (retrateis.length < 2) return <Rico texto={texto} />

  return (
    <>
      <div className="flex justify-between items-center text-[13px]">
        <span className="text-suave">{retrateis.length} partes · toque para abrir</span>
        <button type="button" className="text-azul font-semibold py-1" onClick={() => setAbertas(new Set(todas ? [] : retrateis))}>{todas ? 'Recolher tudo' : 'Expandir tudo'}</button>
      </div>
      {partes.map((p, i) => {
        if (!retrateis.includes(i)) return (
          <div key={i} className="mt-3">
            {p.titulo && <div className="font-bold text-amarelo"><Rico emLinha texto={p.titulo.replace(/^▸\s*/, '')} /></div>}
            {p.corpo && <Rico texto={p.corpo} />}
          </div>
        )
        const aberta = abertas.has(i)
        return (
          <section key={i} className="border-t border-linha first-of-type:mt-1">
            <button type="button" aria-expanded={aberta} onClick={() => alternar(i)}
              className="sticky top-0 z-10 bg-card w-full flex justify-between items-center gap-3 text-left font-bold py-3">
              <Rico emLinha texto={p.titulo!} />
              <span className={`shrink-0 text-suave transition-transform ${aberta ? 'rotate-90' : ''}`} aria-hidden>›</span>
            </button>
            {aberta && <Rico texto={p.corpo} className="pb-3" />}
          </section>
        )
      })}
    </>
  )
}
