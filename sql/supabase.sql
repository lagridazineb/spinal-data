-- À coller dans Supabase > SQL Editor > Run (une seule fois)
-- Les contraintes "check" valident chaque valeur côté base de données (plages et listes fermées).
create table public.patients (
  id          text primary key check (id ~ '^P-[0-9A-F]{10}$'),
  created_at  timestamptz not null default now(),
  age         integer not null check (age between 15 and 50),
  taille      numeric not null check (taille between 130 and 200),
  poids       numeric not null check (poids between 40 and 170),
  imc         numeric generated always as (round(poids / ((taille / 100.0) * (taille / 100.0)), 1)) stored,
  torse       numeric check (torse between 30 and 70), -- ancienne colonne, remplacée par longueur_rachis
  ga          numeric not null check (ga between 28 and 42),
  jumeaux     text not null check (jumeaux in ('Non','Oui')),
  poids_bebe  numeric check (poids_bebe between 500 and 5500),
  hta         text not null check (hta in ('Non','HTA','Pré-éclampsie')),
  produit     text not null check (produit in ('Bupivacaïne hyperbare 0,5 %','Bupivacaïne isobare','Autre')),
  dose        numeric not null check (dose between 4 and 20),
  adjuvant    text not null check (adjuvant in ('Aucun','Fentanyl','Sufentanil','Morphine','Fentanyl + Morphine')),
  volume      numeric not null check (volume between 0.5 and 5),
  position    text not null check (position in ('Assise','Décubitus latéral')),
  espace      text not null check (espace in ('L2-L3','L3-L4','L4-L5')),
  aiguille    text not null check (aiguille in ('25G','26G','27G','Autre')),
  vitesse     numeric check (vitesse between 1 and 120),
  niveau      text not null check (niveau in ('T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11 ou plus bas')),
  delai       numeric check (delai between 1 and 30),
  hypo        text not null check (hypo in ('Non','Oui')),
  vaso        text not null check (vaso in ('Non','Oui')),
  douleur     text not null check (douleur in ('Aucune','Légère','Forte / conversion en AG')),
  tour_abdo        numeric check (tour_abdo between 60 and 160),
  longueur_rachis  numeric check (longueur_rachis between 40 and 80),
  hauteur_uterine  numeric check (hauteur_uterine between 20 and 50),
  bip_foetal       numeric check (bip_foetal between 6 and 12),
  vaso_type        text check (vaso_type ~ '^(Aucun|Éphédrine|Noradrénaline|Atropine)(; (Éphédrine|Noradrénaline|Atropine))*$'),
  ephedrine_mg     numeric check (ephedrine_mg between 0 and 200),
  noradrenaline_ug numeric check (noradrenaline_ug between 0 and 2000),
  atropine_mg      numeric check (atropine_mg between 0 and 3),
  urgence          text check (urgence in ('Programmée','Urgente')),
  delai_naissance  numeric check (delai_naissance between 1 and 120),
  tas_min          numeric check (tas_min between 40 and 200),
  nausees          text check (nausees in ('Non','Oui')),
  recup_motrice    numeric check (recup_motrice between 30 and 600),
  douleur_eva      integer check (douleur_eva between 0 and 10),
  cephalee         text check (cephalee in ('Non','Oui','Pas encore évalué')),
  etat_mere        text check (etat_mere in ('Stable','Surveillance renforcée','Transfert en réanimation')),
  apgar1           integer check (apgar1 between 0 and 10),
  apgar5           integer check (apgar5 between 0 and 10),
  ph_cordon        numeric check (ph_cordon between 6.5 and 7.6),
  poids_naissance  numeric check (poids_naissance between 500 and 5500),
  reanim_neonat    text check (reanim_neonat in ('Non','Stimulation seule','Ventilation / intubation')),
  neonat_admission text check (neonat_admission in ('Non','Oui')),
  bloc_adequat     text generated always as (case when niveau in ('T4','T5','T6') then 'Oui' else 'Non' end) stored
);

-- Sécurité : Row Level Security
alter table public.patients enable row level security;

-- Tout le monde peut AJOUTER une fiche (les internes, sans compte) mais jamais la lire.
create policy "saisie publique" on public.patients
  for insert to anon, authenticated with check (true);

-- Seul le compte administrateur (connecté) peut LIRE et SUPPRIMER. Personne ne peut modifier.
create policy "admin lit" on public.patients for select to authenticated using (true);
create policy "admin supprime" on public.patients for delete to authenticated using (true);

grant insert on public.patients to anon, authenticated;
grant select, delete on public.patients to authenticated;
