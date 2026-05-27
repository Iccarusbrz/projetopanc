-- 1. Cria a tabela de Perfis
create table public.profiles (
  id uuid references auth.users not null primary key,
  email text,
  nome text,
  bairro text,
  whatsapp text,
  bio text,
  foto_url text,
  is_verificado boolean default false,
  xp integer default 0,
  missoes_concluidas integer default 0,
  discovered_pancs jsonb default '[]'::jsonb,
  completed_quizzes jsonb default '[]'::jsonb,
  downloaded_recipes jsonb default '[]'::jsonb,
  visited_regions jsonb default '[]'::jsonb,
  has_perfect_quiz boolean default false,
  join_date timestamp with time zone default timezone('utc'::text, now()),
  is_admin boolean default false,
  plantas jsonb default '[]'::jsonb
);

-- 2. Habilita Segurança a Nível de Linha (RLS)
alter table public.profiles enable row level security;

-- 3. Cria Políticas de Segurança
-- Usuários podem ler o próprio perfil
create policy "Usuários podem ver o próprio perfil."
  on profiles for select
  using ( auth.uid() = id );

-- Usuários podem atualizar o próprio perfil
create policy "Usuários podem atualizar o próprio perfil."
  on profiles for update
  using ( auth.uid() = id );

-- Usuários podem inserir o próprio perfil (necessário para upsert)
create policy "Usuários podem inserir o próprio perfil."
  on profiles for insert
  with check ( auth.uid() = id );

-- Criação automática do perfil ao se cadastrar
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, nome)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
