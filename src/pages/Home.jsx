import { useNavigate } from 'react-router-dom';
import { Shell } from '../App.jsx';

export default function Home() {
  const nav = useNavigate();
  return (
    <Shell chip="Collecte de données">
      <div className="gap" />
      <div className="card center">
        <img className="hero" src="/womb.jpg" alt="Bébé dans le ventre de sa mère" />
        <h1>Prêt pour une <em>nouvelle fiche</em> ?</h1>
        <p className="sub">Une question à la fois, environ 6 minutes. Aucun nom, aucun numéro de dossier : tout reste anonyme.</p>
        <button className="btn" onClick={() => nav('/saisie')}>Commencer</button>
      </div>
    </Shell>
  );
}
