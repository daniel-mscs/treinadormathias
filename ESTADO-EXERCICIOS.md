# Estado: imagens e vídeos dos exercícios (app do Mathias)

Atualizado em 04/12/2026. Leia isto primeiro numa conversa nova sobre os exercícios. O resto do projeto está em `ESTADO.md`; os prompts do Flow em `PROMPTS-FLOW.md`.

## O objetivo

Cada exercício do treino do aluno mostra um "GIF" (na verdade um mp4 curto, quadrado, sem som, em loop) com **o mesmo ator** fazendo o movimento certo. Hoje 8 têm vídeo real; o resto mostra um boneco animado até ganhar o seu.

O Daniel gera as 4 imagens de cada exercício no Google Flow (ou no GPT) e manda aqui. Aqui a gente: confere o movimento, transforma no GIF do app, registra a chave no código, testa e abre PR.

## Regras

- **Um ator só**, sempre a mesma referência (`ator.png`, link no topo do `PROMPTS-FLOW.md`). Imagem que sair com outro rosto, roupa ou corpo: pedir pra refazer.
- **Movimento tem que estar certo** (amplitude completa, postura correta). Se estiver errado, falar o que está errado e mandar um prompt corrigido, em vez de usar.
- IA só pros exercícios. Nunca usar foto do Mathias ou de aluno como referência. Antes e depois do site é sempre foto real.
- Sem travessão nos textos. Com o Daniel, "tu".
- Commit em português (Conventional Commits), prettier e `npm run build` antes; push no branch `claude/...`; PR pro main e mandar o link (o merge é do Daniel).

## Como o Daniel manda

### Modelo das 4 imagens (`chave-1.png` a `chave-4.png`), o jeito padrão

Desde 04/12/2026 é o jeito de todos os exercícios (o vídeo do Flow errava o movimento). 1 = começo, 2 = um terço, 3 = dois terços, 4 = fim. A 1 sai da referência do ator; a 2, 3 e 4 são **edições da 1** (mesma câmera, fundo e equipamento, só o corpo muda). Os prompts das 4 imagens de cada exercício estão no `PROMPTS-FLOW.md`.

```bash
bash scripts/quadros.sh pasta chave                 # 1 2 3 4 3 2 1 com transição suave
PARA=0.6 FUNDE=0.35 bash scripts/quadros.sh pasta chave   # mais lento
DY=0.3 bash scripts/quadros.sh pasta chave          # imagem em pé
bash scripts/quadros.sh pasta chave 0.2             # move o corte pro lado
```

Aceita de 1 a 6 imagens (png, jpg ou webp); com uma só (prancha, esteira) o vídeo fica parado. Antes de rodar, conferir: as 4 com o mesmo enquadramento (se uma saiu deslocada, o vídeo "pula") e o fim do movimento certo (ex.: supino com a barra encostando no peito).

### Vídeo do Flow (`chave.mp4`), jeito antigo

Terra, agachamento e elevação vieram assim (a remada também, até ser refeita nas 4 imagens): imagem A (começo) + B (fim) no Frames to Video. Os prompts de vídeo saíram do `PROMPTS-FLOW.md` (estão no histórico do git), mas o script continua aí se o Daniel mandar um vídeo.

```bash
bash scripts/exercicio.sh video.mp4 chave            # acha o loop sozinho
VAIVEM="3.0 5.2" bash scripts/exercicio.sh video.mp4 chave   # ida e volta de um trecho
DY=0.3 bash scripts/exercicio.sh video.mp4 chave     # vídeo em pé: move o corte (0 topo, 1 fundo)
bash scripts/exercicio.sh video.mp4 chave 0.2        # move o corte pro lado (-1 a 1)
```

Usar `VAIVEM` quando o vídeo faz várias repetições diferentes ou a câmera anda: pega só um trecho bom da subida (ou descida) e o script faz a volta. Antes, olhar os quadros (`ffmpeg -ss T -frames:v 1`) pra escolher o trecho certo.

Os dois scripts geram `public/ex/<chave>.mp4` (540x540, ~300 KB) e `public/ex/<chave>.webp` (capa). Arquivos que chegam do Daniel: guardar numa pasta da scratchpad, nunca soltos no repo.

## Depois de gerar

