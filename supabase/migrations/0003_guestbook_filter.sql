-- 방명록 자동 거르기 (0002_guestbook.sql 다음에 실행)
-- Supabase 대시보드 → SQL Editor → New query 에 이 파일 전체를 붙여 넣고 Run. 여러 번 실행해도 괜찮다.
--
-- 새 글에 금지어·전화번호·이메일·링크가 들어 있으면 바로 올리지 않고 '확인 대기(held)'로 둔다.
--  - 공개 목록(guestbook_list)에는 나오지 않고, 관리자 화면의 '확인 대기'에서 올리거나 숨긴다.
--  - 쓴 사람에게는 "확인한 뒤에 올라가요"라고 안내한다(글이 거부되지는 않음).
--  - 띄어쓰기·문장부호를 끼워 넣어도 걸리도록 글자만 남기고 비교한다. (그래도 완벽하지 않으니 '숨기기'는 그대로 쓴다)
--
-- 금지어 더하기:  insert into public.guestbook_blocklist (word) values ('단어') on conflict do nothing;
-- 금지어 빼기:    delete from public.guestbook_blocklist where word = '단어';
-- 금지어 보기:    select word from public.guestbook_blocklist order by word;

-- 1) 상태에 'held'(확인 대기) 추가 + 걸린 까닭
alter table public.guestbook_entries drop constraint if exists guestbook_entries_status_check;
alter table public.guestbook_entries
  add constraint guestbook_entries_status_check check (status in ('pending', 'approved', 'hidden', 'held'));
alter table public.guestbook_entries add column if not exists held_reason text;

-- 2) 금지어 목록 (브라우저에서는 읽지도 쓰지도 못함)
create table if not exists public.guestbook_blocklist (
  word text primary key check (char_length(word) between 1 and 40)
);
alter table public.guestbook_blocklist enable row level security;
revoke all on table public.guestbook_blocklist from anon, authenticated;

-- 기본 금지어 (비교할 때 띄어쓰기·문장부호를 빼고 소문자로 보므로, 여기도 붙여서 적는다)
-- 평범한 문장에 섞여 들어가기 쉬운 말(보지 않고·자지 않고·개 새로운·죽여주는·불이 꺼져·찾아 뒤져·등신대·살이 찐다·다시 바라보다·토토로 등)은 일부러 뺐다.
insert into public.guestbook_blocklist (word) values
  ('씨발'), ('시발'), ('씨바'), ('씨팔'), ('ㅅㅂ'), ('ㅆㅂ'), ('ㅅ1ㅂ'), ('쓰발'), ('쓰벌'), ('썅'),
  ('병신'), ('븅신'), ('빙신'), ('ㅂㅅ'), ('ㅄ'),
  ('좆'), ('좃같'), ('ㅈ같'), ('존나'), ('졸라'), ('ㅈㄴ'),
  ('개새끼'), ('새끼'), ('색히'), ('ㅅㄲ'),
  ('미친놈'), ('미친년'), ('미친새'), ('ㅁㅊ'), ('또라이'), ('돌아이'),
  ('지랄'), ('ㅈㄹ'), ('염병'), ('엠창'), ('엄창'), ('느금'), ('니애미'), ('니애비'), ('느개비'), ('애미'), ('애비'),
  ('닥쳐'), ('뒈져'), ('자살'),
  ('찐따'), ('한남'), ('한녀'), ('김치녀'), ('틀딱'), ('급식충'), ('맘충'),
  ('일베'), ('메갈'), ('보슬아치'),
  ('섹스'), ('야동'), ('fuck'), ('shit'), ('bitch'), ('porn'),
  ('카지노'), ('바카라'), ('대출'), ('텔레그램')
on conflict do nothing;

-- 3) 걸리는지 확인: 걸리면 까닭, 아니면 null
create or replace function public.guestbook_flag(p_text text)
returns text
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_raw  text := coalesce(p_text, '');
  v_flat text := lower(regexp_replace(v_raw, '[[:space:][:punct:]·ㆍ∙•★☆♥♡~]+', '', 'g'));
  v_word text;
begin
  select b.word into v_word
    from public.guestbook_blocklist b
   where position(lower(b.word) in v_flat) > 0
   order by char_length(b.word) desc
   limit 1;
  if v_word is not null then return '금지어: ' || v_word; end if;
  if v_raw ~ '01[016789][[:space:].-]*[0-9]{3,4}[[:space:].-]*[0-9]{4}' then return '전화번호'; end if;
  if v_raw ~* '[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}' then return '이메일'; end if;
  if v_raw ~* '(https?://|www\.|[a-z0-9-]+\.(com|net|org|kr|co|io|me|ly|xyz|site|link)([/[:space:]]|$))' then return '링크'; end if;
  return null;
end;
$$;

