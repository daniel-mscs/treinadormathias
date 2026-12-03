-- RAIO-X DO BANCO (só leitura: não cria, não altera, não apaga nada)
-- Rode no SQL Editor, clique no resultado e copie o texto todo pro Claude.
-- Não traz dados de clientes nem e-mails: só a estrutura e as regras.
select jsonb_pretty(jsonb_build_object(

  -- tabelas e views do schema public, com RLS ligada ou não e quantas linhas
  'tabelas', (
    select jsonb_agg(jsonb_build_object(
      'tabela', c.relname,
      'tipo', case c.relkind when 'r' then 'tabela' when 'v' then 'view' when 'm' then 'view materializada' end,
      'rls', c.relrowsecurity,
      'linhas_aprox', c.reltuples::bigint
    ) order by c.relname)
    from pg_class c join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public' and c.relkind in ('r', 'v', 'm')
  ),

  -- colunas de cada tabela
  'colunas', (
    select jsonb_object_agg(table_name, cols)
    from (
      select table_name, jsonb_agg(column_name || ' ' || data_type
             || case when is_nullable = 'NO' then ' not null' else '' end
             order by ordinal_position) as cols
      from information_schema.columns
      where table_schema = 'public'
      group by table_name
    ) x
  ),

  -- regras de segurança (RLS)
  'regras', (
    select jsonb_agg(jsonb_build_object(
      'tabela', tablename, 'regra', policyname, 'comando', cmd,
      'para', roles, 'leitura', qual, 'escrita', with_check
    ) order by tablename, policyname)
    from pg_policies where schemaname = 'public'
  ),

  -- o que o visitante (anon) e quem está logado (authenticated) podem fazer em cada tabela
  'permissoes', (
    select jsonb_agg(jsonb_build_object(
      'tabela', table_name, 'quem', grantee, 'pode', privs
    ) order by table_name, grantee)
    from (
      select table_name, grantee, string_agg(privilege_type, ', ' order by privilege_type) as privs
      from information_schema.role_table_grants
      where table_schema = 'public' and grantee in ('anon', 'authenticated')
      group by table_name, grantee
    ) g
  ),

  -- funções do public (security definer passa por cima da RLS, então importa)
  'funcoes', (
    select jsonb_agg(jsonb_build_object(
      'funcao', p.proname || '(' || pg_get_function_identity_arguments(p.oid) || ')',
      'security_definer', p.prosecdef,
      'anon_executa', has_function_privilege('anon', p.oid, 'execute'),
      'codigo', pg_get_functiondef(p.oid)
    ) order by p.proname)
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.prokind = 'f'
  ),

  -- views (o texto delas)
  'views', (
    select jsonb_agg(jsonb_build_object('view', viewname, 'sql', definition))
    from pg_views where schemaname = 'public'
  ),

  -- gatilhos
  'gatilhos', (
    select jsonb_agg(jsonb_build_object('tabela', event_object_table, 'gatilho', trigger_name,
      'quando', action_timing || ' ' || event_manipulation, 'acao', action_statement))
    from information_schema.triggers where trigger_schema = 'public'
  ),

  -- armazenamento de arquivos (buckets) e suas regras
  'buckets', (
    select jsonb_agg(jsonb_build_object('bucket', id, 'publico', public)) from storage.buckets
  ),
  'regras_storage', (
    select jsonb_agg(jsonb_build_object('regra', policyname, 'comando', cmd, 'para', roles,
      'leitura', qual, 'escrita', with_check))
    from pg_policies where schemaname = 'storage'
  ),

  -- logins: só a quantidade (sem e-mails)
  'logins', (select count(*) from auth.users),

  -- extensões instaladas
  'extensoes', (select jsonb_agg(extname order by extname) from pg_extension)

)) as raio_x;
