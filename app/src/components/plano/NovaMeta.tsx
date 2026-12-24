import { useState } from 'react'
import { carregarMateria, useAsync } from '../../lib/conteudo'
import { concurso } from '../../lib/concurso'
import { adicionarMeta, diasDaRepeticao, type Repeticao } from '../../lib/plano'
import type { TipoMeta } from '../../lib/types'
import { itensOuQuestoes, plural, type DadosPlano } from './comum'

const TIPOS: { id: TipoMeta; rotulo: string }[] = [
  { id: 'topico', rotulo: '📖 Ler tópico' },
  { id: 'questoes', rotulo: '✅ Questões' },
  { id: 'trilha', rotulo: '🧭 Trilha' },
  { id: 'simulado', rotulo: '📝 Simulado' },
  { id: 'redacao', rotulo: '✍️ Redação' },
  { id: 'livre', rotulo: '✎ Outra' },
]
const campo = 'w-full bg-card2 border border-linha rounded-lg px-3 py-2.5 text-[16px]' // 16px: o iPhone não dá zoom ao tocar

function Opcao({ ativa, onClick, children }: { ativa: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" aria-pressed={ativa} onClick={onClick} className={`px-3 py-1.5 rounded-full text-[13px] font-semibold border ${ativa ? 'border-destaque bg-destaque/15 text-texto' : 'border-linha text-suave'}`}>{children}</button>
}

export default function NovaMeta({ d, dia, fechar }: { d: DadosPlano; dia: string; fechar: () => void }) {
  const [tipo, setTipo] = useState<TipoMeta>('topico')
  const [materia, setMateria] = useState('')
  const [topico, setTopico] = useState('')
  const [n, setN] = useState('20')
  const [completo, setCompleto] = useState(true)
  const [texto, setTexto] = useState('')
  const [tema, setTema] = useState('')
  const { dados: red } = useAsync(() => carregarMateria(concurso.redacao.materia), [])
  const temaEscolhido = red?.temas?.find((t) => String(t.id) === tema)
  const [repete, setRepete] = useState<Repeticao>('nao')
  const [aviso, setAviso] = useState('')

  const mat = d.ind.edital.materias.find((m) => m.codigo === materia)
  const total = Math.floor(Number(n))
  const ok = tipo === 'topico' ? !!topico : tipo === 'questoes' ? total >= 1 && total <= 500 : tipo === 'livre' ? !!texto.trim() : true
  const unica = tipo === 'topico' || (tipo === 'redacao' && !!temaEscolhido) // repetir não faz sentido
  const dias = diasDaRepeticao(dia, unica ? 'nao' : repete, d.prova)

  async function adicionar() {
    if (!ok) return
    await adicionarMeta(dias, {
      tipo,
      ...(tipo === 'topico' ? { topico } : {}),
      ...(tipo === 'questoes' ? { n: total, ...(topico ? { topico } : materia ? { materia } : {}) } : {}),
      ...(tipo === 'simulado' ? { completo } : {}),
      ...(tipo === 'redacao' && temaEscolhido ? { tema: temaEscolhido.id, texto: temaEscolhido.titulo } : {}),
      ...(tipo === 'livre' ? { texto: texto.trim() } : {}),
    })
    setAviso(dias.length > 1 ? `Adicionada em ${dias.length} dias.` : 'Adicionada.')
    setTopico('')
    setTexto('')
    setTema('')
  }

  return (
    <div className="pt-3 mt-1 border-t border-linha space-y-3">
      <div className="flex flex-wrap gap-1.5">{TIPOS.map((t) => <Opcao key={t.id} ativa={tipo === t.id} onClick={() => { setTipo(t.id); setAviso('') }}>{t.rotulo}</Opcao>)}</div>

      {tipo === 'questoes' && (
        <div className="flex flex-wrap gap-1.5 items-center">
          {['10', '20', '30', '50'].map((x) => <Opcao key={x} ativa={n === x} onClick={() => setN(x)}>{x}</Opcao>)}
          <input aria-label="quantidade" inputMode="numeric" value={n} onChange={(e) => setN(e.target.value.replace(/\D/g, '').slice(0, 3))} className="w-16 bg-card2 border border-linha rounded-lg px-2 py-1.5 text-center text-[16px]" />
          <span className="text-suave text-sm">{itensOuQuestoes}</span>
        </div>
      )}
      {(tipo === 'topico' || tipo === 'questoes') && (
        <>
          <select aria-label="matéria" value={materia} onChange={(e) => { setMateria(e.target.value); setTopico('') }} className={campo}>
            <option value="">{tipo === 'topico' ? 'Escolha a matéria' : 'De qualquer matéria'}</option>
            {d.ind.edital.materias.map((m) => <option key={m.codigo} value={m.codigo}>{m.nome}</option>)}
          </select>
          {mat && (
            <select aria-label="tópico" value={topico} onChange={(e) => setTopico(e.target.value)} className={campo}>
              <option value="">{tipo === 'topico' ? 'Escolha o tópico' : 'De qualquer tópico'}</option>
              {mat.topicos.map((t) => <option key={t.codigo} value={t.codigo}>{d.lidos.dias[t.codigo]?.length ? '✓ ' : ''}{t.codigo} · {t.nome}</option>)}
            </select>
          )}
        </>
      )}
      {tipo === 'trilha' && <div className="text-suave text-sm">6 tópicos que você não vê há mais tempo: lê os resumos e responde 30 questões. Vale para a missão da semana.</div>}
      {tipo === 'redacao' && (
        <select aria-label="tema" value={tema} onChange={(e) => setTema(e.target.value)} className={campo}>
          <option value="">Escolho o tema no dia</option>
          {red?.temas?.map((t) => <option key={t.id} value={t.id}>{t.titulo}</option>)}
        </select>
      )}
      {tipo === 'simulado' && (
        <div className="flex gap-1.5">
          <Opcao ativa={completo} onClick={() => setCompleto(true)}>Completo · {concurso.itensProva}</Opcao>
          <Opcao ativa={!completo} onClick={() => setCompleto(false)}>Qualquer tamanho</Opcao>
        </div>
      )}
      {tipo === 'livre' && <input value={texto} maxLength={100} onChange={(e) => setTexto(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') void adicionar() }} placeholder="Ex.: treino do TAF, videoaula de Óptica…" className={campo} />}

      {!unica && (
        <select aria-label="repetir" value={repete} onChange={(e) => setRepete(e.target.value as Repeticao)} className={campo}>
          <option value="nao">Só neste dia</option>
          <option value="semana">Todo dia até domingo</option>
          <option value="diaria">Todo dia até a prova</option>
          <option value="semanal">Uma vez por semana até a prova</option>
        </select>
      )}
      <div className="flex gap-2 items-center">
        <span className="flex-1 text-verde text-sm" role="status">{aviso}</span>
        <button type="button" onClick={fechar} className="text-suave text-sm px-2 py-2">Fechar</button>
        <button type="button" disabled={!ok} onClick={() => void adicionar()} className="bg-destaque text-white rounded-lg px-4 py-2 text-sm font-bold disabled:opacity-40">
          Adicionar{dias.length > 1 ? ` em ${plural(dias.length, 'dia', 'dias')}` : ''}
        </button>
      </div>
    </div>
  )
}
