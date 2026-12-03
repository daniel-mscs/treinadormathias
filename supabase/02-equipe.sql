-- 02 · QUEM ENTRA NO PAINEL DO MATHIAS
-- 1) Authentication > Users > Add user > Create new user: crie o login do
--    Mathias, com "Auto Confirm User".
-- 2) Troque o e-mail abaixo e rode.
-- O Daniel não entra aqui: como dono da Nukze ele já acessa o painel do
-- Mathias (suporte) sem aparecer na lista.
insert into public.mz_equipe (user_id, nome, email)
select id, 'Mathias', email from auth.users where email = 'EMAIL_DO_MATHIAS'
on conflict (user_id) do nothing;

-- conferir
select nome, email from public.mz_equipe;
