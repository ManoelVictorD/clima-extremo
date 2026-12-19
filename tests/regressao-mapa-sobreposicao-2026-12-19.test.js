// Regressão 2026-12-19: no mobile, a grade geográfica de 9 colunas era
// forçada para 5 e as colunas implícitas espremiam os blocos, com
// sobreposição geométrica entre botões de município vizinhos.
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
const app = readFileSync(new URL('../src/app.mjs', import.meta.url), 'utf8');

test('mapa estreito empilha em fluxo, sem posição geográfica forçada', () => {
  assert.match(css, /@media\(max-width:640px\)\{\.mapa\{grid-template-columns:repeat\(3,minmax\(0,1fr\)\)!important\}\}/);
  assert.match(app, /matchMedia\("\(max-width: 900px\)"\)/);
  assert.match(app, /if\(!estreito\)\{bloco\.style\.gridColumn/);
});