1. Olhar o resultado (tirar 4 ou 5 quadros e ver numa tira) antes de mostrar.
2. Exercício novo: acrescentar a chave em `VIDEOS` (`src/app/movimentos.js`). Exercício que já existia (ex.: `supino`): só substituir os arquivos.
3. A chave tem que existir em `MOVIMENTOS` (exercícios base) ou `VARIANTES` (variações de equipamento) no mesmo arquivo. É por ela que o app acha o vídeo pelo nome que o Mathias digita no treino (`achaMovimento`). Variação que é outro movimento (ex.: `crucifixo`, `voador`) fica em `MOVIMENTO_PROPRIO` pra não cair no vídeo da família.
4. Testar no Playwright (PC 1366 e iPhone 13): área do aluno de exemplo com um treino que tenha o exercício, vídeo tocando, sem erro no console.
5. Atualizar a tabela abaixo e a "Já no app" do `PROMPTS-FLOW.md`.
6. Commit, push, PR e mandar o link pro Daniel.

## Onde estamos

| Exercício          | Chave         | Situação                                                                                                                                 |
| ------------------ | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Levantamento terra | `terra`       | pronto (ator novo)                                                                                                                       |
| Agachamento livre  | `agachamento` | pronto                                                                                                                                   |
| Remada curvada     | `remada`      | pronto (refeita nas 4 imagens em 04/12)                                                                                                  |
| Elevação lateral   | `elevacao`    | pronto (só a última subida)                                                                                                              |
| Supino reto        | `supino`      | pronto com 2 imagens (braço esticado e barra no peito; o Flow não gerou o meio). `PARA=0.7 FUNDE=0.15`, transição curta pra não mostrar barra dupla. |
| Elevação pélvica   | `pelvica`     | pronto (4 imagens, 04/12)                                                                                                                |
| Puxada frente      | `puxada`      | pronto (4 imagens, 04/12)                                                                                                                |
| Desenvolvimento    | `desenvolvimento` | pronto (4 imagens, 04/12)                                                                                                            |

**Leg press (`legpress`): deixado pra depois (04/12).** O Flow sempre gera a perna esticada: nem a edição, nem a ordem invertida, nem o manequim de pose (`referencias/legpress-pose-*.png`) funcionaram, e com o manequim o fundo mudou. Ideias pra quando voltar: tentar no ChatGPT com o ator + manequim, ou trocar pelo leg press horizontal (sentado), que a IA pode conhecer melhor. Até lá o app mostra o boneco animado.

Faltam (prompts das 4 imagens prontos no `PROMPTS-FLOW.md`, seções 3 e 4):

- **Base:** stiff, afundo, rosca, triceps, goblet, extensora, flexora, abducao, panturrilha, flexao, abdominal, remadaUni, barrafixa, prancha (imagem parada), cardio (imagem parada).
- **Variações:** desenvolvimentoBarra, desenvolvimentoMaquina, supinoHalter, supinoInclinado, supinoMaquina, crucifixo, voador, agachamentoSmith, hack, bulgaro, terraSumo, stiffHalter, mesaFlexora, pelvicaMaquina, remadaBaixa, remadaMaquina, puxadaTriangulo, elevacaoFrontal, elevacaoPolia, roscaMartelo, roscaPolia, roscaHalter, tricepsCorda, tricepsFrances, tricepsTesta, panturrilhaSentado, aducao.

Prancha e esteira são uma imagem só (`prancha-1.png`, `cardio-1.png`): o `quadros.sh` faz o vídeo parado.

Quando o Flow não consegue gerar o meio do movimento (só começo e fim), dá pra fazer com 2 imagens e transição curta: `PARA=0.7 FUNDE=0.15 bash scripts/quadros.sh pasta chave`. Com a transição normal (0.3) aparecem as duas posições sobrepostas. Interpolação de movimento do ffmpeg (`minterpolate`) foi testada e também sai com fantasma.

Cache: o endereço de cada vídeo leva uma versão tirada do conteúdo do arquivo (`/ex/supino.mp4?v=...`, plugin `ex-versoes` no `vite.config.js`). Substituiu o mp4/webp e fez build, o aluno já vê o novo. Antes disso o vídeo trocado só aparecia depois de 24 h, e a capa nunca (o service worker guardava).

Ordem invertida: quando a edição não consegue chegar no fim do movimento (leg press: a IA não desce a plataforma), a imagem 1 é gerada já no fim (posição difícil, direto da referência do ator) e as edições voltam pro começo. Na montagem, renomear ao contrário (1 vira 4) antes do `quadros.sh`. No `PROMPTS-FLOW.md` o exercício avisa quando é assim.

## Teste com os GIFs da Gym visual (04/12/2026)

O Daniel tem um pacote de GIFs comprado (boneco 3D anatômico, músculo em vermelho, mesmo boneco em tudo). Os GIFs têm 360x360 e só uns 12 quadros com transição pronta, então em vez de converter direto eu tiro os quadros limpos (início, fim e, no afundo, a outra perna) e passo no `quadros.sh` com `PARA=0.6 FUNDE=0.5`.

