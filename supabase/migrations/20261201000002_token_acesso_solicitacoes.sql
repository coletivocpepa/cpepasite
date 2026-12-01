-- Acesso de acompanhamento por token aleatório, sem expor UUID do responsável.
create extension if not exists pgcrypto;

alter table public.responsaveis
  add column if not exists token_acesso_hash text;

create or replace function public.solicitar_escuta(
  p_nome text,
  p_email text,
  p_telefone text,
  p_cidade_uf text,
  p_relacao public.tipo_relacao,
  p_lgpd_consent boolean,
  p_dia_semana smallint,
  p_hora_inicio time,
  p_hora_fim time,
  p_modalidade public.modalidade,
  p_mensagem text
) returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_responsavel_id uuid;
  v_existente uuid;
  v_ativas integer;
  v_token text;
begin
  if not p_lgpd_consent then
    return jsonb_build_object('status', 'erro', 'codigo', 'lgpd');
  end if;

  if p_nome is null or length(trim(p_nome)) < 2
     or p_email is null or length(trim(p_email)) > 254
     or p_email !~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
     or p_dia_semana not between 0 and 6
     or p_hora_inicio is null or p_hora_fim is null
     or p_modalidade is null or p_relacao is null then
    return jsonb_build_object('status', 'erro', 'codigo', 'dados_invalidos');
  end if;

  select id into v_existente
    from public.responsaveis
   where email = lower(trim(p_email))
   for update;

  if v_existente is not null then
    select count(*) into v_ativas
      from public.solicitacoes
     where responsavel_id = v_existente
       and status in ('aberta', 'em_andamento');

    if v_ativas > 0 then
      return jsonb_build_object('status', 'erro', 'codigo', 'duplicado');
    end if;

    update public.responsaveis
       set nome = trim(p_nome),
           telefone = nullif(trim(p_telefone), ''),
           cidade_uf = nullif(trim(p_cidade_uf), ''),
           relacao = p_relacao,
           lgpd_consent = true,
           lgpd_consent_at = now()
     where id = v_existente;
    v_responsavel_id := v_existente;
  else
    insert into public.responsaveis
      (nome, email, telefone, cidade_uf, relacao, lgpd_consent, lgpd_consent_at)
    values
      (trim(p_nome), lower(trim(p_email)), nullif(trim(p_telefone), ''),
       nullif(trim(p_cidade_uf), ''), p_relacao, true, now())
    returning id into v_responsavel_id;
  end if;

  v_token := encode(extensions.gen_random_bytes(32), 'hex');
  update public.responsaveis
     set token_acesso_hash = encode(extensions.digest(v_token, 'sha256'), 'hex')
   where id = v_responsavel_id;

  insert into public.solicitacoes
    (responsavel_id, dia_semana, hora_inicio, hora_fim, modalidade, mensagem, status)
  values
    (v_responsavel_id, p_dia_semana, p_hora_inicio, p_hora_fim,
     p_modalidade, nullif(trim(p_mensagem), ''), 'aberta');

  return jsonb_build_object('status', 'ok', 'access_token', v_token);
exception
  when unique_violation then
    return jsonb_build_object('status', 'erro', 'codigo', 'duplicado');
  when others then
    raise warning 'solicitar_escuta falhou: %', sqlerrm;
    return jsonb_build_object('status', 'erro', 'codigo', 'erro');
end;
$$;

revoke all on function public.solicitar_escuta(text,text,text,text,public.tipo_relacao,boolean,smallint,time,time,public.modalidade,text) from public;
grant execute on function public.solicitar_escuta(text,text,text,text,public.tipo_relacao,boolean,smallint,time,time,public.modalidade,text) to anon, authenticated;

comment on column public.responsaveis.token_acesso_hash is
  'SHA-256 de token aleatório de 256 bits para consultar apenas as indicações do próprio responsável.';

revoke all on table public.admins from anon, authenticated;
