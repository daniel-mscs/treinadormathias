# Prompts do Google Flow: exercícios do app do Mathias Ziegler

Um ator só, sempre igual, em todos os exercícios. Primeiro tu gera a foto de referência do ator e, a partir dela, cada movimento. Os vídeos viram os "GIFs" do app do aluno com `scripts/exercicio.sh` (ver `ESTADO-PERSONAL.md`).

## Imagem de referência (já gerada)

O ator já foi gerado no Canva com o prompt 1: https://www.canva.com/M/MAHcq98Yhgg

Baixa em tamanho cheio e usa como `ator.png` em todos os exercícios. Se não gostar, gera de novo no Flow com o prompt 1 e passa a nova pra todo mundo: **todos os vídeos têm que sair da mesma imagem**.

## Por que mudou (03/12/2026)

O primeiro teste (elevação lateral) saiu com o ator certinho, mas o braço parava em uns 45 graus e ele fez 3 repetições. Só com texto o Flow não acerta o ângulo final. Agora cada exercício tem **duas imagens**: o começo (A) e o fim do movimento (B), com os ângulos descritos. O vídeo vai de A até B, e o script do app faz a volta sozinho (vai e volta), então o movimento sempre chega na posição certa.

## Já no app (03/12/2026)

| Exercício | Chave | Situação |
| --- | --- | --- |
| Levantamento terra | `terra` | pronto (ator novo) |
| Agachamento livre | `agachamento` | pronto |
| Remada curvada | `remada` | pronto (só o final do vídeo) |
| Elevação lateral | `elevacao` | pronto (só a última subida) |
| Supino reto | `supino` | refazer pelo **modelo das 4 imagens** (o vídeo não encostava a barra no peito) |

Todo o resto: escolher entre vídeo (A + B no Frames to Video, seção 3) ou o modelo das 4 imagens abaixo. Quando o Flow errar o movimento, vai direto nas 4 imagens.

## Modelo das 4 imagens (quando o vídeo não sai certo)

Gera 4 imagens do mesmo exercício e eu junto em um vídeo em loop (com transição suave, ida e volta).

1. **Imagem 1** com a imagem do ator como referência.
2. **Imagens 2, 3 e 4 editando a imagem 1** (não a do ator). Assim câmera, fundo, barra e pesos ficam iguais e só o corpo muda.
3. Ordem do movimento: 1 = começo, 2 = um terço, 3 = dois terços, 4 = fim.
4. Nomes: `chave-1.png` até `chave-4.png` (ex.: `supino-1.png`).

Frase pra começar as edições (2, 3 e 4):

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position: [POSIÇÃO]. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

### Supino reto nas 4 imagens (`supino-1.png` a `supino-4.png`)

Imagem 1 (com a imagem do ator como referência):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at bench height. He is lying flat on his back on a flat bench, feet flat on the floor, buttocks on the bench. He holds a long steel Olympic barbell directly above his shoulders with both arms fully straight and vertical, grip slightly wider than shoulders. The barbell is LOADED: one large black rubber weight plate (45 cm diameter) on EACH end, both plates the same size, clearly visible, secured with metal collars. Dark modern gym, black rubber floor, soft warm key light, full body, bench and barbell with both plates centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2 (editando a 1):

```
Edit this exact image. Keep everything identical: the same man, outfit, bench, barbell with the same two black plates, camera angle, framing, lighting and background. Change ONLY his arms: the barbell is lowered one third of the way down toward his chest, elbows slightly bent, forearms vertical under the bar. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3 (editando a 1):

```
Edit this exact image. Keep everything identical: the same man, outfit, bench, barbell with the same two black plates, camera angle, framing, lighting and background. Change ONLY his arms: the barbell is lowered two thirds of the way down, a few centimetres above his chest, elbows bent about 100 degrees, upper arms at 45 degrees from the torso, forearms vertical under the bar. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4 (editando a 1):

