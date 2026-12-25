// pipeline.mjs — ingestão defensiva de CSV real agregado
// (INMET/Defesa Civil). Formato (separador ; ou ,):
// municipio;regiao;hora_global;temperatura_c;umidade_pct;chuva_mm_h;vento_kmh;granizo
// hora_global 0–71 (sáb 00h → seg 23h do fim de semana exibido) ou
// rotulo livre em coluna extra é ignorado. Linha inválida é rejeitada
// e contada com motivo — nunca vira zero silencioso.
export const MAX_CARACTERES=2_000_000;
export const MAX_LINHAS=50_000;
const CABECALHO=["municipio","regiao","hora_global","temperatura_c","umidade_pct","chuva_mm_h","vento_kmh","granizo"];
function numero(texto){
  const t=String(texto??"").trim().replace(",",".");
  if(!/^-?\d+(\.\d+)?$/.test(t))return null;
  const v=Number(t);return Number.isFinite(v)?v:null;
}
export function parseCsvClima(texto,origem="importado"){
  if(typeof texto!=="string")return{linhas:[],rejeitadas:[],erro:"conteúdo não é texto"};
  if(texto.length>MAX_CARACTERES)return{linhas:[],rejeitadas:[],erro:`arquivo acima do teto de ${MAX_CARACTERES} caracteres`};
  const brutas=texto.replace(/^\uFEFF/,"").split(/\r?\n/).filter(l=>l.trim().length>0);
  if(brutas.length===0)return{linhas:[],rejeitadas:[],erro:"arquivo vazio"};
  if(brutas.length-1>MAX_LINHAS)return{linhas:[],rejeitadas:[],erro:`acima do teto de ${MAX_LINHAS} linhas`};
  const separador=brutas[0].includes(";")?";":",";
  const cab=brutas[0].split(separador).map(c=>c.trim().toLowerCase());
  if(cab.join("|")!==CABECALHO.join("|"))
    return{linhas:[],rejeitadas:[],erro:`cabeçalho esperado: ${CABECALHO.join(separador)}`};
  const linhas=[],rejeitadas=[],vistos=new Set();
  brutas.slice(1).forEach((bruta,i)=>{
    const numeroLinha=i+2;
    const rejeita=motivo=>rejeitadas.push({numero:numeroLinha,motivo});
    const campos=bruta.split(separador).map(c=>c.trim().replace(/^"|"$/g,""));
    if(campos.length!==CABECALHO.length)return rejeita(`esperadas ${CABECALHO.length} colunas, vieram ${campos.length}`);
    const[municipio,regiao,hgT,tempT,umidT,chuvaT,ventoT,granizoT]=campos;
    if(!municipio||municipio.length>80)return rejeita("município vazio ou longo demais");
    if(!regiao||regiao.length>80)return rejeita("região vazia ou longa demais");
    if(/[<>]/.test(municipio)||/[<>]/.test(regiao))return rejeita("município/região com caracteres inválidos");
    const hg=numero(hgT),temp=numero(tempT),umid=numero(umidT),chuva=numero(chuvaT),vento=numero(ventoT);
    if(hg===null||!Number.isInteger(hg)||hg<0||hg>71)return rejeita("hora_global fora de 0 a 71");
    if(temp===null||temp<-10||temp>55)return rejeita("temperatura_c fora de -10 a 55");
    if(umid===null||umid<0||umid>100)return rejeita("umidade_pct fora de 0 a 100");
    if(chuva===null||chuva<0||chuva>300)return rejeita("chuva_mm_h fora de 0 a 300");
    if(vento===null||vento<0||vento>250)return rejeita("vento_kmh fora de 0 a 250");
    if(!["0","1","sim","nao","não"].includes(granizoT.toLowerCase()))return rejeita("granizo deve ser 0/1");
    const chave=`${municipio.toLowerCase()}|${hg}`;
    if(vistos.has(chave))return rejeita("duplicata município/hora_global");
    vistos.add(chave);
    const dia=Math.floor(hg/24),hora=hg%24;
    linhas.push({municipio,regiao,dia,hora,horaGlobal:hg,
      rotuloHora:`${["sáb 13/12","dom 14/12","seg 15/12"][dia]} ${String(hora).padStart(2,"0")}h`,
      temperaturaC:temp,umidadePct:umid,chuvaMmH:chuva,ventoKmh:vento,
      granizo:["1","sim"].includes(granizoT.toLowerCase())?1:0,origem});
  });
  return{linhas,rejeitadas,erro:null};
}
