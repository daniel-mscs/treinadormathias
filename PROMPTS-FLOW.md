# Prompts das imagens: exercícios do app do Mathias Ziegler

Um ator só, sempre igual, em todos os exercícios. Cada exercício são **4 imagens** do mesmo movimento; eu junto as 4 num vídeo curto em loop (1, 2, 3, 4, 3, 2, 1) com transição suave, que vira o "GIF" do app do aluno (`scripts/quadros.sh`, ver `ESTADO-EXERCICIOS.md`).

## Imagem de referência (já gerada)

O ator já foi gerado no Canva com o prompt da seção 1: https://www.canva.com/M/MAHcq98Yhgg

Baixa em tamanho cheio e usa como `ator.png` na imagem 1 de todos os exercícios. **Todas as imagens 1 têm que sair dessa mesma referência.**

## Por que 4 imagens (04/12/2026)

No vídeo (Frames to Video) o Flow errava o movimento: parava no meio (elevação a 45 graus), fazia repetições a mais ou não encostava a barra no peito (supino). Nas imagens dá pra conferir e corrigir cada posição antes, e o vídeo sai sempre com o movimento completo.

## Já no app (04/12/2026)

| Exercício | Chave | Situação |
| --- | --- | --- |
| Levantamento terra | `terra` | pronto (ator novo) |
| Agachamento livre | `agachamento` | pronto |
| Remada curvada | `remada` | pronto (refeita nas 4 imagens) |
| Elevação lateral | `elevacao` | pronto (só a última subida) |
| Supino reto | `supino` | pronto com 2 imagens (começo e fim, transição curta) |
| Elevação pélvica | `pelvica` | pronto (4 imagens) |
| Puxada frente | `puxada` | pronto (4 imagens) |
| Desenvolvimento com halteres | `desenvolvimento` | pronto (4 imagens) |

Terra, agachamento e elevação vieram de vídeo e podem ficar. Se um dia quiser refazer, os prompts das 4 imagens deles também estão abaixo.

## Como fazer (passo a passo)

1. **Imagem 1** (começo do movimento): gera com a imagem do ator como referência e o prompt "Imagem 1".
2. **Imagens 2, 3 e 4: editando a imagem 1** (não a do ator). Assim câmera, fundo, banco, barra e pesos ficam iguais e só o corpo muda. 2 = um terço do movimento, 3 = dois terços, 4 = fim.
3. Confere a 4 com a linha "Conferir" de cada exercício. Se o fim do movimento estiver errado, gera de novo: é ele que mais importa.
4. Me manda as 4 com o nome da chave: `chave-1.png`, `chave-2.png`, `chave-3.png`, `chave-4.png` (ex.: `rosca-1.png`). Pode ser png, jpg ou webp.
5. Eu confiro, junto as 4 com transição suave e coloco no app.

Dicas:

- Imagem deitada 16:9, ator no centro (o script corta um quadrado no meio).
- As 4 têm que ter **o mesmo enquadramento**: ator no mesmo lugar do quadro, mesmo fundo, mesmo equipamento. Se uma sair deslocada ou com zoom diferente, o vídeo "pula". Nesse caso pede de novo com "same framing, same camera position and zoom as this image".
- Se a 2 ou a 3 saírem quase iguais à 1 ou à 4, tudo bem refazer só ela. Se uma das duas não sair de jeito nenhum, dá pra mandar só 3 imagens (1, meio e fim).
- Prompt em inglês sai melhor. Rosto do ator é inventado: nunca usar foto do Mathias ou de aluno como referência.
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

A chave (`elevacao`, `terra`...) é o começo do nome das imagens que tu me manda: `elevacao-1.png` a `elevacao-4.png`. Ordem: os mais usados primeiro.

### `elevacao` · Elevação lateral

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Standing tall, feet hip width apart, holding a light dumbbell in each hand hanging at the sides of his thighs, palms facing his thighs, arms straight with only a very slight bend in the elbows, shoulders down and relaxed. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he raises both arms out to the sides at the same time, arms almost straight, until they are parallel to the floor at shoulder height. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he raises both arms out to the sides at the same time, arms almost straight, until they are parallel to the floor at shoulder height. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Both arms raised straight out to the sides forming a perfect T shape: arms exactly parallel to the floor, dumbbells at exactly shoulder height (not higher, not lower), elbows almost straight with only a very slight bend, palms facing the floor, wrists in line with the elbows, shoulders down (not shrugged), torso upright and still. The arms MUST reach full shoulder height and form a T: they do not stop halfway at 45 degrees and do not go above the shoulders. No elbow bending, no torso swing, no shrugging. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: braços retos formando um T, halter exatamente na altura do ombro, palma pra baixo.

