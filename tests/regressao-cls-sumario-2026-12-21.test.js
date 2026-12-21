// Regressão 2026-12-21 (AUD-04): CLS 0,423 em 768 porque o aviso de
// origem nascia vazio, o skeleton saía do fluxo e os blocos do JS
// nasciam sem reserva, deslocando sumário e seções.
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('aviso de origem pré-renderizado no HTML, igual ao texto do JS', () => {
  assert.ok(html.includes('id="aviso-origem" role="note">Série por município de EXEMPLO'));
});

test('skeleton em overlay fixo: remover não desloca o fluxo', () => {
  assert.match(css, /\.estado-carregando\{position:fixed;/);
});

test('blocos que nascem pelo JS têm altura reservada', () => {
  for (const sel of ['#contexto-kpis', '#mapa-grade', '#grafico-dual',
    '#resumo-municipio', '#tabela-ranking', '#checklist', '#fontes-lista']) {
    assert.ok(css.includes(`${sel}{min-height:`), sel);
  }
});
