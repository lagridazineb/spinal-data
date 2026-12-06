import { useState } from 'react';
import { signIn } from '../api.js';
import { Shell } from '../App.jsx';

export default function Login() {
  const [f, setF] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    try { await signIn(f.email.trim(), f.password); } catch (x) { setErr(x.message); }
    setBusy(false);
  };
  return (
    <Shell chip="Espace administrateur">
      <div className="gap" />
      <form className="card center" onSubmit={submit}>
        <img className="hero" src="/womb.jpg" alt="Bébé dans le ventre de sa mère" />
        <h1>Espace <em>administrateur</em></h1>
        <p className="sub">Réservé à l’administrateur du projet.</p>
        <div className="fld"><label htmlFor="e">E-mail</label>
          <input id="e" type="email" autoComplete="username" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required /></div>
        <div className="fld"><label htmlFor="p">Mot de passe</label>
          <input id="p" type="password" autoComplete="current-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required /></div>
        <div className="err">{err}</div>
        <button className="btn" disabled={busy}>{busy ? 'Connexion…' : 'Se connecter'}</button>
      </form>
    </Shell>
  );
}
