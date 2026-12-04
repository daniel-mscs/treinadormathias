#!/usr/bin/env python3
"""Catálogo de exercícios (os "menos usados") a partir do pacote de GIFs da
Gym visual que o Daniel comprou (pastas por grupo muscular).

Uso:  python3 scripts/catalogo.py "/caminho/gif exercicios"

Pra cada GIF: tira as poses limpas (os quadros que ficam parados no GIF, ou
um a cada 6 quando o GIF não para), junta com transição suave em
public/ex/x/<chave>.mp4 (540x540, loop) + .webp (capa), e escreve a lista em
src/app/catalogo.js. Os 24 principais ficam em VIDEOS (movimentos.js) e não
entram aqui.
"""
import json
import os
import re
import subprocess
import sys
import tempfile
import unicodedata

RAIZ = sys.argv[1]
DEST = 'public/ex/x'
os.makedirs(DEST, exist_ok=True)

GRUPOS = {
    'ABDOMEN E CORE': 'Abdômen e core',
    'BÍCEPS E ANTE BRAÇO': 'Bíceps e antebraço',
    'COSTAS E TRAPEZIO': 'Costas e trapézio',
    'OMBRO': 'Ombro',
    'PANTURRILHA': 'Panturrilha',
    'PEITORAL': 'Peitoral',
    'PERNAS': 'Pernas',
    'TRÍCEPS': 'Tríceps',
}

# já são os principais (VIDEOS) ou são cópia de outro arquivo
FORA = {
    'PEITORAL/Supino barra.gif',
    'COSTAS E TRAPEZIO/Puxada alta tradicional.gif',
    'PERNAS/Elevação pélvica.gif',
    'PERNAS/Cadeira flexora.gif',
    'PANTURRILHA/Panturrilha em pé máquina.gif',
    'PERNAS/Agachamento frontal 02.gif',
    'PEITORAL/plyometric-push-ups.gif',
    'PERNAS/Levantamento terra.gif',
    'PERNAS/Cadeira extensora.gif',
    'PERNAS/Cadeira abdutora.gif',
    'PERNAS/Leg press 45.gif',
    'PERNAS/Agachamento sumo com halter.gif',
    'PERNAS/Stiff.gif',
    'BÍCEPS E ANTE BRAÇO/Rosca direta.gif',
    'COSTAS E TRAPEZIO/Remada curvada pronada.gif',
    'COSTAS E TRAPEZIO/Remada serrote.gif',
    'COSTAS E TRAPEZIO/Barra fixa pegada aberta.gif',
    'OMBRO/Desenvolvimento com halteres.gif',
    'TRÍCEPS/Triceps pulley.gif',
    'ABDOMEN E CORE/Prancha.gif',
    'BÍCEPS E ANTE BRAÇO/prone-incline-dumbbell-curl (1).gif',
    'PANTURRILHA/standing-calf-raise (1).gif',
    'TRÍCEPS/Triceps testa polia alta (1).gif',
    'TRÍCEPS/weighted-dips.gif',
    'COSTAS E TRAPEZIO/DIETA (4).png',
}

