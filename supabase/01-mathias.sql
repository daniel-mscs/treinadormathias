-- 01 · BANCO DO MATHIAS ZIEGLER (prefixo mz_) no projeto Supabase "nukze"
-- Só ACRESCENTA coisas (tabelas mz_ e funções mz_). Não mexe em nada da Nukze
-- nem da Rezenha. Faça um backup antes (Database > Backups) e rode tudo de uma vez
-- no SQL Editor.
--
-- Quem acessa o quê:
--  · Painel: login do Supabase + estar na tabela mz_equipe (o Mathias).
--    O dono da Nukze (nukze_eh_dono) também entra, pra dar suporte, sem
--    aparecer na lista de equipe do Mathias.
--  · Fotos: a imagem fica no Cloudflare R2; aqui só o nome do arquivo (chave).
--  · Aluno: sem login, só com o código de acesso, pelas funções mz_aluno_*.
--  · Site (qualquer visitante): lê serviços ativos, configurações públicas e os
--    antes e depois publicados; manda pedido "Quero ser aluno".

-- ===================== tabelas =====================
create table if not exists public.mz_equipe (
  user_id   uuid primary key references auth.users (id) on delete cascade,
  nome      text not null default '',
  email     text not null default '',
  criado_em timestamptz not null default now()
);

create table if not exists public.mz_config (
  id    int primary key default 1 check (id = 1),
  dados jsonb not null default '{}'::jsonb
);

create table if not exists public.mz_servicos (
  id        uuid primary key default gen_random_uuid(),
  nome      text not null,
  preco     numeric(10, 2),
  periodo   text not null default 'mês',
  descricao text not null default '',
  itens     jsonb not null default '[]'::jsonb,
  destaque  boolean not null default false,
  ativo     boolean not null default true,
  ordem     int not null default 0
);

create table if not exists public.mz_alunos (
  id             uuid primary key default gen_random_uuid(),
  nome           text not null,
  codigo         text not null unique,
  fone           text not null default '',
  objetivo       text not null default '',
  modalidade     text not null default '',
  plano          text not null default '',
  vence          date,
  ativo          boolean not null default true,
  altura         numeric(5, 1),
  obs            text not null default '',
  treinos        jsonb not null default '[]'::jsonb,
  dieta          jsonb not null default '{}'::jsonb,
  estrategias    jsonb not null default '[]'::jsonb,
  autoriza_fotos boolean not null default false,
  ad             jsonb not null default '{}'::jsonb, -- antes e depois escolhido
  criado_em      timestamptz not null default now()
);

create table if not exists public.mz_medidas (
  id       uuid primary key default gen_random_uuid(),
  aluno_id uuid not null references public.mz_alunos (id) on delete cascade,
  data     date not null,
  valores  jsonb not null default '{}'::jsonb, -- peso, gordura, cintura, braçoD...
  unique (aluno_id, data)
);

create table if not exists public.mz_registros (
  id        uuid primary key default gen_random_uuid(),
  aluno_id  uuid not null references public.mz_alunos (id) on delete cascade,
  data      date not null default current_date,
  treino    text not null,
  duracao   int,
  series    int,
  guiado    boolean not null default false,
  criado_em timestamptz not null default now()
);

-- fotos de evolução: a imagem fica no Cloudflare R2 (privado); aqui só a
-- chave do arquivo. O site do Mathias entrega a imagem só pra quem pode ver.
create table if not exists public.mz_fotos (
  id        uuid primary key default gen_random_uuid(),
  aluno_id  uuid not null references public.mz_alunos (id) on delete cascade,
  data      date not null,
  chave     text not null unique check (chave ~ '^[a-z0-9-]{36}\.jpg$'),
  de        text not null default 'aluno' check (de in ('aluno', 'personal')),
  criado_em timestamptz not null default now()
);

create table if not exists public.mz_pedidos (
  id         uuid primary key default gen_random_uuid(),
  nome       text not null check (length(nome) between 1 and 120),
  fone       text not null check (length(fone) between 8 and 30),
  objetivo   text not null default '',
  modalidade text not null default '',
  horario    text not null default '',
  obs        text not null default '' check (length(obs) <= 1000),
  status     text not null default 'novo',
  criado_em  timestamptz not null default now()
);

