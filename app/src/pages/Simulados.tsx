import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Cabecalho, Card, Carregando, Pill, Secao } from '../components/ui'
import { TEXTO_SEM_BANCO } from '../components/Alternativas'
import { concurso, registrosDoConcurso } from '../lib/concurso'
import { coberturaDoBanco, itensNoBanco, useIndice } from '../lib/conteudo'
import { db } from '../lib/db'
import {
  DRIVE, LIMITE_MINI, POR_ITEM, descartarSimulado, formatarDuracao, iniciarSimulado,
  montarCompleto, montarDrive, montarFracos, montarMini, montarPorMaterias, topicosFracos, type Montagem,
} from '../lib/simulado'
import { ajustar, maximoComMistura, NOMES_NIVEL, PRESETS, textoMistura, type Mistura, type Nivel } from '../lib/nivel'
import type { RegistroSimulado } from '../lib/types'

export default function Simulados() {
  const nav = useNavigate()
  const simulados = useLiveQuery(async () => registrosDoConcurso(await db.simulados.orderBy('iniciadoEm').reverse().toArray()), [])
  const { dados: ind } = useIndice()
  const fracos = useLiveQuery(() => topicosFracos(), [])
  const [montando, setMontando] = useState<string | null>(null)
  const [params, setParams] = useSearchParams()
  const [escolha, setEscolha] = useState(lerEscolha)
  const mistura = misturaDa(escolha)
  const historico = params.get('aba') === 'historico'
  if (!simulados || !ind) return <Carregando />

  const andamento = simulados.filter((s) => s.status === 'andamento')
  const concluidos = simulados.filter((s) => s.status === 'concluido')

  async function comecar(chave: string, montar: () => Promise<Montagem | null>) {
    if (montando) return
    if (andamento.length && !window.confirm('Você tem um simulado em andamento. Começar outro mesmo assim? (o atual continua salvo)')) return
    setMontando(chave)
    try {
      const m = await montar()
      if (!m || !m.itens.length) { window.alert(concurso.multipla ? 'O banco ainda não tem questões suficientes, em todas as matérias, para montar este simulado.' : 'Não há itens suficientes para montar este simulado.'); return }
      nav(`/simulado/${await iniciarSimulado(m)}`)
    } finally {
      setMontando(null)
    }
  }

  async function descartar(s: RegistroSimulado) {
    if (window.confirm(`Descartar "${s.titulo}"? As respostas marcadas nele serão perdidas.`)) await descartarSimulado(s.id)
  }

  const ultimoDrive = (n: number) => concluidos.find((s) => s.tipo === 'drive' && s.titulo === `Simulado ${String(n).padStart(2, '0')}`)

  return (
    <>
      <Cabecalho titulo="Simulados" sub={concurso.erroAnula ? 'Nota pela regra do edital: certos − errados' : 'Nota pela regra do edital: 1 ponto por acerto, mínimo de 30% por bloco e nenhuma matéria zerada'} />

      <div className="grid grid-cols-2 gap-2 mb-3">
        <button type="button" onClick={() => setParams({}, { replace: true })}
          className={`py-2 rounded-xl border text-sm font-semibold ${historico ? 'border-linha bg-card text-suave' : 'border-azul bg-[#1b2740]'}`}>Fazer simulado</button>
        <button type="button" onClick={() => setParams({ aba: 'historico' }, { replace: true })}
          className={`py-2 rounded-xl border text-sm font-semibold ${historico ? 'border-azul bg-[#1b2740]' : 'border-linha bg-card text-suave'}`}>Histórico ({concluidos.length})</button>
      </div>

      {historico ? <Historico concluidos={concluidos} /> : <>
      {andamento.map((s) => {
        const marcados = Object.keys(s.respostas).length
        return (
          <Card key={s.id} className="border border-azul/50">
            <div className="flex justify-between items-start">
              <div>
                <b>{s.titulo}</b> <Pill cor="blue">em andamento</Pill>
                <div className="text-suave text-[13px] mt-0.5">{marcados} de {s.itens.length} marcados · restam {formatarDuracao(s.limiteMs - s.gastoMs)}</div>
              </div>
            </div>
            <div className="flex gap-2 mt-2.5">
              <button onClick={() => nav(`/simulado/${s.id}`)} className="flex-1 py-2.5 rounded-xl bg-destaque text-white font-bold">Continuar</button>
              <button onClick={() => descartar(s)} className="px-4 py-2.5 rounded-xl bg-card2 text-suave">Descartar</button>
            </div>
          </Card>
        )
      })}

      <Secao>Novo simulado</Secao>
      {itensNoBanco(ind) === 0 ? <Card className="text-sm text-suave">{TEXTO_SEM_BANCO} Quando elas entrarem, os simulados saem no formato da prova: {concurso.resumoProva}.</Card> : <>
      <NivelQuestoes escolha={escolha} onChange={(e) => { setEscolha(e); gravarEscolha(e) }} />
      {!coberturaDoBanco(ind).provaInteira ? <Card className="text-sm text-suave">O simulado completo e o mini abrem quando todas as matérias tiverem questões. Por enquanto, treine com: <b className="text-texto">{coberturaDoBanco(ind).materias.map((x) => x.nome).join(', ')}</b>.</Card> : <>
      <Opcao icone="📝" titulo="Completo" sub={`${concurso.resumoProva} · itens sorteados, priorizando os inéditos`}
        carregando={montando === 'completo'} onClick={() => comecar('completo', () => montarCompleto(mistura))} />
      <Opcao icone="⏱️" titulo="Mini-simulado" sub={`30 itens proporcionais · ${LIMITE_MINI / 60_000} min · dá para fazer fora de casa`}
        carregando={montando === 'mini'} onClick={() => comecar('mini', () => montarMini(mistura))} />
      </>}
      <Opcao icone="🎯" titulo="Pontos fracos"
        sub={fracos === undefined ? '…' : fracos.length ? `30 itens ${fracos.length === 1 ? 'do seu tópico' : `dos seus ${fracos.length} tópicos`} 🔴🟠 · ${Math.round((30 * POR_ITEM) / 60_000)} min` : 'disponível quando houver tópicos 🔴 ou 🟠 no diagnóstico'}
        desativado={!fracos?.length} carregando={montando === 'fracos'} onClick={() => comecar('fracos', () => montarFracos(mistura))} />

      <PorMaterias carregando={montando === 'materias'} mistura={mistura} onComecar={(cods, n) => comecar('materias', () => montarPorMaterias(cods, n, mistura))} />

      {!concurso.multipla && <>
      <Secao>Simulados 01–05 (caderno do Drive)</Secao>
      <div className="grid grid-cols-5 gap-2 mb-1">
        {DRIVE.map((n) => {
          const u = ultimoDrive(n)
          return (
            <button key={n} onClick={() => comecar(`drive${n}`, () => montarDrive(n))}
              className="bg-card rounded-xl py-3 text-center active:bg-card2">
              <div className="font-bold">{montando === `drive${n}` ? '…' : String(n).padStart(2, '0')}</div>
              <div className={`text-[11px] ${u ? (u.resumo?.passou ? 'text-verde' : 'text-destaque') : 'text-suave'}`}>{u?.resumo ? `nota ${u.resumo.nota}` : 'novo'}</div>
            </button>
          )
        })}
      </div>
      <div className="text-suave text-[12px] mb-2">120 itens cada, na ordem do caderno · 4h30. Os gráficos que faltavam no PDF viraram tabelas.</div>
      </>}
      </>}

      </>}
    </>
  )
}

