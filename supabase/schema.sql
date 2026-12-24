-- Run this SQL in your Supabase SQL Editor to initialize the Erin Portfolio CMS tables

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Product Design',
  description text not null default '',
  image_url text not null default '/assets/c202a0001cca4aaf.png',
  created_at timestamptz not null default now()
);

create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  period text not null,
  role text not null,
  description text not null default '',
  accent boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'UI/ UX Design',
  author text not null default 'Erin',
  published_date text not null default '10 Nov, 2023',
  description text not null default '',
  image_url text not null default '/assets/c3e463f79de46dad.png',
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  avatar_url text not null default '/assets/7bdac78a28b0b69f.png',
  rating text not null default '5.0',
  quote text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  type text not null default 'contact',
  created_at timestamptz not null default now()
);
