const YN = ['Non', 'Oui'];
// u = unité, n = [min, max], st = pas, o = choix, opt = facultatif, h = aide
export const Q = [
  // Patiente
  { k: 'age', sec: 'Patiente', q: 'Quel âge a la patiente ?', u: 'ans', n: [15, 50] },
  { k: 'taille', sec: 'Patiente', q: 'Quelle est sa taille ?', u: 'cm', n: [130, 200] },
  { k: 'poids', sec: 'Patiente', q: 'Quel est son poids actuel ?', h: 'Poids avant la césarienne.', u: 'kg', n: [40, 170] },
  { k: 'tour_abdo', sec: 'Patiente', q: 'Quel est son tour du ventre ?', h: 'Au niveau du nombril, patiente allongée sur le dos, à la fin de l’expiration (ruban souple).', u: 'cm', n: [60, 160] },
  { k: 'longueur_rachis', sec: 'Patiente', q: 'Quelle est la longueur de sa colonne ?', h: 'Du cou (vertèbre C7, la plus saillante) jusqu’en bas du sacrum (hiatus sacré), mesurée sur le dos.', u: 'cm', n: [40, 80] },
  // Grossesse
  { k: 'ga', sec: 'Grossesse', q: 'À combien de semaines est la grossesse ?', u: 'SA', n: [28, 42] },
  { k: 'hauteur_uterine', sec: 'Grossesse', q: 'Quelle est la hauteur de l’utérus ?', h: 'Mesure du fond de l’utérus. Facultatif.', u: 'cm', n: [20, 50], opt: 1 },
  { k: 'bip_foetal', sec: 'Grossesse', q: 'Diamètre bipariétal du bébé ?', h: 'Mesure de la tête du bébé à l’échographie. Facultatif.', u: 'cm', n: [6, 12], st: 0.1, opt: 1 },
  { k: 'jumeaux', sec: 'Grossesse', q: 'Est-ce une grossesse gémellaire ?', o: YN },
  { k: 'poids_bebe', sec: 'Grossesse', q: 'Quel est le poids estimé du bébé ?', h: 'D’après l’échographie. Facultatif.', u: 'g', n: [500, 5500], opt: 1 },
  { k: 'hta', sec: 'Grossesse', q: 'Y a-t-il une hypertension ?', o: ['Non', 'HTA', 'Pré-éclampsie'] },
  { k: 'urgence', sec: 'Opération', q: 'La césarienne était-elle programmée ou urgente ?', o: ['Programmée', 'Urgente'] },
  // Anesthésie
  { k: 'produit', sec: 'Anesthésie', q: 'Quel produit a été injecté ?', o: ['Bupivacaïne hyperbare 0,5 %', 'Bupivacaïne isobare', 'Autre'] },
  { k: 'dose', sec: 'Anesthésie', q: 'Quelle dose de l’anesthésique local ?', u: 'mg', n: [4, 20], st: 0.1 },
  { k: 'adjuvant', sec: 'Anesthésie', q: 'Quel adjuvant a été ajouté ?', o: ['Aucun', 'Fentanyl', 'Sufentanil', 'Morphine', 'Fentanyl + Morphine'] },
  { k: 'volume', sec: 'Anesthésie', q: 'Quel volume total injecté ?', u: 'ml', n: [0.5, 5], st: 0.1 },
  { k: 'position', sec: 'Anesthésie', q: 'Position pendant l’injection ?', o: ['Assise', 'Décubitus latéral'] },
  { k: 'espace', sec: 'Anesthésie', q: 'Quel espace a été piqué ?', o: ['L2-L3', 'L3-L4', 'L4-L5'] },
  { k: 'aiguille', sec: 'Anesthésie', q: 'Quelle aiguille ?', o: ['25G', '26G', '27G', 'Autre'] },
  { k: 'vitesse', sec: 'Anesthésie', q: 'Durée de l’injection ?', h: 'Facultatif.', u: 'sec', n: [1, 120], opt: 1 },
  { k: 'delai_naissance', sec: 'Opération', q: 'Délai entre l’injection et la naissance ?', h: 'Facultatif.', u: 'min', n: [1, 120], opt: 1 },
  // Résultat chez la mère
  { k: 'niveau', sec: 'Résultat', q: 'Quel niveau de bloc, 15 minutes après l’injection ?', h: 'Niveau où la patiente ne sent plus la piqûre, des deux côtés (ligne du milieu de la clavicule). Niveau visé : T4 à T6.', o: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11 ou plus bas'] },
  { k: 'delai', sec: 'Résultat', q: 'Délai pour atteindre ce niveau ?', h: 'Facultatif.', u: 'min', n: [1, 30], opt: 1 },
  { k: 'hypo', sec: 'Résultat', q: 'Y a-t-il eu une hypotension ?', h: 'Tension systolique inférieure à 90 mmHg, ou baisse de plus de 30 %.', o: YN },
  { k: 'vaso_type', sec: 'Résultat', q: 'Quels médicaments ont été donnés ?', h: 'Vous pouvez en choisir plusieurs. (L’atropine sert à accélérer un cœur trop lent.)', o: ['Aucun', 'Éphédrine', 'Noradrénaline', 'Atropine'], multi: true },
  { k: 'ephedrine_mg', sec: 'Résultat', q: 'Dose cumulée d’éphédrine ?', h: 'Total de toutes les doses données.', u: 'mg', n: [1, 200], st: 0.5, when: (v) => (v.vaso_type || []).includes('Éphédrine') },
  { k: 'noradrenaline_ug', sec: 'Résultat', q: 'Dose cumulée de noradrénaline ?', h: 'Total de toutes les doses données.', u: 'µg', n: [1, 2000], when: (v) => (v.vaso_type || []).includes('Noradrénaline') },
  { k: 'atropine_mg', sec: 'Résultat', q: 'Dose cumulée d’atropine ?', h: 'Total de toutes les doses données.', u: 'mg', n: [0.1, 3], st: 0.1, when: (v) => (v.vaso_type || []).includes('Atropine') },
  { k: 'douleur', sec: 'Résultat', q: 'Douleur pendant l’opération ?', o: ['Aucune', 'Légère', 'Forte / conversion en AG'] },
  // État de la mère
  { k: 'tas_min', sec: 'État de la mère', q: 'Tension systolique la plus basse pendant l’opération ?', h: 'Facultatif.', u: 'mmHg', n: [40, 200], opt: 1 },
  { k: 'nausees', sec: 'État de la mère', q: 'Nausées ou vomissements ?', o: YN },
  { k: 'recup_motrice', sec: 'État de la mère', q: 'Temps avant de pouvoir bouger les jambes ?', h: 'Après l’opération. Facultatif.', u: 'min', n: [30, 600], opt: 1 },
  { k: 'douleur_eva', sec: 'État de la mère', q: 'Douleur après l’opération ?', h: 'Note de 0 (aucune) à 10 (maximale).', u: '/10', n: [0, 10] },
  { k: 'cephalee', sec: 'État de la mère', q: 'Maux de tête après la ponction ?', h: 'Facultatif.', o: ['Non', 'Oui', 'Pas encore évalué'], opt: 1 },
  { k: 'etat_mere', sec: 'État de la mère', q: 'État de la patiente à la sortie de la salle de réveil ?', o: ['Stable', 'Surveillance renforcée', 'Transfert en réanimation'] },
  // État du nouveau-né
  { k: 'apgar1', sec: 'État du nouveau-né', q: 'Score d’Apgar à 1 minute ?', u: '/10', n: [0, 10] },
  { k: 'apgar5', sec: 'État du nouveau-né', q: 'Score d’Apgar à 5 minutes ?', u: '/10', n: [0, 10] },
  { k: 'ph_cordon', sec: 'État du nouveau-né', q: 'pH de l’artère du cordon ?', h: 'Si mesuré. Facultatif.', u: 'pH', n: [6.5, 7.6], st: 0.01, opt: 1 },
  { k: 'poids_naissance', sec: 'État du nouveau-né', q: 'Poids de naissance ?', u: 'g', n: [500, 5500] },
  { k: 'reanim_neonat', sec: 'État du nouveau-né', q: 'Réanimation du nouveau-né ?', o: ['Non', 'Stimulation seule', 'Ventilation / intubation'] },
  { k: 'neonat_admission', sec: 'État du nouveau-né', q: 'Admission en néonatologie ?', o: YN },
];
export const LEVELS = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11 ou plus bas'];
