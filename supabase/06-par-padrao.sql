-- 06 · ANTES E DEPOIS DO ALUNO NO SITE SEM PRECISAR MARCAR O PAR.
-- Antes: o site só mostrava o aluno se o personal tivesse clicado em "É o
-- antes" e "É o depois". Agora, sem par marcado (ou com foto que foi apagada),
-- vale a primeira e a última foto, igual o painel já mostra.
-- Só troca funções (não mexe em tabela nem em dado). Pode rodar de novo.

-- par do aluno: o marcado no painel, senão a primeira e a última foto
create or replace function public.mz_par_do_aluno(p_aluno uuid)
returns table (antes uuid, depois uuid)
language sql stable security definer set search_path = public
as $$
  select
    coalesce(
      (select f.id from mz_fotos f join mz_alunos a on a.id = f.aluno_id
       where a.id = p_aluno and f.id::text = a.ad->>'antes'),
      (select f.id from mz_fotos f where f.aluno_id = p_aluno
       order by f.data, f.criado_em limit 1)
    ),
    coalesce(
      (select f.id from mz_fotos f join mz_alunos a on a.id = f.aluno_id
       where a.id = p_aluno and f.id::text = a.ad->>'depois'),
      (select f.id from mz_fotos f where f.aluno_id = p_aluno
       order by f.data desc, f.criado_em desc limit 1)
    )
$$;
revoke all on function public.mz_par_do_aluno(uuid) from public;

-- site: antes e depois publicados (igual ao 04, só o par mudou)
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
      'corteAntes', coalesce((a.ad->>'corteAntes')::int, 100),
      'corteDepois', coalesce((a.ad->>'corteDepois')::int, 100),
      'legenda', coalesce(a.ad->>'legenda', ''),
      'antes', jsonb_build_object('data', fa.data, 'chave', fa.chave),
      'depois', jsonb_build_object('data', fd.data, 'chave', fd.chave)
    ) as r
    from mz_alunos a
    cross join lateral public.mz_par_do_aluno(a.id) par
    join mz_fotos fa on fa.id = par.antes
    join mz_fotos fd on fd.id = par.depois
    where a.ativo and a.autoriza_fotos
      and coalesce((a.ad->>'publicar')::boolean, false)
      and par.antes <> par.depois
    union all
    select jsonb_build_object(
      'quando', coalesce(p.depois_data, p.criado_em::date)::text,
      'objetivo', p.objetivo,
      'semRosto', p.sem_rosto,
      'corteAntes', p.corte_antes,
      'corteDepois', p.corte_depois,
      'legenda', p.legenda,
      'antes', jsonb_build_object('data', p.antes_data, 'chave', p.antes_chave),
      'depois', jsonb_build_object('data', p.depois_data, 'chave', p.depois_chave)
    )
    from mz_portfolio p
    where p.publicar and p.autorizado
  ) x
$$;

-- quem pode ver uma imagem do R2 (igual ao 03, só o par mudou)
create or replace function public.mz_foto_pode(p_chave text, p_codigo text default null)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from mz_fotos f join mz_alunos a on a.id = f.aluno_id
    where f.chave = p_chave and (
      (p_codigo is not null and a.codigo = upper(trim(p_codigo)) and a.ativo)
      or (a.ativo and a.autoriza_fotos and coalesce((a.ad->>'publicar')::boolean, false)
          and exists (select 1 from public.mz_par_do_aluno(a.id) par
                      where par.antes <> par.depois
                        and f.id in (par.antes, par.depois)))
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