### `terra` · Levantamento terra

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Deadlift start position: loaded barbell on the floor over the middle of his feet, shins almost touching the bar, bent at hips and knees, back flat and neutral, chest up, hips higher than the knees and lower than the shoulders, arms straight and vertical gripping the bar just outside the legs, shoulders slightly in front of the bar. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he pushes through the floor and extends hips and knees together, the bar travelling in a straight vertical line touching his legs, until he stands fully upright. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he pushes through the floor and extends hips and knees together, the bar travelling in a straight vertical line touching his legs, until he stands fully upright. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Deadlift lockout: standing fully upright, hips and knees fully extended, barbell held at the top of the thighs with straight arms, shoulders back, back neutral and not leaning backwards. The back stays flat the whole time (never rounds), the arms stay straight (no pulling with the arms), the bar never drifts away from the legs, no leaning back at the top. Plates stay perfectly round and the bar stays straight. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 1 e na 4: início com costas retas e barra no meio do pé; fim totalmente em pé com a barra na coxa.

### `supino` · Supino reto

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

### `agachamento` · Agachamento livre

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Standing tall with a barbell resting on his upper back across the trapezius, hands gripping the bar slightly wider than shoulders, feet shoulder width apart, toes slightly turned out. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he sits down and back, bending hips and knees together, until his thighs are parallel to the floor. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he sits down and back, bending hips and knees together, until his thighs are parallel to the floor. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Bottom of the squat: thighs parallel to the floor, knees bent about 90 degrees and pointing in the same direction as the toes, heels flat on the floor, hips back, torso leaning forward about 35 degrees with a flat back, chest up, bar over the middle of the feet. The knees do not cave inward, the heels never lift, the back does not round. Two legs, knees bend forward only, correct leg anatomy. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: coxa paralela ao chão, joelho na direção do pé, calcanhar no chão, costas retas.

### `pelvica` · Elevação pélvica

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Upper back (shoulder blades) resting on the side of a flat bench, seated on the floor, knees bent, feet flat hip width apart, a padded barbell across the hip crease held with both hands, hips low near the floor. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he drives his hips up until his torso and thighs form a straight line parallel to the floor. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he drives his hips up until his torso and thighs form a straight line parallel to the floor. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Hips driven up: torso and thighs forming one straight line parallel to the floor, knees bent exactly 90 degrees with the shins vertical, shoulder blades on the bench, chin tucked looking forward, bar on the hips. The lower back does not over-arch, the feet stay flat, the bench does not move. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: tronco e coxa numa linha reta paralela ao chão, canela na vertical.

### `remada` · Remada curvada

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Bent over with the torso leaning forward about 45 degrees from the floor, back flat, knees slightly bent, barbell hanging with straight arms at knee height, overhand grip slightly wider than shoulders. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he pulls the bar to his lower ribs driving the elbows back. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he pulls the bar to his lower ribs driving the elbows back. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Bar pulled to the lower ribs, elbows bent and driven back behind the torso close to the body, shoulder blades squeezed together, torso angle exactly the same as the start. The torso does not rise, no jerking, the back stays flat. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: barra na altura da costela, cotovelo pra trás, tronco no mesmo ângulo.

### `puxada` · Puxada frente

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter rear view from behind his left side (45 degrees), camera at chest height. Seated at a lat pulldown machine, thighs under the pad, feet flat, arms fully straight overhead holding a wide bar (grip about 1.5 times shoulder width), torso upright leaning back about 10 degrees. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he pulls the bar down in front of his face to his upper chest. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he pulls the bar down in front of his face to his upper chest. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Bar pulled down in front of the face to the upper chest just below the chin, elbows pointing down beside the torso, chest up, shoulder blades down and together, same slight lean back. Never behind the neck, no big lean back, the cable stays straight. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: barra na frente, no alto do peito; cotovelo pra baixo.

### `desenvolvimento` · Desenvolvimento com halteres

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Seated on an upright bench with the backrest vertical, dumbbells at shoulder height, elbows bent 90 degrees directly under the wrists, forearms vertical, palms facing forward. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he presses both dumbbells straight up until his arms are fully extended. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he presses both dumbbells straight up until his arms are fully extended. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Arms fully extended overhead, dumbbells above the shoulders close together but not touching, elbows straight, back against the bench. The lower back does not arch, both arms move equally. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: braços esticados em cima da cabeça, costas no encosto.

