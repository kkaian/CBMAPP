import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Alternativas, LETRAS, rotuloResposta } from '../components/Alternativas'
import { Rico } from '../components/Rico'
import { TextoBase } from '../components/TextoBase'
import { Barra, Botao, Card, Carregando, Pill } from '../components/ui'
import { concurso } from '../lib/concurso'
import { carregarMateria, materiaDoTopico } from '../lib/conteudo'
import { gravarConfig, lerConfig } from '../lib/db'
import { db } from '../lib/db'
import { INTERVALOS, registrarResposta } from '../lib/estudo'
import { estaNoCaderno, xpDaRespostaNova } from '../lib/stats'
import { itensDaMateria, itensDaTrilha, itensDeDuvidas, itensDeRevisao, itensDoTopico, itensRelampago } from '../lib/selecao'
import type { Confianca, Grupo, ModoEstudo, Questao, RegistroResposta, RegistroRevisao, Letra, Resposta } from '../lib/types'

const CONFIANCAS: { id: Confianca; rotulo: string; tecla: string }[] = [
  { id: 'certeza', rotulo: '✅ Certeza', tecla: '1' },
  { id: 'duvida', rotulo: '🤔 Dúvida', tecla: '2' },
  { id: 'chute', rotulo: '🎲 Chute', tecla: '3' },
]

