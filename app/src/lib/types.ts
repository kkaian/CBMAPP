import type { ConcursoId } from './concurso'

// CBMAL: 'C' ou 'E'. CBMPE: a letra da alternativa, sempre minúscula, para não confundir com C, E e B.
export type Letra = 'a' | 'b' | 'c' | 'd' | 'e'
export type Gabarito = 'C' | 'E' | Letra
export type Resposta = Gabarito | 'B' // B = em branco
export type Confianca = 'certeza' | 'duvida' | 'chute'
export type Armadilha = 'numero' | 'absoluto' | 'inversao' | 'competencia' | 'excecao' | 'outro'

export interface Questao {
  id: string
  topico: string
  grupo?: string
  enunciado: string
  gabarito: Gabarito
  alternativas?: Record<Letra, string> // só na múltipla escolha
  comentario: string
  dificuldade: 1 | 2 | 3
  tipo: 'conceito' | 'calculo' | 'situacao' | 'interpretacao'
  armadilha?: Armadilha | null
  origem: string
  status: 'ok' | 'revisar'
}

export interface Grupo {
  id: string
  texto: string
}

export interface ConteudoTopico {
  resumo?: string
  teoria?: string
  manias?: string
}

export interface Topico {
  codigo: string
  nome: string
  reaproveita?: string[] // CBMPE: tópicos do CBMAL de onde veio o conteúdo
  falta?: string // CBMPE: o que o edital pede e o conteúdo ainda não cobre
}

export interface Materia {
  codigo: string
  nome: string
  prova: string // código em Edital.provas
  itensProva: number
  exatas: boolean
  metaPorTopico: number
  topicos: Topico[]
}

export interface Edital {
  concurso: string
  cargo: string
  banca: string
  dataProva: string
  provas: { codigo: string; nome: string; itens: number; minimo: number }[]
  minimoTotal: number
  materias: Materia[]
}

export interface IndiceConteudo {
  versao: string
  edital: Edital
  resumo: Record<string, { itens: number; revisar: number; dif?: number[] }> // dif: questões fáceis, médias e difíceis
  temConteudo: Record<string, boolean>
}

export interface TemaRedacao {
  id: number
  eixo: string // tópico RED-xx
  titulo: string
  ganchos: string[]
  comandos: string[]
  caiu?: string // prova em que o tema já foi pedido
  motivadores?: { texto: string; fonte: string }[]
}

export interface Repertorio {
  id: string
  nome: string
  obra: string
  ano: number
  coringa?: boolean
  quem: string
  contexto: string
  ideia: string
  conceitos: { termo: string; explicacao: string }[]
  encaixa: string[]
  aplicacoes: { tema: string; frase: string }[]
  citacoes: { texto: string; situacao: string; nota: string }[]
  cuidados: string
}

export interface RedacaoModelo {
  id: number
  tema?: number // id em temas.json
  titulo: string
  repertorio: string[]
  paragrafos: { papel: string; texto: string; nota: string }[]
  destaques: string[]
}

export interface DadosMateria {
  questoes: Questao[]
  grupos: Grupo[]
  conteudos: Record<string, ConteudoTopico>
  temas?: TemaRedacao[]
  repertorio?: Repertorio[]
  modelos?: RedacaoModelo[]
}

// ---- registros locais (IndexedDB) e no Supabase ----

export type ModoEstudo = 'treino' | 'revisao' | 'relampago' | 'simulado' | 'trilha' | 'duvidas'

export interface RegistroResposta {
  id: string
  itemId: string
  topico: string
  materia: string
  resposta: Resposta
  correta: 0 | 1 | null // null = em branco
  confianca: Confianca | null
  armadilha: Armadilha | null
  tempoMs: number
  modo: ModoEstudo
  criadaEm: string // ISO
  sincronizada: 0 | 1
}

export interface RegistroRevisao {
  itemId: string
  topico: string
  etapa: number // índice em INTERVALOS
  proxima: string | null // AAAA-MM-DD; null = saiu do caderno
  atualizadaEm: string
  sincronizada: 0 | 1
}

export interface RegistroLeitura {
  id: string
  topico: string
  aba: 'resumo' | 'teoria'
  criadaEm: string
  sincronizada: 0 | 1
}

// ---- simulados ----