```
Edit this exact image. Keep everything identical: the same man, outfit, bench, barbell with the same two black plates, camera angle, framing, lighting and background. Change ONLY his arms: the barbell is now TOUCHING his chest at the nipple line, elbows bent about 80 degrees, upper arms at 45 degrees from the torso (not flared out), forearms vertical directly under the bar, wrists straight. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir: as 4 com as mesmas anilhas, mesma posição do banco no quadro, e na 4 a barra encostando no peito.

## Como fazer no Flow (passo a passo)

1. Baixa a imagem do ator (link acima) e usa como referência em tudo.
2. **Pra cada exercício:**
   1. **Imagem A** (começo): gera com a referência do ator e o prompt "A".
   2. **Imagem B** (fim do movimento): gera com a referência do ator e o prompt "B". **Confere a B com a linha "Conferir"** antes de seguir. Se o ângulo estiver errado, gera de novo: é muito mais fácil corrigir na imagem do que no vídeo.
   3. **Frames to Video**: A no primeiro quadro, B no último quadro, prompt "Vídeo". Sem áudio.
   4. Gera 2 ou 3 e fica com o que tiver a anatomia certa.
3. Me manda o vídeo com o nome da chave (ex.: `elevacao.mp4`). Eu faço a volta e coloco no app.

Dicas:

- Vídeo deitado 16:9, ator no centro (o script corta um quadrado no meio).
- Na imagem A e na B, o ator tem que estar **no mesmo lugar do quadro** e com o mesmo fundo. Se a B sair deslocada, pede "same framing and position as the first image".
- Prompt em inglês sai melhor. Rosto do ator é inventado: nunca usar foto do Mathias ou de aluno como referência sem autorização por escrito.
- Ilustração e IA são só pros exercícios. Antes e depois no site é sempre foto real do aluno, com autorização.

---

## 1. Ator de referência (imagem)

```
Photorealistic full body studio photo of a fit athletic man around 32 years old, natural lean muscular build (not a bodybuilder), short dark brown hair with a clean fade, short trimmed beard, light olive skin, calm focused expression. Wearing a plain black fitted crew neck t-shirt, charcoal gray training shorts above the knee, white ankle socks and plain black training shoes. Standing relaxed facing the camera, arms at his sides. Background: dark modern gym, black rubber floor, matte charcoal walls, soft warm key light from the left and a subtle cool rim light, shallow depth of field. 16:9, sharp focus, realistic skin texture, no logos, no text, no brand marks on clothes or equipment.
```

## 2. Folha do ator (imagem, com `ator.png` como referência)

```
Character reference sheet of the exact same man from the reference image, same face, same hair, same beard, same body, same outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three full body views side by side on the same dark gym background: front view, left side profile view, and three-quarter view. Neutral standing pose, arms relaxed. Even soft lighting, photorealistic, 16:9, no text, no logos.
```

---

## 3. Exercícios

A chave (`elevacao`, `terra`...) é o nome do arquivo que tu me manda. Ordem: os mais usados primeiro.

### `elevacao` · Elevação lateral

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Standing tall, feet hip width apart, holding a light dumbbell in each hand hanging at the sides of his thighs, palms facing his thighs, arms straight with only a very slight bend in the elbows, shoulders down and relaxed. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Both arms raised straight out to the sides forming a perfect T shape: arms exactly parallel to the floor, dumbbells at exactly shoulder height (not higher, not lower), elbows almost straight with only a very slight bend, palms facing the floor, wrists in line with the elbows, shoulders down (not shrugged), torso upright and still. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: braços retos formando um T, halter exatamente na altura do ombro, palma pra baixo.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Front view facing the camera, camera at chest height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he raises both arms out to the sides at the same time, arms almost straight, until they are parallel to the floor at shoulder height. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The arms MUST reach full shoulder height and form a T: they do not stop halfway at 45 degrees and do not go above the shoulders. No elbow bending, no torso swing, no shrugging. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `terra` · Levantamento terra (refazer)

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Deadlift start position: loaded barbell on the floor over the middle of his feet, shins almost touching the bar, bent at hips and knees, back flat and neutral, chest up, hips higher than the knees and lower than the shoulders, arms straight and vertical gripping the bar just outside the legs, shoulders slightly in front of the bar. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Deadlift lockout: standing fully upright, hips and knees fully extended, barbell held at the top of the thighs with straight arms, shoulders back, back neutral and not leaning backwards. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: início com costas retas e barra no meio do pé; fim totalmente em pé com a barra na coxa.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he pushes through the floor and extends hips and knees together, the bar travelling in a straight vertical line touching his legs, until he stands fully upright. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The back stays flat the whole time (never rounds), the arms stay straight (no pulling with the arms), the bar never drifts away from the legs, no leaning back at the top. Plates stay perfectly round and the bar stays straight. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `supino` · Supino reto (refazer)

O 1º teste saiu sem peso na imagem A, a barra não encostou no peito e os pesos apareceram no fim do vídeo. Por isso: pesos descritos em detalhe, **a B é feita editando a A** (barra e pesos iguais) e o vídeo manda encostar no peito.

A (começo), com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at bench height. He is lying flat on his back on a flat bench, eyes under the bar, feet flat on the floor, buttocks on the bench. He holds a long steel Olympic barbell directly above his shoulders with both arms fully straight and vertical, grip slightly wider than shoulders. The barbell is LOADED: one large black rubber weight plate (45 cm diameter) on EACH end of the bar, both plates the same size, clearly visible, secured with metal collars. The bar is horizontal and straight. Dark modern gym, black rubber floor, soft warm key light, full body, bench and barbell with both plates centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento), **com a imagem A como referência**:

```
Edit this exact image. Keep everything identical: the same man, same outfit, same bench, same long barbell with the same two large black weight plates on each end, same camera angle, same framing, same lighting and background. Change ONLY his arms and the bar height: the barbell is now lowered and physically TOUCHING his chest at the nipple line. Elbows bent about 80 degrees, upper arms at about 45 degrees from his torso (not flared out to the sides), forearms vertical directly under the bar, wrists straight. Buttocks still on the bench, feet flat on the floor. Photorealistic, correct anatomy, five fingers on each hand, no logos, no text.
```

Conferir: A com uma anilha preta grande em cada lado; B com a barra encostando no peito, os mesmos pesos e o cotovelo a 45 graus do corpo.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at bench height, static locked-off camera, no zoom, no cut. The barbell is loaded with the same two large black weight plates from the first frame to the last frame: the plates never appear, disappear, change size or change color. The man performs ONE single slow, controlled bench press descent: he lowers the barbell in a straight controlled line from straight arms above his shoulders all the way down until the bar TOUCHES his chest at the nipple line (full range of motion, he does not stop halfway). Elbows stay at about 45 degrees from the torso, forearms vertical. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. Buttocks stay on the bench, feet stay flat on the floor, both hands always gripping the bar, the bar stays straight and horizontal. Only one movement from start to end, no extra repetitions, no pressing back up. Same man and outfit as the reference image. Dark modern gym. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

Dica que vale pra todos: quando o equipamento mudar entre A e B, gera a B editando a A em vez de partir da imagem do ator.

### `agachamento` · Agachamento livre

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Standing tall with a barbell resting on his upper back across the trapezius, hands gripping the bar slightly wider than shoulders, feet shoulder width apart, toes slightly turned out. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Bottom of the squat: thighs parallel to the floor, knees bent about 90 degrees and pointing in the same direction as the toes, heels flat on the floor, hips back, torso leaning forward about 35 degrees with a flat back, chest up, bar over the middle of the feet. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: coxa paralela ao chão, joelho na direção do pé, calcanhar no chão, costas retas.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Three-quarter front view from his left side (45 degrees), camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he sits down and back, bending hips and knees together, until his thighs are parallel to the floor. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The knees do not cave inward, the heels never lift, the back does not round. Two legs, knees bend forward only, correct leg anatomy. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `pelvica` · Elevação pélvica

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Upper back (shoulder blades) resting on the side of a flat bench, seated on the floor, knees bent, feet flat hip width apart, a padded barbell across the hip crease held with both hands, hips low near the floor. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Hips driven up: torso and thighs forming one straight line parallel to the floor, knees bent exactly 90 degrees with the shins vertical, shoulder blades on the bench, chin tucked looking forward, bar on the hips. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: tronco e coxa numa linha reta paralela ao chão, canela na vertical.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he drives his hips up until his torso and thighs form a straight line parallel to the floor. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The lower back does not over-arch, the feet stay flat, the bench does not move. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `remada` · Remada curvada

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Bent over with the torso leaning forward about 45 degrees from the floor, back flat, knees slightly bent, barbell hanging with straight arms at knee height, overhand grip slightly wider than shoulders. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Bar pulled to the lower ribs, elbows bent and driven back behind the torso close to the body, shoulder blades squeezed together, torso angle exactly the same as the start. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: barra na altura da costela, cotovelo pra trás, tronco no mesmo ângulo.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he pulls the bar to his lower ribs driving the elbows back. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The torso does not rise, no jerking, the back stays flat. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `puxada` · Puxada frente

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter rear view from behind his left side (45 degrees), camera at chest height. Seated at a lat pulldown machine, thighs under the pad, feet flat, arms fully straight overhead holding a wide bar (grip about 1.5 times shoulder width), torso upright leaning back about 10 degrees. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter rear view from behind his left side (45 degrees), camera at chest height. Bar pulled down in front of the face to the upper chest just below the chin, elbows pointing down beside the torso, chest up, shoulder blades down and together, same slight lean back. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: barra na frente, no alto do peito; cotovelo pra baixo.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Three-quarter rear view from behind his left side (45 degrees), camera at chest height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he pulls the bar down in front of his face to his upper chest. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. Never behind the neck, no big lean back, the cable stays straight. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `desenvolvimento` · Desenvolvimento com halteres

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Seated on an upright bench with the backrest vertical, dumbbells at shoulder height, elbows bent 90 degrees directly under the wrists, forearms vertical, palms facing forward. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Arms fully extended overhead, dumbbells above the shoulders close together but not touching, elbows straight, back against the bench. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: braços esticados em cima da cabeça, costas no encosto.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Front view facing the camera, camera at chest height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he presses both dumbbells straight up until his arms are fully extended. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The lower back does not arch, both arms move equally. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `legpress` · Leg press 45

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Seated in a 45 degree leg press machine, back and hips flat on the backrest, feet flat on the platform shoulder width apart, legs extended with the knees softly unlocked (slight bend), hands on the side handles. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Platform lowered: knees bent about 90 degrees, thighs coming toward the chest, lower back and hips still flat on the backrest, feet flat on the platform with heels down. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: joelho em 90 graus, lombar colada no encosto, pé inteiro na plataforma.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he bends his knees lowering the platform until the knees reach about 90 degrees. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The lower back and hips stay on the pad, the feet do not slide, the machine keeps the same rigid shape. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `stiff` · Stiff / terra romeno

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing upright holding a barbell at the top of his thighs with an overhand grip, arms straight, knees slightly bent (about 15 degrees). Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Romanian deadlift bottom: hips pushed far back, torso hinged forward about 60 degrees from vertical with a perfectly flat back, knees still slightly bent at the same 15 degrees, barbell just below the knees touching the shins, arms hanging vertical. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: no fim o joelho continua quase reto, quadril bem pra trás, costas retas, barra logo abaixo do joelho.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he pushes his hips back and hinges forward, the bar sliding down along his thighs to just below the knees. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The knees do not bend more (this is not a squat), the back never rounds, the bar stays touching the legs. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `afundo` · Afundo / passada

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Split stance standing tall: left foot forward flat on the floor, right foot back on the ball of the foot, about one long step apart, both legs almost straight, a dumbbell in each hand hanging at his sides, torso upright. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Bottom of the lunge: front knee bent 90 degrees directly above the front ankle, front thigh parallel to the floor, back knee bent 90 degrees hovering a few centimetres above the floor directly under the hip, torso upright, dumbbells hanging at his sides. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: os dois joelhos em 90 graus, joelho de trás quase no chão, tronco reto.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he lowers his body straight down by bending both knees. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The feet do not move, the front knee stays above the ankle, the back knee does not hit the floor, the torso stays upright. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `rosca` · Rosca direta

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing tall holding a straight barbell with an underhand grip at shoulder width, arms fully straight, bar at the thighs, elbows at his sides. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Elbows fully bent, bar at upper chest height, forearms almost vertical, elbows still pinned at the sides of the torso (not moved forward), wrists straight. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: cotovelo parado do lado do corpo, barra no peito.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he curls the bar up to his upper chest keeping the elbows fixed. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The torso does not swing and the elbows do not drift forward. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `triceps` · Tríceps na polia

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing facing a cable pulley with a slight forward lean, holding a straight bar attachment, elbows pinned at his sides bent 90 degrees, forearms parallel to the floor. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Arms fully straight down, bar at the front of the thighs, elbows still pinned at the sides, wrists straight. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: braço esticado, cotovelo colado no corpo.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he pushes the bar down until his arms are fully straight. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The elbows do not move forward or flare out, the shoulders do not roll. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `goblet` · Agachamento com halter (goblet)

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Standing tall holding one dumbbell vertically against his chest with both hands cupping the top end, elbows pointing down, feet slightly wider than shoulders, toes slightly out. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Bottom of a goblet squat: thighs parallel to the floor, torso upright, elbows touching the inside of the knees, heels flat, knees pointing over the toes, dumbbell still against the chest. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: tronco em pé, cotovelo encostando na parte de dentro do joelho, halter colado no peito.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Three-quarter front view from his left side (45 degrees), camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he squats straight down keeping the torso upright until his elbows touch the inside of his knees. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The dumbbell stays glued to the chest, heels stay flat, knees open over the toes. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `extensora` · Cadeira extensora

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Seated on a leg extension machine, back against the pad, knees bent 90 degrees at the edge of the seat, roller pad on the front of the lower shins just above the ankles, hands holding the side handles. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Legs fully straightened horizontally in front of him, roller pad lifted, toes pointing up, back still against the pad, hips on the seat. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: perna totalmente esticada na horizontal, costas no encosto.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he straightens his knees lifting the roller pad until his legs are fully straight. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The hips stay on the seat and the torso does not move. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `flexora` · Cadeira flexora

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Seated on a seated leg curl machine, back against the pad, thigh pad holding his thighs down, legs straight out in front, roller pad behind the lower calves just above the heels, hands on the handles. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Knees bent about 90 degrees, heels pulled down and back under the seat, thighs still pinned by the thigh pad, back against the pad. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: joelho dobrado uns 90 graus, calcanhar embaixo do banco, coxa presa.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he bends his knees pulling the roller pad down and back under the seat. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The hips do not lift and the torso stays still. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `abducao` · Abdução na máquina

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Seated on a hip abduction machine, back against the pad, knees together with the pads on the outside of the knees, feet on the footrests, hands on the handles. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Knees pushed wide apart as far as the machine opens (about 45 degrees each side), feet on the footrests, back against the pad. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: joelhos bem abertos e iguais dos dois lados, costas no encosto.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Front view facing the camera, camera at chest height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he pushes both knees outward at the same time, opening the pads wide. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The torso does not lean, both legs move equally. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `panturrilha` · Panturrilha em pé

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing on the edge of a low step with the balls of his feet, heels lowered below the step, knees straight, holding a dumbbell in the right hand, left hand lightly on a rack for balance. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Risen high onto the balls of his feet, heels as high as possible, ankles fully extended, knees straight, body tall. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: na ponta do pé, calcanhar bem alto, joelho reto.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he rises up onto the balls of his feet as high as possible. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The knees stay straight and the body does not lean. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `flexao` · Flexão de braço

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. High plank: hands flat under the shoulders slightly wider, arms straight, body in one straight line from head to heels, on his toes. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Bottom of the push-up: chest a few centimetres from the floor, elbows bent about 90 degrees pointing back at 45 degrees from the body, body still one straight line (hips not sagging and not piked). Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: corpo reto da cabeça ao pé, peito quase no chão.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he lowers his whole body as one straight line until the chest is just above the floor. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The hips do not sag or pike, the hands do not move. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `abdominal` · Abdominal

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Lying on his back on a black mat, knees bent 90 degrees, feet flat, fingertips lightly behind the ears, elbows out to the sides, lower back on the mat. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Crunch top: shoulders and shoulder blades lifted off the mat (about 30 degrees), lower back still on the mat, chin a fist away from the chest, elbows still out to the sides. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: só ombro e escápula fora do chão, lombar no chão.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he curls his shoulders off the mat contracting the abs. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. This is a crunch, not a full sit-up. The hands do not pull the head. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `remadaUni` · Remada unilateral (serrote)

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Right knee and right hand on a flat bench, left foot on the floor, back flat and parallel to the floor, left arm hanging straight holding a dumbbell under the shoulder. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Dumbbell pulled to the left hip, left elbow bent about 90 degrees pointing up and back past the torso, close to the body, back still flat, no torso rotation. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: halter na altura do quadril, cotovelo pra trás, costas retas.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he pulls the dumbbell up toward his hip. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The torso does not rotate and the back stays flat. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `barrafixa` · Barra fixa

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter rear view from behind his left side (45 degrees), camera at chest height. Dead hang from a pull-up bar, arms fully straight, overhand grip slightly wider than shoulders, legs straight and together, feet off the floor. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter rear view from behind his left side (45 degrees), camera at chest height. Top of the pull-up: chin above the bar, elbows fully bent pointing down beside the ribs, chest close to the bar, legs still straight and together. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: queixo acima da barra, pernas paradas.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Three-quarter rear view from behind his left side (45 degrees), camera at chest height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he pulls himself up until his chin passes the bar. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. No kipping or swinging, the hands stay on the bar. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `prancha` · Prancha (parada, uma imagem só)

Imagem (use a mesma no primeiro e no último quadro):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Forearm plank on a black exercise mat: elbows directly under the shoulders, forearms flat and parallel, body in one perfectly straight line from head to heels, hips not sagging and not raised, on his toes, neck neutral looking at the floor. Dark modern gym, black rubber floor, soft warm key light, full body centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy, no logos, no text.
```

