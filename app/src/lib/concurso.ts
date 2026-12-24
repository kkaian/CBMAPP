import { somarDias } from './datas'
import type { RegistroRedacao, RegistroSimulado } from './types'

// O app atende dois concursos. Cada um tem edital, banco, diagnóstico, XP e histórico próprios.
// - ativo: o que está aberto agora (vale até fechar o app)
// - principal: o que abre sempre. Quem nunca escolheu fica no CBMAL.
// Os códigos do CBMPE começam com "PE" (PEFIS-05), e é isso que separa os dados dos dois.
export type ConcursoId = 'cbmal' | 'cbmpe'

export interface Concurso {
  id: ConcursoId
  sigla: string
  nome: string
  cargo: string
  banca: string
  indice: string
  dataProva: string // igual à do edital (o build confere)
  multipla: boolean // múltipla escolha de A a E (senão, Certo ou Errado)
  erroAnula: boolean // item errado anula um certo
  itensProva: number
  limiteCompletoMs: number
  mini: { dist: Record<string, number>; limiteMs: number }
  porItemMs: number // ritmo dos simulados menores
  ordemCaderno: string[]
  resumoProva: string
  cobraMetas: boolean // meta não cumprida tira XP
  inicioMetas: { dia: string; semana: string; trilha: string; mes: string } // nada antes destas datas é cobrado
  minRespostas: number // respostas no tópico para o status aparecer
  janela: number // quantas respostas, das mais recentes do tópico, entram na porcentagem de acerto
  metaPadrao: number // meta diária de quem nunca mudou
  chaveMeta: string // cada concurso guarda a sua meta
  redacao: { materia: string; max: number; minimo: number; linhasMin: number; linhasMax: number; porCriterio: boolean; metas: number[] }
}

const MIN = 60_000

export const CONCURSOS: Record<ConcursoId, Concurso> = {
  cbmal: {
    id: 'cbmal', sigla: 'CBMAL', nome: 'Bombeiros de Alagoas', cargo: 'Praça Combatente', banca: 'Cebraspe', indice: '/data/index.json', dataProva: '2027-01-24',
    multipla: false, erroAnula: true, itensProva: 120, limiteCompletoMs: 270 * MIN,
    mini: { dist: { PT: 3, ING: 1, INF: 2, MAT: 2, RLM: 2, LEG: 1, CDH: 1, FIS: 5, QUI: 5, BIO: 5, MEC: 3 }, limiteMs: 40 * MIN },
    porItemMs: 80_000,
    // P1 primeiro, na ordem do caderno do Cebraspe; depois P2
    ordemCaderno: ['PT', 'ING', 'INF', 'MAT', 'RLM', 'LEG', 'CDH', 'FIS', 'QUI', 'BIO', 'MEC'],
    resumoProva: '120 itens (50 da P1 + 70 da P2) · 4h30', cobraMetas: true,
    // A cobrança começou em 29/10/2026: dias a partir dali, a semana em andamento (26/10 a 1/11) e os meses a partir
    // de novembro. A trilha passou de mensal a semanal em 4/11/2026 e é cobrada a partir da semana de 2/11.
    inicioMetas: { dia: '2026-10-29', semana: '2026-10-26', trilha: '2026-11-02', mes: '2026-11' },
    minRespostas: 10, janela: 30, metaPadrao: 40, chaveMeta: 'metaDiaria',
    redacao: { materia: 'RED', max: 30, minimo: 15, linhasMin: 0, linhasMax: 30, porCriterio: false, metas: [15, 18, 20, 22, 25, 28] },
  },
  cbmpe: {
    id: 'cbmpe', sigla: 'CBMPE', nome: 'Bombeiros de Pernambuco', cargo: 'Soldado', banca: 'AOCP', indice: '/data/index-cbmpe.json', dataProva: '2027-02-28',
    multipla: true, erroAnula: false, itensProva: 60, limiteCompletoMs: 240 * MIN, // a prova tem 5h com a redação: 1h fica para ela
    mini: { dist: { PEPT: 5, PEINF: 3, PEMAT: 5, PERLM: 2, PEFIS: 3, PEBIO: 2, PEDCO: 5, PEATU: 3, PEHIS: 2 }, limiteMs: 75 * MIN },
    porItemMs: 150_000,
    ordemCaderno: ['PEPT', 'PEINF', 'PEMAT', 'PERLM', 'PEFIS', 'PEBIO', 'PEDCO', 'PEATU', 'PEHIS'],
    resumoProva: '60 questões (30 + 10 + 20) · 4h, já descontada 1h para a redação', cobraMetas: true,
    // Ligada em 23/12/2026, com o banco completo: vale do dia seguinte, da primeira semana inteira e do primeiro mês inteiro.
    inicioMetas: { dia: '2026-12-24', semana: '2026-12-28', trilha: '2026-12-28', mes: '2027-01' },
    minRespostas: 10, janela: 20, metaPadrao: 20, chaveMeta: 'metaDiaria.cbmpe',
    redacao: { materia: 'PERED', max: 40, minimo: 12, linhasMin: 15, linhasMax: 20, porCriterio: true, metas: [12, 20, 25, 30, 34, 38] },
  },
}