export default function Quiz() {
  const [params] = useSearchParams()
  const nav = useNavigate()
  const modo = params.get('modo') ?? 'topico'
  const n = Number(params.get('n') ?? 10)
  const [itens, setItens] = useState<Questao[] | null>(null)
  const [grupos, setGrupos] = useState<Record<string, Grupo>>({})
  const [i, setI] = useState(0)
  const [confianca, setConfianca] = useState<Confianca | null>(null)
  const [registro, setRegistro] = useState<RegistroResposta | null>(null)
  const [feitos, setFeitos] = useState<RegistroResposta[]>([])
  const [xpItem, setXpItem] = useState<ReturnType<typeof xpDaRespostaNova> | null>(null)
  const [xpSessao, setXpSessao] = useState(0)
  const [avisoCaderno, setAvisoCaderno] = useState<string | null>(null)
  const [pedeConfianca, setPedeConfianca] = useState(false) // tocou na resposta antes de dizer a segurança
  const inicio = useRef(Date.now())
  const [segundos, setSegundos] = useState(0)

  const modoEstudo: ModoEstudo = modo === 'revisao' ? 'revisao' : modo === 'relampago' ? 'relampago' : modo === 'trilha' ? 'trilha' : modo === 'duvidas' ? 'duvidas' : 'treino'

  useEffect(() => {
    let vivo = true
    const carregar =
      modo === 'revisao' ? itensDeRevisao(n)
      : modo === 'duvidas' ? itensDeDuvidas(n, { topico: params.get('t') ?? undefined, materia: params.get('m') ?? undefined })
      : modo === 'relampago' ? itensRelampago(n)
      : modo === 'materia' ? itensDaMateria(params.get('m') ?? '', n)
      : modo === 'trilha' ? itensDaTrilha((params.get('t') ?? '').split(',').filter(Boolean), 5)
      : itensDoTopico(params.get('t') ?? '', n)
    carregar.then(async (qs) => {
      const cods = [...new Set(qs.map((q) => materiaDoTopico(q.topico)))]
      const gs: Record<string, Grupo> = {}
      for (const c of cods) for (const g of (await carregarMateria(c)).grupos) gs[g.id] = g
      if (!vivo) return
      setGrupos(gs)
      setItens(qs)
      inicio.current = Date.now()
    })
    return () => { vivo = false }
  }, [modo, n, params])

  useEffect(() => {
    if (registro) return
    const t = setInterval(() => setSegundos(Math.floor((Date.now() - inicio.current) / 1000)), 1000)
    return () => clearInterval(t)
  }, [registro, i])

  const q = itens?.[i]

  const gravando = useRef(false)
  const responder = useCallback(async (r: Resposta) => {
    if (!q || registro || gravando.current) return
    if (r !== 'B' && !confianca) return
    gravando.current = true // evita gravar duas vezes com toque duplo
    try {
      const antes = await db.revisoes.get(q.id)
      const reg = await registrarResposta(q, r, confianca, Date.now() - inicio.current, modoEstudo)
      setAvisoCaderno(textoRevisita(reg, antes, await db.revisoes.get(q.id)))
      setRegistro(reg)
      setFeitos((f) => [...f, reg])
      const historico = await db.respostas.where('itemId').equals(q.id).toArray()
      const x = xpDaRespostaNova(reg, historico, await db.respostas.toArray())
      setXpItem(x)
      setXpSessao((s) => s + x.final)
    } finally {
      gravando.current = false
    }
  }, [q, registro, confianca, modoEstudo])

  const proximo = useCallback(() => {
    setRegistro(null)
    setXpItem(null)
    setAvisoCaderno(null)
    setConfianca(null)
    setPedeConfianca(false)
    setI((x) => x + 1)
    setSegundos(0)
    inicio.current = Date.now()
    window.scrollTo(0, 0)
  }, [])

  // atalhos no computador: 1/2/3 confiança, C/E/B resposta, Enter próximo
  useEffect(() => {
    function tecla(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      const k = e.key.toLowerCase()
      if (registro) { if (k === 'enter' || k === ' ') { e.preventDefault(); proximo() } return }
      const c = CONFIANCAS.find((x) => x.tecla === k)
      if (c) setConfianca(c.id)
      if (q?.alternativas) {
        if (LETRAS.includes(k as Letra)) void responder(k as Letra)
        if (k === '0') void responder('B')
        return
      }
      if (k === 'c') void responder('C')
      if (k === 'e') void responder('E')
      if (k === 'b') void responder('B')
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [registro, responder, proximo, q])

  async function reportar() {
    if (!q) return
    const motivo = window.prompt('O que está errado nesta questão? (gabarito, enunciado, comentário…)')
    if (!motivo) return
    const lista = await lerConfig<{ itemId: string; motivo: string; em: string }[]>('reportes', [])
    await gravarConfig('reportes', [...lista, { itemId: q.id, motivo, em: new Date().toISOString() }])
    window.alert('Anotado. A lista de reportes fica em Mais › Perfil.')
  }

  if (!itens) return <Carregando />
  if (itens.length === 0) {
    return (
      <div className="pt-10 text-center">
        <div className="text-4xl mb-2">{modo === 'revisao' ? '🎉' : '📭'}</div>
        <div className="font-semibold mb-1">{modo === 'revisao' ? 'Nenhuma revisão pendente hoje.' : modo === 'duvidas' ? 'Nenhuma dúvida guardada aqui.' : 'Nenhum item disponível aqui ainda.'}</div>
        <div className="text-suave text-sm mb-6">{modo === 'revisao' ? 'O caderno de erros está em dia.' : modo === 'duvidas' ? 'Os acertos marcados como dúvida aparecem no caderno de dúvidas.' : 'O banco deste tópico ainda está sendo produzido.'}</div>
        <Botao variante="secundario" onClick={() => nav(-1)}>Voltar</Botao>
      </div>
    )
  }
  if (!q) return <Resultado feitos={feitos} xp={xpSessao} onSair={() => (modo === 'trilha' ? nav('/questoes', { replace: true }) : nav(-1))} />

  const grupo = q.grupo ? grupos[q.grupo] : null
  const mostraGrupo = grupo && (i === 0 || itens[i - 1]?.grupo !== q.grupo)
  const acertou = registro?.correta === 1
  const titulo = modo === 'revisao' ? 'Revisão' : modo === 'duvidas' ? '🤔 Dúvidas' : modo === 'relampago' ? '⚡ Relâmpago' : modo === 'trilha' ? `🧭 Trilha · ${q.topico}` : q.topico

  return (
    <>
      <div className="flex justify-between items-center text-sm text-suave">
        <button onClick={() => nav(-1)} className="px-1 -ml-1">✕</button>
        <span>{titulo} · item {i + 1} de {itens.length}</span>
        <span>⏱ {Math.floor(segundos / 60)}:{String(segundos % 60).padStart(2, '0')}</span>
      </div>
      <div className="my-2.5"><Barra valor={i / itens.length} /></div>

      <div className="flex gap-1.5 mb-2">
        <Pill>{q.topico}</Pill>
        <Pill>{['', 'fácil', 'média', 'difícil'][q.dificuldade]}</Pill>
        {q.status === 'revisar' && <Pill cor="yellow">gabarito em revisão</Pill>}
      </div>

      {grupo && (
        <TextoBase key={q.id} texto={grupo.texto} enunciado={q.enunciado} primeira={!!mostraGrupo && itens[i + 1]?.grupo === q.grupo} />
      )}
      <Card className="text-[16px] leading-relaxed"><Rico texto={q.enunciado} /></Card>

      {!registro && (
        <>
          <div className={`text-[13px] mt-3 mb-1.5 ${pedeConfianca && !confianca ? 'text-amarelo font-semibold' : 'text-suave'}`}>1. Quão seguro você está?{pedeConfianca && !confianca && ' Marque aqui para liberar a resposta.'}</div>
          <div className="grid grid-cols-3 gap-2 mb-3">
            {CONFIANCAS.map((c) => (
              <button key={c.id} onClick={() => setConfianca(c.id)}
                className={`py-3 rounded-xl border-2 text-[13px] ${confianca === c.id ? 'border-azul bg-[#1b2740]' : 'border-linha bg-card'}`}>
                {c.rotulo}
              </button>
            ))}
          </div>
          <div className="text-suave text-[13px] mb-1.5">2. Sua resposta{!confianca && <span> (🔒 libera depois do passo 1)</span>}</div>
          {q.alternativas ? (
            <>
              <Alternativas q={q} marcada={null} bloqueio={confianca ? undefined : () => setPedeConfianca(true)} onMarcar={(l) => void responder(l)} />
              <button onClick={() => responder('B')} className="w-full mt-2 py-3 rounded-xl border-2 border-linha bg-card font-bold">Deixar em branco</button>
            </>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              <button aria-disabled={!confianca} onClick={() => (confianca ? void responder('C') : setPedeConfianca(true))} className="py-3.5 rounded-xl border-2 border-verde bg-card font-bold">{!confianca && '🔒 '}CERTO</button>
              <button aria-disabled={!confianca} onClick={() => (confianca ? void responder('E') : setPedeConfianca(true))} className="py-3.5 rounded-xl border-2 border-destaque bg-card font-bold">{!confianca && '🔒 '}ERRADO</button>
              <button onClick={() => responder('B')} className="py-3.5 rounded-xl border-2 border-linha bg-card font-bold">Branco</button>
            </div>
          )}
          <div className="hidden md:block text-center text-xs text-suave mt-3">{q.alternativas ? 'Atalhos: 1/2/3 confiança · A a E para responder · 0 em branco · Enter para avançar' : 'Atalhos: 1/2/3 confiança · C, E ou B para responder · Enter para avançar'}</div>
        </>
      )}

      {registro && (
        <>
          <Alternativas q={q} marcada={registro.resposta} gabarito />
          <Card className={`mt-3 border ${registro.correta === null ? 'border-linha' : acertou ? 'border-verde/50' : 'border-destaque/50'}`}>
            {registro.correta === null
              ? <b>Em branco (0)</b>
              : acertou ? <b className="text-verde">✔ Acertou (+1)</b> : <b className="text-destaque">✘ Errou ({concurso.erroAnula ? '−1' : '0'})</b>}
            <span className="text-suave text-sm"> · gabarito: {rotuloResposta(q.gabarito)}</span>
            {xpItem && <SeloXp x={xpItem} />}
            {(registro.correta !== 1 || registro.confianca === 'chute') && <div className="text-suave text-[13px] mt-1">Foi para o caderno de erros (volta amanhã).</div>}
            {avisoCaderno && <div className="text-suave text-[13px] mt-1">{avisoCaderno}</div>}
            {modo === 'duvidas' && acertou && registro.confianca === 'certeza' && <div className="text-suave text-[13px] mt-1">Virou certeza: saiu do caderno de dúvidas.</div>}
            {modo === 'duvidas' && acertou && registro.confianca === 'duvida' && <div className="text-suave text-[13px] mt-1">Ainda na dúvida: continua no caderno de dúvidas.</div>}
            {registro.correta === 0 && registro.confianca === 'certeza' && <div className="text-amarelo text-[13px] mt-1">⚠️ Errou com certeza: {concurso.erroAnula ? 'esse é o tipo de erro que mais custa na prova.' : 'você acha que sabe este assunto, então revise antes de seguir.'}</div>}
          </Card>
          <Card>
            <div className="font-semibold mb-1">Comentário</div>
            <Rico texto={q.comentario} className="text-[14px]" />
          </Card>
          <div className="flex gap-2">
            <Botao variante="secundario" onClick={reportar} className="!w-auto px-4">⚑</Botao>
            <Botao onClick={proximo}>{i + 1 < itens.length ? 'Próximo ›' : 'Ver resultado'}</Botao>
          </div>
        </>
      )}
    </>
  )
}

// O que o acerto fez no caderno de erros, para o item que já estava lá.
function textoRevisita(reg: RegistroResposta, antes?: RegistroRevisao, depois?: RegistroRevisao) {
  if (!antes || !estaNoCaderno(antes) || reg.correta !== 1) return null
  if (!depois || depois.atualizadaEm === antes.atualizadaEm) return 'Item do caderno de erros que já mudou hoje: só conta como revisita em outro dia.'
  const fase = (e: number) => `fase ${e + 1} de ${INTERVALOS.length}`
  if (reg.confianca === 'chute') return `Acerto no chute: continua na ${fase(depois.etapa)} e volta em ${INTERVALOS[depois.etapa]} dias.`
  const duvida = reg.confianca === 'duvida' ? ' Como foi na dúvida, também foi para o caderno de dúvidas.' : ''
  if (!estaNoCaderno(depois)) return `Contou como revisita: saiu do caderno de erros.${duvida}`
  return `Avançou para a ${fase(depois.etapa)}: volta em ${INTERVALOS[depois.etapa]} dias.${duvida}`
}

function SeloXp({ x }: { x: ReturnType<typeof xpDaRespostaNova> }) {
  const fmt = (n: number) => (Math.round(n * 10) / 10).toLocaleString('pt-BR')
  const cor = x.final > 0 ? 'text-verde bg-[#173324]' : x.final < 0 ? 'text-destaque bg-[#3a1d20]' : 'text-suave bg-card2'
  const partes = [
    `${x.cheio > 0 ? '+' : ''}${fmt(x.cheio)} base`,
    x.motivo,
    `×${x.mult.toLocaleString('pt-BR', { minimumFractionDigits: 1 })} sequência`,
  ].filter(Boolean)
  return (
    <div className="flex items-center gap-2 mt-2">
      <span className={`px-2.5 py-1 rounded-full font-bold text-sm ${cor}`}>{x.final > 0 ? '+' : ''}{fmt(x.final)} XP</span>
      <span className="text-suave text-[12px]">{partes.join(' · ')}</span>
    </div>
  )
}

function Resultado({ feitos, xp, onSair }: { feitos: RegistroResposta[]; xp: number; onSair: () => void }) {
  const acertos = feitos.filter((r) => r.correta === 1).length
  const erros = feitos.filter((r) => r.correta === 0).length
  const brancos = feitos.filter((r) => r.correta === null).length
  const liquida = concurso.erroAnula ? acertos - erros : acertos
  const errosCerteza = feitos.filter((r) => r.correta === 0 && r.confianca === 'certeza').length
  const chutes = feitos.filter((r) => r.confianca === 'chute' && r.correta !== null)
  return (
    <div className="pt-4">
      <h2 className="text-[22px] font-bold mb-3">Resultado</h2>
      <div className="grid grid-cols-3 gap-2 mb-2.5">
        <Card className="!mb-0 text-center"><div className="text-2xl font-bold text-verde">{acertos}</div><div className="text-suave text-xs">certos</div></Card>
        <Card className="!mb-0 text-center"><div className="text-2xl font-bold text-destaque">{erros}</div><div className="text-suave text-xs">errados</div></Card>
        <Card className="!mb-0 text-center"><div className="text-2xl font-bold">{brancos}</div><div className="text-suave text-xs">brancos</div></Card>
      </div>
      <Card>
        <div className="flex justify-between"><span>{concurso.erroAnula ? 'Nota Cebraspe (certos − errados)' : 'Pontos (erro não desconta)'}</span><b className={liquida >= 0 ? 'text-verde' : 'text-destaque'}>{liquida > 0 && concurso.erroAnula ? '+' : ''}{liquida}</b></div>
        <div className="flex justify-between text-sm text-suave mt-1"><span>Acerto entre os respondidos</span><span>{acertos + erros ? Math.round((acertos / (acertos + erros)) * 100) : 0}%</span></div>
        <div className="flex justify-between text-sm mt-1"><span>XP nesta sessão</span><b className={xp >= 0 ? 'text-verde' : 'text-destaque'}>{xp > 0 ? '+' : ''}{(Math.round(xp * 10) / 10).toLocaleString('pt-BR')}</b></div>
        {chutes.length > 0 && <div className="flex justify-between text-sm text-suave mt-1"><span>Chutes certos</span><span>{chutes.filter((r) => r.correta === 1).length} de {chutes.length}</span></div>}
      </Card>
      {errosCerteza > 0 && <Card className="text-sm">⚠️ <b>{errosCerteza}</b> {errosCerteza === 1 ? 'erro' : 'erros'} com certeza. Eles já estão no caderno de erros com prioridade.</Card>}
      <Botao onClick={onSair}>Concluir</Botao>
    </div>
  )
}
