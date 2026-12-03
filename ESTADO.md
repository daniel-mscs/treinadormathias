# Estado: site premium de personal trainer (Motriz)

Atualizado em 03/12/2026 (antes e depois, PWA e prompts do Flow). Resumo do que foi feito no conceito `/personal/` pra continuar em outra conversa. O estado geral da Nukze continua no `ESTADO.md`.

## O que é

- Conceito premium da Nukze pra personal trainer, pra o Daniel mostrar em vídeo e oferecer **no lugar dos apps que o personal paga todo mês**.
- **Cliente aceitou (03/12/2026).** O personal é o **Mathias Ziegler** (nome já no site, no painel e nas mensagens do WhatsApp). Marca: **logo nova do Mathias** (louros verdes + halter de ouro, feita no GPT a partir da original) no topo (emblema + "MATHIAS ZIEGLER"; no celular só o emblema), no rodapé (emblema + nome + "CONSULTORIA · PERSONAL") e no ícone do app. Destaque do site em **ouro `#d8b65e`** (padrão da Rolagem, chave `mz-rolagem`). Arquivos: `public/personal/emblema.webp`, `logo.webp`, ícones. Santa Maria e online. Preços dos planos (R$ 189 / 480 / 640), CREF e alunos continuam **de exemplo** até ele mandar os dados reais.
- Ideia dele: **antes e depois estratégicos** (feito, ver abaixo). Ideia do Daniel: área do aluno como **app PWA** no celular (feito).
- No ar em `nukze.com.br/personal/`. Link na lista de premium do painel (`src/data/vitrine.js`, `premiumFeitos`) e nos links do Pitch (`src/paginas/painel/Pitch.jsx`).
- Base: o vídeo do levantamento terra que o Daniel mandou (bordas do navegador recortadas: PC crop 1920x944 a partir de y=96; celular 640x944 a partir de x=680).

## Rotas (hash, uma página só: `personal/index.html`)

| Rota           | Tela                                                                                                                   |
| -------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `#/`           | Site: abertura com o terra, Método, faixa, Resultados (antes e depois), sobre o Mathias, Área do aluno, Planos, chamada, rodapé com "powered by nukze" |
| `#/alunos`     | Entrar. Códigos de aluno da demo: `CAMILA`, `LUCAS`, `MARINA`. Botão "Entrar como personal (demo)"                     |
| `#/painel`     | Painel do personal                                                                                                     |
| `#/aluno/<id>` | Área do aluno (a1 Camila, a2 Lucas, a3 Marina)                                                                         |

## Arquivos (`src/paginas/personal/`)

- `Personal.jsx`: roteador + site + gaveta "Quero ser aluno" (o pedido cai no painel e abre o WhatsApp com `wa.me/?text=`) + tela Entrar.
- `TerraRolagem.jsx`: abertura. 141 quadros `.webp` num canvas (`public/personal/terra/g` PC e `/p` celular), seção presa (pin `+=420%`, scrub 0.7). 5 quadrados abrem um de cada vez, cada um de um canto (clip-path). No fim vira vídeo normal em loop (`loop-g.mp4` / `loop-p.mp4`).
- `Rolagem.jsx`: rolagem própria (Lenis), sem barra do navegador. Barra arrastável + botão de ajuste com cor (volt, fogo, gelo, branco: muda o destaque do site todo) e velocidade. Exporta `lenisAtual` e `rolaPara`.
- `Pulsa.jsx`: letras pulsantes (uma a uma).
- `dados.js`: dados da demo no navegador (localStorage, chave `motriz-demo-v2`, sincroniza entre abas). Alunos de exemplo, pedidos, helpers (`imc`, `dataBR`, `vai`...). Botão "Restaurar demo" no painel.
- `Painel.jsx`: visão geral, lista de alunos, novo aluno, aluno com abas Treino (editor + GIF ao lado de cada exercício, modal `EscolheGif.jsx`), Dieta, Medidas, Estratégias, Dados; Pedidos (Chamar no WhatsApp, Virar aluno, Descartar).
- `AreaAluno.jsx`: Treino do dia (check por exercício, concluir, botão **Treino guiado**), Dieta, Evolução (peso, altura, medidas, IMC, gráfico), Metas próprias.
- `Guiado.jsx`: treino guiado. Exercício por exercício com o GIF grande, série por série, descanso cronometrado (anel, bipe, vibração, pausar, +15s, pular), tela acesa (Wake Lock), resumo no fim que registra o treino com a duração.
- `Comum.jsx`: gráfico de peso, resumo do corpo, nova medida, histórico.
- `movimentos.js` + `Gif.jsx`: "GIFs" dos exercícios. Três tipos:
  1. **Vídeo real** (`VIDEOS = ['terra', 'supino']` → `public/personal/ex/<chave>.mp4` + `.webp` de capa). Tocam mudos em loop. `tocaMudo` força o mudo, senão o iPhone não toca sozinho (bug do React com `muted`).
  2. **Boneco animado** por código (25 movimentos, poses A/B, enquadramento automático). Sem GIF de terceiros por direito autoral.
  3. **Link https ou arquivo** que o personal coloca (até 1,5 MB).
     O app acha o movimento pelo nome do exercício (`achaMovimento`), e o personal pode trocar no painel.
