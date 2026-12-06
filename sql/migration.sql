-- MIGRATION : à exécuter UNE FOIS sur une base Supabase déjà créée (peu importe la version précédente).
-- Supabase > SQL Editor > New query > coller > Run. Vos fiches sont conservées ; sans danger si exécuté deux fois.
alter table public.patients
  add column if not exists tour_abdo        numeric check (tour_abdo between 60 and 160),
  add column if not exists longueur_rachis  numeric check (longueur_rachis between 40 and 80),
  add column if not exists hauteur_uterine  numeric check (hauteur_uterine between 20 and 50),
  add column if not exists bip_foetal       numeric check (bip_foetal between 6 and 12),
  add column if not exists vaso_type        text check (vaso_type in ('Aucun','Éphédrine','Phényléphrine','Noradrénaline','Plusieurs')),
  add column if not exists urgence          text check (urgence in ('Programmée','Urgente')),
  add column if not exists delai_naissance  numeric check (delai_naissance between 1 and 120),
  add column if not exists tas_min          numeric check (tas_min between 40 and 200),
  add column if not exists nausees          text check (nausees in ('Non','Oui')),
  add column if not exists recup_motrice    numeric check (recup_motrice between 30 and 600),
  add column if not exists douleur_eva      integer check (douleur_eva between 0 and 10),
  add column if not exists cephalee         text check (cephalee in ('Non','Oui','Pas encore évalué')),
  add column if not exists etat_mere        text check (etat_mere in ('Stable','Surveillance renforcée','Transfert en réanimation')),
  add column if not exists apgar1           integer check (apgar1 between 0 and 10),
  add column if not exists apgar5           integer check (apgar5 between 0 and 10),
  add column if not exists ph_cordon        numeric check (ph_cordon between 6.5 and 7.6),
  add column if not exists poids_naissance  numeric check (poids_naissance between 500 and 5500),
  add column if not exists reanim_neonat    text check (reanim_neonat in ('Non','Stimulation seule','Ventilation / intubation')),
  add column if not exists neonat_admission text check (neonat_admission in ('Non','Oui')),
  add column if not exists bloc_adequat     text generated always as (case when niveau in ('T4','T5','T6') then 'Oui' else 'Non' end) stored;

-- ===== Mise à jour : médicaments multiples, doses cumulées, retrait de « bloc trop haut » =====
alter table public.patients drop constraint if exists patients_vaso_type_check;
alter table public.patients drop constraint if exists vaso_type_valide;
-- "not valid" : les anciennes fiches ne sont pas contrôlées, toutes les nouvelles le sont.
alter table public.patients add constraint vaso_type_valide
  check (vaso_type ~ '^(Aucun|Éphédrine|Noradrénaline|Atropine)(; (Éphédrine|Noradrénaline|Atropine))*$') not valid;
alter table public.patients
  add column if not exists ephedrine_mg     numeric check (ephedrine_mg between 0 and 200),
  add column if not exists noradrenaline_ug numeric check (noradrenaline_ug between 0 and 2000),
  add column if not exists atropine_mg      numeric check (atropine_mg between 0 and 3);
do $$ begin
  if exists (select 1 from information_schema.columns where table_schema='public' and table_name='patients' and column_name='bloc_haut') then
    alter table public.patients alter column bloc_haut drop not null;
  end if;
end $$;