function Historico({ concluidos }: { concluidos: RegistroSimulado[] }) {
  const nav = useNavigate()
  if (!concluidos.length) {
    return (
      <Card className="text-sm text-center py-6">
        <div className="text-2xl mb-1">📊</div>
        <b>Nenhum simulado entregue ainda</b>
        <div className="text-suave text-[13px] mt-1">Ao entregar um simulado, ele aparece aqui com a nota, os erros por matéria e tópico, a segurança nas respostas, o tempo e o que revisar.</div>
      </Card>
    )
  }
  return (
    <>
      <Evolucao simulados={concluidos} />
      {concluidos.map((s) => {
        const brancos = s.itens.filter((id) => (s.respostas[id]?.r ?? 'B') === 'B').length
        return (
          <Card key={s.id} onClick={() => nav(`/simulado/${s.id}`)} className="flex justify-between items-center gap-2">
            <div className="min-w-0">
              <b>{s.titulo}</b>
              <div className="text-suave text-[13px]">{new Date(s.concluidoEm ?? s.iniciadoEm).toLocaleDateString('pt-BR')} · {s.itens.length} itens · {formatarDuracao(s.gastoMs)}{brancos > 0 && ` · ${brancos} em branco`}</div>
              <div className="text-azul text-[12px] mt-0.5">Ver diagnóstico ›</div>
            </div>
            {s.resumo && (
              <div className="text-right shrink-0">
                <div className={`text-xl font-bold ${s.resumo.passou ? 'text-verde' : 'text-destaque'}`}>{s.resumo.nota}</div>
                <div className="text-suave text-[11px]">{s.resumo.passou ? 'acima do mínimo' : 'abaixo'}</div>
              </div>
            )}
          </Card>
        )
      })}
    </>
  )
}

