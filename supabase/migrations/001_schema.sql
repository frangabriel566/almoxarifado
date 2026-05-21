-- ==========================================
-- ESCRITÓRIOS
-- ==========================================
create table offices (
  id uuid primary key default gen_random_uuid(),
  city text not null unique,
  created_at timestamptz not null default now()
);

insert into offices (city) values
  ('Nossa Senhora dos Remédios'),
  ('Porto'),
  ('Miguel Alves'),
  ('Barras');

-- ==========================================
-- PERFIS DE USUÁRIO (vinculado ao auth.users)
-- ==========================================
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text not null,
  office_id uuid not null references offices(id),
  created_at timestamptz not null default now()
);

-- ==========================================
-- ITENS / TIPOS DE EQUIPAMENTO
-- ==========================================
create table items (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  unit text not null default 'unidade',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

insert into items (name) values
  ('Roteador'),
  ('Drop');

-- ==========================================
-- MOVIMENTAÇÕES (entrada e saída)
-- ==========================================
create table movements (
  id uuid primary key default gen_random_uuid(),
  office_id uuid not null references offices(id),
  item_id uuid not null references items(id),
  type text not null check (type in ('entrada', 'saida')),
  quantity integer not null check (quantity > 0),
  taken_by text,   -- obrigatório para saída: nome de quem retirou
  notes text,
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now()
);

-- ==========================================
-- VIEW: estoque atual por escritório e item
-- ==========================================
create view stock_summary as
select
  o.id   as office_id,
  o.city as office_city,
  i.id   as item_id,
  i.name as item_name,
  i.unit,
  coalesce(
    sum(case when m.type = 'entrada' then m.quantity
             when m.type = 'saida'   then -m.quantity
             else 0 end),
    0
  )::integer as quantity
from offices o
cross join items i
left join movements m on m.office_id = o.id and m.item_id = i.id
where i.active = true
group by o.id, o.city, i.id, i.name, i.unit;

-- ==========================================
-- RLS
-- ==========================================
alter table offices    enable row level security;
alter table profiles   enable row level security;
alter table items      enable row level security;
alter table movements  enable row level security;

-- Escritórios: todos os autenticados leem
create policy "offices_read" on offices
  for select using (auth.role() = 'authenticated');

-- Itens: todos os autenticados leem
create policy "items_read" on items
  for select using (auth.role() = 'authenticated');

-- Perfil: usuário vê só o próprio
create policy "profiles_self" on profiles
  for select using (auth.uid() = id);

-- Movimentações: usuário vê e insere apenas do próprio escritório
create policy "movements_read_own_office" on movements
  for select using (
    office_id = (select office_id from profiles where id = auth.uid())
  );

create policy "movements_insert_own_office" on movements
  for insert with check (
    office_id = (select office_id from profiles where id = auth.uid())
  );