create table if not exists public.mz_contratos (
  id       uuid primary key default gen_random_uuid(),
  aluno_id uuid not null references public.mz_alunos (id) on delete cascade,
  servico  text not null,
  valor    numeric(10, 2) not null default 0,
  inicio   date not null,
  fim      date not null,
  dia_venc int not null default 10 check (dia_venc between 1 and 28),
  status   text not null default 'ativo' check (status in ('ativo', 'encerrado', 'cancelado')),
  obs      text not null default ''
);

create table if not exists public.mz_caixa (
  id        uuid primary key default gen_random_uuid(),
  data      date not null default current_date,
  tipo      text not null check (tipo in ('entrada', 'saida')),
  valor     numeric(10, 2) not null check (valor >= 0),
  categoria text not null default 'Outros',
  forma     text not null default 'Pix',
  descricao text not null default '',
  aluno_id  uuid references public.mz_alunos (id) on delete set null
);

-- se a primeira versão deste SQL já foi rodada (fotos guardadas no banco),
-- ajusta pra versão com o R2 (só se ainda não houver foto nenhuma)
do $$
begin
  if exists (select 1 from information_schema.columns
             where table_schema = 'public' and table_name = 'mz_fotos' and column_name = 'img') then
    if exists (select 1 from public.mz_fotos) then
      raise exception 'mz_fotos já tem fotos guardadas no banco: fale com o Claude antes';
    end if;
    alter table public.mz_fotos drop column img;
    alter table public.mz_fotos add column chave text not null unique check (chave ~ '^[a-z0-9-]{36}\.jpg$');
  end if;
end $$;
drop function if exists public.mz_aluno_apaga_foto(text, uuid);
drop function if exists public.mz_aluno_foto(text, date, text);

create index if not exists mz_medidas_aluno on public.mz_medidas (aluno_id, data);
create index if not exists mz_registros_aluno on public.mz_registros (aluno_id, data);
create index if not exists mz_fotos_aluno on public.mz_fotos (aluno_id, data);
create index if not exists mz_caixa_data on public.mz_caixa (data);

-- ===================== quem é da equipe do Mathias =====================
-- o Mathias (mz_equipe) ou o dono da Nukze (suporte, sem aparecer na lista)
create or replace function public.mz_eh_equipe()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.mz_equipe where user_id = auth.uid())
      or public.nukze_eh_dono()
$$;

-- ===================== RLS =====================
alter table public.mz_equipe    enable row level security;
alter table public.mz_config    enable row level security;
alter table public.mz_servicos  enable row level security;
alter table public.mz_alunos    enable row level security;
alter table public.mz_medidas   enable row level security;
alter table public.mz_registros enable row level security;
alter table public.mz_fotos     enable row level security;
alter table public.mz_pedidos   enable row level security;
alter table public.mz_contratos enable row level security;
alter table public.mz_caixa     enable row level security;