### `legpress` · Leg press 45

Aqui a ordem é invertida: editando, a IA não desce a plataforma e a perna quase não dobra. Então a **imagem 1 é a perna dobrada** (gerada da referência do ator) e as edições vão esticando. Manda com os nomes de sempre (1 a 4), que eu inverto na montagem.

Se mesmo assim o joelho sair esticado, usa **duas referências** na imagem 1: o ator e o manequim de pose `referencias/legpress-pose-baixo.png` (desenho cinza na posição certa). Acrescenta no começo do prompt da imagem 1:

```
Use the first reference image for the man (face, body, outfit). Use the second reference image ONLY for the body pose and the machine angle: copy exactly the bent legs, the knee angle and the position of the feet on the platform. Ignore its flat gray colors and drawing style; the result is a real photo.
```

Pra imagem 4, se a edição não esticar, o mesmo com `referencias/legpress-pose-cima.png`.

Imagem 1 (perna dobrada, fim da descida), com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height, the whole machine visible. He is seated in a 45 degree leg press machine, back and hips flat on the reclined backrest, hands on the side handles. BOTTOM of the leg press: the sliding foot platform has come down the diagonal rails close to him, his knees are deeply bent at a sharp 90 degree angle, his thighs come close to his chest and stomach, knees in line with the feet (not caving in), feet flat on the platform shoulder width apart with the heels down, lower back still pressed on the pad. Dark modern gym, black rubber floor, soft warm key light, full body and machine centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, machine, camera angle, framing, lighting and background. Change ONLY his legs and the position of the sliding foot platform along the rails: he pushes the platform a little up the rails, knees now bent about 110 degrees, thighs moving away from the chest. Back and hips still flat on the pad, feet flat on the platform. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, machine, camera angle, framing, lighting and background. Change ONLY his legs and the position of the sliding foot platform along the rails: he pushes the platform further up the rails, knees now bent about 140 degrees, legs mostly extended. Back and hips still flat on the pad, feet flat on the platform. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, machine, camera angle, framing, lighting and background. Change ONLY his legs and the position of the sliding foot platform along the rails: he has pushed the platform all the way up the rails, legs fully extended with the knees softly unlocked (a very slight bend, not locked straight). Back and hips still flat on the pad, feet flat on the platform. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir: na 1 o joelho em 90 graus com a coxa perto do peito; na 4 a perna quase reta; em todas a lombar colada no encosto e a máquina igual.

### `stiff` · Stiff / terra romeno

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing upright holding a barbell at the top of his thighs with an overhand grip, arms straight, knees slightly bent (about 15 degrees). Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he pushes his hips back and hinges forward, the bar sliding down along his thighs to just below the knees. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he pushes his hips back and hinges forward, the bar sliding down along his thighs to just below the knees. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Romanian deadlift bottom: hips pushed far back, torso hinged forward about 60 degrees from vertical with a perfectly flat back, knees still slightly bent at the same 15 degrees, barbell just below the knees touching the shins, arms hanging vertical. The knees do not bend more (this is not a squat), the back never rounds, the bar stays touching the legs. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: no fim o joelho continua quase reto, quadril bem pra trás, costas retas, barra logo abaixo do joelho.

### `afundo` · Afundo / passada

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Split stance standing tall: left foot forward flat on the floor, right foot back on the ball of the foot, about one long step apart, both legs almost straight, a dumbbell in each hand hanging at his sides, torso upright. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he lowers his body straight down by bending both knees. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he lowers his body straight down by bending both knees. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Bottom of the lunge: front knee bent 90 degrees directly above the front ankle, front thigh parallel to the floor, back knee bent 90 degrees hovering a few centimetres above the floor directly under the hip, torso upright, dumbbells hanging at his sides. The feet do not move, the front knee stays above the ankle, the back knee does not hit the floor, the torso stays upright. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: os dois joelhos em 90 graus, joelho de trás quase no chão, tronco reto.

### `rosca` · Rosca direta

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing tall holding a straight barbell with an underhand grip at shoulder width, arms fully straight, bar at the thighs, elbows at his sides. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he curls the bar up to his upper chest keeping the elbows fixed. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he curls the bar up to his upper chest keeping the elbows fixed. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Elbows fully bent, bar at upper chest height, forearms almost vertical, elbows still pinned at the sides of the torso (not moved forward), wrists straight. The torso does not swing and the elbows do not drift forward. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: cotovelo parado do lado do corpo, barra no peito.