# nomes em inglês (arquivos do pacote com nome de site) e correções
NOMES = {
    'ball-sit-up': 'Abdominal na bola',
    'conventional-sit-up': 'Abdominal completo no solo',
    'crunch-floor': 'Abdominal curto no solo',
    'crunch': 'Abdominal curto',
    'dragon-flag': 'Dragon flag',
    'frog-crunch': 'Abdominal sapo',
    'v-sit-ups': 'Abdominal canivete (V-up)',
    'weightedsitups': 'Abdominal com carga',
    'arm-blaster-benefits': 'Rosca com arm blaster',
    'barbell-curl': 'Rosca direta com barra reta',
    'bayesian-curl': 'Rosca bayesiana no cabo',
    'bicep-curl-machine': 'Rosca bíceps na máquina',
    'cable-bicep-curl': 'Rosca bíceps na polia',
    'cable-one-arm-curl': 'Rosca unilateral na polia',
    'cable-preacher-curl': 'Rosca scott na polia',
    'cross-body-hammer-curl': 'Rosca martelo cruzada',
    'dumbbell-bicep-curl': 'Rosca com halteres',
    'dumbbell-hammer-curl': 'Rosca martelo com halteres',
    'dumbbell-incline-hammer-curl': 'Rosca martelo no banco inclinado',
    'dumbbell-preacher-curl': 'Rosca scott com halter',
    'dumbbell-reverse-curl': 'Rosca inversa com halteres',
    'dumbbell-seated-zottman-curl': 'Rosca Zottman sentado',
    'dumbbell-wrist-curl': 'Rosca punho com halter',
    'ez-bar-bicep-curl': 'Rosca direta com barra W',
    'ez-bar-preacher-curl': 'Rosca scott com barra W',
    'incline-dumbbell-curl': 'Rosca no banco inclinado',
    'overhead-cable-curl': 'Rosca no cross alto',
    'prone-incline-dumbbell-curl': 'Rosca spider no banco inclinado',
    'wide-grip-ez-bar-curl': 'Rosca barra W pegada aberta',
    'band-assisted-pull-up': 'Barra fixa com elástico',
    'banded-wide-grip-row': 'Remada aberta com elástico',
    'cable-face-pull': 'Face pull na polia',
    'cable-rear-delt-fly': 'Crucifixo invertido no cross',
    'cable-seated-row': 'Remada baixa na polia',
    'cable-wide-grip-row': 'Remada baixa pegada aberta',
    'chin-ups': 'Barra fixa supinada (chin-up)',
    'close-grip-lat-pulldown-standard-bar-attachment': 'Puxada pegada fechada',
    'dumbbell-back-extension': 'Extensão lombar com halter',
    'dumbbell-face-pull': 'Face pull com halteres',
    'dumbbell-jefferson-curl': 'Jefferson curl com halter',
    'eccentric-pull-up': 'Barra fixa excêntrica',
    'inverted-row': 'Remada invertida',
    'landmine-row': 'Remada landmine',
    'pull-up': 'Barra fixa pronada',
    'reverse-pec-dec-machine': 'Voador invertido',
    'single-arm-dumbbell-row': 'Remada unilateral com halter',
    'standing-cable-row': 'Remada em pé na polia',
    't-bar-row-muscles': 'Remada cavalinho (T-bar)',
    'barbell-push-jerk-muscles': 'Push jerk com barra',
    'landmine-press': 'Desenvolvimento landmine',
    'lateral-raise-machine': 'Elevação lateral na máquina',
    'military-press': 'Desenvolvimento militar',
    'push-press': 'Push press',
    'seated-overhead-press': 'Desenvolvimento sentado com barra',
    'shoulder-pin-press': 'Desenvolvimento no rack (pin press)',
    'calf-squats': 'Agachamento na ponta dos pés',
    'donkey-calf-raise': 'Panturrilha burrinho',
    'dumbbell-calf-raise': 'Panturrilha em pé com halter',
    'leg-press-calf-raise': 'Panturrilha no leg press',
    'negative-calf-raise': 'Panturrilha excêntrica',
    'seated-calf-raise-dumbbell': 'Panturrilha sentado com halter',
    'seated-calf-raise': 'Panturrilha sentado na máquina',
    'single-leg-calf-raise': 'Panturrilha unilateral',
    'smith-machine-calf-raise': 'Panturrilha no smith',
    'standing-calf-raise': 'Panturrilha em pé (feminino)',
    'barbell-decline-bench-press': 'Supino declinado com barra',
    'barbell-pullover': 'Pullover com barra',
    'bench-press-feet-up': 'Supino com pés elevados',
    'cable-cross-over': 'Cross over',
    'cable-fly': 'Crucifixo no cross',
    'chest-press-machine': 'Supino na máquina (chest press)',
    'decline-cable-fly': 'Crucifixo declinado no cross',
    'decline-push-up': 'Flexão declinada (pés elevados)',
    'deficit-push-ups': 'Flexão com déficit',
    'dumbbell-chest-press': 'Supino reto com halteres',
    'dumbbell-floor-press': 'Supino no chão com halteres',
    'dumbbell-one-arm-chest-press': 'Supino unilateral com halter',
    'dumbbell-pullover': 'Pullover com halter',
    'high-cable-fly': 'Crucifixo no cross alto',
    'incline-barbell-bench-press': 'Supino inclinado com barra',
    'knee-push-ups': 'Flexão com joelhos apoiados',
    'low-cable-chest-flys': 'Crucifixo no cross baixo',
    'pike-push-up': 'Flexão pike',
    'push-up-bars': 'Flexão com apoio (paralelas baixas)',
    'weighted-dips': 'Paralelas com carga',
    'band-standing-hip-extension': 'Extensão de quadril em pé com elástico',
    'barbell-good-morning': 'Bom dia com barra',
    'barbell-hip-thrust': 'Elevação pélvica com barra',
    'barbell-romanian-deadlift-movement': 'Terra romeno com barra',
    'benefits-of-farmers-walks': 'Caminhada do fazendeiro',
    'bodyweight-hip-thrust': 'Elevação pélvica sem carga',
    'bulgarian-split-spuat': 'Agachamento búlgaro',
    'cable-kickback': 'Coice de glúteo na polia',
    'cable-step-up': 'Subida no banco com cabo',
    'dumbbell-good-morning': 'Bom dia com halter',
    'frog-pump': 'Frog pump (glúteo)',
    'glute-bridge': 'Ponte de glúteo',
    'heel-elevated-hip-thrust': 'Elevação pélvica com calcanhar elevado',
    'reverse-hyperextension': 'Hiperextensão reversa',
    'single-leg-glute-bridge': 'Ponte de glúteo unilateral',
    'single-leg-hip-thrust-muscles': 'Elevação pélvica unilateral no banco',
    'straight-leg-glute-bridge': 'Ponte de glúteo com perna estendida',
    'bench-tricep-dips': 'Tríceps banco',
    'cable-tricep-kickback': 'Tríceps coice na polia',
    'cable-tricep-overhead-extensions': 'Tríceps francês na polia',
    'close-grip-bench-press-movement': 'Supino fechado com barra',
    'ez-bar-tricep-pushdown': 'Tríceps pulley com barra W',
    'overhead-cable-tricep-extension': 'Tríceps francês na polia com corda',
    'tricep-overhead-extensions': 'Tríceps francês com halter',
    'v-bar-tricep-pushdown': 'Tríceps pulley com barra V',
    # correções de digitação e nomes curtos
    'Abdominal bicleta': 'Abdominal bicicleta',
    'ABS  rolinho': 'Abdominal com rolinho',
    'Abs flog': 'Abdominal sapo no banco',
    'Abs isometrico': 'Abdominal isométrico',
    'Crcifixo inverto máquina': 'Crucifixo invertido na máquina',
    'Crucifixo inverto com halteres 01': 'Crucifixo invertido com halteres',
    'Crucifixo invertido na máqina': 'Crucifixo invertido na máquina',
    'Arnol press femino': 'Arnold press (feminino)',
    'Arnolda press': 'Arnold press',
    'Crucifico com halteres': 'Crucifixo com halteres',
    'Supino incliando com halteres': 'Supino inclinado com halteres',
    'Triceps testa incliando 02': 'Tríceps testa inclinado',
    'Agchamento smith': 'Agachamento no smith',
    'Agachmento sumo com halter 02': 'Agachamento sumô com halter',
    'Agachmento sumo': 'Agachamento sumô',
    'Aviaão com halteres': 'Avião com halteres',
    'Rosca punho unilatera': 'Rosca punho unilateral',
    'Roscadireta aberta': 'Rosca direta pegada aberta',
    'Triceps cord': 'Tríceps corda',
    'Pulldown1': 'Pulldown',
    'CROSSOVER': 'Cross over',
    'CRUCIFIXO POLIA BAIXA': 'Crucifixo na polia baixa',
    'INCLINADO NO SMITH': 'Supino inclinado no smith',
    'SUPINO ALTERNADO COM HALTERES': 'Supino alternado com halteres',
    'ELEVAÇÃO PÉLVICA APOIO UNILATERAL': 'Elevação pélvica com apoio unilateral',
    'Gemeos sentado': 'Panturrilha sentado (gêmeos)',
    'Sóleo 01': 'Sóleo',
    'Peck deck': 'Voador (peck deck)',
    'Clean': 'Clean (arranco)',
    'Recuo': 'Afundo para trás (recuo)',
    'Enrolar': 'Rolo de punho',
    'Facepull': 'Face pull',
    'Stiff02': 'Stiff',
    'Encolhimento máquina (2)': 'Encolhimento máquina',
    'Crunch-With-Leg-Raise': 'Crunch com elevação de pernas',
    'Hanging-Knee-Raises': 'Elevação de joelhos na barra',
    'Flexão de quadril ABS': 'Flexão de quadril no solo',
    'Military press 3': 'Desenvolvimento militar',
    'Front squat': 'Agachamento frontal no rack',
    'Good morning': 'Bom dia',
    'Hip thrust': 'Elevação pélvica (hip thrust)',
    'Hip thrust 02': 'Elevação pélvica (hip thrust)',
    'Hip thrust smith': 'Elevação pélvica no smith',
    'Pistol': 'Agachamento pistol',
    'Pistol 02': 'Agachamento pistol',
    'Panturrilha leg 45': 'Panturrilha no leg press 45',
    'Declinado smith': 'Supino declinado no smith',
    'Rosca concentrada feminino': 'Rosca concentrada (feminino)',
    'Rosca concentrada masculino': 'Rosca concentrada',
    'Agachamento sumo barra': 'Agachamento sumô com barra',
    'Triceps com coice com halteres 2': 'Tríceps coice com halteres',
    'Frontal, lateral, invertido': 'Elevação frontal, lateral e crucifixo invertido',
    'Elevação lateral uni no cabo': 'Elevação lateral unilateral no cabo',
    'Elevação frontal mão juntas': 'Elevação frontal com mãos juntas',
    'Bicicleta 2': 'Abdominal bicicleta',
}

