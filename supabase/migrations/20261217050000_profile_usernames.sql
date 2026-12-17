-- Usernames: log in with "username or email".
alter table public.profiles add column if not exists username text
  constraint profiles_username_format check (username ~ '^[a-z0-9_.]{3,20}$');
create unique index if not exists profiles_username_key on public.profiles (username);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
declare u text := lower(nullif(trim(new.raw_user_meta_data->>'username'), ''));
begin
  if u is not null and (u !~ '^[a-z0-9_.]{3,20}$' or exists (select 1 from public.profiles where username = u)) then
    u := null; -- never block sign-up over a bad or taken name; the app checks first
  end if;
  insert into public.profiles (id, display_name, username)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name', u, split_part(new.email, '@', 1)), u);
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from anon, authenticated, public;

-- The website server proves itself with USERNAME_LOOKUP_KEY (Vercel env, sensitive); only its SHA-256 is stored.
-- Rotate: generate a new key, set it in Vercel, update private.server_keys with its sha256.
create schema if not exists private;
revoke all on schema private from anon, authenticated, public;
create table if not exists private.server_keys (name text primary key, sha256 text not null);
insert into private.server_keys (name, sha256)
values ('username_lookup', '0069d6adbbf71fdc5dcc04f6ce4b4c5722fa1bebc1bd21bfb7f8cb939d92bb29')
on conflict (name) do update set sha256 = excluded.sha256;

create or replace function private.server_key_ok(p_key text)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from private.server_keys
    where name = 'username_lookup' and sha256 = encode(extensions.digest(coalesce(p_key, ''), 'sha256'), 'hex'));
$$;

create or replace function public.email_for_username(p_username text, p_key text)
returns text language plpgsql stable security definer set search_path = '' as $$
begin
  if not private.server_key_ok(p_key) then return null; end if;
  return (select u.email from public.profiles p join auth.users u on u.id = p.id where p.username = lower(trim(p_username)));
end;
$$;

create or replace function public.username_taken(p_username text, p_key text)
returns boolean language plpgsql stable security definer set search_path = '' as $$
begin
  if not private.server_key_ok(p_key) then return null; end if;
  return exists (select 1 from public.profiles where username = lower(trim(p_username)));
end;
$$;

revoke execute on function public.email_for_username(text, text) from public;
revoke execute on function public.username_taken(text, text) from public;
grant execute on function public.email_for_username(text, text) to anon, authenticated;
grant execute on function public.username_taken(text, text) to anon, authenticated;