-- 4) 글 남기기: 걸리면 held 로 저장. 결과를 { id, held } 로 돌려주도록 바뀌므로 지우고 다시 만든다
drop function if exists public.guestbook_write(text, text, text[], text[], text);
create function public.guestbook_write(
  p_name text, p_role text, p_favorites text[], p_feelings text[], p_body text
)
returns jsonb
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_name text := btrim(coalesce(p_name, ''));
  v_body text := btrim(coalesce(p_body, ''));
  v_role text := nullif(btrim(coalesce(p_role, '')), '');
  v_ip   text;
  v_hash text;
  v_id   bigint;
  v_flag text;
begin
  if char_length(v_name) not between 1 and 20 then raise exception 'name_length'; end if;
  if char_length(v_body) not between 2 and 600 then raise exception 'body_length'; end if;
  if coalesce(array_length(p_favorites, 1), 0) > 12 or coalesce(array_length(p_feelings, 1), 0) > 12 then
    raise exception 'too_many_tags';
  end if;

  -- 요청한 곳(IP)은 원문을 저장하지 않고 해시만 — 같은 곳에서 연달아 올리는 것만 막는 용도
  v_ip := split_part(coalesce(current_setting('request.headers', true)::json ->> 'x-forwarded-for', ''), ',', 1);
  v_hash := encode(digest('hhss-guestbook:' || v_ip, 'sha256'), 'hex');

  if (select count(*) from public.guestbook_entries
      where ip_hash = v_hash and created_at > now() - interval '10 minutes') >= 3 then
    raise exception 'rate_limited';
  end if;
  -- 전체 안전장치: 10분에 60개 넘게 들어오면 잠시 멈춤
  if (select count(*) from public.guestbook_entries where created_at > now() - interval '10 minutes') >= 60 then
    raise exception 'rate_limited';
  end if;

  -- 이름·한마디·역할을 함께 검사
  v_flag := public.guestbook_flag(v_name || ' ' || v_body || ' ' || coalesce(v_role, ''));

  insert into public.guestbook_entries (name, role, favorites, feelings, body, ip_hash, status, held_reason)
  values (
    v_name, left(v_role, 20),
    coalesce((select array_agg(left(t, 40)) from unnest(p_favorites) t where btrim(t) <> ''), '{}'),
    coalesce((select array_agg(left(t, 40)) from unnest(p_feelings) t where btrim(t) <> ''), '{}'),
    v_body, v_hash,
    case when v_flag is null then 'pending' else 'held' end,
    v_flag
  )
  returning id into v_id;
  return jsonb_build_object('id', v_id, 'held', v_flag is not null);
end;
$$;

-- 5) 공개 목록: 확인 대기(held)·숨김(hidden)은 빼고
create or replace function public.guestbook_list()
returns table (
  id bigint, created_at timestamptz, name text, verified boolean,
  role text, favorites text[], feelings text[], body text
)
language sql
stable
security definer
set search_path = public
as $$
  select e.id, e.created_at,
         case when e.status = 'approved' then e.name else public.guestbook_mask(e.name) end,
         e.status = 'approved',
         e.role, e.favorites, e.feelings, e.body
  from public.guestbook_entries e
  where e.status in ('pending', 'approved')
  order by e.created_at desc
  limit 300;
$$;

-- 6) 관리자 목록: 걸린 까닭도 함께
create or replace function public.guestbook_admin_list(p_pass text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare v_err text;
begin
  v_err := public.guestbook_admin_check(p_pass);
  if v_err is not null then return jsonb_build_object('error', v_err); end if;
  return jsonb_build_object('rows', coalesce((
    select jsonb_agg(to_jsonb(r) order by r.created_at desc)
    from (
      select e.id, e.created_at, e.name, e.status, e.held_reason, e.role, e.favorites, e.feelings, e.body
      from public.guestbook_entries e
      order by e.created_at desc
      limit 500
    ) r
  ), '[]'::jsonb));
end;
$$;

-- 7) 관리자 상태 바꾸기: held 도 허용
create or replace function public.guestbook_admin_set(p_pass text, p_id bigint, p_status text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare v_err text;
begin
  v_err := public.guestbook_admin_check(p_pass);
  if v_err is not null then return jsonb_build_object('error', v_err); end if;
  if p_status not in ('pending', 'approved', 'hidden', 'held') then return jsonb_build_object('error', 'bad_status'); end if;
  update public.guestbook_entries set status = p_status where id = p_id;
  return jsonb_build_object('ok', true);
end;
$$;

-- 권한: 검사 함수는 브라우저에서 못 부르게, 글 남기기는 다시 열어 줌(지우고 새로 만들었으므로)
revoke all on function public.guestbook_flag(text) from public, anon, authenticated;
revoke all on function public.guestbook_write(text, text, text[], text[], text) from public;
grant execute on function public.guestbook_write(text, text, text[], text[], text) to anon, authenticated;

-- Supabase API가 바뀐 함수(돌려주는 값)를 바로 알아채도록
notify pgrst, 'reload schema';
