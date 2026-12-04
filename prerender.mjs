// Injecte le rendu serveur de l'accueil dans dist/index.html, puis nettoie.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);
const file = resolve('dist/index.html');
const html = readFileSync(file, 'utf8');
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error('Balise #root introuvable dans dist/index.html');
writeFileSync(file, html.replace(marker, `<div id="root">${render()}</div>`));
rmSync('dist-ssr', { recursive: true, force: true });
console.log('Pré-rendu de l’accueil injecté dans dist/index.html');