Vídeo:

```
Use the first frame and the last frame exactly as given. Left side profile view. The man holds the forearm plank perfectly still, body straight from head to heels, only calm natural breathing, no other movement. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### `cardio` · Esteira (uma imagem só)

Imagem (use a mesma no primeiro e no último quadro):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Running on a treadmill mid-stride, upright posture, relaxed shoulders, elbows bent 90 degrees, one foot landing under the hips. Dark modern gym, soft warm key light, full body and treadmill centered in frame, 16:9, photorealistic, sharp, correct anatomy, no logos, no text.
```

Vídeo:

```
Use the first frame and the last frame exactly as given. Left side profile view. The man runs at an easy steady pace on the treadmill, upright posture, natural arm swing, consistent stride, and ends in exactly the same position as the start. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut. Anatomically correct legs and feet. No music, no text, no logos.
```

---

## 4. Variações de equipamento

Mesmo exercício com outro equipamento. Cada variação tem a sua chave: o app reconhece pelo nome que o Mathias digitar no treino (ex.: "Desenvolvimento na máquina" puxa `desenvolvimentoMaquina`). Enquanto o vídeo da variação não existir, o app mostra o da família.

### Desenvolvimento (ombro) (base: `desenvolvimento` (halteres))

#### `desenvolvimentoBarra` · com barra (militar)

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Seated on an upright bench with the backrest vertical, a barbell resting on the front of his shoulders just under the chin, grip slightly wider than shoulders, elbows slightly in front of the bar, forearms vertical. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Barbell pressed overhead with arms fully extended, bar directly above the middle of the head, head slightly forward between the arms, back against the bench. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: barra em cima da cabeça, braço esticado, barra pela frente.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Three-quarter front view from his left side (45 degrees), camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he presses the bar straight up, moving the head back slightly so the bar passes close to the face, until the arms are fully extended. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The bar stays in front, never behind the neck. The lower back does not arch. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `desenvolvimentoMaquina` · na máquina

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Seated in a shoulder press machine, back against the pad, hands on the handles at shoulder height, elbows bent 90 degrees under the hands. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Arms fully extended pushing the handles straight up overhead, back still against the pad. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: braços esticados pra cima, costas no encosto.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Front view facing the camera, camera at chest height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he pushes both handles straight up until his arms are fully extended. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The back stays on the pad, both arms move equally, the machine keeps the same shape. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### Supino e peito (base: `supino` (barra))