- `AntesDepois.jsx`: antes e depois. Aluno envia fotos na aba Evolução (guia de como tirar sempre igual, foto reduzida pra 900 px) e marca **"Autorizo mostrar no site, sem nome"**. No painel, aba **Antes e depois**: o personal escolhe qual foto é o antes e o depois, legenda sugerida com os números reais das medidas entre as duas datas, **esconder rosto** (corte quadrado na parte de baixo) e **publicar** (só liga se o aluno autorizou; se o aluno desmarca, sai do site). Seção **Resultados** no site (depois do Método) com comparador de arrastar; sem nada publicado mostra só o espaço vazio "Foto real do aluno" (o Daniel decidiu: ilustração/IA **só nos exercícios**, nunca no antes e depois). Dados no aluno: `fotos`, `ad`, `autorizaFotos`.
- `InstalaApp.jsx` + PWA: `public/personal/manifest.webmanifest` (escopo `/personal/`, ícone "M." volt), `public/personal/sw.js` (página internet primeiro com cópia offline; guarda /assets, ícones e capas .webp; .mp4 fica de fora por causa do iPhone), registrado em `entrada-personal.jsx` só no build. Botão **Instalar app** no topo da área do aluno (Android usa o aviso do navegador; iPhone mostra o passo a passo do Safari). Aberto como app, pula o site e vai direto pro último aluno que entrou (`motriz-aluno` no localStorage; "Sair" esquece).
- `ZapFlutuante.jsx`: botão do WhatsApp do Mathias no canto de baixo à esquerda (na direita fica o ajuste da rolagem) com balão curto a cada 20 s por 6 s (4 frases que revezam; o X para os avisos). Só no site.
- WhatsApp do Mathias: **(48) 98868-1188** (`5548988681188`), no botão flutuante, no rodapé e no "Quero ser aluno". DDD 48 é SC: o site ainda diz Santa Maria, confirmar a cidade.
- CSS: `Personal.css` (site, abertura, rolagem) e `Painel.css` (painel, área do aluno, guiado).

## Prompts do Flow

- Imagem de referência do ator gerada no Canva: https://www.canva.com/M/MAHcq98Yhgg (o Daniel repassa os prompts pro Guilherme).
- Método novo (o 1º teste, elevação lateral, parou o braço em 45 graus): **imagem A (começo) + imagem B (fim do movimento) com ângulos descritos**, Frames to Video de A até B, e o script faz a volta (`VAIVEM`). Prancha e esteira usam uma imagem só.
- **Variações de equipamento** (27, ex.: `desenvolvimentoBarra`, `desenvolvimentoMaquina`, `supinoHalter`, `tricepsCorda`): `VARIANTES` em `movimentos.js` acha pelo nome do exercício; só usa a variação se a chave estiver em `VIDEOS`, senão cai na família.
- `PROMPTS-FLOW-PERSONAL.md`: ator único de referência (foto + folha frente/perfil/3/4) e prompt de quadro inicial + vídeo pra cada uma das 24 chaves de `movimentos.js`. Mesmo quadro no início e no fim do Frames to Video = loop perfeito. Refazer terra e supino com o ator novo.
- Antes e depois **nunca** gerado por IA pro site do cliente (propaganda enganosa). Só fotos reais com autorização.