### `triceps` · Tríceps na polia

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing facing a cable pulley with a slight forward lean, holding a straight bar attachment, elbows pinned at his sides bent 90 degrees, forearms parallel to the floor. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he pushes the bar down until his arms are fully straight. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he pushes the bar down until his arms are fully straight. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Arms fully straight down, bar at the front of the thighs, elbows still pinned at the sides, wrists straight. The elbows do not move forward or flare out, the shoulders do not roll. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: braço esticado, cotovelo colado no corpo.

### `goblet` · Agachamento com halter (goblet)

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Standing tall holding one dumbbell vertically against his chest with both hands cupping the top end, elbows pointing down, feet slightly wider than shoulders, toes slightly out. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he squats straight down keeping the torso upright until his elbows touch the inside of his knees. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he squats straight down keeping the torso upright until his elbows touch the inside of his knees. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Bottom of a goblet squat: thighs parallel to the floor, torso upright, elbows touching the inside of the knees, heels flat, knees pointing over the toes, dumbbell still against the chest. The dumbbell stays glued to the chest, heels stay flat, knees open over the toes. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: tronco em pé, cotovelo encostando na parte de dentro do joelho, halter colado no peito.

### `extensora` · Cadeira extensora

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Seated on a leg extension machine, back against the pad, knees bent 90 degrees at the edge of the seat, roller pad on the front of the lower shins just above the ankles, hands holding the side handles. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he straightens his knees lifting the roller pad until his legs are fully straight. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he straightens his knees lifting the roller pad until his legs are fully straight. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Legs fully straightened horizontally in front of him, roller pad lifted, toes pointing up, back still against the pad, hips on the seat. The hips stay on the seat and the torso does not move. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: perna totalmente esticada na horizontal, costas no encosto.

### `flexora` · Cadeira flexora

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Seated on a seated leg curl machine, back against the pad, thigh pad holding his thighs down, legs straight out in front, roller pad behind the lower calves just above the heels, hands on the handles. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he bends his knees pulling the roller pad down and back under the seat. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he bends his knees pulling the roller pad down and back under the seat. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Knees bent about 90 degrees, heels pulled down and back under the seat, thighs still pinned by the thigh pad, back against the pad. The hips do not lift and the torso stays still. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: joelho dobrado uns 90 graus, calcanhar embaixo do banco, coxa presa.

### `abducao` · Abdução na máquina

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Seated on a hip abduction machine, back against the pad, knees together with the pads on the outside of the knees, feet on the footrests, hands on the handles. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he pushes both knees outward at the same time, opening the pads wide. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he pushes both knees outward at the same time, opening the pads wide. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Knees pushed wide apart as far as the machine opens (about 45 degrees each side), feet on the footrests, back against the pad. The torso does not lean, both legs move equally. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: joelhos bem abertos e iguais dos dois lados, costas no encosto.

### `panturrilha` · Panturrilha em pé

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing on the edge of a low step with the balls of his feet, heels lowered below the step, knees straight, holding a dumbbell in the right hand, left hand lightly on a rack for balance. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he rises up onto the balls of his feet as high as possible. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he rises up onto the balls of his feet as high as possible. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Risen high onto the balls of his feet, heels as high as possible, ankles fully extended, knees straight, body tall. The knees stay straight and the body does not lean. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: na ponta do pé, calcanhar bem alto, joelho reto.

### `flexao` · Flexão de braço

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. High plank: hands flat under the shoulders slightly wider, arms straight, body in one straight line from head to heels, on his toes. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he lowers his whole body as one straight line until the chest is just above the floor. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he lowers his whole body as one straight line until the chest is just above the floor. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Bottom of the push-up: chest a few centimetres from the floor, elbows bent about 90 degrees pointing back at 45 degrees from the body, body still one straight line (hips not sagging and not piked). The hips do not sag or pike, the hands do not move. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: corpo reto da cabeça ao pé, peito quase no chão.

### `abdominal` · Abdominal

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Lying on his back on a black mat, knees bent 90 degrees, feet flat, fingertips lightly behind the ears, elbows out to the sides, lower back on the mat. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he curls his shoulders off the mat contracting the abs. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he curls his shoulders off the mat contracting the abs. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Crunch top: shoulders and shoulder blades lifted off the mat (about 30 degrees), lower back still on the mat, chin a fist away from the chest, elbows still out to the sides. This is a crunch, not a full sit-up. The hands do not pull the head. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: só ombro e escápula fora do chão, lombar no chão.