#### `supinoHalter` · reto com halteres

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Lying flat on a bench, feet flat on the floor, a dumbbell in each hand held above the shoulders with arms straight and vertical, palms facing his feet. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Dumbbells lowered to the sides of the chest at chest level, elbows bent about 80 degrees at about 45 degrees from the torso, forearms vertical under the dumbbells. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: halter do lado do peito, cotovelo a 45 graus do corpo.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he lowers both dumbbells in a controlled arc to the sides of his chest. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The hips stay on the bench and the feet on the floor. The dumbbells stay level. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `supinoInclinado` · inclinado com halteres

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Lying on a bench inclined at 30 degrees, feet flat on the floor, a dumbbell in each hand held above the upper chest with arms straight, palms facing his feet. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Dumbbells lowered to the sides of the upper chest, elbows bent about 80 degrees at about 45 degrees from the torso, forearms vertical. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: banco inclinado, halter do lado do peito de cima.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he lowers both dumbbells to the sides of his upper chest. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The bench angle stays 30 degrees, the hips stay on the bench. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `supinoMaquina` · na máquina

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Seated in a chest press machine, back against the pad, hands on the handles at chest level, elbows bent and slightly below the shoulders. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Arms fully extended pushing the handles straight forward, back still against the pad. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: braço esticado pra frente, costas no encosto.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he pushes the handles straight forward until his arms are extended. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The back stays on the pad, the shoulders do not roll forward. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `crucifixo` · crucifixo com halteres

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Lying flat on a bench, feet on the floor, dumbbells held together above the chest with arms almost straight, elbows slightly bent, palms facing each other. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Arms opened wide to the sides in a wide arc, dumbbells at chest level, elbows still slightly bent at the same fixed angle, chest open. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: braços abertos na altura do peito, cotovelo levemente dobrado.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he opens both arms to the sides in a wide arc keeping the elbows slightly bent. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The elbow angle does not change (it is not a press), the dumbbells do not go below chest level. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `voador` · voador (peck deck)

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Seated in a peck deck machine, back against the pad, arms open to the sides holding the handles at chest height, elbows slightly bent. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Handles brought together in front of the chest, arms almost straight, chest squeezed, back against the pad. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: mãos juntas na frente do peito.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Front view facing the camera, camera at chest height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he brings both handles together in front of his chest in a wide arc. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The back stays on the pad, both arms move equally. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### Agachamento (base: `agachamento` (barra livre) e `goblet`)

