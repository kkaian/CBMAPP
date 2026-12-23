import { useState } from 'react'
import { Card } from './ui'
import { Rico } from './Rico'

// A questão manda voltar ao texto? As de gramática citam o trecho no enunciado e não dependem dele inteiro.
const PEDE_TEXTO = /\btextos?\b|par[áa]grafo|cr[ôo]nica|narrador|\bautora?\b|t[íi]tulo/i

// Texto-base de um bloco de questões. Abre sozinho na primeira questão do bloco e nas que pedem leitura; nas outras fica recolhido.
export function TextoBase({ texto, enunciado, primeira }: { texto: string; enunciado: string; primeira: boolean }) {
  const [aberto, setAberto] = useState(primeira || PEDE_TEXTO.test(enunciado))
  const titulo = texto.match(/^\*\*(.+?)\*\*/)?.[1] ?? 'Texto-base'
  return (
    <Card className="text-[14px] text-suave">
      <button type="button" aria-expanded={aberto} onClick={() => setAberto(!aberto)} className="w-full flex justify-between items-center gap-3 text-left">
        <span>📄 <b className="text-texto">{aberto ? 'Texto-base' : titulo}</b></span>
        <span className="text-azul text-[13px] shrink-0">{aberto ? 'recolher' : 'abrir texto'}</span>
      </button>
      {aberto && <div className="mt-2"><Rico texto={texto} /></div>}
    </Card>
  )
}