### `remadaUni` · Remada unilateral (serrote)

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Right knee and right hand on a flat bench, left foot on the floor, back flat and parallel to the floor, left arm hanging straight holding a dumbbell under the shoulder. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he pulls the dumbbell up toward his hip. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he pulls the dumbbell up toward his hip. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Dumbbell pulled to the left hip, left elbow bent about 90 degrees pointing up and back past the torso, close to the body, back still flat, no torso rotation. The torso does not rotate and the back stays flat. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: halter na altura do quadril, cotovelo pra trás, costas retas.

### `barrafixa` · Barra fixa

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter rear view from behind his left side (45 degrees), camera at chest height. Dead hang from a pull-up bar, arms fully straight, overhand grip slightly wider than shoulders, legs straight and together, feet off the floor. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he pulls himself up until his chin passes the bar. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he pulls himself up until his chin passes the bar. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Top of the pull-up: chin above the bar, elbows fully bent pointing down beside the ribs, chest close to the bar, legs still straight and together. No kipping or swinging, the hands stay on the bar. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: queixo acima da barra, pernas paradas.

### `prancha` · Prancha (parada, uma imagem só)

Só a imagem 1 (`prancha-1.png`), com a imagem do ator como referência. O app mostra ela parada.

Imagem 1:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Forearm plank on a black exercise mat: elbows directly under the shoulders, forearms flat and parallel, body in one perfectly straight line from head to heels, hips not sagging and not raised, on his toes, neck neutral looking at the floor. Dark modern gym, black rubber floor, soft warm key light, full body centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy, no logos, no text.
```

### `cardio` · Esteira (parada, uma imagem só)

Só a imagem 1 (`cardio-1.png`), com a imagem do ator como referência. O app mostra ela parada.

Imagem 1:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Running on a treadmill mid-stride, upright posture, relaxed shoulders, elbows bent 90 degrees, one foot landing under the hips. Dark modern gym, soft warm key light, full body and treadmill centered in frame, 16:9, photorealistic, sharp, correct anatomy, no logos, no text.
```

---

## 4. Variações de equipamento

Mesmo exercício com outro equipamento. Cada variação tem a sua chave: o app reconhece pelo nome que o Mathias digitar no treino (ex.: "Desenvolvimento na máquina" puxa `desenvolvimentoMaquina`). Enquanto a variação não tiver as imagens dela, o app mostra o da família.

### Desenvolvimento (ombro) (base: `desenvolvimento` (halteres))

#### `desenvolvimentoBarra` · com barra (militar)

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Seated on an upright bench with the backrest vertical, a barbell resting on the front of his shoulders just under the chin, grip slightly wider than shoulders, elbows slightly in front of the bar, forearms vertical. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he presses the bar straight up, moving the head back slightly so the bar passes close to the face, until the arms are fully extended. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he presses the bar straight up, moving the head back slightly so the bar passes close to the face, until the arms are fully extended. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Barbell pressed overhead with arms fully extended, bar directly above the middle of the head, head slightly forward between the arms, back against the bench. The bar stays in front, never behind the neck. The lower back does not arch. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: barra em cima da cabeça, braço esticado, barra pela frente.

#### `desenvolvimentoMaquina` · na máquina

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Seated in a shoulder press machine, back against the pad, hands on the handles at shoulder height, elbows bent 90 degrees under the hands. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he pushes both handles straight up until his arms are fully extended. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he pushes both handles straight up until his arms are fully extended. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Arms fully extended pushing the handles straight up overhead, back still against the pad. The back stays on the pad, both arms move equally, the machine keeps the same shape. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: braços esticados pra cima, costas no encosto.

### Supino e peito (base: `supino` (barra))

#### `supinoHalter` · reto com halteres

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Lying flat on a bench, feet flat on the floor, a dumbbell in each hand held above the shoulders with arms straight and vertical, palms facing his feet. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he lowers both dumbbells in a controlled arc to the sides of his chest. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he lowers both dumbbells in a controlled arc to the sides of his chest. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Dumbbells lowered to the sides of the chest at chest level, elbows bent about 80 degrees at about 45 degrees from the torso, forearms vertical under the dumbbells. The hips stay on the bench and the feet on the floor. The dumbbells stay level. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: halter do lado do peito, cotovelo a 45 graus do corpo.

