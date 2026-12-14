// export-data.mjs — gera data/ a partir de src/data.mjs (fonte única).
import{writeFileSync,mkdirSync}from"node:fs";
import{join,dirname}from"node:path";
import{fileURLToPath}from"node:url";
import{gerarCsv,gerarJson,validarContexto}from"../src/analytics.mjs";
import{CONTEXTO_REAL,gerarSerieExemplo}from"../src/data.mjs";
const problemas=validarContexto(CONTEXTO_REAL);
if(problemas.length){console.error("Contexto real inválido:\n"+problemas.join("\n"));process.exit(1);}
const raiz=join(dirname(fileURLToPath(import.meta.url)),"..");
mkdirSync(join(raiz,"data"),{recursive:true});
const serie=gerarSerieExemplo();
writeFileSync(join(raiz,"data","serie-exemplo.csv"),gerarCsv(serie),"utf8");
writeFileSync(join(raiz,"data","serie-exemplo.json"),gerarJson(serie)+"\n","utf8");
writeFileSync(join(raiz,"data","contexto-real.json"),JSON.stringify(CONTEXTO_REAL,null,2)+"\n","utf8");
console.log("data/serie-exemplo.csv, data/serie-exemplo.json e data/contexto-real.json gerados.");
