# Estado: site e app do Mathias Ziegler

Atualizado em 03/12/2026. Cliente real da Nukze (Daniel). Veio do conceito `nukze.com.br/personal/` (repo `daniel-mscs/nukze`, ver `ESTADO-PERSONAL.md` de lá pro histórico) e foi migrado pra este repo em 03/12/2026.

## O que é

- Site do personal **Mathias Ziegler** (consultoria e personal) + painel do personal + área do aluno instalável no celular (PWA). Uma página só, rotas por hash.
- Logo: louros verdes + halter de ouro (`public/emblema.webp`, `public/logo.webp`, ícones e favicons). Nome com brilho dourado correndo e emblema "respirando".
- WhatsApp do Mathias: (48) 98868-1188 (editável nas Configurações do painel).
- **Os dados ainda ficam no navegador** (localStorage, chave `mz-dados-v1`). Alunos, contratos, caixa e serviços de exemplo vêm na semente. Próximo passo grande: Supabase (tabelas + login de verdade). SQL só pronto pro Daniel rodar.

## Rotas

| Rota           | Tela                                                                                 |
| -------------- | ------------------------------------------------------------------------------------ |
| `#/`           | Site                                                                                 |
| `#/alunos`     | Entrada do aluno (código de acesso; botões de demonstração com os alunos de exemplo) |
| `#/painel`     | Painel do personal (pede login)                                                      |
| `#/aluno/<id>` | Área do aluno                                                                        |

Login do painel: **5 toques no logo** (topo ou rodapé) ou `#/painel`. No primeiro acesso cria e-mail e senha. **Vários acessos** (`contas`: nome, e-mail, hash SHA-256): em Configurações > Quem acessa o painel dá pra adicionar o Mathias e remover acessos. A sessão guarda o e-mail em `sessionStorage`. Proteção só local até ter o Supabase.

## Site (`src/app/Personal.jsx`)