-- equipe do Mathias: tudo nas tabelas dele (e só nas dele)
do $$
declare t text;
begin
  foreach t in array array['mz_equipe','mz_config','mz_servicos','mz_alunos',
    'mz_medidas','mz_registros','mz_fotos','mz_pedidos','mz_contratos','mz_caixa']
  loop
    execute format('drop policy if exists "equipe mz" on public.%I', t);
    execute format('create policy "equipe mz" on public.%I for all to authenticated
      using (public.mz_eh_equipe()) with check (public.mz_eh_equipe())', t);
  end loop;
end $$;

-- site: serviços ativos e configurações (contato, horários) são públicos
drop policy if exists "site le servicos" on public.mz_servicos;
create policy "site le servicos" on public.mz_servicos
  for select to anon, authenticated using (ativo);

drop policy if exists "site le config" on public.mz_config;
create policy "site le config" on public.mz_config
  for select to anon, authenticated using (true);

-- site: qualquer um manda pedido "Quero ser aluno" (só cria, não lê)
drop policy if exists "site manda pedido" on public.mz_pedidos;
create policy "site manda pedido" on public.mz_pedidos
  for insert to anon, authenticated with check (status = 'novo');

-- ===================== área do aluno (pelo código) =====================
-- devolve tudo do aluno; null se o código não existe ou o aluno está inativo
create or replace function public.mz_aluno(p_codigo text)
returns jsonb
language sql stable security definer set search_path = public
as $$
  select jsonb_build_object(
    'aluno', to_jsonb(a) - 'codigo',
    'medidas', coalesce((select jsonb_agg(jsonb_build_object('data', m.data) || m.valores order by m.data)
                         from mz_medidas m where m.aluno_id = a.id), '[]'::jsonb),
    'registros', coalesce((select jsonb_agg(to_jsonb(r) - 'aluno_id' order by r.data)
                           from mz_registros r where r.aluno_id = a.id), '[]'::jsonb),
    'fotos', coalesce((select jsonb_agg(jsonb_build_object('id', f.id, 'data', f.data, 'chave', f.chave, 'de', f.de) order by f.data)
                       from mz_fotos f where f.aluno_id = a.id), '[]'::jsonb),
    'config', (select dados from mz_config where id = 1)
  )
  from mz_alunos a
  where a.codigo = upper(trim(p_codigo)) and a.ativo
$$;

-- registra peso/medidas do dia (junta com o que já tinha na mesma data)
create or replace function public.mz_aluno_medida(p_codigo text, p_data date, p_valores jsonb, p_altura numeric default null)
returns void
language plpgsql security definer set search_path = public
as $$
declare v_id uuid;
begin
  select id into v_id from mz_alunos where codigo = upper(trim(p_codigo)) and ativo;
  if v_id is null then raise exception 'codigo invalido'; end if;
  if p_data > current_date then raise exception 'data no futuro'; end if;
  if p_altura is not null then update mz_alunos set altura = p_altura where id = v_id; end if;
  if p_valores is not null and p_valores <> '{}'::jsonb then
    insert into mz_medidas (aluno_id, data, valores) values (v_id, p_data, p_valores)
    on conflict (aluno_id, data) do update set valores = mz_medidas.valores || excluded.valores;
  end if;
end $$;

-- conclui um treino (simples ou guiado)
create or replace function public.mz_aluno_treino(p_codigo text, p_treino text, p_duracao int default null, p_series int default null, p_guiado boolean default false)
returns void
language plpgsql security definer set search_path = public
as $$
declare v_id uuid;
begin
  select id into v_id from mz_alunos where codigo = upper(trim(p_codigo)) and ativo;
  if v_id is null then raise exception 'codigo invalido'; end if;
  insert into mz_registros (aluno_id, treino, duracao, series, guiado)
  values (v_id, left(p_treino, 20), p_duracao, p_series, coalesce(p_guiado, false));
end $$;

-- metas: o aluno marca cumprida e cria as próprias (as do personal ele só marca)
create or replace function public.mz_aluno_metas(p_codigo text, p_estrategias jsonb)
returns void
language plpgsql security definer set search_path = public
as $$
declare v_id uuid; v_atual jsonb; v_nova jsonb;
begin
  select id, estrategias into v_id, v_atual from mz_alunos where codigo = upper(trim(p_codigo)) and ativo;
  if v_id is null then raise exception 'codigo invalido'; end if;
  -- mantém as do personal (texto e existência), aplica o "feito" que veio,
  -- e aceita as do aluno como vierem
  select coalesce(jsonb_agg(x), '[]'::jsonb) into v_nova from (
    select e || jsonb_build_object('feito', coalesce((
             select (n->>'feito')::boolean from jsonb_array_elements(p_estrategias) n
             where n->>'id' = e->>'id'), (e->>'feito')::boolean, false)) as x
    from jsonb_array_elements(v_atual) e where e->>'de' = 'personal'
    union all
    select n from jsonb_array_elements(p_estrategias) n where n->>'de' = 'aluno'
  ) s;
  update mz_alunos set estrategias = v_nova where id = v_id;
end $$;

-- foto de evolução enviada pelo aluno: o site sobe a imagem no R2 com uma
-- chave nova e registra aqui (o código do aluno é conferido)
create or replace function public.mz_aluno_foto(p_codigo text, p_data date, p_chave text)
returns uuid
language plpgsql security definer set search_path = public
as $$
declare v_id uuid; v_foto uuid;
begin
  select id into v_id from mz_alunos where codigo = upper(trim(p_codigo)) and ativo;
  if v_id is null then raise exception 'codigo invalido'; end if;
  if (select count(*) from mz_fotos where aluno_id = v_id) >= 60 then raise exception 'limite de fotos'; end if;
  insert into mz_fotos (aluno_id, data, chave, de) values (v_id, p_data, p_chave, 'aluno') returning id into v_foto;
  return v_foto;
end $$;

-- apaga a foto do aluno e devolve a chave (o site apaga o arquivo do R2)
create or replace function public.mz_aluno_apaga_foto(p_codigo text, p_foto uuid)
returns text
language plpgsql security definer set search_path = public
as $$
declare v_chave text;
begin
  delete from mz_fotos f using mz_alunos a
  where f.id = p_foto and f.aluno_id = a.id and a.codigo = upper(trim(p_codigo))
  returning f.chave into v_chave;
  return v_chave;
end $$;

-- o site pergunta antes de entregar uma imagem do R2: pode se for do aluno
-- do código, se a foto está publicada no site, ou se é a equipe logada
create or replace function public.mz_foto_pode(p_chave text, p_codigo text default null)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from mz_fotos f join mz_alunos a on a.id = f.aluno_id
    where f.chave = p_chave and (
      (p_codigo is not null and a.codigo = upper(trim(p_codigo)) and a.ativo)
      or (a.ativo and a.autoriza_fotos and coalesce((a.ad->>'publicar')::boolean, false)
          and f.id::text in (a.ad->>'antes', a.ad->>'depois'))
      or public.mz_eh_equipe()
    )
  )
