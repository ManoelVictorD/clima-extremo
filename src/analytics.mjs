// analytics.mjs — funções puras do Clima Extremo.
// Índice dual transparente (NÃO é classificação oficial INMET):
// calor 0–100 a partir da sensação térmica; tempestade 0–100 de
// chuva+vento+granizo; combinado = maior dos dois + bônus de
// simultaneidade (os dois extremos juntos são o ponto do painel).
export function formatarNumero(v){if(!Number.isFinite(v))return"—";return new Intl.NumberFormat("pt-BR",{maximumFractionDigits:0}).format(v);}
export function formatarDecimal(v,casas=1){if(!Number.isFinite(v))return"—";return new Intl.NumberFormat("pt-BR",{minimumFractionDigits:casas,maximumFractionDigits:casas}).format(v);}
export function normalizarTexto(t){return String(t??"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim();}
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
// Sensação térmica (índice de calor, fórmula de Rothfusz em °F,
// convertida). Abaixo de 27°C ou umidade baixa, devolve a própria
// temperatura. Indicativo — não substitui medição ocupacional.
export function sensacaoTermica(tempC,umidadePct){
  if(!Number.isFinite(tempC)||!Number.isFinite(umidadePct))return null;
  if(tempC<27||umidadePct<40)return Math.round(tempC*10)/10;
  const T=tempC*9/5+32,R=clamp(umidadePct,0,100);
  let hi=-42.379+2.04901523*T+10.14333127*R-0.22475541*T*R-0.00683783*T*T-0.05481717*R*R+0.00122874*T*T*R+0.00085282*T*R*R-0.00000199*T*T*R*R;
  if(R<13&&T>=80&&T<=112)hi-=((13-R)/4)*Math.sqrt((17-Math.abs(T-95))/17);
  if(R>85&&T>=80&&T<=87)hi+=((R-85)/10)*((87-T)/5);
  return Math.round(((hi-32)*5/9)*10)/10;
}
export function scoreCalor(tempC,umidadePct){
  const s=sensacaoTermica(tempC,umidadePct);if(s===null)return null;
  // 27°C sensação = 0; 41°C+ = 100 (faixa do alerta vermelho).
  return Math.round(clamp(((s-27)/(41-27))*100,0,100));
}
export function scoreTempestade(chuvaMmH,ventoKmh,granizo){
  if(![chuvaMmH,ventoKmh].every(Number.isFinite))return null;
  const chuva=clamp(chuvaMmH/30,0,1)*55;       // 30 mm/h = teto do aviso
  const vento=clamp((ventoKmh-20)/40,0,1)*30; // 60 km/h = teto do aviso
  const gelo=granizo?15:0;
  return Math.round(clamp(chuva+vento+gelo,0,100));
}
export function scoreCombinado(calor,tempestade){
  if(!Number.isFinite(calor)||!Number.isFinite(tempestade))return null;
  const maior=Math.max(calor,tempestade),menor=Math.min(calor,tempestade);
  // Bônus de simultaneidade: até +15 quando o outro extremo também
  // está alto — calor de dia + tempestade à tarde no mesmo lugar.
  return Math.round(clamp(maior+menor*0.15,0,100));
}
export function nivel(score){
  if(!Number.isFinite(score))return{rotulo:"sem dado",classe:"sem-dado"};
  if(score<25)return{rotulo:"baixo",classe:"baixo"};
  if(score<50)return{rotulo:"atenção",classe:"atencao"};
  if(score<75)return{rotulo:"alto",classe:"alto"};
  return{rotulo:"extremo",classe:"extremo"};
}
export function enriquecer(l){
  if(!l||typeof l!=="object")return null;
  const calor=scoreCalor(l.temperaturaC,l.umidadePct);
  const tempestade=scoreTempestade(l.chuvaMmH,l.ventoKmh,l.granizo);
  return{...l,sensacaoC:sensacaoTermica(l.temperaturaC,l.umidadePct),scoreCalor:calor,scoreTempestade:tempestade,scoreCombinado:scoreCombinado(calor,tempestade)};
}
export function filtrar(linhas,{regiao="todas",municipio="todos",busca=""}={}){
  const termo=normalizarTexto(busca);
  return(Array.isArray(linhas)?linhas:[]).filter(l=>{
    if(!l||typeof l!=="object")return false;
    if(regiao!=="todas"&&l.regiao!==regiao)return false;
    if(municipio!=="todos"&&l.municipio!==municipio)return false;
    if(termo&&!normalizarTexto(l.municipio).includes(termo)&&!normalizarTexto(l.regiao).includes(termo))return false;
    return true;});
}
export function naHora(linhas,horaGlobal){
  return(Array.isArray(linhas)?linhas:[]).filter(l=>l&&l.horaGlobal===horaGlobal).map(enriquecer).filter(Boolean);
}
// Resumo do fim de semana por município: máxima, acumulado, pico de
// chuva/vento, horas de granizo e piores scores.
export function resumoMunicipio(linhas,municipio){
  const lista=(Array.isArray(linhas)?linhas:[]).filter(l=>l&&l.municipio===municipio).map(enriquecer).filter(Boolean);
  if(!lista.length)return null;
  const max=campo=>Math.max(...lista.map(l=>l[campo]??-Infinity));
  return{municipio,regiao:lista[0].regiao,horas:lista.length,
    tempMaxima:max("temperaturaC"),tempMinima:Math.min(...lista.map(l=>l.temperaturaC)),
    sensacaoMaxima:max("sensacaoC"),chuvaAcumuladaMm:Math.round(lista.reduce((s,l)=>s+(l.chuvaMmH||0),0)*10)/10,
    chuvaPicoMmH:max("chuvaMmH"),ventoMaximoKmh:max("ventoKmh"),
    horasGranizo:lista.filter(l=>l.granizo).length,
    piorCalor:max("scoreCalor"),piorTempestade:max("scoreTempestade"),piorCombinado:max("scoreCombinado")};
}
export function rankingDual(linhas){
  const nomes=[...new Set((Array.isArray(linhas)?linhas:[]).map(l=>l?.municipio).filter(Boolean))];
  return nomes.map(n=>resumoMunicipio(linhas,n)).filter(Boolean)
    .sort((a,b)=>(b.piorCombinado-a.piorCombinado)||(b.tempMaxima-a.tempMaxima));
}
export function agregadosHora(linhasHora){
  const lista=Array.isArray(linhasHora)?linhasHora:[];
  if(!lista.length)return{municipios:0,tempMaxima:null,chuvaMaxima:null,extremos:0,granizo:0};
  return{municipios:lista.length,
    tempMaxima:Math.max(...lista.map(l=>l.temperaturaC)),
    chuvaMaxima:Math.max(...lista.map(l=>l.chuvaMmH)),
    extremos:lista.filter(l=>(l.scoreCombinado??0)>=75).length,
    granizo:lista.filter(l=>l.granizo).length};
}
// Orientação por município a partir dos números da hora (regras
// escritas, sem inventar aviso oficial).
export function orientacaoHora(l){
  const e=enriquecer(l);if(!e)return[];
  const dicas=[];
  if(e.scoreCalor>=75)dicas.push("Calor extremo: sombra, água e pausa do esforço agora; vigiar idosos e crianças.");
  else if(e.scoreCalor>=50)dicas.push("Calor alto: hidratação reforçada e esforço fora do pico.");
  if(e.granizo)dicas.push("Granizo: veículo sob cobertura firme e longe de janelas.");
  if(e.scoreTempestade>=75)dicas.push("Tempestade forte: não atravessar alagamento, longe de árvores e fios.");
  else if(e.scoreTempestade>=50)dicas.push("Pancada forte: recolher objetos soltos e evitar pontos de alagamento.");
  if(!dicas.length)dicas.push("Sem extremo nesta hora no recorte — seguir acompanhando o aviso oficial vigente.");
  return dicas;
}
export function celulaCsv(valor){let t=String(valor??"");if(/^[=+\-@\t\r]/.test(t))t=`'${t}`;return`"${t.replaceAll('"','""')}"`;}
export function gerarCsv(linhas){
  const cab="municipio;regiao;rotulo_hora;temperatura_c;sensacao_c;umidade_pct;chuva_mm_h;vento_kmh;granizo;score_calor;score_tempestade;score_combinado;origem";
  const corpo=(Array.isArray(linhas)?linhas:[]).map(l=>{const e=enriquecer(l)??{};
    return[celulaCsv(l?.municipio),celulaCsv(l?.regiao),celulaCsv(l?.rotuloHora),
      l?.temperaturaC??"",e.sensacaoC??"",l?.umidadePct??"",l?.chuvaMmH??"",l?.ventoKmh??"",
      l?.granizo?1:0,e.scoreCalor??"",e.scoreTempestade??"",e.scoreCombinado??"",
      celulaCsv(l?.origem??"")].join(";");});
  return[cab,...corpo].join("\n")+"\n";
}
export function gerarJson(linhas){return JSON.stringify((Array.isArray(linhas)?linhas:[]).map(enriquecer),null,2);}
export function validarContexto(contexto){
  const problemas=[],ids=new Set();
  for(const item of Array.isArray(contexto)?contexto:[]){
    if(!item?.id||ids.has(item.id))problemas.push(`id ausente/duplicado: ${item?.id}`);
    ids.add(item?.id);
    if(!Number.isFinite(item?.valor))problemas.push(`${item?.id}: valor não finito`);
    if(!item?.periodo)problemas.push(`${item?.id}: sem período`);
    if(!item?.fonte?.url?.startsWith("https://"))problemas.push(`${item?.id}: fonte sem URL https`);
    if(!item?.fonte?.verificadoEm)problemas.push(`${item?.id}: fonte sem data de verificação`);
  }
  return problemas;
}
