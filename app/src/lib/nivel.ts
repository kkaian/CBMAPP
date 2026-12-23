import type { Questao } from './types'

// Mistura de fáceis, médias e difíceis de um simulado, em porcentagem. null = sorteio livre, sem olhar o nível.
export type Mistura = [number, number, number]
export type Nivel = 1 | 2 | 3
export const NOMES_NIVEL: Record<Nivel, string> = { 1: 'fáceis', 2: 'médias', 3: 'difíceis' }

export const PRESETS: { id: string; nome: string; mistura: Mistura | null; sobre: string }[] = [
  { id: 'livre', nome: 'Livre', mistura: null, sobre: 'sorteio sem olhar o nível' },
  { id: 'leve', nome: 'Leve', mistura: [50, 40, 10], sobre: 'para pegar ritmo ou voltar a uma matéria' },
  { id: 'equilibrado', nome: 'Equilibrado', mistura: [20, 50, 30], sobre: 'um pouco de tudo, com mais questões médias' },
  { id: 'puxado', nome: 'Puxado', mistura: [0, 40, 60], sobre: 'sem fáceis e com mais difíceis que médias' },
  { id: 'dificeis', nome: 'Só difíceis', mistura: [0, 0, 100], sobre: 'apenas questões difíceis' },
]

export const textoMistura = (m: Mistura) => ([1, 2, 3] as Nivel[]).filter((d) => m[d - 1] > 0).map((d) => `${m[d - 1]}% ${NOMES_NIVEL[d]}`).join(' · ')

// Nome curto que entra no título do simulado e no histórico
export function rotuloMistura(m: Mistura | null): string {
  if (!m) return ''
  const p = PRESETS.find((x) => x.mistura?.every((v, i) => v === m[i]))
  if (p) return ` · ${p.nome.toLowerCase()}`
  const so = m.indexOf(100)
  return so >= 0 ? ` · só ${NOMES_NIVEL[(so + 1) as Nivel]}` : ` · ${m.join('/')}`
}

// Reparte n questões pelas porcentagens, sem sobrar nem faltar (maiores restos).
export function repartir(n: number, pesos: number[]): number[] {
  const soma = pesos.reduce((s, x) => s + x, 0)
  if (!soma) return pesos.map(() => 0)
  const exato = pesos.map((p) => (n * p) / soma)
  const cotas = exato.map(Math.floor)
  const ordem = exato.map((x, i) => ({ i, r: x - cotas[i] })).sort((a, b) => b.r - a.r || pesos[b.i] - pesos[a.i])
  for (let k = 0, falta = n - cotas.reduce((s, x) => s + x, 0); k < falta; k++) cotas[ordem[k].i]++
  return cotas
}

// Reparte as cotas do simulado inteiro entre as matérias, fechando ao mesmo tempo o tamanho de cada matéria e o total de cada nível.
// Arredondar matéria por matéria desviaria do pedido: 4 questões a 20% dariam sempre 1 fácil.
export function cotasPorMateria(tamanhos: number[], mistura: Mistura): number[][] {
  let resta = repartir(tamanhos.reduce((s, x) => s + x, 0), mistura)
  return tamanhos.map((n) => {
    const c = repartir(n, resta)
    resta = resta.map((x, i) => x - c[i])
    return c
  })
}

// Quantas questões dá para usar mantendo a mistura, com o que existe em cada nível.
export function maximoComMistura(n: number, disponiveis: number[], mistura: Mistura | null): number {
  if (!mistura) return Math.min(n, disponiveis.reduce((s, x) => s + x, 0))
  for (let k = n; k > 0; k--) if (repartir(k, mistura).every((c, i) => c <= disponiveis[i])) return k
  return 0
}

export const contarNiveis = (qs: Pick<Questao, 'dificuldade'>[]) => ([1, 2, 3] as Nivel[]).map((d) => qs.filter((q) => q.dificuldade === d).length)

// Ajuste de um nível em passos: a diferença sai (ou entra) dos outros dois, do maior para o menor.
export function ajustar(m: Mistura, nivel: number, passo: number): Mistura {
  const novo = [...m] as Mistura
  const alvo = Math.max(0, Math.min(100, m[nivel] + passo))
  let dif = alvo - m[nivel]
  novo[nivel] = alvo
  const outros = [0, 1, 2].filter((i) => i !== nivel).sort((a, b) => m[b] - m[a])
  for (const i of outros) {
    const tira = dif > 0 ? Math.min(novo[i], dif) : dif
    novo[i] -= tira
    dif -= tira
  }
  return novo
}
