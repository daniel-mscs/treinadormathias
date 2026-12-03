"""Acha o melhor ponto de loop de um vídeo (o quadro final mais parecido com o inicial).

Uso: python3 -I scripts/loop.py video.mp4 [min_segundos]
Imprime "inicio fim" em segundos. Usado pelo scripts/exercicio.sh.
"""
import subprocess
import sys

import numpy as np

video = sys.argv[1]
minimo = float(sys.argv[2]) if len(sys.argv) > 2 else 3.0
qps = 24
L = 48
bruto = subprocess.run(
    ['ffmpeg', '-v', 'error', '-i', video, '-vf', f'fps={qps},scale={L}:{L},format=gray', '-f', 'rawvideo', '-'],
    capture_output=True, check=True,
).stdout
q = np.frombuffer(bruto, np.uint8).reshape(-1, L, L).astype(np.float32)
n = len(q)
# o loop precisa ter a repetição inteira: dentro dele o corpo tem que se
# afastar bastante do quadro inicial (senão ele escolhe um trecho parado)
melhor = (1e18, 0, n - 1)
for a in range(0, min(n, qps * 2)):  # começo nos 2 primeiros segundos
    dif = ((q - q[a]) ** 2).mean(axis=(1, 2))
    longe = np.maximum.accumulate(dif[a:])  # o quanto já se afastou até cada quadro
    teto = dif[a:].max()
    for b in range(a + int(minimo * qps), n):
        if longe[b - a] < 0.6 * teto:
            continue
        # e voltou pra perto do começo
        if dif[b] < melhor[0]:
            melhor = (float(dif[b]), a, b)
_, a, b = melhor
print(f'{a / qps:.3f} {b / qps:.3f}')
