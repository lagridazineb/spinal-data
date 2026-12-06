import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { savePatient, newId } from '../api.js';
import { Q } from '../questions.js';
import { Shell } from '../App.jsx';

const imc = (v) => (v.taille && v.poids ? +(v.poids / (v.taille / 100) ** 2).toFixed(1) : '—');

export default function Intake() {
  const nav = useNavigate();
  const [i, setI] = useState(0);
  const [v, setV] = useState({});
  const [er, setEr] = useState('');
  const [done, setDone] = useState(null);
  const [busy, setBusy] = useState(false);
  const ref = useRef();
  const Qv = Q.filter((x) => !x.when || x.when(v)); // questions visibles (les doses n’apparaissent que pour les médicaments choisis)
  const q = Qv[i];
  useEffect(() => { ref.current?.focus(); }, [i]);
  const set = (k, x) => setV((p) => ({ ...p, [k]: x }));
  const go = (n) => { setEr(''); setI(n); };

  const next = (val) => {
    const x = val !== undefined ? val : v[q.k];
    if (x === '' || x === undefined || (Array.isArray(x) && !x.length)) return q.opt ? go(i + 1) : setEr('Merci de répondre pour continuer.');
    if (q.n && (x < q.n[0] || x > q.n[1])) return setEr(`Valeur attendue entre ${q.n[0]} et ${q.n[1]}`);
    go(i + 1);
  };
  const toggle = (o) => {
    setEr('');
    setV((p) => {
      const cur = p[q.k] || [];
      let nx;
      if (o === 'Aucun') nx = cur.includes('Aucun') ? [] : ['Aucun'];
      else { const s = cur.filter((x) => x !== 'Aucun'); nx = s.includes(o) ? s.filter((x) => x !== o) : [...s, o]; }
      return { ...p, [q.k]: nx };
    });
  };
  const pick = (o) => { set(q.k, o); setTimeout(() => next(o), 260); };
  const send = async () => {
    setBusy(true); setEr('');
    try {
      const body = {};
      for (const x of Qv) { // seulement les questions visibles : pas de dose d’un médicament non choisi
        const val = v[x.k];
        if (val === '' || val === undefined || (Array.isArray(val) && !val.length)) continue;
        body[x.k] = Array.isArray(val) ? val.join('; ') : val;
      }
      const sel = v.vaso_type;
      if (Array.isArray(sel) && sel.length) {
        body.vaso = sel.includes('Aucun') ? 'Non' : 'Oui'; // colonne historique
        body.ephedrine_mg = sel.includes('Éphédrine') ? v.ephedrine_mg : 0;
        body.noradrenaline_ug = sel.includes('Noradrénaline') ? v.noradrenaline_ug : 0;
        body.atropine_mg = sel.includes('Atropine') ? v.atropine_mg : 0;
      }
      const id = newId();
      await savePatient({ id, ...body });
      setDone(id); setV({}); setI(0);
    } catch (x) { setEr(x.message); }
    setBusy(false);
  };

  let body;
  if (done) body = (
    <div className="card center ok">
      <svg width="96" height="96" viewBox="0 0 96 96" fill="none"><circle cx="48" cy="48" r="44" fill="#ffd3c4" /><path d="M30 49l13 13 24-27" stroke="#d4553c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <h1>Merci, fiche <em>enregistrée</em></h1>
      <p className="sub">Identifiant anonyme : <b>{done}</b></p>
      <button className="btn" onClick={() => { setDone(null); setI(0); }}>Nouvelle patiente</button>
    </div>);
  else if (i >= Qv.length) body = (
    <div className="card center">
      <span className="sec">Dernière étape</span><h1>Tout est <em>bon</em> ?</h1>
      <div className="rev">
        {Qv.filter((x) => v[x.k] !== undefined && v[x.k] !== '').slice(0, 8).map((x) =>
          <div key={x.k}>{x.q.replace(/ ?\?$/, '')}<b>{Array.isArray(v[x.k]) ? v[x.k].join(', ') : v[x.k]} {x.u || ''}</b></div>)}
        <div>IMC calculé<b>{imc(v)}</b></div>
      </div>
      <p className="note">Seuls les points principaux sont affichés ; toutes les réponses seront enregistrées.</p>
      <div className="err">{er}</div>
      <div className="nav"><button className="btn g" onClick={() => go(Qv.length - 1)}>Retour</button>
        <button className="btn" disabled={busy} onClick={send}>{busy ? 'Envoi…' : 'Enregistrer la fiche'}</button></div>
    </div>);
  else body = (
    <div className="card" key={i}>
      <div className="q">
        <span className="sec">{q.sec}</span>
        <h2>{q.q}</h2>
        {q.h && <p className="sub" style={{ margin: '0 0 4px' }}>{q.h}</p>}
        {q.multi ? (
          <div className="opts">{q.o.map((o) => <button key={o} className={'o ' + ((v[q.k] || []).includes(o) ? 'on' : '')} onClick={() => toggle(o)}>{o}</button>)}</div>
        ) : q.o ? (
          <div className="opts">{q.o.map((o) => <button key={o} className={'o ' + (v[q.k] === o ? 'on' : '')} onClick={() => pick(o)}>{o}</button>)}</div>
        ) : (
          <div className="big">
            <input ref={ref} type="number" inputMode="decimal" step={q.st || 1} value={v[q.k] ?? ''}
              placeholder={`${q.n[0]} – ${q.n[1]}`}
              onChange={(e) => { setEr(''); set(q.k, e.target.value === '' ? '' : +e.target.value); }}
              onKeyDown={(e) => e.key === 'Enter' && next()} />
            {q.u && <span>{q.u}</span>}
          </div>)}
        <div className="err">{er}</div>
        <div className="nav">
          <button className="btn g" onClick={() => (i === 0 ? nav('/') : go(i - 1))}>Retour</button>
          {(!q.o || q.multi) && <button className="btn" onClick={() => next()}>{q.opt && (v[q.k] === undefined || v[q.k] === '') ? 'Passer' : 'Suivant'}</button>}
        </div>
      </div>
    </div>);

  return (
    <Shell chip="Espace saisie">
      <div className="prog"><i style={{ width: Math.max(0, Math.min(100, ((i + 1) / (Qv.length + 1)) * 100)) + '%' }} /></div>
      {body}
    </Shell>
  );
}
