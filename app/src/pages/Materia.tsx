import { useNavigate, useParams } from 'react-router-dom'
import { EscolherQuantidade, useQuantidade } from '../components/Quantidade'
import { Botao, Cabecalho, Card, Carregando, StatusPill } from '../components/ui'
import { concurso } from '../lib/concurso'
import { useIndice } from '../lib/conteudo'
import { diagnosticoPorTopico } from '../lib/stats'
import { useRespostas } from '../lib/useDados'

export default function Materia() {
  const { cod = '' } = useParams()
  const { dados: ind } = useIndice()
  const respostas = useRespostas()
  const nav = useNavigate()
  const [qtd, setQtd] = useQuantidade(15)
  if (!ind || !respostas) return <Carregando />
  const m = ind.edital.materias.find((x) => x.codigo === cod)
  if (!m) return <Carregando texto="Matéria não encontrada." />

  const diag = diagnosticoPorTopico(respostas.filter((r) => r.materia === cod))
  const itensMateria = m.topicos.reduce((s, t) => s + (ind.resumo[t.codigo]?.itens ?? 0), 0)

  return (
    <>
      <Cabecalho titulo={m.nome} sub={m.codigo === concurso.redacao.materia ? `${concurso.redacao.max} pontos · treino de técnica` : concurso.multipla ? `Bloco ${m.prova} · ${m.itensProva} questões na prova` : `${m.prova} · ~${m.itensProva} itens na prova`} />
      {m.codigo === concurso.redacao.materia && <Botao variante="secundario" to="/redacao" className="mb-2.5">✍️ Temas, modelos e correção</Botao>}
      {itensMateria > 0 && (
        <Card>
          <EscolherQuantidade max={itensMateria} valor={Math.min(qtd, itensMateria)} onChange={setQtd} />
          <Botao to={`/quiz?modo=materia&m=${cod}&n=${Math.min(qtd, itensMateria)}`}>Treinar {m.nome} · {Math.min(qtd, itensMateria)} itens misturados</Botao>
        </Card>
      )}
      {m.topicos.map((t) => {
        const d = diag[t.codigo]
        const itens = ind.resumo[t.codigo]?.itens ?? 0
        return (
          <Card key={t.codigo} onClick={() => nav(`/t/${t.codigo}`)}>
            <div className="text-suave text-xs">{t.codigo}</div>
            <div className="font-semibold leading-snug mb-1.5">{t.nome}</div>
            <div className="flex flex-wrap gap-1.5 items-center">
              <StatusPill status={d?.status ?? 'semdados'} acerto={d?.acerto} />
              <span className="text-suave text-xs">{itens} itens · {d?.respondidas ?? 0} respostas{ind.temConteudo[t.codigo] ? ' · 📖 resumo' : ''}</span>
            </div>
          </Card>
        )
      })}
    </>
  )
}