// ---------- nível das questões ----------

interface Escolha { id: string; livre: Mistura } // id de um preset ou "minha"; "livre" guarda a mistura montada à mão
const CHAVE_NIVEL = 'cbmapp.simulado.nivel'
const PADRAO: Escolha = { id: 'livre', livre: [30, 40, 30] }

function lerEscolha(): Escolha {
  try {
    const e = JSON.parse(localStorage.getItem(CHAVE_NIVEL) ?? 'null') as Escolha | null
    const ok = e && (e.id === 'minha' || PRESETS.some((p) => p.id === e.id)) && Array.isArray(e.livre) && e.livre.length === 3
      && e.livre.every((x) => Number.isInteger(x) && x >= 0) && e.livre.reduce((s, x) => s + x, 0) === 100
    return ok ? e : PADRAO
  } catch { return PADRAO }
}
function gravarEscolha(e: Escolha) { try { localStorage.setItem(CHAVE_NIVEL, JSON.stringify(e)) } catch { /* armazenamento indisponível */ } }
const misturaDa = (e: Escolha): Mistura | null => (e.id === 'minha' ? e.livre : PRESETS.find((p) => p.id === e.id)?.mistura ?? null)

const COR_NIVEL = ['bg-verde', 'bg-amarelo', 'bg-destaque']