# acentos e grafias que faltam nos nomes dos arquivos
TROCAS = [
    (r'\bfrances\b', 'francês'), (r'\bmaquina\b', 'máquina'),
    (r'\belastico\b', 'elástico'), (r'\bGluteos\b', 'Glúteos'),
    (r'\bGluteo\b', 'Glúteo'), (r'\btriangulo\b', 'triângulo'),
    (r'\bdinamica\b', 'dinâmica'), (r'\bextendidas\b', 'estendidas'),
    (r'\bobliquo\b', 'oblíquo'), (r'\bBulgaro\b', 'Búlgaro'),
    (r'\btras\b', 'trás'), (r'\bem pe\b', 'em pé'), (r'\bbarra w\b', 'barra W'),
    (r'\bInclinado\b', 'inclinado'),
]


def nome_de(base):
    if base in NOMES:
        return NOMES[base]
    n = re.sub(r'\s+', ' ', base).strip()
    n = re.sub(r'^(ABS|Abs|ABs)\b', 'Abdominal', n)
    n = re.sub(r'\bTriceps\b', 'Tríceps', n)
    n = re.sub(r'\bsumo\b', 'sumô', n)
    n = re.sub(r'\s+0?\d$', '', n)  # "Rosca direta 03" -> "Rosca direta"
    for de, para in TROCAS:
        n = re.sub(de, para, n)
    if n.isupper():
        n = n.capitalize()
    return n[0].upper() + n[1:]


