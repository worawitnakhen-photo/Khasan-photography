-- Khasan Photography: run this file in Supabase SQL Editor.
create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  subtitle text not null default '',
  price numeric(12,2) not null default 0,
  unit text not null default 'เริ่มต้น',
  description text not null default '',
  features jsonb not null default '[]'::jsonb,
  cover text not null default '',
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.packages enable row level security;

-- Public visitors can only read published packages.
drop policy if exists "Public can view active packages" on public.packages;
create policy "Public can view active packages" on public.packages
for select using (active = true);

-- Authenticated users can manage packages. Create only your own admin user in Supabase Auth.
drop policy if exists "Authenticated admins manage packages" on public.packages;
create policy "Authenticated admins manage packages" on public.packages
for all to authenticated using (true) with check (true);

insert into public.packages (slug,title,subtitle,price,unit,description,features,cover,active,sort_order)
values
('wedding','Wedding','บริการถ่ายภาพงานแต่งงาน','4990','เริ่มต้น','บันทึกภาพบรรยากาศและช่วงเวลาสำคัญในวันแต่งงาน', '["ช่างภาพ 1 คน","ถ่ายภาพพิธีการและบรรยากาศ","คัดเลือกและปรับแต่งภาพ","ส่งไฟล์ภาพออนไลน์"]'::jsonb,'',true,1),
('ordination','Ordination','บริการถ่ายภาพงานบวช','3500','เริ่มต้น','เก็บภาพพิธีอุปสมบทและบรรยากาศภายในงาน','["ช่างภาพ 1 คน","ภาพพิธีการและบรรยากาศ","คัดเลือกและปรับแต่งภาพ","ส่งไฟล์ภาพออนไลน์"]'::jsonb,'',true,2),
('graduation','Graduation','บริการถ่ายภาพรับปริญญา','2500','เริ่มต้น','ภาพแห่งความสำเร็จที่น่าจดจำ','["ถ่ายภาพบุคคลและครอบครัว","แนะนำท่าโพส","คัดเลือกและปรับแต่งภาพ","ส่งไฟล์ภาพออนไลน์"]'::jsonb,'',true,3)
on conflict (slug) do nothing;

-- Public image bucket. Admin upload is restricted to authenticated users.
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('package-images','package-images',true,10485760,array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

drop policy if exists "Public can view package images" on storage.objects;
create policy "Public can view package images" on storage.objects
for select using (bucket_id = 'package-images');

drop policy if exists "Authenticated admins upload package images" on storage.objects;
create policy "Authenticated admins upload package images" on storage.objects
for insert to authenticated with check (bucket_id = 'package-images');

drop policy if exists "Authenticated admins update package images" on storage.objects;
create policy "Authenticated admins update package images" on storage.objects
for update to authenticated using (bucket_id = 'package-images') with check (bucket_id = 'package-images');

drop policy if exists "Authenticated admins delete package images" on storage.objects;
create policy "Authenticated admins delete package images" on storage.objects
for delete to authenticated using (bucket_id = 'package-images');