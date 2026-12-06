import { useCallback, useEffect, useState } from 'react';
import { loadPatients, removePatient, downloadCsv } from '../api.js';
import { LEVELS } from '../questions.js';
import { Shell } from '../App.jsx';

const avg = (rows, k) => {
  const a = rows.map((r) => +r[k]).filter((x) => x);
  return a.length ? (a.reduce((s, x) => s + x, 0) / a.length).toFixed(1) : '—';
};

const pctAdequat = (rows) => {
  const r = rows.filter((x) => x.niveau);
  return r.length ? Math.round((r.filter((x) => ['T4', 'T5', 'T6'].includes(x.niveau)).length / r.length) * 100) + ' %' : '—';
};

export default function Admin() {
  const [rows, setRows] = useState([]);
  const [msg, setMsg] = useState('');
  const load = useCallback(async () => {
    try { setRows(await loadPatients()); setMsg(''); } catch (e) { setMsg(e.message); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const del = async (id) => {
    if (!window.confirm('Supprimer la fiche ' + id + ' ?')) return;
    try { await removePatient(id); load(); } catch (x) { setMsg(x.message); }
  };
  const cnt = (l) => rows.filter((r) => r.niveau === l).length;
  const mx = Math.max(1, ...LEVELS.map(cnt));
  const cols = ['id', 'created_at', 'age', 'taille', 'poids', 'ga', 'dose', 'niveau', 'hypo'];

  return (
    <Shell chip="Espace administrateur" admin>
      <div className="gap" />
      <div className="card wide">
        <span className="sec">Administrateur</span><h1>Tableau de <em>bord</em></h1>
        <div className="stats">
          <div className="stat"><b>{rows.length}</b><span>Patientes</span></div>
          <div className="stat"><b>{avg(rows, 'dose')}</b><span>Dose moyenne (mg)</span></div>
          <div className="stat"><b>{pctAdequat(rows)}</b><span>Bloc dans la cible (T4 à T6)</span></div>
          <div className="stat"><b>{rows.filter((r) => r.hypo === 'Oui').length}</b><span>Hypotensions (mère)</span></div>
          <div className="stat"><b>{avg(rows, 'apgar5')}</b><span>Apgar moyen à 5 min</span></div>
          <div className="stat"><b>{rows.filter((r) => r.neonat_admission === 'Oui').length}</b><span>Admissions en néonatologie</span></div>
        </div>
        <div className="actions"><button className="btn" disabled={!rows.length} onClick={() => downloadCsv(rows)}>Télécharger le CSV</button>
          <button className="btn g" onClick={load}>Actualiser</button></div>
        <div className="err">{msg}</div>

        <h2>Niveaux de bloc obtenus</h2>
        <div className="bars">{LEVELS.map((l) => (
          <div className="bar" key={l}><em>{l.split(' ')[0]}</em><u><i style={{ width: (cnt(l) / mx) * 100 + '%' }} /></u><em>{cnt(l)}</em></div>))}</div>

        <h2>Dernières fiches</h2>
        {rows.length ? (
          <div className="tw"><table><thead><tr>{cols.map((c) => <th key={c}>{c}</th>)}<th></th></tr></thead>
            <tbody>{rows.slice(0, 10).map((r) => <tr key={r.id}>{cols.map((c) => <td key={c}>{c === 'created_at' ? r[c].slice(0, 10) : r[c]}</td>)}
              <td><button className="lnk" onClick={() => del(r.id)}>Supprimer</button></td></tr>)}</tbody></table></div>
        ) : <p className="sub">Aucune fiche pour le moment.</p>}
        <p className="note">Le CSV contient toutes les colonnes, séparateur « ; », ouvrable directement dans Excel ou pandas.</p>
      </div>
    </Shell>
  );
}