def chave_de(nome):
    s = unicodedata.normalize('NFD', nome.lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')


def quadros(arq):
    r = subprocess.run(
        ['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
         'frame=duration_time', '-of', 'json', arq],
        capture_output=True, text=True)
    return [float(f.get('duration_time') or 0.1)
            for f in json.loads(r.stdout or '{}').get('frames', [])]


def poses(d):
    """índices das poses limpas, na ordem do GIF; None = converter direto"""
    n = len(d)
    if n <= 1:
        return [0]
    paradas = [i for i, t in enumerate(d) if t >= 0.5]
    if len(paradas) >= 2:
        return paradas
    if n % 6 == 0 and n <= 24 and len(set(d)) == 1:
        return list(range(0, n, 6))
    return None


def faz(arq, chave):
    mp4, webp = f'{DEST}/{chave}.mp4', f'{DEST}/{chave}.webp'
    esc = 'scale=540:540:flags=lanczos,format=yuv420p,setsar=1'
    if arq.lower().endswith(('.png', '.jpg', '.jpeg')):
        ids = [0]
    else:
        ids = poses(quadros(arq))
    with tempfile.TemporaryDirectory() as tmp:
        if ids is None:  # animação de verdade: converte direto
            subprocess.run(
                ['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', arq, '-vf',
                 f'fps=24,{esc}', '-an', '-c:v', 'libx264', '-crf', '28',
                 '-preset', 'slow', '-movflags', '+faststart', mp4], check=True)
            ids = [0]
        else:
            fotos = []
            for j, i in enumerate(ids):
                p = f'{tmp}/{j}.png'
                subprocess.run(
                    ['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', arq,
                     '-vf', f'select=eq(n\\,{i})', '-frames:v', '1', p],
                    check=True)
                fotos.append(p)
            if len(fotos) == 1:
                fotos.append(fotos[0])
            seq = fotos + [fotos[0]]  # ciclo na ordem do GIF, volta pra 1ª
            para, funde = 0.6, 0.5
            ent, fil = [], ''
            for i, p in enumerate(seq):
                ent += ['-loop', '1', '-t', str(para + funde), '-i', p]
                fil += f'[{i}:v]{esc},fps=24[v{i}];'
            ant = 'v0'
            for i in range(1, len(seq)):
                fil += (f'[{ant}][v{i}]xfade=transition=fade:'
                        f'duration={funde}:offset={round(i * para, 3)}[x{i}];')
                ant = f'x{i}'
            # termina chegando na 1ª pose: o loop recomeça nela sem pulo
            total = round((len(seq) - 1) * para + funde, 3)
            subprocess.run(
                ['ffmpeg', '-nostdin', '-v', 'error', '-y', *ent,
                 '-filter_complex', fil.rstrip(';'), '-map', f'[{ant}]',
                 '-t', str(total), '-an', '-c:v', 'libx264',
                 '-crf', '28', '-preset', 'slow', '-movflags', '+faststart',
                 mp4], check=True)
        subprocess.run(
            ['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', arq, '-vf',
             f"select=eq(n\\,{ids[0]}),scale=360:360:flags=lanczos",
             '-frames:v', '1', '-c:v', 'libwebp', '-quality', '70', webp],
            check=True)


lista, usados = [], {}
for pasta, grupo in GRUPOS.items():
    for f in sorted(os.listdir(os.path.join(RAIZ, pasta))):
        rel = f'{pasta}/{f}'
        if rel in FORA or not f.lower().endswith(('.gif', '.png', '.jpg')):
            continue
        nome = nome_de(os.path.splitext(f)[0])
        # mesmo nome duas vezes: "variação 2"
        usados[nome] = usados.get(nome, 0) + 1
        if usados[nome] > 1:
            nome = f'{nome} (variação {usados[nome]})'
        chave = chave_de(nome)
        try:
            if not os.path.exists(f'{DEST}/{chave}.webp'):  # já feito
                faz(os.path.join(RAIZ, rel), chave)
        except subprocess.CalledProcessError:
            print('falhou:', rel)
            continue
        lista.append({'k': 'x/' + chave, 'nome': nome, 'grupo': grupo})
        print(len(lista), nome)

lista.sort(key=lambda e: (list(GRUPOS.values()).index(e['grupo']),
                          chave_de(e['nome'])))
with open('src/app/catalogo.js', 'w') as s:
    s.write('// Catálogo de exercícios menos usados (GIFs da Gym visual).\n')
    s.write('// Gerado por scripts/catalogo.py: não editar à mão.\n')
    s.write('export const CATALOGO = ')
    s.write(json.dumps(lista, ensure_ascii=False, indent=1))
    s.write('\n')
print('Pronto:', len(lista), 'exercícios')
