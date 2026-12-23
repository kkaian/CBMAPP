import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Botao, Cabecalho, Card, Carregando, Pill, Secao } from '../components/ui'
import { concurso } from '../lib/concurso'
import { carregarMateria, useAsync } from '../lib/conteudo'
import { db } from '../lib/db'
import {
  aplicarAvaliacao, calcularNpd, categoriaDoErro, contarLinhas, corrigirComIA, cotaIA, excluirRedacao,
  linhasDoTexto, linhasParaNota, montarPromptManual, novaRedacao, salvarRedacao,
} from '../lib/redacao'
import { modoLocal } from '../lib/supabase'
import type { RegistroRedacao } from '../lib/types'
import { ErrosParaRevisar, TextosMotivadores } from './Redacao'

const RED = concurso.redacao
const fmt = (n: number | null) => (n == null ? '—' : n.toLocaleString('pt-BR', { maximumFractionDigits: 2 }))

// ---------- escrever / editar ----------

export function RedacaoEscrever() {
  const [params] = useSearchParams()
  const nav = useNavigate()
  const { dados: red } = useAsync(() => carregarMateria(RED.materia), [])
  const idEdicao = params.get('id')
  const existente = useLiveQuery(async () => (idEdicao ? (await db.redacoes.get(idEdicao)) ?? null : null), [idEdicao])
  const [r, setR] = useState<RegistroRedacao | null>(null)
  const [outroTema, setOutroTema] = useState(false)
  const [comandosTexto, setComandosTexto] = useState('')
  const [cota, setCota] = useState<{ limite: number; usadas: number } | null>(null)
  const [estado, setEstado] = useState<'livre' | 'corrigindo'>('livre')
  const [erro, setErro] = useState<string | null>(null)
  const [manual, setManual] = useState<{ nc: string; ne: string } | null>(null)

  // inicializa (nova, a partir de um tema, ou edição)
  useEffect(() => {
    if (!red || r) return
    if (idEdicao) {
      if (existente === undefined) return
      if (existente) { setR(existente); setOutroTema(existente.temaId == null); setComandosTexto(existente.comandos.join('\n')) }
      return
    }
    const tema = red.temas?.find((t) => String(t.id) === params.get('tema')) ?? red.temas?.[0]
    setR(novaRedacao(tema ? { temaId: tema.id, tema: tema.titulo, comandos: tema.comandos } : {}))
  }, [red, existente, idEdicao, params, r])

  useEffect(() => { if (!modoLocal) void cotaIA().then(setCota) }, [])

  if (!red || !r) return <Carregando />
  const temas = red.temas ?? []
  const temaAtual = temas.find((t) => t.id === r.temaId)
  const linhas = linhasDoTexto(r.texto)
  const tl = contarLinhas(r.texto)
  const restam = cota ? Math.max(0, cota.limite - cota.usadas) : null
  const motivadores = (temaAtual?.motivadores ?? []).map((m) => m.texto)

  function escolherTema(valor: string) {
    if (valor === 'outro') { setOutroTema(true); setR((x) => x && { ...x, temaId: null, tema: '', comandos: [] }); setComandosTexto(''); return }
    const t = temas.find((x) => String(x.id) === valor)
    if (t) { setOutroTema(false); setR((x) => x && { ...x, temaId: t.id, tema: t.titulo, comandos: t.comandos }) }
  }

  function atual(): RegistroRedacao {
    return outroTema ? { ...r!, comandos: comandosTexto.split('\n').map((c) => c.trim()).filter(Boolean) } : r!
  }

  async function guardar() {
    const x = atual()
    // texto mudou depois de corrigido: a correção antiga deixa de valer
    const mudou = existente && existente.texto !== x.texto
    await salvarRedacao(mudou ? { ...x, origem: 'rascunho', avaliacao: null, errosRecusados: [], nc: null, ne: null, npd: null } : x)
    nav('/redacao', { replace: true })
  }

  async function corrigir() {
    const x = atual()
    if (!x.tema || (!RED.porCriterio && !x.comandos.length)) { setErro(RED.porCriterio ? 'Informe o tema.' : 'Informe o tema e os comandos.'); return }
    if (tl < 7) { setErro('Escreva pelo menos 7 linhas.'); return }
    setErro(null)
    setEstado('corrigindo')
    try {
      const { avaliacao, limite, usadas } = await corrigirComIA(x, motivadores)
      setCota({ limite, usadas })
      const final = aplicarAvaliacao({ ...x, errosRecusados: [] }, avaliacao, [])
      await salvarRedacao(final)
      nav(`/redacao/r/${final.id}`, { replace: true })
    } catch (e) {
      setErro((e as Error).message)
      setEstado('livre')
    }
  }

  async function copiar() {
    const x = atual()
    try {
      await navigator.clipboard.writeText(montarPromptManual(x, motivadores))
      window.alert(`Prompt copiado. Cole no Claude ou no ChatGPT e, depois, lance aqui ${RED.porCriterio ? 'a nota total e o número de erros' : 'o NC e o NE'} que ele der.`)
    } catch {
      window.prompt('Copie o texto abaixo:', montarPromptManual(x, motivadores))
    }
    setManual({ nc: '', ne: '' })
  }

  async function lancarManual() {
    if (!manual) return
    const x0 = atual()
    const nc = Number(manual.nc.replace(',', '.')), ne = Number(manual.ne)
    if (!manual.nc.trim() || !(nc >= 0 && nc <= RED.max) || !(ne >= 0)) { setErro(RED.porCriterio ? 'Nota entre 0 e 40 e erros a partir de 0.' : 'NC entre 0 e 30 e NE a partir de 0.'); return }
    const x = { ...x0, origem: 'manual' as const, nc, ne, npd: RED.porCriterio ? nc : calcularNpd(nc, ne, linhasParaNota(x0.texto)) }
    await salvarRedacao(x)
    nav(`/redacao/r/${x.id}`, { replace: true })
  }

  if (estado === 'corrigindo') return <Carregando texto="A IA está corrigindo (uns 15 a 30 segundos)…" />

  return (
    <>
      <Cabecalho titulo={idEdicao ? 'Editar redação' : 'Corrigir uma redação'} sub="Digite exatamente como escreveu na folha" />

      <Card>
        <label className="text-suave text-[12px]">Tema</label>
        <select value={outroTema ? 'outro' : String(r.temaId ?? '')} onChange={(e) => escolherTema(e.target.value)}
          className="w-full mt-1 p-2 rounded-lg bg-card2 text-[14px]">
          {temas.map((t, i) => <option key={t.id} value={t.id}>{RED.porCriterio ? i + 1 : t.id}. {t.titulo}</option>)}
          <option value="outro">Outro tema (digitar)</option>
        </select>
        {outroTema ? (
          <>
            <input value={r.tema} onChange={(e) => setR({ ...r, tema: e.target.value })} placeholder="Título do tema"
              className="w-full mt-2 p-2 rounded-lg bg-card2 text-[14px] outline-none" />
            {!RED.porCriterio && <textarea value={comandosTexto} onChange={(e) => setComandosTexto(e.target.value)} rows={3} placeholder="Um comando por linha"
              className="w-full mt-2 p-2 rounded-lg bg-card2 text-[14px] outline-none" />}
          </>
        ) : (
          <>
            <ol className="list-decimal pl-5 mt-2 text-[13px] text-suave space-y-0.5">{r.comandos.map((c) => <li key={c}>{c}</li>)}</ol>
            {temaAtual?.motivadores?.length ? (
              <details className="mt-2 text-[13px]">
                <summary className="cursor-pointer text-azul">Ver os textos motivadores</summary>
                <div className="mt-2"><TextosMotivadores textos={temaAtual.motivadores} /></div>
              </details>
            ) : null}
          </>
        )}
      </Card>

      <Card>
        <div className="flex justify-between text-[12px] text-suave mb-1">
          <span>Uma linha da folha = uma linha aqui (Enter no fim de cada linha)</span>
        </div>
        <textarea value={r.texto} onChange={(e) => setR({ ...r, texto: e.target.value })} rows={18} spellCheck={false}
          placeholder="Linha 1 da sua redação&#10;Linha 2…"
          className="w-full p-2 rounded-lg bg-card2 text-[15px] leading-relaxed outline-none font-[inherit]" />
        <div className="flex justify-between items-center mt-1.5 text-[13px]">
          <span className={tl > RED.linhasMax ? 'text-destaque font-bold' : 'text-suave'}>{tl} {tl === 1 ? 'linha' : 'linhas'}{tl > RED.linhasMax ? ` · passou de ${RED.linhasMax}: o excedente é desconsiderado` : tl < RED.linhasMin ? ` · mínimo ${RED.linhasMin}` : ''}</span>
          {linhas.some((l) => l.length > 95) && <span className="text-amarelo text-[12px]">linha muito longa? quebre como na folha</span>}
        </div>
      </Card>

      {erro && <Card className="text-sm border border-destaque/50 text-[#ff8a8d]">{erro}</Card>}

      {!modoLocal && (
        <Botao onClick={corrigir} className="mb-2" disabled={restam === 0}>
          🤖 Corrigir com IA{restam != null ? ` · ${restam} de ${cota!.limite} hoje` : ''}
        </Botao>
      )}
      <Botao variante="secundario" onClick={copiar} className="mb-2">📋 Copiar para correção (Claude ou ChatGPT)</Botao>
      {manual && (
        <Card>
          <div className="font-semibold text-sm mb-2">Lançar a nota da correção externa</div>
          <div className="grid grid-cols-3 gap-2 items-end">
            <label className="text-[12px] text-suave">{RED.porCriterio ? 'Nota (0–40)' : 'NC (0–30)'}<input inputMode="decimal" value={manual.nc} onChange={(e) => setManual({ ...manual, nc: e.target.value })} className="w-full mt-1 p-2 rounded-lg bg-card2 text-texto outline-none" /></label>
            <label className="text-[12px] text-suave">Erros{RED.porCriterio ? '' : ' (NE)'}<input inputMode="numeric" value={manual.ne} onChange={(e) => setManual({ ...manual, ne: e.target.value })} className="w-full mt-1 p-2 rounded-lg bg-card2 text-texto outline-none" /></label>
            <button onClick={lancarManual} className="py-2 rounded-lg bg-destaque text-white font-bold">Salvar</button>
          </div>
          <div className="text-suave text-[12px] mt-1.5">{RED.porCriterio ? 'Linhas' : 'TL'} = {tl} linhas (contado aqui).</div>
        </Card>
      )}
      <Botao variante="secundario" onClick={guardar}>Salvar rascunho</Botao>
      <div className="text-suave text-[12px] mt-3">
        {RED.porCriterio
          ? 'A IA dá uma nota de 0 a 10 em cada um dos quatro critérios do edital e lista os erros. É uma estimativa de treino, não a correção da AOCP.'
          : 'A IA avalia o conteúdo por comando e aponta os erros; você confirma quais erros aceita e o app calcula a nota pela fórmula do edital. É uma estimativa: a correção real do Cebraspe é feita por dois examinadores.'}
      </div>
    </>
  )
}

