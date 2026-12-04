-- 05 · ANIVERSÁRIO DO ALUNO. Só ACRESCENTA: a coluna nascimento em mz_alunos
-- e a função que deixa o aluno (pelo código) informar a data dele.
-- O mz_aluno já devolve a linha inteira, então a data vai pro app sozinha.
-- Pode rodar de novo sem erro.

alter table public.mz_alunos add column if not exists nascimento date;

-- o aluno informa a data de nascimento (não pode ser futura nem antes de 1900)
create or replace function public.mz_aluno_nascimento(p_codigo text, p_data date)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  if p_data is null or p_data > current_date or p_data < date '1900-01-01' then
    raise exception 'data invalida';
  end if;
  update mz_alunos set nascimento = p_data
  where codigo = upper(trim(p_codigo)) and ativo;
  if not found then raise exception 'codigo invalido'; end if;
end $$;

revoke all on function public.mz_aluno_nascimento(text, date) from public;
grant execute on function public.mz_aluno_nascimento(text, date) to anon, authenticated;
