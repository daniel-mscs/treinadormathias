-- 02 · QUEM ENTRA NO PAINEL DO MATHIAS
-- 1) Authentication > Users > Add user > Create new user: crie o login do
--    Mathias (e o teu, se quiser outro além do da Nukze), com "Auto Confirm User".
-- 2) Troque os e-mails abaixo e rode.
insert into public.mz_equipe (user_id, nome, email)
select id, 'Mathias', email from auth.users where email = 'EMAIL_DO_MATHIAS'
on conflict (user_id) do nothing;

insert into public.mz_equipe (user_id, nome, email)
select id, 'Daniel', email from auth.users where email = 'TEU_EMAIL'
on conflict (user_id) do nothing;

-- conferir
select nome, email from public.mz_equipe;
