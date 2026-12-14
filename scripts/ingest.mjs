// ingest.mjs — valida CSV real agregado INMET/Defesa Civil.
// Uso: node scripts/ingest.mjs caminho/clima.csv [saida.json]
import{readFileSync,writeFileSync}from"node:fs";
import{parseCsvClima}from"../src/pipeline.mjs";
const[entrada,saida="data/importado.json"]=process.argv.slice(2);
if(!entrada){console.error("Uso: node scripts/ingest.mjs caminho/clima.csv [saida.json]");process.exit(2);}
const{linhas,rejeitadas,erro}=parseCsvClima(readFileSync(entrada,"utf8"),"importado");
if(erro||linhas.length===0){console.error(`Ingestão recusada: ${erro??"nenhuma linha válida"}`);process.exit(1);}
writeFileSync(saida,JSON.stringify(linhas,null,2)+"\n","utf8");
console.log(`${linhas.length} linhas válidas gravadas em ${saida}; ${rejeitadas.length} rejeitadas.`);
for(const r of rejeitadas.slice(0,20))console.log(`  linha ${r.numero}: ${r.motivo}`);
