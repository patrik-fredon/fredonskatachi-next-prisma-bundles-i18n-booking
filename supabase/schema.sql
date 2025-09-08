-- Supabase database schema for cleaning service application

-- Cleaning packages table
create table cleaning_packages (
  id serial primary key,
  name text not null,
  name_cs text not null,
  description text,
  description_cs text,
  price_usd numeric(10,2) not null,
  price_czk numeric(10,2) not null,
  original_price_usd numeric(10,2),
  original_price_czk numeric(10,2),
  duration text,
  features text[],
  features_cs text[],
  popular boolean default false,
  active boolean default true,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Starter kits table
create table starter_kits (
  id serial primary key,
  name text not null,
  name_cs text not null,
  description text,
  description_cs text,
  price_usd numeric(10,2) not null,
  price_czk numeric(10,2) not null,
  features text[],
  features_cs text[],
  active boolean default true,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Custom services table
create table custom_services (
  id serial primary key,
  name text not null,
  name_cs text not null,
  description text,
  description_cs text,
  active boolean default true,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Cart items table
create table cart_items (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  package_id int references cleaning_packages(id),
  custom_services int[],
  package_name text not null,
  package_name_cs text not null,
  price_usd numeric(10,2) not null,
  price_czk numeric(10,2) not null,
  cleaning_date date,
  starter_kit boolean default false,
  quantity int default 1,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Company quote requests table
create table company_quote_requests (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  contact_person text not null,
  email text not null,
  phone text not null,
  property_type text not null,
  square_footage int not null,
  number_of_employees int,
  special_requirements text,
  requested_date date,
  status text default 'pending',
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Custom package requests table
create table custom_package_requests (
  id uuid primary key default gen_random_uuid(),
  service_ids int[],
  property_type text,
  square_footage int,
  bedrooms int,
  bathrooms int,
  special_requirements text,
  requested_date date,
  status text default 'pending',
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Enable Row Level Security (RLS) for all tables
alter table cleaning_packages enable row level security;
alter table starter_kits enable row level security;
alter table custom_services enable row level security;
alter table cart_items enable row level security;
alter table company_quote_requests enable row level security;
alter table custom_package_requests enable row level security;

-- Create policies for public read access
create policy "Allow public read access to cleaning packages"
  on cleaning_packages for select
  using (active = true);

create policy "Allow public read access to starter kits"
  on starter_kits for select
  using (active = true);

create policy "Allow public read access to custom services"
  on custom_services for select
  using (active = true);

-- Create policies for insert access (for form submissions)
create policy "Allow insert access to company quote requests"
  on company_quote_requests for insert
  with check (true);

create policy "Allow insert access to custom package requests"
  on custom_package_requests for insert
  with check (true);

create policy "Allow insert access to cart items"
  on cart_items for insert
  with check (true);

-- Create policies for update access (for status updates)
create policy "Allow update access to company quote requests"
  on company_quote_requests for update
  using (true);

create policy "Allow update access to custom package requests"
  on custom_package_requests for update
  using (true);

-- Insert sample data
insert into cleaning_packages (name, name_cs, description, description_cs, price_usd, price_czk, original_price_usd, original_price_czk, duration, features, features_cs, popular) values
  ('Basic Clean', 'Základní Úklid', 'Perfect for regularly maintained homes', 'Ideální pro pravidelně udržované domácnosti', 89, 1950, 120, 2600, '2-3 hours', 
   ARRAY['Dusting and wiping surfaces', 'Vacuuming and mopping floors', 'Cleaning bathrooms and kitchen', 'Trash removal'], 
   ARRAY['Dustování a otírání povrchů', 'Vysávání a mytí podlah', 'Čištění koupelen a kuchyně', 'Odvoz odpadků'], 
   false),
  ('Deep Clean', 'Hloubkový Úklid', 'Thorough cleaning for neglected spaces', 'Důkladné čištění pro zanedbané prostory', 149, 3290, 180, 3900, '4-5 hours', 
   ARRAY['All Basic Clean services', 'Inside oven/fridge cleaning', 'Baseboard and window cleaning', 'Light fixture cleaning', 'Door and frame cleaning'], 
   ARRAY['Všechny služby Základního úklidu', 'Čištění uvnitř trouby/chladničky', 'Čištění podlahových lišt a oken', 'Čištění svítidel', 'Čištění dveří a rámu'], 
   true),
  ('Move-In/Move-Out', 'Úklid při stěhování', 'Comprehensive cleaning for transitions', 'Komplexní čištění pro přechodné období', 199, 4390, 240, 5200, '5-7 hours', 
   ARRAY['All Deep Clean services', 'Cabinet interior cleaning', 'Appliance exterior cleaning', 'Wall spot cleaning', 'Carpet spot cleaning'], 
   ARRAY['Všechny služby Hloubkového úklidu', 'Čištění interiéru skříní', 'Čištění spotřebičů zvenčí', 'Čištění skvrn na stěnách', 'Čištění skvrn na kobercích'], 
   false),
  ('Premium Clean', 'Prémiový Úklid', 'Luxury cleaning with extras', 'Luxusní úklid s doplňky', 249, 5490, 290, 6300, '6-8 hours', 
   ARRAY['All Move-In/Move-Out services', 'Furniture polishing', 'Blind and shutter cleaning', 'Stain protection application', 'Essential oil scenting'], 
   ARRAY['Všechny služby Úklidu při stěhování', 'Leštění nábytku', 'Čištění žaluzií a okenic', 'Aplikace ochrany proti skvrnám', 'Vonné olejky'], 
   false),
  ('Office Clean', 'Úklid kanceláře', 'Professional workspace cleaning', 'Profesionální čištění pracovního prostoru', 179, 3950, 210, 4500, '3-4 hours', 
   ARRAY['All Basic Clean services', 'Desk and workstation cleaning', 'Conference room cleaning', 'Break room deep clean', 'Recycling sorting'], 
   ARRAY['Všechny služby Základního úklidu', 'Čištění stolů a pracovních stanic', 'Čištění konferenčních místností', 'Hloubkové čištění jídelny', 'Třídění recyklace'], 
   false);

insert into starter_kits (name, name_cs, description, description_cs, price_usd, price_czk, features, features_cs) values
  ('Cleaning Starter Kit', 'Startovací sada na úklid', 'Essential cleaning supplies kit', 'Základní sada čisticích potřeb', 29, 650, 
   ARRAY['All-purpose cleaner', 'Microfiber cloths (pack of 5)', 'Scrub brush set', 'Squeegee for windows'], 
   ARRAY['Univerzální čistič', 'Microfibrózní hadry (balení 5 ks)', 'Sada ke kartáčování', 'Stěrka na okna']);

insert into custom_services (name, name_cs, description, description_cs) values
  ('Regular cleaning (weekly/bi-weekly)', 'Pravidelný úklid (týdně/dvoutýdně)', 'Ongoing maintenance cleaning', 'Průběžný úklid'),
  ('Deep cleaning', 'Hloubkový úklid', 'Thorough one-time cleaning', 'Důkladný jednorázový úklid'),
  ('Move-in/Move-out cleaning', 'Úklid při nastěhování/vystěhování', 'Comprehensive cleaning for transitions', 'Komplexní úklid při přestěhování'),
  ('Office cleaning', 'Úklid kanceláře', 'Professional workspace cleaning', 'Profesionální úklid pracovního prostoru'),
  ('Post-construction cleaning', 'Úklid po stavebních pracích', 'Cleaning after renovation or construction', 'Úklid po rekonstrukci nebo stavebních pracích'),
  ('Carpet cleaning', 'Čištění koberců', 'Deep carpet cleaning and stain removal', 'Hloubkové čištění koberců a odstranění skvrn'),
  ('Window cleaning', 'Mytí oken', 'Interior and exterior window cleaning', 'Mytí oken zevnitř i zvenčí'),
  ('Upholstery cleaning', 'Čištění čalounění', 'Furniture and upholstery cleaning', 'Čištění nábytku a čalounění');