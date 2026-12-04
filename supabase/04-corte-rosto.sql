-- 04 · AJUSTE DO "ESCONDER ROSTO": altura do corte de cada foto (0 = mostra o
-- topo, 100 = mostra só a parte de baixo). Só ACRESCENTA duas colunas no
-- portfólio e atualiza mz_resultados pra mandar o corte pro site.
-- Nos alunos do app o corte fica no campo ad (corteAntes/corteDepois).
alter table public.mz_portfolio add column if not exists corte_antes int not null default 100 check (corte_antes between 0 and 100);
alter table public.mz_portfolio add column if not exists corte_depois int not null default 100 check (corte_depois between 0 and 100);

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
    join mz_fotos fa on fa.id::text = a.ad->>'antes' and fa.aluno_id = a.id
    join mz_fotos fd on fd.id::text = a.ad->>'depois' and fd.aluno_id = a.id
    where a.ativo and a.autoriza_fotos and coalesce((a.ad->>'publicar')::boolean, false)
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

revoke all on function public.mz_resultados() from public;
grant execute on function public.mz_resultados() to anon, authenticated;