#### `supinoInclinado` · inclinado com halteres

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Lying on a bench inclined at 30 degrees, feet flat on the floor, a dumbbell in each hand held above the upper chest with arms straight, palms facing his feet. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he lowers both dumbbells to the sides of his upper chest. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he lowers both dumbbells to the sides of his upper chest. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Dumbbells lowered to the sides of the upper chest, elbows bent about 80 degrees at about 45 degrees from the torso, forearms vertical. The bench angle stays 30 degrees, the hips stay on the bench. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: banco inclinado, halter do lado do peito de cima.

#### `supinoMaquina` · na máquina

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Seated in a chest press machine, back against the pad, hands on the handles at chest level, elbows bent and slightly below the shoulders. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he pushes the handles straight forward until his arms are extended. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he pushes the handles straight forward until his arms are extended. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Arms fully extended pushing the handles straight forward, back still against the pad. The back stays on the pad, the shoulders do not roll forward. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: braço esticado pra frente, costas no encosto.

#### `crucifixo` · crucifixo com halteres

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Lying flat on a bench, feet on the floor, dumbbells held together above the chest with arms almost straight, elbows slightly bent, palms facing each other. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he opens both arms to the sides in a wide arc keeping the elbows slightly bent. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he opens both arms to the sides in a wide arc keeping the elbows slightly bent. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Arms opened wide to the sides in a wide arc, dumbbells at chest level, elbows still slightly bent at the same fixed angle, chest open. The elbow angle does not change (it is not a press), the dumbbells do not go below chest level. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: braços abertos na altura do peito, cotovelo levemente dobrado.

#### `voador` · voador (peck deck)

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Seated in a peck deck machine, back against the pad, arms open to the sides holding the handles at chest height, elbows slightly bent. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he brings both handles together in front of his chest in a wide arc. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he brings both handles together in front of his chest in a wide arc. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Handles brought together in front of the chest, arms almost straight, chest squeezed, back against the pad. The back stays on the pad, both arms move equally. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: mãos juntas na frente do peito.

### Agachamento (base: `agachamento` (barra livre) e `goblet`)

#### `agachamentoSmith` · no smith

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Standing inside a smith machine, the bar on his upper back, hands on the bar slightly wider than shoulders, feet shoulder width and slightly in front of the bar. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he squats straight down with the bar sliding down the vertical rails. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he squats straight down with the bar sliding down the vertical rails. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Bottom of the squat: thighs parallel to the floor, knees pointing over the toes, heels flat, torso more upright than a free squat, bar moving straight down on the vertical rails. The bar stays on the rails, the heels stay flat, the knees do not cave in. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: coxa paralela, tronco mais em pé, barra nos trilhos.

#### `hack` · hack

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing in a hack squat machine, back flat on the back pad, shoulder pads on the shoulders, feet shoulder width in the middle of the platform, legs almost straight. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he bends his knees lowering himself along the machine until the knees reach 90 degrees. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he bends his knees lowering himself along the machine until the knees reach 90 degrees. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Knees bent about 90 degrees, thighs parallel to the platform, back flat on the pad, heels down. The back stays on the pad, the heels stay down. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: joelho em 90 graus, costas coladas no encosto.

#### `bulgaro` · búlgaro

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Split stance: the top of the right foot resting on a flat bench behind him, left foot flat on the floor one long step ahead, a dumbbell in each hand at his sides, torso upright. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he lowers straight down on the front leg. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he lowers straight down on the front leg. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Bottom: front thigh parallel to the floor, front knee above the ankle, back knee bent pointing to the floor just above it, torso upright, dumbbells at his sides. The feet do not move, the front knee stays above the ankle. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: coxa da frente paralela, joelho de trás quase no chão.

### Terra e posterior (base: `terra` (barra) e `stiff` (barra))

#### `terraSumo` · terra sumô

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Sumo deadlift start: very wide stance with toes pointing out, a loaded barbell on the floor against the shins, hands gripping the bar inside the knees at shoulder width, hips low, torso more upright, back flat, arms straight. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he pushes the knees out and stands up, the bar going straight up close to the legs. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he pushes the knees out and stands up, the bar going straight up close to the legs. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Standing fully upright locked out with the wide stance, bar at the top of the thighs, arms straight, shoulders back. The back stays flat, the knees push out over the toes. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: pernas bem abertas, no fim em pé com a barra na coxa.