#### `agachamentoSmith` · no smith

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Standing inside a smith machine, the bar on his upper back, hands on the bar slightly wider than shoulders, feet shoulder width and slightly in front of the bar. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Bottom of the squat: thighs parallel to the floor, knees pointing over the toes, heels flat, torso more upright than a free squat, bar moving straight down on the vertical rails. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: coxa paralela, tronco mais em pé, barra nos trilhos.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Three-quarter front view from his left side (45 degrees), camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he squats straight down with the bar sliding down the vertical rails. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The bar stays on the rails, the heels stay flat, the knees do not cave in. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `hack` · hack

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing in a hack squat machine, back flat on the back pad, shoulder pads on the shoulders, feet shoulder width in the middle of the platform, legs almost straight. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Knees bent about 90 degrees, thighs parallel to the platform, back flat on the pad, heels down. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: joelho em 90 graus, costas coladas no encosto.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he bends his knees lowering himself along the machine until the knees reach 90 degrees. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The back stays on the pad, the heels stay down. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `bulgaro` · búlgaro

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Split stance: the top of the right foot resting on a flat bench behind him, left foot flat on the floor one long step ahead, a dumbbell in each hand at his sides, torso upright. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Bottom: front thigh parallel to the floor, front knee above the ankle, back knee bent pointing to the floor just above it, torso upright, dumbbells at his sides. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: coxa da frente paralela, joelho de trás quase no chão.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he lowers straight down on the front leg. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The feet do not move, the front knee stays above the ankle. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### Terra e posterior (base: `terra` (barra) e `stiff` (barra))

