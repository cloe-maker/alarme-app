import './Accueil.css';

function Accueil({ onDemarrer }) {
  return (
    <div className="accueil">

      <div className="accueil-contenu">

        <div className="accueil-badge">v1.0</div>

        <div className="accueil-logo">🔔</div>

        <h1 className="accueil-titre">AlarmePlatforme</h1>

        <p className="accueil-soustitre">
          Bienvenue sur votre plateforme de gestion d'alarmes
        </p>

        <p className="accueil-description">
          Créez, organisez et gérez toutes vos alarmes en un seul endroit.
          Simple, rapide et efficace.
        </p>

        <button className="accueil-btn" onClick={onDemarrer}>
          Commencer maintenant →
        </button>

        <p className="accueil-note">Gratuit · Rapide · Sans inscription</p>

      </div>

    </div>
  );
}

export default Accueil;