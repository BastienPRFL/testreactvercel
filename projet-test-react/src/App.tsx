import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>Projet React</h1>
      <p>
        Ceci est une page d’accueil simple, créée pour tester un déploiement React.
      </p>
      <button
        className="cta"
        onClick={() => alert("Bouton cliqué")}
      >
        Bouton à cliquer
      </button>
    </div>
  );
}

export default App;