export type TipoSimulado = 'drive' | 'completo' | 'mini' | 'fracos' | 'materias'

export interface RespostaSimulado {
  r: Resposta
  c: Confianca | null
}

export interface RegistroSimulado {
  id: string
  concurso?: ConcursoId // ausente = cbmal
  tipo: TipoSimulado
  titulo: string
  itens: string[] // ids na ordem da prova
  respostas: Record<string, RespostaSimulado> // só os itens marcados (C, E ou branco)
  tempos: Record<string, number> // tempo acumulado em cada item (ms)
  limiteMs: number
  gastoMs: number // tempo de prova (só conta com a tela aberta)
  atual: number // índice do item em que parou
  status: 'andamento' | 'concluido' | 'descartado'
  iniciadoEm: string
  concluidoEm: string | null
  resumo?: { nota: number; itens: number; passou: boolean } // gravado ao entregar, para o histórico
  atualizadaEm: string
  sincronizada: 0 | 1
}

// ---- redações escritas pelo usuário ----

export type TipoErro = 'grafia' | 'morfossintaxe' | 'propriedade vocabular'

// Campos opcionais: as correções antigas, salvas antes das regras novas, não têm.
export interface AvaliacaoIA {
  fugaAoTema: boolean
  criterios?: { nome: string; nota: number; maximo: number; comentario: string; faltou: string }[] // AOCP: a nota é a soma deles
  estrutura: { nota: number; maximo: number; comentario: string; falhas?: { falha: string; desconto: number }[] }
  comandos: { comando: string; partes?: string[]; atendido: 'sim' | 'parcial' | 'superficial' | 'nao'; nota: number; maximo: number; comentario: string; faltou?: string; erroConteudo?: string }[]
  erros: { linha: number; trecho: string; correcao: string; tipo: TipoErro; explicacao: string }[]
  riscos?: { linha: number; trecho: string; correcao: string; motivo: string }[] // divergem entre corretores: não somam ao NE
  repertorio: string
  pontosFortes: string[]
  melhorias: string[]
  reescritas: { mudanca?: string; original: string; sugestao: string }[]
  nc: number
  modelo: string
}

export interface RegistroRedacao {
  id: string
  concurso?: ConcursoId // ausente = cbmal
  temaId: number | null // id em temas.json; null = tema próprio
  tema: string
  comandos: string[]
  texto: string // uma linha da folha por linha
  origem: 'rascunho' | 'ia' | 'manual'
  avaliacao: AvaliacaoIA | null
  errosRecusados: number[] // índices de avaliacao.erros que o usuário não considerou erro
  nc: number | null
  ne: number | null
  npd: number | null
  criadaEm: string
  atualizadaEm: string
  excluida?: boolean
  sincronizada: 0 | 1
}

// ---- plano de estudos (calendário) ----

export type TipoMeta = 'topico' | 'questoes' | 'trilha' | 'simulado' | 'redacao' | 'livre'

export interface MetaPlano {
  id: string
  tipo: TipoMeta
  topico?: string // topico: o que ler; questoes: de onde (sem tópico nem matéria = qualquer uma)
  materia?: string
  n?: number // questoes: quantas
  completo?: boolean // simulado: só vale o completo
  tema?: number // redacao: id do tema (o título fica em texto)
  texto?: string // livre
  feito?: boolean // livre: marcada à mão (as outras se cumprem sozinhas, pelo que foi estudado)
}

// Missão criada pela pessoa, que se repete a cada dia, semana ou mês.
export interface MissaoPessoal {
  id: string
  texto: string
  periodo: 'dia' | 'semana' | 'mes'
  criadaEm: string
  concluidas: string[] // chaves dos períodos em que foi marcada (dia, semana ou mês)
  excluida?: boolean
}

// Uma linha por dia e concurso com as metas ("cbmpe:2026-12-24") uma por dia com o diário ("geral:2026-12-24")
// e uma por missão pessoal ("missao:<id>", com dia vazio).
export interface RegistroPlano {
  id: string
  dia: string // AAAA-MM-DD
  metas: MetaPlano[]
  nota: string
  preparo: string[] // véspera da prova: itens já conferidos
  missao?: MissaoPessoal
  atualizadaEm: string
  sincronizada: 0 | 1
}
