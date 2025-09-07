import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import './styles/global.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
      <App />
  </React.StrictMode>
);


// Si tu veux commencer à mesurer la performance de ton application,
// passe une fonction pour enregistrer les résultats (par exemple : reportWebVitals(console.log))
// ou envoie-les vers un endpoint d'analyse. En savoir plus : https://bit.ly/CRA-vitals
reportWebVitals();