## Scripts pros vídeos dos exercícios

- `scripts/exercicio.sh video.mp4 chave [dx]`: recorta quadrado, acha o melhor trecho em loop e gera `public/personal/ex/<chave>.mp4` + `.webp`.
  - `DY=0.27` muda o corte vertical (usado no supino pra não cortar a barra).
  - `VAIVEM="ini fim"`: faz ida e volta (usado no terra, onde a câmera mexe).
- `scripts/loop.py` (rodar com `python3 -I`): acha o trecho que fecha o loop (exige movimento, não pega trecho parado).
- Pra adicionar um vídeo novo: rodar o script, pôr a chave em `VIDEOS` (`movimentos.js`) e, se quiser, usar no treino de exemplo (`dados.js`).
- Vídeos do Flow: o agachamento saiu com anatomia ruim e foi descartado. Dos 4 gerados, só 2 serviram (terra e supino). Sites de vídeo grátis (Pexels, Mixkit) estavam bloqueados na rede da sessão.

## Correções já feitas

- Zoom na área do aluno no celular: grade com `minmax(0, 1fr)` + `min-width: 0` e campos com 16px (o iPhone dava zoom).
- Botão do treino guiado sumia embaixo da dobra no celular: GIF menor (40svh) e ações fixas embaixo.
- Tranco na rolagem do celular (página puxava pra trás): `ScrollTrigger.config({ ignoreMobileResize: true })` + `overflow-anchor: none` no `html`, sem `anticipatePin`.
- Aviso de rolar maior: cartão com dedo animado "DESLIZE PRA CIMA" no celular e mouse com rodinha "ROLE PRA BAIXO" no PC. Some ao começar a rolar.
- Depois da primeira passada o vídeo vira loop e a seção **solta a tela** (o pin é removido e a rolagem é descontada, sem pulo). Antes precisava rolar mais 4 telas pra sair.

## PRs (todos mergeados pelo Daniel)

- #5: supino em vídeo real.
- #6: rolagem sem tranco + aviso com o dedo.
- #7: vídeo da abertura solta a tela depois da primeira passada.

## Pendências e ideias

- Repo próprio do Mathias criado pelo Daniel: `daniel-mscs/treinadormathias` (03/12/2026). A versão real sai daqui pra lá quando ele pedir.

- Pegar com o Mathias: nome da marca, CREF, preços, fotos dele, cidade (o WhatsApp já veio). Trocar os textos de exemplo.
- Gerar os vídeos com o ator no Flow e rodar o script em cada um.
- Testar a instalação do app num Android e num iPhone de verdade.
- Termo de autorização de imagem por escrito (além do check no app) quando for cliente real.

- Testar no celular de verdade o tranco e a saída do vídeo (só dá pra simular daqui).
- Mais vídeos reais de exercício quando o Daniel tiver (agachamento, remada, puxada...). Seguir o passo a passo dos scripts acima.
- Versão de cliente real: hoje os dados ficam só no navegador. Pra um personal usar de verdade precisa de tabelas no Supabase (alunos, treinos, dietas, medidas, pedidos) e login. **SQL só pronto pro Daniel rodar no SQL Editor, com lembrete de backup.**
- Vídeo de apresentação do site inteiro pra oferecer como substituto do app pago.

## Regras que valem aqui

- Push automático na branch de trabalho (autorizado 03/12/2026). Merge na `main` é sempre do Daniel.
- Nunca rodar SQL; nunca chave/senha no código (só `.env`).
- Commits em Conventional Commits, em português. `prettier` + `npm run build` antes de commitar.
- Sem travessão (em dash) nos textos. Site fala "você"/"nós"; com o Daniel, "tu".
- Não inventar preços, registros ou números. Sem CPF (LGPD).
- Testar com Playwright (PC 1366/1440 e iPhone 13): sem erro no console e sem rolagem lateral.