// ---------- resultado ----------

export function RedacaoResultado() {
  const { id = '' } = useParams()
  const nav = useNavigate()
  const r = useLiveQuery(async () => (await db.redacoes.get(id)) ?? null, [id])
  const [verTexto, setVerTexto] = useState(false)
  const linhas = useMemo(() => (r ? linhasDoTexto(r.texto) : []), [r])
  if (r === undefined) return <Carregando />
  if (r === null || !r || r.excluida) return (<><Cabecalho titulo="Redação" /><Card className="text-sm text-suave">Redação não encontrada.</Card></>)

  const tl = linhasParaNota(r.texto)
  const a = r.avaliacao
  const riscos = a?.riscos ?? []
  const npdComRiscos = r.nc != null && r.ne != null && riscos.length ? calcularNpd(r.nc, r.ne + riscos.length, tl) : null
  const margem = r.npd != null ? Math.round((r.npd - RED.minimo) * 100) / 100 : 0
  const linhasComErro = new Set(a?.erros.filter((_, i) => !r.errosRecusados.includes(i)).map((e) => e.linha) ?? [])

  async function alternarErro(i: number) {
    if (!r || !a) return
    const recusados = r.errosRecusados.includes(i) ? r.errosRecusados.filter((x) => x !== i) : [...r.errosRecusados, i]
    await salvarRedacao(aplicarAvaliacao(r, a, recusados))
  }

  async function excluir() {
    if (r && window.confirm('Excluir esta redação do histórico?')) { await excluirRedacao(r); nav('/redacao?aba=historico', { replace: true }) }
  }

  return (
    <>
      <Cabecalho titulo={r.tema || 'Redação'} sub={`${new Date(r.criadaEm).toLocaleDateString('pt-BR')} · ${tl} linhas · ${r.origem === 'ia' ? 'corrigida pela IA' : r.origem === 'manual' ? 'nota lançada' : 'rascunho'}`} />

      {r.npd != null ? (
        <Card className={`border ${r.npd >= RED.minimo ? 'border-verde/50' : 'border-destaque/50'}`}>
          <div className="flex justify-between items-center">
            <div>
              <div className="text-suave text-xs">{RED.porCriterio ? 'Nota (soma dos critérios), de 40' : 'NPD = NC − 6 × NE ÷ TL'}</div>
              <div className={`text-3xl font-bold ${r.npd >= RED.minimo ? 'text-verde' : 'text-destaque'}`}>{fmt(r.npd)}</div>
            </div>
            <Pill cor={r.npd >= RED.minimo ? 'green' : 'red'}>{r.npd >= RED.minimo ? `acima do mínimo (${RED.minimo})` : `abaixo do mínimo (${RED.minimo})`}</Pill>
          </div>
          <div className="text-suave text-[13px] mt-1">{RED.porCriterio ? `${tl} linhas · ${r.ne} ${r.ne === 1 ? 'erro' : 'erros'} de gramática` : `NC ${fmt(r.nc)} · NE ${r.ne} · TL ${tl} · cada erro custou ${fmt(tl ? 6 / tl : 0)}`}</div>
          <div className="text-suave text-[13px]">Margem em relação ao corte: {margem > 0 ? '+' : ''}{fmt(margem)}</div>
          {npdComRiscos != null && <div className="text-amarelo text-[13px] mt-1">Se {riscos.length === 1 ? 'o risco contar' : `os ${riscos.length} riscos contarem`}: NE {r.ne! + riscos.length} e NPD {fmt(npdComRiscos)}</div>}
        </Card>
      ) : (
        <Card className="text-sm">Rascunho sem correção. <button className="underline" onClick={() => nav(`/redacao/escrever?id=${r.id}`)}>Abrir para corrigir</button></Card>
      )}

      {a?.fugaAoTema && <Card className="text-sm border border-destaque/50">⚠️ A IA considerou <b>fuga ao tema</b>: na prova, isso zera a redação.</Card>}

      {a && (
        <>
          {a.criterios ? <>
          <Secao>Critérios da AOCP · {fmt(a.nc)} de 40</Secao>
          {a.criterios.map((c, i) => (
            <Card key={c.nome} className="text-[14px]">
              <div className="flex justify-between gap-2"><span className="text-suave text-[13px]">{i + 1}. {c.nome}</span><b className="whitespace-nowrap">{fmt(c.nota)} / {fmt(c.maximo)}</b></div>
              <div className="mt-1.5">{c.comentario}</div>
              {c.faltou && <div className="mt-1.5"><b>Faltou:</b> {c.faltou}</div>}
            </Card>
          ))}
          </> : <>
          <Secao>Conteúdo · NC {fmt(a.nc)} de 30</Secao>
          {a.comandos.map((c, i) => (
            <Card key={i} className="text-[14px]">
              <div className="flex justify-between gap-2 items-start">
                <span className="text-suave text-[13px]">Comando {i + 1}: {c.comando}</span>
                <b className="whitespace-nowrap">{fmt(c.nota)} / {fmt(c.maximo)}</b>
              </div>
              <div className="mt-1"><Pill cor={c.atendido === 'sim' ? 'green' : c.atendido === 'parcial' ? 'yellow' : 'red'}>{c.atendido === 'sim' ? 'atendido' : c.atendido === 'parcial' ? 'parcial' : c.atendido === 'superficial' ? 'superficial' : 'não atendido'}</Pill></div>
              {c.partes && c.partes.length > 0 && <div className="text-suave text-[13px] mt-1.5">O comando pede: {c.partes.join('; ')}</div>}
              <div className="mt-1.5">{c.comentario}</div>
              {c.faltou && <div className="mt-1.5"><b>Faltou:</b> {c.faltou}</div>}
              {c.erroConteudo && <div className="mt-1.5 text-[#ff8a8d]"><b>Erro de conteúdo:</b> {c.erroConteudo}</div>}
            </Card>
          ))}
          <Card className="text-[14px]">
            <div className="flex justify-between"><span className="text-suave text-[13px]">Apresentação e estrutura textual</span><b>{fmt(a.estrutura.nota)} / {a.estrutura.maximo}</b></div>
            {a.estrutura.falhas?.map((f) => (
              <div key={f.falha} className="flex justify-between gap-2 mt-1.5"><span>{f.falha}</span><b className="text-[#ff8a8d] whitespace-nowrap">−{fmt(f.desconto)}</b></div>
            ))}
            <div className="mt-1.5">{a.estrutura.comentario}</div>
          </Card>
          </>}

          <Secao>Erros · {a.criterios ? a.erros.length : `${r.ne} ${r.ne === 1 ? 'aceito' : 'aceitos'} de ${a.erros.length}`}</Secao>
          <ErrosParaRevisar redacoes={[r]} titulo="O que revisar" />
          {!a.criterios && <div className="text-suave text-[12px] mb-2">Toque em "não é erro" se discordar da IA: o NE e a nota são recalculados.</div>}
          {a.erros.length === 0 && <Card className="text-sm text-suave">A IA não encontrou erros.</Card>}
          {a.erros.map((e, i) => {
            const recusado = r.errosRecusados.includes(i)
            return (
              <Card key={i} className={`text-[14px] ${recusado ? 'opacity-50' : ''}`}>
                <div className="flex justify-between items-center gap-2">
                  <span className="text-suave text-[12px]">Linha {e.linha} · {categoriaDoErro(e)}</span>
                  {!a.criterios && <button onClick={() => alternarErro(i)} className="text-[12px] px-2 py-1 rounded-lg bg-card2">{recusado ? 'contar como erro' : 'não é erro'}</button>}
                </div>
                <div className="mt-1"><s className="text-[#ff8a8d]">{e.trecho}</s> → <b className="text-verde">{e.correcao}</b></div>
                <div className="text-suave text-[13px] mt-1">{e.explicacao}</div>
              </Card>
            )
          })}

          {riscos.length > 0 && (
            <>
              <Secao>Riscos · {riscos.length}</Secao>
              <div className="text-suave text-[12px] mb-2">Os corretores divergem nestes pontos. Não entram no NE, mas vale evitá-los.</div>
              {riscos.map((e, i) => (
                <Card key={i} className="text-[14px]">
                  <div className="text-suave text-[12px]">Linha {e.linha}</div>
                  <div className="mt-1"><span className="text-amarelo">{e.trecho}</span> → <b>{e.correcao}</b></div>
                  <div className="text-suave text-[13px] mt-1">{e.motivo}</div>
                </Card>
              ))}
            </>
          )}

          <Secao>Repertório</Secao>
          <Card className="text-[14px]">{a.repertorio}</Card>

          {a.pontosFortes.length > 0 && (<><Secao>Pontos fortes</Secao><Card className="text-[14px]"><ul className="list-disc pl-5 space-y-1">{a.pontosFortes.map((x) => <li key={x}>{x}</li>)}</ul></Card></>)}
          {a.melhorias.length > 0 && (<><Secao>Para melhorar</Secao><Card className="text-[14px]"><ul className="list-disc pl-5 space-y-1">{a.melhorias.map((x) => <li key={x}>{x}</li>)}</ul></Card></>)}
          {a.reescritas.length > 0 && (
            <>
              <Secao>{a.reescritas.some((x) => x.mudanca) ? 'Prioridades' : 'Trechos reescritos'}</Secao>
              {a.reescritas.map((x, i) => (
                <Card key={i} className="text-[14px]">
                  {x.mudanca && <div className="font-semibold mb-1.5">{i + 1}. {x.mudanca}</div>}
                  <div className="text-suave line-through decoration-1">{x.original}</div>
                  <div className="mt-1.5">{x.sugestao}</div>
                </Card>
              ))}
            </>
          )}
          <div className="text-suave text-[11px] mt-1">Correção estimada por IA ({a.modelo}). Use como treino, não como nota oficial.</div>
        </>
      )}

      <Secao>Seu texto</Secao>
      <button onClick={() => setVerTexto((v) => !v)} className="text-suave text-sm mb-2">{verTexto ? 'Ocultar' : 'Mostrar'} o texto com as linhas ›</button>
      {verTexto && (
        <Card className="text-[14px] leading-relaxed">
          {linhas.map((l, i) => (
            <div key={i} className={`flex gap-2 ${linhasComErro.has(i + 1) ? 'bg-[#3a1d20] -mx-1 px-1 rounded' : ''}`}>
              <span className="text-suave w-6 shrink-0 text-right text-[12px] pt-0.5">{i + 1}</span><span>{l || ' '}</span>
            </div>
          ))}
        </Card>
      )}

      <div className="grid grid-cols-2 gap-2 mt-3">
        <Botao variante="secundario" onClick={() => nav(`/redacao/escrever?id=${r.id}`)}>Editar e corrigir de novo</Botao>
        <Botao variante="secundario" onClick={excluir}>Excluir</Botao>
      </div>
    </>
  )
}