- stiff: quadros 6 (em pé) e 0 (embaixo) do GIF do stiff com barra (masculino)
- afundo: quadros 0, 6 e 12 do afundo com halteres (troca de perna)
- rosca: quadros 0 e 6 da rosca direta com barra W

Usar sempre o boneco masculino (o pacote tem os dois). Se o Daniel aprovar, a ideia é trocar os 8 vídeos atuais também, pra não misturar estilo. Falta confirmar se a licença comprada cobre o app de cliente.

Lote 2 (04/12/2026): terra (trocou o vídeo do ator), goblet (agachamento sumo com halter), legpress, extensora e abducao (cadeira abdutora, boneco feminino: o pacote só tem esse). Quadros 0 e 6 de cada GIF.
Faltam do lote 2: agachamento livre com barra (os GIFs enviados eram avanço com barra e sumo com barra), flexora, elevação pélvica e panturrilha (chegaram em .webp parado).

Lote 3 (04/12/2026): remada, desenvolvimento e elevacao trocaram o ator pelo boneco; novos remadaUni (serrote), barrafixa, triceps (pulley), abdominal (boneco feminino) e prancha (imagem parada).
Ainda com o ator: agachamento, supino, puxada, pelvica. Faltam: flexao, flexora, panturrilha, cardio. Supino, flexão, puxada, flexora, pélvica e panturrilha chegaram em .webp parado: pedir de novo como .gif.

## Decisão (04/12/2026): só o boneco da Gym visual, sem ator

O Daniel decidiu: não usa mais o ator gerado por IA nos exercícios. PROMPTS-FLOW.md e o modelo das 4 imagens ficam só como histórico.
- supino, puxada, pelvica, flexao, flexora, panturrilha: por enquanto imagem parada do boneco (veio .webp). Trocar quando chegar o .gif.
- agachamento: saiu o vídeo do ator; até chegar o .gif do agachamento livre com barra, o app mostra o boneco desenhado.
- cardio: não tem no pacote, fica o boneco desenhado.
- A abertura do site (public/terra, terra com rolagem) e o vídeo do celular (public/app-video.mp4) ainda mostram o ator. Regravar o vídeo do celular quando os GIFs estiverem completos.

Pacote completo (04/12/2026): o Daniel mandou o .rar com todos os GIFs (481 arquivos, pastas por grupo muscular). Não fica no repo (318 MB); está com ele.
Entraram animados: supino (Supino barra), puxada (Puxada alta tradicional), pelvica (Elevação pélvica, masculino no chão com anilha), flexora (Cadeira flexora), panturrilha (Panturrilha em pé máquina), agachamento (Agachamento frontal 02: o pacote não tem agachamento livre com barra nas costas), flexao (plyometric-push-ups, quadros 0 e 6 = flexão comum).
Todos os 24 exercícios estão com o boneco. Cardio feito à parte no Flow (04/12/2026): `cardio` = esteira (2 imagens, corrida em loop) e `bike` = bicicleta ergométrica (imagem parada, o Flow não acertou a troca das pernas). Nomes com bike/bicicleta/spinning/ergométrica puxam a `bike`; esteira/corrida/caminhada/elíptico puxam a `cardio`. Nome que não bate com nenhum mostra o manequim coringa `generico` (Flow, imagem parada; se vier a 2ª pose do polichinelo, rodar `quadros.sh` com generico-1 e generico-2). O boneco desenhado (`Figura`) só aparece se o `generico` sumir.

## Catálogo: exercícios menos usados (04/12/2026)

O Daniel confirmou que a licença do pacote cobre o app do Mathias.
- `scripts/catalogo.py "/caminho/gif exercicios"` converte o pacote inteiro: 453 exercícios em `public/ex/x/<chave>.mp4` + `.webp` (uns 20 MB) e gera `src/app/catalogo.js` (nome e grupo muscular). Não editar o catalogo.js à mão: muda o nome em `NOMES`/`TROCAS` no script e roda de novo (só converte o que mudou; apagar os arquivos órfãos de `public/ex/x` depois).
- Ficam de fora os GIFs que já são principais (lista `FORA` no script) e os 2 arquivos que vieram corrompidos no .rar (Elevação lateral 01, Panturrilha com halteres).
- Poses: quadros parados do GIF (1 s) ou um a cada 6; animação de verdade (36 a 60 quadros) é convertida direto.
- Painel, "Escolher exercício": principais em cima (VIDEOS, com esteira e bike), embaixo "Mais exercícios" por grupo muscular com busca. Escolher preenche o nome do exercício (se estava vazio ou era nome da biblioteca). O campo do nome sugere todos ao digitar, e nome igual ao do catálogo já puxa o vídeo certo.
