# Site e app do Mathias Ziegler (personal trainer)

Cliente da Nukze (Daniel). Site + painel do personal + área do aluno (PWA), numa página só com rotas por hash. Veio do conceito `nukze.com.br/personal/` (repo `daniel-mscs/nukze`) em 03/12/2026.

- Estado completo e histórico: `ESTADO.md`. Prompts dos vídeos dos exercícios (Google Flow): `PROMPTS-FLOW.md`.
- Código em `src/app/`. Entrada `src/main.jsx`. Arquivos públicos em `public/` (quadros do terra em `public/terra`, vídeos dos exercícios em `public/ex`).
- Vídeos dos exercícios: `bash scripts/exercicio.sh video.mp4 chave` (ver `ESTADO.md`).

## Regras

- Falar com o Daniel em português, chamando de "tu". O site fala "você".
- Sem travessão (em dash) nos textos.
- Não inventar preços, registros, números ou depoimentos. Sem CPF (LGPD).
- Antes e depois no site: só foto real de aluno, com autorização. IA/ilustração só nos vídeos dos exercícios.
- Nunca rodar SQL; SQL só pronto pro Daniel rodar, com lembrete de backup. Nunca chave/senha no código (só `.env`).
- Commits em Conventional Commits, em português. `npx prettier --write src` e `npm run build` antes de commitar.
- Testar com Playwright (PC 1366/1440 e iPhone 13): sem erro no console e sem rolagem lateral.
- Push automático na branch de trabalho; merge na `main` é sempre do Daniel.
