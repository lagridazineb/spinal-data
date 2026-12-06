import { useEffect, useMemo, useState, createContext, useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { supabase, configured } from './supabase.js';
import { signOut } from './api.js';
import Home from './pages/Home.jsx';
import Intake from './pages/Intake.jsx';
import Admin from './pages/Admin.jsx';
import Login from './pages/Login.jsx';

const Auth = createContext(null);
export const useAuth = () => useContext(Auth);

export function Bubbles() {
  const b = useMemo(() => Array.from({ length: 12 }, () => ({
    l: Math.random() * 100, s: 8 + Math.random() * 22, d: 9 + Math.random() * 12, y: -Math.random() * 14 })), []);
  return b.map((x, i) => <span key={i} className="bub" style={{ left: x.l + '%', width: x.s, height: x.s, animationDuration: x.d + 's', animationDelay: x.y + 's' }} />);
}

export function Shell({ chip, admin, children }) {
  return (
    <>
      <div className="bgp" />
      <div className="app">
        <Bubbles />
        <div className="top">
          <div className="brand"><i>♥</i>SpinalData</div>
          <div className="topr">
            <span className="chip">{chip}</span>
            {admin && <button className="chip out" onClick={signOut}>Déconnexion</button>}
          </div>
        </div>
        {!configured && (
          <div className="card center" style={{ marginTop: 14 }}>
            <h2>Configuration manquante</h2>
            <p className="sub">Créez le fichier <b>.env</b> avec VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY (voir le README), puis relancez.</p>
          </div>
        )}
        {children}
      </div>
    </>
  );
}

export default function App() {
  const [user, setUser] = useState(undefined); // undefined = chargement
  useEffect(() => {
    if (!configured) { setUser(null); return; }
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  const adminPage = user === undefined ? <div className="bgp" /> : user ? <Admin /> : <Login />;
  return (
    <Auth.Provider value={{ user }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/saisie" element={<Intake />} />
        <Route path="/admin" element={adminPage} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Auth.Provider>
  );
}
