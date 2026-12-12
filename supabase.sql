create table sarki_onerileri (
  id bigint generated always as identity primary key,
  rumuz text not null check (char_length(rumuz) <= 30),
  sarki_adi text not null check (char_length(sarki_adi) <= 80),
  sanatci text not null check (char_length(sanatci) <= 80),
  dil text not null check (dil in ('Türkçe','Yabancı')),
  konular text[] not null check (cardinality(konular) between 1 and 17),
  not_mesaji text check (char_length(not_mesaji) <= 160),
  created_at timestamptz not null default now()
);
alter table sarki_onerileri enable row level security;
create policy "okuma" on sarki_onerileri for select to anon using (true);
create policy "ekleme" on sarki_onerileri for insert to anon with check (true);
grant select, insert on sarki_onerileri to anon;
