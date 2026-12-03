-- 03 · PORTFÓLIO DO MATHIAS: antes e depois que ele mesmo adiciona
-- (clientes de antes do app, por exemplo). Só ACRESCENTA: tabela mz_portfolio
-- e atualiza duas funções (mz_resultados e mz_foto_pode) pra incluir ela.
-- As imagens ficam no R2, como as dos alunos. Pode rodar de novo sem erro.

create table if not exists public.mz_portfolio (
  id           uuid primary key default gen_random_uuid(),
  antes_chave  text not null check (antes_chave ~ '^[a-z0-9-]{36}\.jpg$'),
  antes_data   date,
  depois_chave text not null check (depois_chave ~ '^[a-z0-9-]{36}\.jpg$'),
  depois_data  date,
  objetivo     text not null default '',
  legenda      text not null default '',
  sem_rosto    boolean not null default false,
  -- o Mathias confirma que tem autorização por escrito da pessoa
  autorizado   boolean not null default false,
  publicar     boolean not null default false,
  ordem        int not null default 0,
  criado_em    timestamptz not null default now(),
  check (not publicar or autorizado)
);

alter table public.mz_portfolio enable row level security;
drop policy if exists "equipe mz" on public.mz_portfolio;
create policy "equipe mz" on public.mz_portfolio for all to authenticated
  using (public.mz_eh_equipe()) with check (public.mz_eh_equipe());

-- site: antes e depois publicados (dos alunos que autorizaram + do portfólio),
-- mais recentes primeiro, sem nome
create or replace function public.mz_resultados()
returns jsonb
language sql stable security definer set search_path = public
as $$
  select coalesce(jsonb_agg(r - 'quando' order by r->>'quando' desc), '[]'::jsonb)
  from (
    select jsonb_build_object(
      'quando', greatest(fa.data, fd.data)::text,
      'objetivo', a.objetivo,
      'semRosto', coalesce((a.ad->>'semRosto')::boolean, false),
      'legenda', coalesce(a.ad->>'legenda', ''),
      'antes', jsonb_build_object('data', fa.data, 'chave', fa.chave),
      'depois', jsonb_build_object('data', fd.data, 'chave', fd.chave)
    ) as r
    from mz_alunos a
    join mz_fotos fa on fa.id::text = a.ad->>'antes' and fa.aluno_id = a.id
    join mz_fotos fd on fd.id::text = a.ad->>'depois' and fd.aluno_id = a.id
    where a.ativo and a.autoriza_fotos and coalesce((a.ad->>'publicar')::boolean, false)
    union all
    select jsonb_build_object(
      'quando', coalesce(p.depois_data, p.criado_em::date)::text,
      'objetivo', p.objetivo,
      'semRosto', p.sem_rosto,
      'legenda', p.legenda,
      'antes', jsonb_build_object('data', p.antes_data, 'chave', p.antes_chave),
      'depois', jsonb_build_object('data', p.depois_data, 'chave', p.depois_chave)
    )
    from mz_portfolio p
    where p.publicar and p.autorizado
  ) x
$$;

-- quem pode ver uma imagem do R2: agora também as do portfólio
-- (publicadas pra todos; as não publicadas só pra equipe)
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
  ) or exists (
    select 1 from mz_portfolio p
    where p_chave in (p.antes_chave, p.depois_chave)
      and ((p.publicar and p.autorizado) or public.mz_eh_equipe())
  )
$$;

revoke all on function public.mz_resultados() from public;
revoke all on function public.mz_foto_pode(text, text) from public;
grant execute on function public.mz_resultados() to anon, authenticated;
grant execute on function public.mz_foto_pode(text, text) to anon, authenticated;