function NivelQuestoes({ escolha, onChange }: { escolha: Escolha; onChange: (e: Escolha) => void }) {
  const mistura = misturaDa(escolha)
  const chip = (ativo: boolean) => `px-3 py-1.5 rounded-full text-sm font-semibold border ${ativo ? 'bg-destaque text-white border-destaque' : 'bg-card2 border-linha text-texto'}`
  return (
    <Card>
      <div className="font-semibold mb-0.5">🎚️ Nível das questões</div>
      <div className="text-suave text-[12px] mb-2">Vale para todos os simulados montados abaixo{concurso.multipla ? '' : ', menos os do caderno do Drive'}.</div>
      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((p) => <button key={p.id} type="button" aria-pressed={escolha.id === p.id} className={chip(escolha.id === p.id)} onClick={() => onChange({ ...escolha, id: p.id })}>{p.nome}</button>)}
        <button type="button" aria-pressed={escolha.id === 'minha'} className={chip(escolha.id === 'minha')} onClick={() => onChange({ id: 'minha', livre: mistura ?? escolha.livre })}>Montar</button>
      </div>
      {mistura && (
        <div className="flex h-2 rounded-full overflow-hidden mt-3" role="img" aria-label={textoMistura(mistura)}>
          {mistura.map((v, i) => v > 0 && <div key={i} className={COR_NIVEL[i]} style={{ width: `${v}%` }} />)}
        </div>
      )}
      {escolha.id === 'minha' ? (
        <div className="mt-2">
          {([1, 2, 3] as Nivel[]).map((d) => {
            const mudar = (passo: number) => onChange({ id: 'minha', livre: ajustar(escolha.livre, d - 1, passo) })
            const v = escolha.livre[d - 1]
            const botao = 'w-11 h-9 rounded-lg bg-card2 text-lg font-bold disabled:opacity-30'
            return (
              <div key={d} className="flex items-center gap-2 py-1">
                <span className={`w-2.5 h-2.5 rounded-full ${COR_NIVEL[d - 1]}`} aria-hidden />
                <span className="flex-1 text-sm capitalize">{NOMES_NIVEL[d]}</span>
                <button type="button" className={botao} disabled={v <= 0} onClick={() => mudar(-10)} aria-label={`Menos ${NOMES_NIVEL[d]}`}>−</button>
                <b className="w-12 text-center">{v}%</b>
                <button type="button" className={botao} disabled={v >= 100} onClick={() => mudar(10)} aria-label={`Mais ${NOMES_NIVEL[d]}`}>+</button>
              </div>
            )
          })}
          <div className="text-suave text-[12px] mt-1">A soma fica sempre em 100%: ao mudar um nível, os outros se ajustam.</div>
        </div>
      ) : (
        <div className="text-suave text-[13px] mt-2">{mistura ? `${textoMistura(mistura)}: ` : ''}{PRESETS.find((p) => p.id === escolha.id)!.sobre}.</div>
      )}
    </Card>
  )
}

const TAMANHOS = [10, 20, 30, 50]

function PorMaterias({ carregando, mistura, onComecar }: { carregando: boolean; mistura: Mistura | null; onComecar: (codigos: string[], n: number) => void }) {
  const { dados: ind } = useIndice()
  const [aberto, setAberto] = useState(false)
  const [escolhidas, setEscolhidas] = useState<string[]>([])
  const [n, setN] = useState(20)
  if (!aberto) {
    return <Opcao icone="🧪" titulo="Mini por matérias" sub="você escolhe uma ou mais matérias; os itens vêm misturados de todos os tópicos delas" onClick={() => setAberto(true)} />
  }
  if (!ind) return <Carregando />
  const materias = ind.edital.materias
    .map((m) => ({ ...m, itens: m.topicos.reduce((t, x) => t + (ind.resumo[x.codigo]?.itens ?? 0), 0) }))
    .filter((m) => m.itens > 0 && m.itensProva > 0) // a discursiva fica de fora
  const porNivel = [0, 1, 2].map((d) => materias.filter((m) => escolhidas.includes(m.codigo)).flatMap((m) => m.topicos).reduce((t, x) => t + (ind.resumo[x.codigo]?.dif?.[d] ?? 0), 0))
  const alternar = (c: string) => setEscolhidas((e) => (e.includes(c) ? e.filter((x) => x !== c) : [...e, c]))
  const chip = (ativo: boolean) => `px-3 py-1.5 rounded-full text-sm font-semibold border ${ativo ? 'bg-destaque text-white border-destaque' : 'bg-card2 border-linha text-texto'}`
  const total = maximoComMistura(n, porNivel, mistura)
  return (
    <Card className="border border-azul/40">
      <div className="flex justify-between items-center mb-2">
        <b>🧪 Mini por matérias</b>
        <button onClick={() => setAberto(false)} className="text-suave text-sm px-1">fechar</button>
      </div>
      <div className="text-suave text-xs mb-1.5">Matérias ({escolhidas.length} escolhida{escolhidas.length === 1 ? '' : 's'})</div>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {materias.map((m) => (
          <button key={m.codigo} type="button" className={chip(escolhidas.includes(m.codigo))} onClick={() => alternar(m.codigo)}>{m.nome}</button>
        ))}
      </div>
      <div className="text-suave text-xs mb-1.5">Quantos itens?</div>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {TAMANHOS.map((t) => <button key={t} type="button" className={chip(n === t)} onClick={() => setN(t)}>{t}</button>)}
      </div>
      {escolhidas.length > 0 && mistura && (
        <div className={`text-xs mb-3 ${total < n ? 'text-amarelo' : 'text-suave'}`}>
          Nível: {textoMistura(mistura)}. Há {porNivel.map((q, i) => `${q} ${NOMES_NIVEL[(i + 1) as Nivel]}`).join(', ')}.{total < n && ` Nessa mistura dá para montar ${total}.`}
        </div>
      )}
      <button
        type="button"
        disabled={!escolhidas.length || !total || carregando}
        onClick={() => onComecar(escolhidas, n)}
        className="w-full py-3 rounded-xl bg-destaque text-white font-bold disabled:opacity-40"
      >
        {carregando ? 'Montando…' : escolhidas.length ? `Começar · ${total} itens · ${formatarDuracao(total * POR_ITEM)}` : 'Escolha pelo menos uma matéria'}
      </button>
      <div className="text-suave text-[11px] mt-2">Os itens são repartidos entre todos os tópicos das matérias escolhidas, priorizando os que você nunca respondeu. Nota pela regra do edital{concurso.erroAnula ? ' (certos − errados)' : ''}.</div>
    </Card>
  )
}

