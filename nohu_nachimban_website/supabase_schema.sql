-- ============================================================
-- 노후 나침반 Supabase 데이터베이스 스키마 (supabase_schema.sql)
-- ============================================================
-- 실행 방법:
-- Supabase 대시보드 → SQL Editor → New query → 아래 전체 붙여넣기 → Run
--
-- 보안 원칙:
-- 1. RLS(Row Level Security)를 반드시 활성화합니다.
-- 2. 일반 방문자(anon)의 직접 조회·입력·수정·삭제를 전면 차단합니다.
-- 3. 서버리스 함수(submit-inquiry.js)만 SERVICE_ROLE_KEY로 안전하게 저장합니다.
-- 4. 개인정보는 수집일로부터 1년 뒤(expires_at) 자동 파기 대상이 됩니다.

create extension if not exists pgcrypto;

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  nickname text not null check (char_length(trim(nickname)) between 1 and 50),
  email text not null check (char_length(trim(email)) between 5 and 120),
  message text not null check (char_length(trim(message)) between 5 and 2000),
  privacy_agreed boolean not null default false check (privacy_agreed = true),
  agreed_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '1 year'),
  status text not null default 'received' check (status in ('received', 'in_progress', 'answered', 'closed')),
  created_at timestamptz not null default now()
);

-- 관리 편의를 위한 인덱스 (최신 문의 조회, 만료 대상 정리)
create index if not exists idx_inquiries_created_at on public.inquiries (created_at desc);
create index if not exists idx_inquiries_expires_at on public.inquiries (expires_at asc);
create index if not exists idx_inquiries_status on public.inquiries (status);

-- RLS 활성화 (필수)
alter table public.inquiries enable row level security;

-- 혹시 기존에 남아있을 수 있는 느슨한 정책 제거
drop policy if exists "Block all anon access" on public.inquiries;
drop policy if exists "Deny anonymous select" on public.inquiries;
drop policy if exists "Deny anonymous insert" on public.inquiries;
drop policy if exists "Deny anonymous update" on public.inquiries;
drop policy if exists "Deny anonymous delete" on public.inquiries;

-- 익명(anon) 및 일반 인증 사용자(authenticated)의 직접 접근 전면 차단
-- service_role 키는 RLS를 우회하므로 서버리스 함수(submit-inquiry.js)만 저장 가능합니다.
revoke all on table public.inquiries from anon;
revoke all on table public.inquiries from authenticated;

create policy "Deny anonymous select"
  on public.inquiries for select
  to anon, authenticated
  using (false);

create policy "Deny anonymous insert"
  on public.inquiries for insert
  to anon, authenticated
  with check (false);

create policy "Deny anonymous update"
  on public.inquiries for update
  to anon, authenticated
  using (false)
  with check (false);

create policy "Deny anonymous delete"
  on public.inquiries for delete
  to anon, authenticated
  using (false);

-- ------------------------------------------------------------
-- [선택] 보관기간(1년) 만료 데이터 수동/정기 정리용 SQL 참고
-- Supabase Dashboard → Database → Cron 또는 SQL Editor에서 주기적으로 실행 가능:
-- delete from public.inquiries where expires_at < now();
-- ------------------------------------------------------------
