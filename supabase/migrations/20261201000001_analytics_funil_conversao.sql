-- Eventos agregados do funil de conversão. Não armazenar dados pessoais.
create table if not exists public.eventos_funil (
  id bigint generated always as identity primary key,
  evento text not null check (evento in ('cta_solicitar_escuta', 'formulario_iniciado', 'solicitacao_concluida')),
  session_id text not null,
  created_at timestamptz not null default now()
);

create index if not exists eventos_funil_created_at_idx on public.eventos_funil (created_at desc);
create index if not exists eventos_funil_evento_created_at_idx on public.eventos_funil (evento, created_at desc);
alter table public.eventos_funil enable row level security;

create or replace function public.registrar_evento_funil(p_evento text, p_session_id text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_evento is null or p_evento not in ('cta_solicitar_escuta', 'formulario_iniciado', 'solicitacao_concluida') then return; end if;
  if p_session_id is null or p_session_id !~* '^[0-9a-f-]{36}$' then return; end if;
  if exists (select 1 from public.eventos_funil where session_id = p_session_id and evento = p_evento and created_at > now() - interval '10 minutes') then return; end if;
  insert into public.eventos_funil (evento, session_id) values (p_evento, p_session_id);
end;
$$;
revoke all on function public.registrar_evento_funil(text, text) from public;
grant execute on function public.registrar_evento_funil(text, text) to anon, authenticated;

create or replace function public.resumo_funil(p_dias integer default 30)
returns table (evento text, sessoes bigint)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'acesso negado: somente administradores podem ler o funil' using errcode = '42501'; end if;
  return query select e.evento, count(distinct e.session_id)::bigint
  from public.eventos_funil e
  where e.created_at >= now() - (greatest(least(p_dias, 365), 1) || ' days')::interval
  group by e.evento;
end;
$$;
revoke all on function public.resumo_funil(integer) from public;
revoke all on function public.resumo_funil(integer) from anon;
grant execute on function public.resumo_funil(integer) to authenticated;
