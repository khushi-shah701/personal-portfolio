-- Run this SQL in your Supabase Dashboard -> SQL Editor

-- 1. Projects table (PostgreSQL)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  summary text not null,
  description text not null,
  tags text[] not null default '{}',
  image_url text,
  demo_url text default '#',
  source_url text default '#',
  featured boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Contact messages table (PostgreSQL)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  status text not null default 'unread',
  created_at timestamptz not null default now()
);

-- 3. Optional Row Level Security (your Node.js backend uses the service_role key,
-- which bypasses RLS, while public anon clients are restricted)
alter table public.projects enable row level security;
alter table public.contact_messages enable row level security;

drop policy if exists "Public read projects" on public.projects;
create policy "Public read projects"
  on public.projects
  for select
  to anon, authenticated
  using (true);

-- 4. Storage bucket for resume PDF, profile photo, and project images
insert into storage.buckets (id, name, public)
values ('portfolio-assets', 'portfolio-assets', true)
on conflict (id) do nothing;

drop policy if exists "Public read portfolio assets" on storage.objects;
create policy "Public read portfolio assets"
  on storage.objects
  for select
  to public
  using (bucket_id = 'portfolio-assets');

-- 5. Remove old sample projects (if previously seeded) and seed your resume projects
delete from public.projects
where slug in ('task-tracker', 'notes-blog', 'weather-dashboard', 'expense-sheet');

insert into public.projects (slug, title, summary, description, tags, demo_url, source_url, featured, display_order)
values
  (
    'college-bus-transportation',
    'College Bus Transportation System',
    'Full-stack smart transportation platform with digital bus passes, online ticket booking, QR validation, Razorpay integration, and Socket.IO alerts.',
    'Developed a full-stack smart transportation management platform using React, Node.js, Express.js, and MySQL with digital bus passes, online ticket booking, QR code ticket validation, Razorpay payments, and real-time notifications & Lost & Found via Socket.IO.',
    array['React', 'Node.js', 'Express.js', 'MySQL', 'Socket.IO', 'JWT'],
    '#',
    'https://github.com/khushi-shah701',
    true,
    1
  ),
  (
    'wellness-ai',
    'Wellness AI',
    'Machine learning wellness recommendation system generating personalized health insights from lifestyle data.',
    'Developed an ML-based wellness recommendation system using Python, Pandas, NumPy, and Scikit-learn by preprocessing lifestyle data, engineering features, and training predictive models to generate personalized wellness insights.',
    array['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'React', 'Vite'],
    '#',
    'https://github.com/khushi-shah701',
    true,
    2
  ),
  (
    'voice-assistant',
    'Voice Assistant',
    'AI-powered Python voice assistant automating desktop operations, web searching, and weather retrieval via speech commands.',
    'Engineered an AI-powered voice assistant in Python integrating SpeechRecognition, pyttsx3 text-to-speech, and NLP to interpret voice commands and automate desktop operations, web searching, and weather retrieval.',
    array['Python', 'SpeechRecognition', 'pyttsx3', 'NLP', 'REST APIs'],
    '#',
    'https://github.com/khushi-shah701',
    true,
    3
  ),
  (
    'portfolio',
    'Personal Portfolio',
    'Full-stack React portfolio backed by Node.js, Express, Supabase PostgreSQL, and cloud storage.',
    'Responsive multi-route portfolio featuring light/dark themes, scroll-reactive background shapes, and a Node.js + Express backend connected to Supabase PostgreSQL and Storage.',
    array['React', 'Node.js', 'Express.js', 'Supabase'],
    '#',
    'https://github.com/khushi-shah701',
    false,
    4
  )
on conflict (slug) do update set
  title = excluded.title,
  summary = excluded.summary,
  description = excluded.description,
  tags = excluded.tags,
  source_url = excluded.source_url,
  featured = excluded.featured,
  display_order = excluded.display_order;
