// ESP-14 (ISTQB 4.2.3, 2026-12-25): tabela de decisão de orientacaoHora.
// Condições: calor extremo, calor alto, granizo, tempestade forte,
// tempestade moderada e nenhum extremo. Cobertura: 8/8 colunas viáveis.
// Também prova ESP-11: trava de Host do serve local.
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { request } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { orientacaoHora } from "../src/analytics.mjs";
import { caminhoConfinado, criarServidor, hostPermitido, originPermitida } from "../scripts/serve.mjs";

const hora = (temperaturaC, umidadePct, chuvaMmH, ventoKmh, granizo = false) =>
  ({ temperaturaC, umidadePct, chuvaMmH, ventoKmh, granizo });

test("coluna 1: calor extremo isolado", () => {
  const dicas = orientacaoHora(hora(41, 80, 0, 10));
  assert.equal(dicas.length, 1);
  assert.match(dicas[0], /Calor extremo/);
});

test("coluna 2: calor alto isolado", () => {
  const dicas = orientacaoHora(hora(33, 50, 0, 10));
  assert.equal(dicas.length, 1);
  assert.match(dicas[0], /Calor alto/);
});

test("coluna 3: granizo isolado", () => {
  const dicas = orientacaoHora(hora(25, 50, 0, 10, true));
  assert.ok(dicas.some((d) => /Granizo/.test(d)));
});

test("coluna 4: tempestade forte isolada", () => {
  const dicas = orientacaoHora(hora(25, 50, 30, 60));
  assert.equal(dicas.length, 1);
  assert.match(dicas[0], /Tempestade forte/);
});

test("coluna 5: pancada moderada isolada", () => {
  const dicas = orientacaoHora(hora(25, 50, 20, 40));
  assert.equal(dicas.length, 1);
  assert.match(dicas[0], /Pancada forte/);
});

test("coluna 6: calor extremo com granizo e tempestade forte juntos", () => {
  const dicas = orientacaoHora(hora(41, 80, 30, 60, true));
  assert.equal(dicas.length, 3);
});

test("coluna 7: calor alto com pancada moderada", () => {
  const dicas = orientacaoHora(hora(33, 50, 20, 40));
  assert.equal(dicas.length, 2);
});

test("coluna 8: hora sem extremo acompanha o aviso oficial", () => {
  const dicas = orientacaoHora(hora(25, 50, 0, 10));
  assert.equal(dicas.length, 1);
  assert.match(dicas[0], /Sem extremo/);
});

test("ESP-11: Host e Origin externos recusados no serve local", async () => {
  assert.equal(hostPermitido("127.0.0.1:4173", 4173), true);
  assert.equal(hostPermitido("evil.example:4173", 4173), false);
  assert.equal(hostPermitido("127.0.0.1:9999", 4173), false);
  assert.equal(originPermitida(undefined, 4173), true);
  assert.equal(originPermitida("https://evil.example", 4173), false);
  assert.equal(caminhoConfinado("/tmp/clima-extremo", "/../clima-extremo-x/segredo.txt"), null);

  const raiz = mkdtempSync(join(tmpdir(), "clima-serve-"));
  writeFileSync(join(raiz, "index.html"), "ok");
  const servidor = criarServidor(raiz, 0);
  await new Promise((r) => servidor.listen(0, "127.0.0.1", r));
  const porta = servidor.address().port;
  try {
    const pedir = (headers) => new Promise((resolve, reject) => {
      const req = request({ host: "127.0.0.1", port: porta, path: "/", headers }, (res) => {
        res.resume();
        res.on("end", () => resolve(res.statusCode));
      });
      req.on("error", reject);
      req.end();
    });
    assert.equal(await pedir({ host: "evil.example" }), 403);
    assert.equal(await pedir({ host: `127.0.0.1:${porta}`, origin: "https://evil.example" }), 403);
  } finally {
    servidor.close();
  }
  const servidor2 = criarServidor(raiz, porta);
  await new Promise((r) => servidor2.listen(porta, "127.0.0.1", r));
  try {
    const resp = await fetch(`http://127.0.0.1:${porta}/`);
    assert.equal(resp.status, 200);
    assert.equal(await resp.text(), "ok");
  } finally {
    servidor2.close();
  }
});