const CHAVE_PRINCIPAL = 'cbmapp.concurso.principal'
const CHAVE_PENDENTE = 'cbmapp.concurso.pendente' // escolha feita aqui que ainda não chegou à conta
const CHAVE_ATIVO = 'cbmapp.concurso.ativo' // sessionStorage: some ao fechar o app

const valido = (v: unknown): ConcursoId | null => (v === 'cbmal' || v === 'cbmpe' ? v : null)
function ler(onde: 'localStorage' | 'sessionStorage', chave: string) {
  try { return window[onde].getItem(chave) } catch { return null }
}
function gravar(onde: 'localStorage' | 'sessionStorage', chave: string, v: string | null) {
  try { if (v === null) window[onde].removeItem(chave); else window[onde].setItem(chave, v) } catch { /* armazenamento indisponível */ }
}

export const lerPrincipal = (): ConcursoId => valido(ler('localStorage', CHAVE_PRINCIPAL)) ?? 'cbmal'
const escolhidoNaSessao = () => valido(ler('sessionStorage', CHAVE_ATIVO))

// Fixo durante a vida da página: trocar recarrega o app, então nada dos dois se mistura na tela.
export const concurso: Concurso = CONCURSOS[escolhidoNaSessao() ?? lerPrincipal()]

export function abrirConcurso(id: ConcursoId) {
  gravar('sessionStorage', CHAVE_ATIVO, id)
  window.location.hash = '#/'
  window.location.reload()
}

export function guardarPrincipal(id: ConcursoId, pendente: boolean) {
  gravar('localStorage', CHAVE_PRINCIPAL, id)
  gravar('localStorage', CHAVE_PENDENTE, pendente ? '1' : null)
}
export const principalPendente = () => ler('localStorage', CHAVE_PENDENTE) === '1'

// Principal que veio da conta (outro aparelho). Devolve true se a página precisa recarregar para abrir nele.
export function receberPrincipal(v: unknown): boolean {
  const id = valido(v) ?? 'cbmal'
  if (id !== lerPrincipal()) gravar('localStorage', CHAVE_PRINCIPAL, id)
  return !escolhidoNaSessao() && concurso.id !== id
}

export function esquecerConcurso() {
  gravar('localStorage', CHAVE_PRINCIPAL, null)
  gravar('localStorage', CHAVE_PENDENTE, null)
  gravar('sessionStorage', CHAVE_ATIVO, null)
}

// ---------- separação dos dados ----------

export const concursoDoCodigo = (codigo: string): ConcursoId => (codigo.startsWith('PE') ? 'cbmpe' : 'cbmal')
export const doConcurso = <T extends { topico: string }>(lista: T[], id: ConcursoId = concurso.id) => lista.filter((x) => concursoDoCodigo(x.topico) === id)
// simulados e redações antigos não têm o campo: são do CBMAL
export const registrosDoConcurso = <T extends Pick<RegistroSimulado | RegistroRedacao, 'concurso'>>(lista: T[], id: ConcursoId = concurso.id) => lista.filter((x) => (x.concurso ?? 'cbmal') === id)

export const outroConcurso: Concurso = CONCURSOS[concurso.id === 'cbmal' ? 'cbmpe' : 'cbmal']

// Véspera (descanso) e dia da prova: não cobram meta nem quebram a sequência. Estudar neles continua valendo XP.
const livresDe = (c: Concurso) => [somarDias(c.dataProva, -1), c.dataProva]
const LIVRES_DAQUI = new Set(livresDe(concurso))
export const DIAS_LIVRES = new Set(Object.values(CONCURSOS).flatMap(livresDe))
// a folga da outra prova só vale para quem também estuda para ela
export const ehDiaLivre = (dia: string, estudaOsDois: boolean) => (estudaOsDois ? DIAS_LIVRES : LIVRES_DAQUI).has(dia)

export const ehCompleto = (s: Pick<RegistroSimulado, 'itens' | 'concurso'>) => s.itens.length >= CONCURSOS[s.concurso ?? 'cbmal'].itensProva