#### `terraSumo` · terra sumô

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Sumo deadlift start: very wide stance with toes pointing out, a loaded barbell on the floor against the shins, hands gripping the bar inside the knees at shoulder width, hips low, torso more upright, back flat, arms straight. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Standing fully upright locked out with the wide stance, bar at the top of the thighs, arms straight, shoulders back. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: pernas bem abertas, no fim em pé com a barra na coxa.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Three-quarter front view from his left side (45 degrees), camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he pushes the knees out and stands up, the bar going straight up close to the legs. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The back stays flat, the knees push out over the toes. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `stiffHalter` · stiff com halteres

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing upright holding a dumbbell in each hand in front of the thighs, palms facing the thighs, knees slightly bent. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Hips pushed far back, torso hinged forward about 60 degrees from vertical, back flat, knees still slightly bent, dumbbells just below the knees close to the legs. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: quadril pra trás, joelho quase reto, halter abaixo do joelho.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he pushes his hips back and hinges forward, the dumbbells sliding down along the legs. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The knees do not bend more, the back never rounds. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `mesaFlexora` · mesa flexora

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Lying face down on a lying leg curl machine, legs straight, roller pad behind the ankles, hands on the front handles, hips on the bench. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Knees bent past 90 degrees, heels pulled toward the glutes, hips still pressed on the bench. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: joelho dobrado, calcanhar perto do glúteo, quadril no banco.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he bends his knees pulling the roller pad toward his glutes. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The hips do not lift off the bench. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `pelvicaMaquina` · elevação pélvica na máquina

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Seated in a hip thrust machine, upper back against the back pad, the hip pad across the hips, feet flat on the platform, hips low. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Hips driven up: torso and thighs in one straight line, knees bent 90 degrees with shins vertical, upper back on the pad. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: tronco e coxa em linha reta, canela na vertical.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he drives his hips up against the pad. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The lower back does not over-arch, the feet stay flat. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### Costas (base: `remada` (barra), `remadaUni`, `puxada` (barra larga))

