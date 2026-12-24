import { useLiveQuery } from 'dexie-react-hooks'
import { concurso, doConcurso, registrosDoConcurso } from './concurso'
import { db, lerConfig } from './db'

// Dados de progresso do aparelho, só do concurso aberto, atualizados automaticamente quando mudam.
export function useRespostas() {
  return useLiveQuery(async () => doConcurso(await db.respostas.orderBy('criadaEm').toArray()), [])
}

// Dos dois concursos: a sequência de dias e a meta diária contam o estudo em qualquer um deles.
export function useTodasRespostas() {
  return useLiveQuery(() => db.respostas.orderBy('criadaEm').toArray(), [])
}

export function useRevisoes() {
  return useLiveQuery(async () => doConcurso(await db.revisoes.toArray()), [])
}

export function useLeituras() {
  return useLiveQuery(async () => doConcurso(await db.leituras.toArray()), [])
}

export function useSimuladosConcluidos() {
  return useLiveQuery(async () => registrosDoConcurso(await db.simulados.where('status').equals('concluido').toArray()), [])
}

export function useRedacoes() {
  return useLiveQuery(async () => registrosDoConcurso(await db.redacoes.toArray()), [])
}

export function usePlanos() {
  return useLiveQuery(() => db.planos.toArray(), [])
}

export function useMetaDiaria() {
  return useLiveQuery(() => lerConfig<number>(concurso.chaveMeta, concurso.metaPadrao), []) ?? concurso.metaPadrao
}
