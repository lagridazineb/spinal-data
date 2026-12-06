import { supabase } from './supabase.js';

export const newId = () =>
  'P-' + Array.from(crypto.getRandomValues(new Uint8Array(5)), (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();

const fail = (error, fallback) => { if (error) throw new Error(fallback || error.message); };

// ---- Saisie (publique, écriture seule) ----
export async function savePatient(row) {
  const { error } = await supabase.from('patients').insert(row);
  fail(error, 'Enregistrement impossible. Vérifiez les valeurs et votre connexion.');
}

// ---- Administration (compte connecté) ----
export async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  fail(error, 'E-mail ou mot de passe incorrect');
}
export const signOut = () => supabase.auth.signOut();
export async function loadPatients() {
  const { data, error } = await supabase.from('patients').select('*').order('created_at', { ascending: false });
  fail(error, 'Lecture impossible');
  return data;
}
export async function removePatient(id) {
  const { error } = await supabase.from('patients').delete().eq('id', id);
  fail(error, 'Suppression impossible');
}

// ---- CSV ----
export const COLS = ['id', 'created_at', 'age', 'taille', 'poids', 'tour_abdo', 'longueur_rachis', 'imc', 'ga', 'hauteur_uterine', 'bip_foetal',
  'jumeaux', 'poids_bebe', 'hta', 'produit', 'dose', 'adjuvant', 'volume', 'position', 'espace', 'aiguille', 'vitesse',
  'niveau', 'bloc_adequat', 'delai', 'hypo', 'vaso', 'vaso_type', 'ephedrine_mg', 'noradrenaline_ug', 'atropine_mg', 'douleur', 'urgence', 'delai_naissance',
  'tas_min', 'nausees', 'recup_motrice', 'douleur_eva', 'cephalee', 'etat_mere',
  'apgar1', 'apgar5', 'ph_cordon', 'poids_naissance', 'reanim_neonat', 'neonat_admission'];
const cell = (v) => {
  if (v === null || v === undefined) return '';
  let s = String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // anti injection de formules Excel
  return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
};
export function downloadCsv(rows) {
  const csv = '\uFEFF' + [COLS.join(';'), ...rows.map((r) => COLS.map((c) => cell(r[c])).join(';'))].join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `donnees_rachianesthesie_${new Date().toISOString().slice(0, 10)}.csv` });
  a.click(); URL.revokeObjectURL(url);
}