#### `stiffHalter` · stiff com halteres

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing upright holding a dumbbell in each hand in front of the thighs, palms facing the thighs, knees slightly bent. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he pushes his hips back and hinges forward, the dumbbells sliding down along the legs. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he pushes his hips back and hinges forward, the dumbbells sliding down along the legs. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Hips pushed far back, torso hinged forward about 60 degrees from vertical, back flat, knees still slightly bent, dumbbells just below the knees close to the legs. The knees do not bend more, the back never rounds. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: quadril pra trás, joelho quase reto, halter abaixo do joelho.

#### `mesaFlexora` · mesa flexora

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Lying face down on a lying leg curl machine, legs straight, roller pad behind the ankles, hands on the front handles, hips on the bench. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he bends his knees pulling the roller pad toward his glutes. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he bends his knees pulling the roller pad toward his glutes. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Knees bent past 90 degrees, heels pulled toward the glutes, hips still pressed on the bench. The hips do not lift off the bench. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: joelho dobrado, calcanhar perto do glúteo, quadril no banco.

#### `pelvicaMaquina` · elevação pélvica na máquina

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Seated in a hip thrust machine, upper back against the back pad, the hip pad across the hips, feet flat on the platform, hips low. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he drives his hips up against the pad. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he drives his hips up against the pad. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Hips driven up: torso and thighs in one straight line, knees bent 90 degrees with shins vertical, upper back on the pad. The lower back does not over-arch, the feet stay flat. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: tronco e coxa em linha reta, canela na vertical.

### Costas (base: `remada` (barra), `remadaUni`, `puxada` (barra larga))

#### `remadaBaixa` · remada baixa (triângulo)

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Seated at a low cable row, feet on the footplate, knees slightly bent, torso upright, arms straight forward holding a V-handle. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he pulls the handle to his belly driving the elbows back. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he pulls the handle to his belly driving the elbows back. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. V-handle pulled to the belly, elbows driven back past the torso close to the body, shoulder blades squeezed, torso still upright. The torso does not lean back and forth, only the arms and shoulder blades move. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: triângulo na barriga, cotovelo pra trás, tronco reto.

#### `remadaMaquina` · remada na máquina

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Seated in a chest-supported row machine, chest against the pad, arms straight forward holding the handles. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he pulls the handles back driving the elbows behind him. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he pulls the handles back driving the elbows behind him. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Handles pulled back, elbows bent and driven behind the torso, shoulder blades squeezed, chest still on the pad. The chest stays on the pad. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: cotovelo pra trás, peito no apoio.

#### `puxadaTriangulo` · puxada com triângulo

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter rear view from behind his left side (45 degrees), camera at chest height. Seated at a lat pulldown, thighs under the pad, arms fully straight overhead holding a close V-handle with palms facing each other. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he pulls the handle down to his upper chest. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he pulls the handle down to his upper chest. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. V-handle pulled down to the upper chest, elbows pointing down close to the body, chest up, slight lean back. No big lean back, the cable stays straight. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: triângulo no alto do peito, cotovelo colado.

### Ombro (base: `elevacao` (lateral com halteres))

#### `elevacaoFrontal` · elevação frontal

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing tall, a dumbbell in each hand in front of the thighs, palms facing the thighs, arms straight with a slight elbow bend. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he raises both arms straight in front of him until they are parallel to the floor at shoulder height. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he raises both arms straight in front of him until they are parallel to the floor at shoulder height. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Both arms raised straight in front to exactly shoulder height, arms parallel to the floor, palms facing down, elbows almost straight, torso still. The arms MUST reach shoulder height and not go above it. No torso swing. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: braços retos na frente, paralelos ao chão, na altura do ombro.

#### `elevacaoPolia` · elevação lateral na polia

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Standing with his left side next to a cable machine, the right hand holding a single handle from the low pulley in front of the left hip, arm straight across the body. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he raises the right arm out to the side until it is parallel to the floor at shoulder height. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he raises the right arm out to the side until it is parallel to the floor at shoulder height. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Right arm raised out to the side to exactly shoulder height, parallel to the floor, elbow almost straight, palm facing down, torso upright. The arm reaches shoulder height and not above it. The torso does not lean. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: braço reto pro lado na altura do ombro.

### Braço (base: `rosca` (barra) e `triceps` (polia com barra))

