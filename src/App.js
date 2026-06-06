import { useState, useEffect, useRef } from 'react';
import './App.css';
import Accueil from './Accueil';

const CATEGORIES = [
  { id: 'matin', label: 'Matin', couleur: '#f59e0b' },
  { id: 'reunion', label: 'Réunion', couleur: '#3b82f6' },
  { id: 'medicament', label: 'Médicament', couleur: '#10b981' },
  { id: 'perso', label: 'Perso', couleur: '#8b5cf6' },
];

function App() {

  const [page, setPage] = useState('accueil');
  const [maintenant, setMaintenant] = useState(new Date());
  const [alarmes, setAlarmes] = useState([
    { id: 1, heure: '07', minute: '00', label: 'Réveil', active: true, jours: [false, true, true, true, true, true, false] },
    { id: 2, heure: '12', minute: '30', label: 'Déjeuner', active: false, jours: [true, true, true, true, true, true, true] },
  ]);
  const [form, setForm] = useState({ heure: '08', minute: '00', label: '', jours: [false, true, true, true, true, true, false] });
  const [sonnerie, setSonnerie] = useState(null);
  const derniereMinute = useRef('');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setMaintenant(now);
      const cleMinute = pad(now.getHours()) + ':' + pad(now.getMinutes());
      if (cleMinute === derniereMinute.current) return;
      derniereMinute.current = cleMinute;
      alarmes.forEach(alarme => {
        if (!alarme.active) return;
        if (alarme.heure + ':' + alarme.minute === cleMinute) {
          setSonnerie(alarme.id);
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [alarmes]);

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function toggleAlarme(id) {
    setAlarmes(alarmes.map(a =>
      a.id === id ? { ...a, active: !a.active } : a
    ));
  }

  function supprimerAlarme(id) {
    setAlarmes(alarmes.filter(a => a.id !== id));
    if (sonnerie === id) setSonnerie(null);
  }

  function toggleJour(index) {
    const nouveauxJours = [...form.jours];
    nouveauxJours[index] = !nouveauxJours[index];
    setForm({ ...form, jours: nouveauxJours });
  }

  function ajouterAlarme() {
    if (!form.heure || !form.minute) return;
    const nouvelle = {
      id: Date.now(),
      heure: pad(form.heure),
      minute: pad(form.minute),
      label: form.label || 'Alarme',
      active: true,
      jours: form.jours,
    };
    setAlarmes([...alarmes, nouvelle]);
    setForm({ heure: '08', minute: '00', label: '', jours: [false, true, true, true, true, true, false] });
  }

  if (page === 'accueil') {
    return <Accueil onDemarrer={() => setPage('app')} />;
  }

  return (
    <div className="app">

      <div className="horloge">
        {pad(maintenant.getHours())}:{pad(maintenant.getMinutes())}
        <span className="secondes">:{pad(maintenant.getSeconds())}</span>
      </div>

      {sonnerie && (
        <div className="banniere-sonnerie">
          🔔 Alarme en cours !
          <button className="btn-arreter" onClick={() => setSonnerie(null)}>
            Arrêter
          </button>
        </div>
      )}

      <div className="formulaire">
        <p className="titre-section">Nouvelle alarme</p>
        <div className="form-ligne">
          <input
            type="number" min="0" max="23"
            value={form.heure}
            onChange={e => setForm({ ...form, heure: e.target.value })}
            className="input-heure"
          />
          <span>:</span>
          <input
            type="number" min="0" max="59"
            value={form.minute}
            onChange={e => setForm({ ...form, minute: e.target.value })}
            className="input-heure"
          />
          <input
            type="text"
            value={form.label}
            onChange={e => setForm({ ...form, label: e.target.value })}
            placeholder="Étiquette..."
            className="input-label"
          />
        </div>
        <div className="jours-semaine">
          {['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'].map((jour, index) => (
            <button
              key={jour}
              className={'btn-jour' + (form.jours[index] ? ' actif' : '')}
              onClick={() => toggleJour(index)}
            >
              {jour}
            </button>
          ))}
        </div>
        <button className="btn-ajouter" onClick={ajouterAlarme}>
          + Ajouter
        </button>
      </div>

      <p className="titre-section">Mes alarmes ({alarmes.length})</p>

      <div className="liste-alarmes">
        {alarmes.map(alarme => (
          <div
            key={alarme.id}
            className={'carte-alarme ' + (alarme.active ? 'active' : 'inactive') + (sonnerie === alarme.id ? ' sonne' : '')}
          >
            <div className="alarme-heure">{alarme.heure}:{alarme.minute}</div>
            <div className="alarme-info">
              <div className="alarme-label">{alarme.label}</div>
              <div className="alarme-jours">
                {['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'].map((jour, index) => (
                  <span
                    key={jour}
                    className={'tag-jour' + (alarme.jours[index] ? ' actif' : '')}
                  >
                    {jour}
                  </span>
                ))}
              </div>
            </div>
            <button className="toggle" onClick={() => toggleAlarme(alarme.id)}>
              {alarme.active ? 'ON' : 'OFF'}
            </button>
            <button className="btn-supprimer" onClick={() => supprimerAlarme(alarme.id)}>
              ✕
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;