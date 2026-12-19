// Regressao 2026-12-19: o CI reprovou no performance budget com folga de
// -4 bytes porque a medicao registrada era de 2026-12-16 e docs/ cresceu
// com a auditoria especializada. A medicao foi refeita no HEAD e este
// teste trava a coerencia do ratchet: budget igual a medido vezes o
// fator, e total atual dentro do budget.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const config = JSON.parse(
  readFileSync(new URL('../scripts/performance-budget.json', import.meta.url), 'utf8'),
);

test('performance budget coerente com a medicao registrada', () => {
  assert.equal(config.budgetBytes, Math.ceil(config.measuredBytes * config.factor));
  const soma = Object.values(config.perDirectoryBytes).reduce((a, b) => a + b, 0);
  assert.equal(soma, config.measuredBytes);
});

test('performance budget aprova a arvore atual', () => {
  const saida = execFileSync('node', ['scripts/performance-budget.mjs'], {
    cwd: new URL('..', import.meta.url),
    encoding: 'utf8',
  });
  assert.match(saida, /folga \d+ bytes/);
});