- Abertura com o levantamento terra na rolagem (`TerraRolagem.jsx`), Método, **Resultados** (antes e depois, centralizado; sem foto publicada mostra o espaço "Foto real do aluno"), Sobre (foto redonda com anel dourado girando; nome em duas linhas), Área do aluno (`CelularApp.jsx`), Planos (vêm da aba Serviços), chamada e **rodapé novo** (`Rodape.jsx`: chamada, marca, navegação, horário de atendimento agrupado, contato, marca d'água).
- `CelularApp.jsx`: celular com as telas do app passando sozinhas (treino, treino guiado, evolução). **Quando gravarem o vídeo do app, é só salvar em `public/app-video.mp4`** que ele toca dentro do celular.
- Botão de personalizar a rolagem saiu; cor fixa dourada. WhatsApp flutuante no canto direito (`ZapFlutuante.jsx`), balão a cada 20 s.
- `Pulsa.jsx`: letras pulsantes agrupadas por palavra (o nome não quebra mais no meio).

## Painel (`src/app/Painel.jsx` + um arquivo por aba)

- **Visão geral**: alunos ativos, treinos, pedidos, planos vencendo (dias da config, padrão 30), quem não se pesa há X dias.
- **Alunos**: treino (cada exercício tem **opções avançadas**: técnica — drop-set, rest-pause, pirâmide, cluster, FST-7, isometria, negativa, parciais —, **junto com o próximo** = bi-set/tri-set/circuito e **séries de aquecimento** com reps, carga e descanso), dieta (**modelos de turnos**: 3, 4, 5, 6 refeições ou com pré e pós; renomear, horário, ordem), medidas (`Comum.jsx`: 12 medidas, cartões com variação, gráfico de cada uma, tabela com setas verde/vermelha conforme o objetivo), estratégias, antes e depois, dados. **Código de acesso aleatório** (6 caracteres sem 0/O/1/I) com copiar, gerar outro e mandar no WhatsApp.
- **Pedidos** do "Quero ser aluno".
- **Contratos** (`Contratos.jsx`): novo a partir do serviço, renovar, encerrar, cancelar, "Recebi" (lança no caixa), resumo pra imprimir/PDF. Criar/renovar atualiza plano e vencimento do aluno.
- **Caixa** (`Caixa.jsx`): entradas e saídas por mês, saldo, mensalidades em aberto, lançamento com categoria/forma/aluno, gráfico de 6 meses.
- **Serviços** (`Servicos.jsx`): nome, preço, período, descrição, itens, destaque (só um), ativo/oculto, ordem.
- **Portfólio** (`Portfolio.jsx`): tudo que os alunos enviaram; antes e depois de cada um; mostrar no site (só se autorizado) e esconder rosto.
- **Relatórios** (`Relatorios.jsx`): empresa (receita, despesas, lucro, previsto, ticket, atrasos, frequência, objetivos, modalidades) e por aluno (frequência, evolução, pagamentos, metas). Imprimir.
- **Configurações** (`Config.jsx`): nome, WhatsApp (placeholder `(  ) 9 9999-9999`), Instagram, e-mail, cidade, CREF, horário de atendimento por dia, lembrete de pesagem (dias), aviso de vencimento (dias), trocar senha, sair, baixar/restaurar cópia (JSON), voltar ao exemplo.
- **Suporte** (`Suporte.jsx`): perguntas rápidas e contato da Nukze (WhatsApp e suporte@nukze.com.br).
- `Confirma.jsx`: caixa de confirmação no visual do site (no lugar do `confirm()`), usada em apagar foto, medida, treino, aluno, lançamento, serviço etc.

- Objetivo do aluno e categoria do caixa com "+ Outro" (`Escolhe.jsx`), guardados em `config.objetivos` e `config.categorias`. Formas de pagamento com cartão de crédito e débito. Serviços: com a lista vazia aparece "Usar modelos de exemplo" (3 planos ocultos e sem preço).
- Esconder rosto: corta a parte de cima (formato 4:3) e, marcado, aparece **Altura do corte** pra foto de antes e de depois (0 a 100, padrão 100 = só a parte de baixo). Alunos guardam em `ad.corteAntes/corteDepois`; portfólio nas colunas `corte_antes/corte_depois` (`supabase/04-corte-rosto.sql`; o app só manda a coluna quando o corte foi mexido).
- Home: antes e depois num carrossel (1/2/3 por vez, setas e bolinhas, até 12, mais recentes primeiro).

## Área do aluno (`src/app/AreaAluno.jsx`)

- Abas: Treino (com treino guiado: `montaPassos` em `Guiado.jsx` monta aquecimento, séries e rodadas de bi-set com descanso só no fim da rodada; **"Prepare-se!" aos 10 s** do fim do descanso com bipe duplo e vibração), Dieta, **Peso** (registro rápido de peso e altura, próxima pesagem, **lembrete no calendário do celular** via arquivo `.ics` que repete a cada N dias, gráfico), **Medidas** (completas), **Fotos** (antes e depois com autorização; botão de apagar com confirmação), Metas.
- Aviso "Hora de se pesar!" no topo quando passou do prazo.
- PWA: `public/manifest.webmanifest`, `public/sw.js` (escopo `/`), botão Instalar app (`InstalaApp.jsx`). Aberto como app vai direto pro último aluno (`mz-aluno`).

## Scripts pros vídeos dos exercícios

- Tudo sobre os exercícios (fluxo, regras, o que falta): `ESTADO-EXERCICIOS.md`.
- `scripts/quadros.sh pasta chave`: modelo das 4 imagens (`chave-1..4.png`) vira o vídeo em loop com transição.

- `scripts/exercicio.sh video.mp4 chave [dx]`: recorta quadrado, acha o loop e gera `public/ex/<chave>.mp4` + `.webp`. `DY=0.27` muda o corte vertical; `VAIVEM="ini fim"` faz ida e volta (usar nos vídeos do método A → B dos prompts).
- `scripts/loop.py` (rodar com `python3 -I`).
- Depois: pôr a chave em `VIDEOS` (`src/app/movimentos.js`). Variações de equipamento em `VARIANTES` (acha pelo nome do exercício).
- Prompts: `PROMPTS-FLOW.md` (ator de referência no Canva, 4 imagens por exercício (1 com o ator, 2 a 4 editando a 1), 27 variações).

## Deploy

- `wrangler.jsonc` pronto pra Cloudflare Workers (igual ao da Nukze), `public/_headers` com cache. Falta o Daniel ligar o repo na Cloudflare e o domínio.

## Banco (Supabase)

- Mesmo projeto Supabase "nukze", que é o banco de todas as empresas clientes (Nukze, Rezenha, Mathias). Tabelas do Mathias com prefixo `mz_`.
- SQL em `supabase/` (testado num Postgres local com o esquema do Supabase simulado):
  - `00-confere-antes.sql`: só leitura; lista as regras (RLS) de todas as tabelas. Como o login (auth.users) é o mesmo pra todas as empresas, nenhuma regra da Nukze/Rezenha pode liberar dados só por "estar logado".
  - `01-mathias.sql`: tabelas `mz_*`, RLS (equipe do Mathias = quem está em `mz_equipe`), funções do aluno pelo código (`mz_aluno`, `mz_aluno_medida`, `mz_aluno_treino`, `mz_aluno_metas`, `mz_aluno_foto`, `mz_aluno_apaga_foto`, `mz_aluno_autoriza`) e `mz_resultados` (antes e depois publicados). Fotos guardadas reduzidas na tabela (só saem pelas funções e pelo painel). Pode rodar de novo sem erro.
  - `03-portfolio.sql`: tabela `mz_portfolio` (antes e depois que o Mathias adiciona, com `autorizado` obrigatório pra `publicar`) e `mz_resultados`/`mz_foto_pode` incluindo ela. Worker: `POST /api/foto?portfolio=1` e `DELETE /api/foto/arquivo/<chave>` (só equipe, confere `mz_eh_equipe`).
  - `02-equipe.sql`: põe o login do Mathias na equipe. O Daniel não entra na lista: `mz_eh_equipe()` também libera o dono da Nukze (`nukze_eh_dono()`), pra suporte invisível.
- **Fotos dos alunos fora do Supabase**: `mz_fotos` guarda só a `chave` do arquivo; a imagem vai pro **Cloudflare R2** (bucket privado). O worker do site sobe e entrega a imagem e pergunta `mz_foto_pode(chave, codigo)` antes de mostrar. Falta: o Daniel ativar o R2 e criar o bucket; o worker ganhar o código das rotas `/api/foto`.
- Imagens do site (logo, exercícios, foto do Mathias) ficam no próprio repo (`public/`), servidas pela Cloudflare.
- **App ligado no banco** (`src/app/banco.js`): com `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` no build, o app sai do modo demonstração.
  - Site (visitante): serviços ativos, configurações e `mz_resultados`; pedido "Quero ser aluno" vira insert em `mz_pedidos`. Sem serviço cadastrado, a seção Planos mostra "sob medida" + botão.
  - Painel: login do Supabase (`signInWithPassword` + `mz_eh_equipe`). `muda()` compara antes/depois e grava só o que mudou (upsert/delete por id; medidas por aluno+data; registros novos).
  - Aluno: entra pelo código (`mz_aluno`), código fica em `mz-codigo` no aparelho; o que ele muda vai pelas funções `mz_aluno_*`.
  - Fotos: `worker/index.js` em `/api/foto` (R2 `mathias-fotos`, binding `FOTOS`), JPEG até 1,5 MB, sempre pergunta `mz_foto_pode`/funções do banco. Precisa das variáveis **runtime** `SUPABASE_URL` e `SUPABASE_ANON_KEY` no worker.
  - Testes: worker com R2/Supabase falsos; app inteiro com o Supabase imitado no Playwright (site, pedido, login, aluno novo, caixa, serviço, aluno por código, peso, treino, metas, recarregar).
- Sem as variáveis, tudo continua no modo demonstração (localStorage).

## Pendências

- Ligar o app no Supabase (ver "Banco").
- Foto real do Mathias no Sobre (hoje é a capa do terra) e vídeo do app (`public/app-video.mp4`).
- Dados reais: CREF, cidade, Instagram, preços. Tirar os botões de demonstração da entrada do aluno quando for pro ar.
- Exercícios: feitos com os GIFs da Gym visual (24 principais + 453 no catálogo, ver `ESTADO-EXERCICIOS.md`). Falta só o cardio (não tem no pacote) e regravar o vídeo do celular do site com o boneco (hoje mostra o ator).
- Antes e depois no site: fotos reais de alunos com autorização (o Mathias manda).

## Dieta (04/12/2026)

- O Mathias não tem autorização pra prescrever dieta (é do nutricionista). Saiu de todos os textos do site.
- Aba Dieta da área do aluno agora é **por aluno**: `aluno.dieta.mostrar` (fica dentro do jsonb `dieta`, sem SQL). Desligada por padrão; o personal liga no painel (aba Dieta do aluno, no topo, ou em Dados).
- Vídeo do celular do site (`public/app-video.mp4`) gravado de novo sem a aba Dieta, com Playwright (viewport 390x816, `deviceScaleFactor: 1`; com 2 o Playwright grava só um pedaço da tela).