#### `remadaBaixa` · remada baixa (triângulo)

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Seated at a low cable row, feet on the footplate, knees slightly bent, torso upright, arms straight forward holding a V-handle. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. V-handle pulled to the belly, elbows driven back past the torso close to the body, shoulder blades squeezed, torso still upright. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: triângulo na barriga, cotovelo pra trás, tronco reto.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he pulls the handle to his belly driving the elbows back. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The torso does not lean back and forth, only the arms and shoulder blades move. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `remadaMaquina` · remada na máquina

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Seated in a chest-supported row machine, chest against the pad, arms straight forward holding the handles. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Handles pulled back, elbows bent and driven behind the torso, shoulder blades squeezed, chest still on the pad. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: cotovelo pra trás, peito no apoio.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he pulls the handles back driving the elbows behind him. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The chest stays on the pad. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `puxadaTriangulo` · puxada com triângulo

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter rear view from behind his left side (45 degrees), camera at chest height. Seated at a lat pulldown, thighs under the pad, arms fully straight overhead holding a close V-handle with palms facing each other. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter rear view from behind his left side (45 degrees), camera at chest height. V-handle pulled down to the upper chest, elbows pointing down close to the body, chest up, slight lean back. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: triângulo no alto do peito, cotovelo colado.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Three-quarter rear view from behind his left side (45 degrees), camera at chest height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he pulls the handle down to his upper chest. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. No big lean back, the cable stays straight. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### Ombro (base: `elevacao` (lateral com halteres))