#### `roscaHalter` · rosca com halteres

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Standing tall, a dumbbell in each hand at his sides, palms facing forward, arms straight, elbows at his sides. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he curls both dumbbells up at the same time keeping the elbows fixed. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he curls both dumbbells up at the same time keeping the elbows fixed. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Both elbows fully bent, dumbbells at shoulder height, palms facing the shoulders, elbows still pinned at the sides. The elbows do not drift forward, the torso does not swing. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: cotovelo parado, halter no ombro, palma virada pra ele.

#### `roscaMartelo` · rosca martelo

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Three-quarter front view from his left side (45 degrees), camera at hip height. Standing tall, a dumbbell in each hand at his sides, palms facing each other (neutral grip), arms straight. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he curls both dumbbells up with the palms facing each other. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he curls both dumbbells up with the palms facing each other. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Both elbows fully bent, dumbbells at shoulder height with palms still facing each other, elbows pinned at the sides. The palms stay facing each other the whole time. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: pegada neutra (palma com palma), cotovelo parado.

#### `roscaPolia` · rosca na polia

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing facing a low pulley, holding a straight bar attachment with an underhand grip, arms straight, elbows at his sides. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he curls the bar up keeping the elbows fixed. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he curls the bar up keeping the elbows fixed. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Elbows fully bent, bar at upper chest height, elbows pinned at the sides. The elbows do not move forward. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: barra no peito, cotovelo parado.

#### `tricepsCorda` · tríceps na corda

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Standing facing a high pulley with a rope attachment, slight forward lean, elbows pinned at his sides bent 90 degrees, hands together at chest level. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he pushes the rope down and spreads the ends apart at the bottom. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he pushes the rope down and spreads the ends apart at the bottom. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Arms fully straight down, rope ends spread apart beside the thighs, elbows still pinned at the sides. The elbows do not move forward. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: braço esticado, pontas da corda abertas do lado da coxa.

#### `tricepsFrances` · tríceps francês

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Seated on an upright bench, holding one dumbbell with both hands overhead, arms fully straight and vertical. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he lowers the dumbbell behind his head bending only the elbows. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he lowers the dumbbell behind his head bending only the elbows. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Dumbbell lowered behind the head, elbows bent about 90 degrees pointing up toward the ceiling and close to the head. The elbows stay pointing up and close to the head, the upper arms do not move. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: cotovelo apontando pra cima, halter atrás da cabeça.

#### `tricepsTesta` · tríceps testa

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Lying flat on a bench, holding an EZ bar with straight arms vertical above the chest. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he lowers the bar toward his forehead bending only the elbows. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he lowers the bar toward his forehead bending only the elbows. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Bar lowered toward the forehead, elbows bent about 90 degrees still pointing to the ceiling, upper arms vertical. The upper arms stay vertical, the elbows do not flare. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: barra perto da testa, braço de cima parado.

### Pernas na máquina (base: `panturrilha` (em pé) e `abducao`)

#### `panturrilhaSentado` · panturrilha sentado

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Left side profile view, camera at hip height. Seated in a seated calf raise machine, knee pad over the lower thighs, balls of the feet on the platform edge, heels lowered. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he raises his heels as high as possible. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he raises his heels as high as possible. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Heels raised as high as possible, ankles fully extended, knees still under the pad. Only the ankles move. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: calcanhar bem alto.

#### `aducao` · adução na máquina

Imagem 1, com a imagem do ator como referência:

```
The same man from the reference image: same face, hair, beard, body and outfit (black fitted t-shirt, charcoal shorts, white socks, black shoes). Front view facing the camera, camera at chest height. Seated in a hip adduction machine, back against the pad, legs open wide with the pads on the inside of the knees. Dark modern gym, black rubber floor, soft warm key light, full body and equipment centered in frame with space around, 16:9, photorealistic, sharp, correct anatomy and five fingers on each hand, no logos, no text.
```

Imagem 2, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is ONE THIRD of the way through this movement, starting from the position in this image: he squeezes both knees together. He is only one third of the way, still far from the end position. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 3, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is TWO THIRDS of the way through this movement, starting from the position in this image: he squeezes both knees together. He is close to the end position but not there yet. Correct form, the same posture as a perfect repetition. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Imagem 4, editando a 1:

```
Edit this exact image. Keep everything identical: the same man, outfit, equipment, weights, camera angle, framing, lighting and background. Change ONLY his body position and the part of the equipment he moves: he is now at the END of the movement. Knees brought together in the middle, back against the pad. The torso does not lean, both legs move equally. Photorealistic, correct anatomy, five fingers on each hand, no text, no logos.
```

Conferir na 4: joelhos juntos no meio.

