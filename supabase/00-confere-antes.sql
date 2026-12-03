-- 00 · CONFERIR ANTES (só leitura, não muda nada)
-- O login do Supabase (auth.users) é o mesmo pra todas as empresas do projeto.
-- Se alguma regra (RLS) das tabelas da Nukze ou da Rezenha libera dados só por
-- "estar logado", o Mathias, ao ganhar login, veria esses dados.
-- Rode e mande o resultado pro Claude conferir.

select tablename,
       policyname,
       cmd,
       roles,
       qual       as regra_leitura,
       with_check as regra_escrita
from pg_policies
where schemaname = 'public'
order by tablename, policyname;

-- tabelas sem RLS ligada (deveria voltar vazio)
select relname as tabela_sem_rls
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relkind = 'r' and not c.relrowsecurity;
