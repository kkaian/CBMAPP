"""Confere as contas dos rascunhos de questões (linhas "% ").

Uso: python3 scripts/conferir-contas.py rascunho.txt [...]

Cada linha é uma expressão Python: um valor verdadeiro, ou uma tupla em que o primeiro item (a alternativa certa)
é verdadeiro e os demais (as erradas, na ordem do rascunho) são falsos.
"""
import re, sys
from fractions import Fraction as F
from itertools import combinations, permutations, product
from math import *  # noqa: F403

def perto(a, b, tol=1e-9):
    return abs(a - b) <= tol

ruins = 0
for arq in sys.argv[1:]:
    blocos = re.split(r"^## ", open(arq, encoding="utf8").read(), flags=re.M)[1:]
    sem = []
    for n, b in enumerate(blocos, 1):
        contas = [l[2:] for l in b.split("\n") if l.startswith("% ")]
        if not contas and " calculo " in b.split("\n")[0] + " ": sem.append(n)
        for c in contas:
            try: r = eval(c)
            except Exception as e: r = e
            ok = (r[0] and not any(r[1:])) if isinstance(r, tuple) else r is True or r == True  # noqa: E712
            if not ok: ruins += 1; print(f"{arq} questão {n}: {c} -> {r}")
    print(f"{arq}: {len(blocos)} questões" + (f"; cálculo sem conta: {sem}" if sem else ""))
sys.exit(1 if ruins else 0)
