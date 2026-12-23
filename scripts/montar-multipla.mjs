// Converte um rascunho de texto em questões de múltipla escolha (formato do CBMPE).
//
// Uso: node scripts/montar-multipla.mjs rascunho.txt PEPT-03 conteudo/cbmpe/PEPT/questoes-PEPT-03.json
//
// Um quarto argumento dá o número da primeira questão (para acrescentar um lote): … questoes-PEPT-03-b.json 13
//
// Cada questão do rascunho:
//   ## 2 conceito inversao g=PEPT-T1 fixo      dificuldade, tipo, armadilha ("-" = nenhuma), texto-base e "fixo" (opcionais)
//   Enunciado, em uma ou mais linhas.
//   = alternativa certa || por que está certa
//   - alternativa errada || por que está errada   (quatro)
//   > comentário livre (obrigatório nas "fixo")
//   % conta em Python que confirma o gabarito (não vai para o app; conferida por scripts/conferir-contas.py)
//
// As alternativas são embaralhadas de modo que o gabarito fique dividido entre as cinco letras. Com "fixo"
// (assertivas I, II e III; sequências V/F) a ordem do rascunho é mantida. O comentário já sai com a letra certa.
import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const [arq, topico, saida, inicio = '1'] = process.argv.slice(2)
const L = ['A', 'B', 'C', 'D', 'E']
const peso = (t) => createHash('sha1').update(t).digest('hex')
const falha = (n, m) => { console.error(`${topico} questão ${n}: ${m}`); process.exit(1) }

const itens = readFileSync(arq, 'utf8').split(/^## /m).slice(1).map((bloco, i) => {
  const [cab, ...linhas] = bloco.trimEnd().split('\n')
  const [dif, tipo, armadilha, ...resto] = cab.trim().split(/\s+/)
  const q = { n: i + 1, dif: Number(dif), tipo, armadilha: armadilha === '-' ? null : armadilha, fixo: resto.includes('fixo'), grupo: resto.find((x) => x.startsWith('g='))?.slice(2), enun: [], alt: [], livre: [] }
  for (const l of linhas) {
    const m = l.match(/^([=-]) (.+)$/)
    if (m) { const [texto, motivo] = m[2].split(' || '); q.alt.push({ certa: m[1] === '=', texto: texto.trim(), motivo: motivo?.trim() }) }
    else if (l.startsWith('> ')) q.livre.push(l.slice(2))
    else if (l.startsWith('% ')) continue // conta de conferência, lida por scripts/conferir-contas.py
    else if (!q.alt.length) q.enun.push(l)
    else if (l.trim()) falha(i + 1, `linha solta: ${l}`)
  }
  if (q.alt.length !== 5 || q.alt.filter((a) => a.certa).length !== 1) falha(i + 1, 'precisa de 5 alternativas e 1 certa')
  if (new Set(q.alt.map((a) => a.texto)).size !== 5) falha(i + 1, 'alternativas repetidas')
  if (q.fixo ? !q.livre.length : q.alt.some((a) => !a.motivo)) falha(i + 1, 'falta explicação')
  return q
})

// as de ordem fixa já ocupam uma letra; as outras vão para a letra menos usada
const uso = Object.fromEntries(L.map((l) => [l, 0]))
for (const q of itens) if (q.fixo) uso[L[q.alt.findIndex((a) => a.certa)]]++
const questoes = itens.map((q) => {
  let alt = q.alt
  if (!q.fixo) {
    const letra = [...L].sort((a, b) => uso[a] - uso[b] || peso(topico + q.n + a).localeCompare(peso(topico + q.n + b)))[0]
    uso[letra]++
    alt = q.alt.filter((a) => !a.certa).sort((a, b) => peso(a.texto).localeCompare(peso(b.texto)))
    alt.splice(L.indexOf(letra), 0, q.alt.find((a) => a.certa))
  }
  const certa = alt.findIndex((a) => a.certa)
  const errados = alt.map((a, i) => (i !== certa && a.motivo ? `- **${L[i]}:** ${a.motivo}` : null)).filter(Boolean)
  const comentario = [`**Gabarito: ${L[certa]}.** ${[alt[certa].motivo, ...q.livre].filter(Boolean).join('\n\n')}`, errados.join('\n')].filter(Boolean).join('\n\n')
  return {
    id: `${topico}-${String(q.n + Number(inicio) - 1).padStart(4, '0')}`, topico, ...(q.grupo ? { grupo: q.grupo } : {}), enunciado: q.enun.join('\n').trim(),
    alternativas: Object.fromEntries(alt.map((a, i) => [L[i], a.texto])), gabarito: L[certa], comentario,
    dificuldade: q.dif, tipo: q.tipo, armadilha: q.armadilha, origem: 'inedita', status: 'ok',
  }
})
writeFileSync(saida, JSON.stringify(questoes, null, 1) + '\n')
const maisLonga = questoes.filter((q) => L.every((l) => q.alternativas[l].length <= q.alternativas[q.gabarito].length)).length
console.log(`${topico}: ${questoes.length} questões · ${L.map((l) => l + uso[l]).join(' ')} · certa é a mais longa em ${maisLonga} · dificuldade ${[1, 2, 3].map((d) => questoes.filter((q) => q.dificuldade === d).length).join('/')}`)