// Evolução: nota líquida em % dos itens (para comparar simulados de tamanhos diferentes)
function Evolucao({ simulados }: { simulados: RegistroSimulado[] }) {
  const pontos = simulados.filter((s) => s.resumo && s.resumo.itens).slice(0, 12).reverse()
  if (pontos.length < 2) return null
  const v = pontos.map((s) => s.resumo!.nota / s.resumo!.itens)
  const max = Math.max(0.6, ...v)
  const min = Math.min(0, ...v)
  const ref = 0.3 // mínimo do total na prova
  const y = (x: number) => 100 - ((x - min) / (max - min)) * 100
  return (
    <Card>
      <div className="flex justify-between text-xs text-suave mb-1">
        <span>{concurso.erroAnula ? 'Nota líquida' : 'Pontos'} (% dos itens)</span><span>tracejado = mínimo do edital (30%)</span>
      </div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-24">
        <line x1="0" x2="100" y1={y(ref)} y2={y(ref)} stroke="#9aa1ae" strokeDasharray="2 2" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
        <polyline fill="none" stroke="#e5484d" strokeWidth="2" vectorEffect="non-scaling-stroke"
          points={v.map((x, i) => `${(i / (v.length - 1)) * 100},${y(x)}`).join(' ')} />
      </svg>
      <div className="flex justify-between text-[11px] text-suave">
        <span>{Math.round(v[0] * 100)}%</span><span>último: <b className="text-texto">{Math.round(v[v.length - 1] * 100)}%</b></span>
      </div>
    </Card>
  )
}

function Opcao({ icone, titulo, sub, onClick, desativado, carregando }: {
  icone: string; titulo: string; sub: string; onClick: () => void; desativado?: boolean; carregando?: boolean
}) {
  return (
    <Card onClick={desativado ? undefined : onClick} className={`flex items-center gap-3 ${desativado ? 'opacity-50' : ''}`}>
      <span className="text-2xl">{icone}</span>
      <div className="flex-1"><b>{titulo}</b><div className="text-suave text-[13px]">{carregando ? 'Montando…' : sub}</div></div>
      {!desativado && <span className="text-suave">›</span>}
    </Card>
  )
}