#### `elevacaoFrontal` · elevação frontal

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing tall, a dumbbell in each hand in front of the thighs, palms facing the thighs, arms straight with a slight elbow bend. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Both arms raised straight in front to exactly shoulder height, arms parallel to the floor, palms facing down, elbows almost straight, torso still. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: braços retos na frente, paralelos ao chão, na altura do ombro.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he raises both arms straight in front of him until they are parallel to the floor at shoulder height. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The arms MUST reach shoulder height and not go above it. No torso swing. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `elevacaoPolia` · elevação lateral na polia

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Standing with his left side next to a cable machine, the right hand holding a single handle from the low pulley in front of the left hip, arm straight across the body. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Right arm raised out to the side to exactly shoulder height, parallel to the floor, elbow almost straight, palm facing down, torso upright. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: braço reto pro lado na altura do ombro.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Front view facing the camera, camera at chest height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he raises the right arm out to the side until it is parallel to the floor at shoulder height. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The arm reaches shoulder height and not above it. The torso does not lean. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### Braço (base: `rosca` (barra) e `triceps` (polia com barra))

#### `roscaHalter` · rosca com halteres

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Standing tall, a dumbbell in each hand at his sides, palms facing forward, arms straight, elbows at his sides. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Both elbows fully bent, dumbbells at shoulder height, palms facing the shoulders, elbows still pinned at the sides. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: cotovelo parado, halter no ombro, palma virada pra ele.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Three-quarter front view from his left side (45 degrees), camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he curls both dumbbells up at the same time keeping the elbows fixed. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The elbows do not drift forward, the torso does not swing. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `roscaMartelo` · rosca martelo

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Standing tall, a dumbbell in each hand at his sides, palms facing each other (neutral grip), arms straight. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Both elbows fully bent, dumbbells at shoulder height with palms still facing each other, elbows pinned at the sides. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: pegada neutra (palma com palma), cotovelo parado.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Three-quarter front view from his left side (45 degrees), camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he curls both dumbbells up with the palms facing each other. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The palms stay facing each other the whole time. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `roscaPolia` · rosca na polia

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing facing a low pulley, holding a straight bar attachment with an underhand grip, arms straight, elbows at his sides. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Elbows fully bent, bar at upper chest height, elbows pinned at the sides. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: barra no peito, cotovelo parado.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he curls the bar up keeping the elbows fixed. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The elbows do not move forward. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `tricepsCorda` · tríceps na corda

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing facing a high pulley with a rope attachment, slight forward lean, elbows pinned at his sides bent 90 degrees, hands together at chest level. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Arms fully straight down, rope ends spread apart beside the thighs, elbows still pinned at the sides. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: braço esticado, pontas da corda abertas do lado da coxa.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he pushes the rope down and spreads the ends apart at the bottom. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The elbows do not move forward. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `tricepsFrances` · tríceps francês

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Seated on an upright bench, holding one dumbbell with both hands overhead, arms fully straight and vertical. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Dumbbell lowered behind the head, elbows bent about 90 degrees pointing up toward the ceiling and close to the head. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: cotovelo apontando pra cima, halter atrás da cabeça.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he lowers the dumbbell behind his head bending only the elbows. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The elbows stay pointing up and close to the head, the upper arms do not move. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `tricepsTesta` · tríceps testa

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Lying flat on a bench, holding an EZ bar with straight arms vertical above the chest. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Bar lowered toward the forehead, elbows bent about 90 degrees still pointing to the ceiling, upper arms vertical. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: barra perto da testa, braço de cima parado.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he lowers the bar toward his forehead bending only the elbows. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The upper arms stay vertical, the elbows do not flare. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

### Pernas na máquina (base: `panturrilha` (em pé) e `abducao`)

#### `panturrilhaSentado` · panturrilha sentado

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Seated in a seated calf raise machine, knee pad over the lower thighs, balls of the feet on the platform edge, heels lowered. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Heels raised as high as possible, ankles fully extended, knees still under the pad. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: calcanhar bem alto.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Left side profile view, camera at hip height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he raises his heels as high as possible. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. Only the ankles move. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```

#### `aducao` · adução na máquina

A (começo):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Seated in a hip adduction machine, back against the pad, legs open wide with the pads on the inside of the knees. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

B (fim do movimento):

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Knees brought together in the middle, back against the pad. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Conferir na B: joelhos juntos no meio.

Vídeo (A no primeiro quadro, B no último):

```
Use the first frame and the last frame exactly as given. Front view facing the camera, camera at chest height. The man starts still in the first-frame position, then performs ONE single slow, smooth, controlled repetition: he squeezes both knees together. He arrives exactly at the last-frame position at the end of the clip and holds it still for half a second. The torso does not lean, both legs move equally. Same man and outfit as the reference image. Dark modern gym, static locked-off camera, no zoom, no cut, he stays centered with full body and equipment visible. Only one movement from start to end, no extra repetitions, no returning. Anatomically correct joints, hands and feet. No music, no text, no logos.
```