$$;

-- autorização de uso das fotos no site (desmarcar tira do site na hora)
create or replace function public.mz_aluno_autoriza(p_codigo text, p_sim boolean)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  update mz_alunos
  set autoriza_fotos = p_sim,
      ad = case when p_sim then ad else ad || '{"publicar": false}'::jsonb end
  where codigo = upper(trim(p_codigo)) and ativo;
end $$;

-- ===================== site: antes e depois publicados =====================
-- só alunos que autorizaram e que o Mathias marcou pra publicar; sem nome
create or replace function public.mz_resultados()
returns jsonb
language sql stable security definer set search_path = public
as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'objetivo', a.objetivo,
    'semRosto', coalesce((a.ad->>'semRosto')::boolean, false),
    'legenda', coalesce(a.ad->>'legenda', ''),
    'antes', jsonb_build_object('data', fa.data, 'chave', fa.chave),
    'depois', jsonb_build_object('data', fd.data, 'chave', fd.chave)
  )), '[]'::jsonb)
  from mz_alunos a
  join mz_fotos fa on fa.id::text = a.ad->>'antes' and fa.aluno_id = a.id
  join mz_fotos fd on fd.id::text = a.ad->>'depois' and fd.aluno_id = a.id
  where a.ativo and a.autoriza_fotos and coalesce((a.ad->>'publicar')::boolean, false)
$$;

-- só as funções de cima ficam abertas pro site e pros alunos
revoke all on function public.mz_aluno(text) from public;
revoke all on function public.mz_aluno_medida(text, date, jsonb, numeric) from public;
revoke all on function public.mz_aluno_treino(text, text, int, int, boolean) from public;
revoke all on function public.mz_aluno_metas(text, jsonb) from public;
revoke all on function public.mz_aluno_foto(text, date, text) from public;
revoke all on function public.mz_aluno_apaga_foto(text, uuid) from public;
revoke all on function public.mz_aluno_autoriza(text, boolean) from public;
revoke all on function public.mz_resultados() from public;
revoke all on function public.mz_foto_pode(text, text) from public;
grant execute on function public.mz_aluno(text) to anon, authenticated;
grant execute on function public.mz_aluno_medida(text, date, jsonb, numeric) to anon, authenticated;
grant execute on function public.mz_aluno_treino(text, text, int, int, boolean) to anon, authenticated;
grant execute on function public.mz_aluno_metas(text, jsonb) to anon, authenticated;
grant execute on function public.mz_aluno_foto(text, date, text) to anon, authenticated;
grant execute on function public.mz_aluno_apaga_foto(text, uuid) to anon, authenticated;
grant execute on function public.mz_aluno_autoriza(text, boolean) to anon, authenticated;
grant execute on function public.mz_resultados() to anon, authenticated;
grant execute on function public.mz_foto_pode(text, text) to anon, authenticated;
grant execute on function public.mz_eh_equipe() to authenticated;

-- configuração inicial (o painel completa o resto)
insert into public.mz_config (id, dados) values (1, '{"nome": "Mathias Ziegler", "whatsapp": "(48) 98868-1188"}')
on conflict (id) do nothing;
