import{test}from"node:test";import assert from"node:assert/strict";
import{filtrar,gerarCsv,scoreCalor,scoreTempestade,scoreCombinado}from"../src/analytics.mjs";
import{parseCsvClima}from"../src/pipeline.mjs";
import{gerarSerieExemplo}from"../src/data.mjs";
function rng(s){let h=s>>>0;return()=>{h=Math.imul(h^(h>>>16),2246822507);h^=h>>>13;return(h>>>0)/4294967295;};}
const HOSTIS=["<script>alert(1)</script>","{{7*7}}","${7*7}","=cmd|calc","+2+2","@SUM(1+1)","-2+2","'; DROP TABLE clima; --","../../etc/passwd","\0\0","🌡️".repeat(50),"a".repeat(500),"MG","42","-1","1e400","NaN","Infinity","null",'"aspas"',"a;b;c","  ","\t=formula","００７","999999999999999999999"];
test("fuzz CSV: 2000 linhas hostis nunca quebram nem vazam inválida",()=>{
  const r=rng(42);const linhas=["municipio;regiao;hora_global;temperatura_c;umidade_pct;chuva_mm_h;vento_kmh;granizo"];
  for(let i=0;i<2000;i++){const c=()=>HOSTIS[Math.floor(r()*HOSTIS.length)].replaceAll("\n"," ");linhas.push([c(),c(),c(),c(),c(),c(),c(),c()].join(";"));}
  const{linhas:aceitas,rejeitadas,erro}=parseCsvClima(linhas.join("\n"));
  assert.equal(erro,null);assert.equal(aceitas.length+rejeitadas.length,2000);
  for(const l of aceitas){assert.ok(l.horaGlobal>=0&&l.horaGlobal<=71);assert.ok(l.temperaturaC>=-10&&l.temperaturaC<=55);assert.ok(!/[<>]/.test(l.municipio));}
});
test("fuzz scores: sempre 0–100 ou null",()=>{
  const r=rng(7);
  for(let i=0;i<2000;i++){const a=(r()-0.3)*120,b=r()*400,c=r()>0.5?1:0;
    for(const s of[scoreCalor(a,b),scoreTempestade(b,a*3,c),scoreCombinado(a,b/4)])assert.ok(s===null||(s>=0&&s<=100));}
});
test("fuzz busca hostil não quebra filtro",()=>{
  const serie=gerarSerieExemplo();
  for(const h of HOSTIS)assert.ok(Array.isArray(filtrar(serie,{busca:h})));
});
test("fuzz export CSV neutraliza fórmula",()=>{
  const csv=gerarCsv(HOSTIS.map(h=>({municipio:h,regiao:h,rotuloHora:h,temperaturaC:30,umidadePct:50,chuvaMmH:0,ventoKmh:10,granizo:0,origem:h})));
  for(const linha of csv.split("\n").slice(1))assert.ok(!/^"?(=|\+|@)/.test(linha),linha);
});
