import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

// Pré-rendu au build : le contenu de l'accueil est présent dans le HTML servi
// (lisible par les moteurs et assistants IA qui n'exécutent pas JavaScript).
export function render() {
  return renderToString(<React.StrictMode><App /></React.StrictMode>);
}
