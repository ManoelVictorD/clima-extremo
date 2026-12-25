// data.mjs — Clima Extremo (MG): avisos reais + série de exemplo.
// 1. CONTEXTO_REAL: INMET/Defesa Civil MG, 12/12/2026 — 16–40°C,
// alerta vermelho de calor no Norte até 14/12, BH 32–34°C + pancada,
// >60 mm no fim de semana, tempestade 20–30 mm/h, 40–60 km/h, granizo
// a partir de 13/12. Fonte+período+URL em cada cartão.
// 2. SERIE_EXEMPLO: horária por município, sintética determinística,
// rotulada — não é medição nem previsão oficial. Pipeline pronto
// para CSV real agregado INMET/Defesa Civil (docs/pipeline.md).
export const FONTE_INMET={nome:"INMET, Instituto Nacional de Meteorologia (avisos)",publicadoEm:"12/12/2026",verificadoEm:"12/12/2026",url:"https://portal.inmet.gov.br/"};
export const FONTE_DEFESA_CIVIL={nome:"Defesa Civil de Minas Gerais (avisos)",publicadoEm:"12/12/2026",verificadoEm:"12/12/2026",url:"https://www.defesacivil.mg.gov.br/"};
export const CONTEXTO_REAL=[
{id:"amplitude-mg",rotulo:"Amplitude térmica em MG no mesmo dia",valor:40,exibicao:"16°C a 40°C",periodo:"12/12/2026",fonte:FONTE_INMET},
{id:"alerta-vermelho",rotulo:"Alerta vermelho de onda de calor no Norte de Minas",valor:14,exibicao:"até seg. 14/12",periodo:"vigente em 12/12/2026 até 14/12/2026",fonte:FONTE_INMET},
{id:"bh",rotulo:"Belo Horizonte: calor de dia, pancada forte à tarde",valor:34,exibicao:"32 a 34°C + pancada",periodo:"fim de semana 12 a 14/12/2026",fonte:FONTE_INMET},
{id:"acumulado",rotulo:"Acumulados previstos em várias regiões (sáb a dom)",valor:60,exibicao:"acima de 60 mm",periodo:"13 a 14/12/2026",fonte:FONTE_DEFESA_CIVIL},
{id:"tempestade",rotulo:"Aviso de tempestade: chuva, vento e granizo",valor:30,exibicao:"20 a 30 mm/h · 40 a 60 km/h · granizo",periodo:"a partir de 13/12/2026",fonte:FONTE_DEFESA_CIVIL}];
// Nome/região reais; valores sintéticos. x/y grade aproximada de MG.
export const MUNICIPIOS_EXEMPLO=[
{municipio:"Januária",regiao:"Norte de Minas",perfil:"norte-quente",x:3,y:0},
{municipio:"Montes Claros",regiao:"Norte de Minas",perfil:"norte-quente",x:4,y:1},
{municipio:"Unaí",regiao:"Noroeste",perfil:"norte-quente",x:1,y:2},
{municipio:"Teófilo Otoni",regiao:"Vale do Mucuri",perfil:"leste-chuvoso",x:8,y:2},
{municipio:"Patos de Minas",regiao:"Alto Paranaíba",perfil:"central",x:2,y:3},
{municipio:"Governador Valadares",regiao:"Vale do Rio Doce",perfil:"leste-chuvoso",x:8,y:3},
{municipio:"Uberlândia",regiao:"Triângulo Mineiro",perfil:"oeste",x:0,y:4},
{municipio:"Contagem",regiao:"Metropolitana de BH",perfil:"metro",x:4,y:4},
{municipio:"Belo Horizonte",regiao:"Metropolitana de BH",perfil:"metro",x:5,y:4},
{municipio:"Ipatinga",regiao:"Vale do Aço",perfil:"leste-chuvoso",x:7,y:4},
{municipio:"Uberaba",regiao:"Triângulo Mineiro",perfil:"oeste",x:1,y:5},
{municipio:"Divinópolis",regiao:"Centro-Oeste",perfil:"central",x:3,y:5},
{municipio:"Ouro Preto",regiao:"Central",perfil:"serra",x:6,y:5},
{municipio:"Juiz de Fora",regiao:"Zona da Mata",perfil:"sul-chuvoso",x:7,y:6},
{municipio:"Varginha",regiao:"Sul de Minas",perfil:"sul-chuvoso",x:3,y:7},
{municipio:"Poços de Caldas",regiao:"Sul de Minas",perfil:"serra",x:2,y:8}];
const PERFIS={"norte-quente":{maxima:39.5,minima:24,chuvaPico:2,ventoBase:14,umidade:32},oeste:{maxima:36,minima:22,chuvaPico:12,ventoBase:18,umidade:45},central:{maxima:34,minima:20,chuvaPico:22,ventoBase:22,umidade:58},metro:{maxima:33.5,minima:20,chuvaPico:28,ventoBase:26,umidade:62},"leste-chuvoso":{maxima:33,minima:21,chuvaPico:26,ventoBase:24,umidade:68},"sul-chuvoso":{maxima:29,minima:17,chuvaPico:24,ventoBase:20,umidade:74},serra:{maxima:27,minima:16,chuvaPico:16,ventoBase:16,umidade:70}};
function ruido(s){let h=s>>>0;h=Math.imul(h^(h>>>16),2246822507);h=Math.imul(h^(h>>>13),3266489909);h^=h>>>16;return(h>>>0)/4294967295;}
const r1=v=>Math.round(v*10)/10;
export function gerarSerieExemplo(){const linhas=[];MUNICIPIOS_EXEMPLO.forEach((m,idx)=>{const p=PERFIS[m.perfil];for(let hg=0;hg<72;hg++){const dia=Math.floor(hg/24),hora=hg%24,n=ruido(idx*1000+hg);const ajuste=[0,-1.5,-3][dia];const curva=Math.pow(0.5-0.5*Math.cos(((hora-5)/24)*2*Math.PI),1.15);let temp=p.minima+(p.maxima+ajuste-p.minima)*curva+(n-0.5)*1.2;const fator=[0.75,1,0.45][dia];const d=(hora-18)/2.1;const pulso=Math.exp(-d*d);const chuva=Math.max(0,p.chuvaPico*fator*pulso*(0.65+0.7*ruido(idx*77+hg*3)));if(chuva>4)temp-=Math.min(5,chuva/6);const vento=Math.max(2,p.ventoBase*(0.55+0.9*pulso*fator)+(n-0.5)*8);const granizo=chuva>=16&&vento>=33&&ruido(idx*31+hg)>0.45?1:0;const umidade=Math.min(96,Math.max(18,p.umidade+pulso*30-curva*18+(n-0.5)*6));linhas.push({municipio:m.municipio,regiao:m.regiao,dia,hora,horaGlobal:hg,rotuloHora:`${["sáb 13/12","dom 14/12","seg 15/12"][dia]} ${String(hora).padStart(2,"0")}h`,temperaturaC:r1(temp),umidadePct:Math.round(umidade),chuvaMmH:r1(chuva),ventoKmh:Math.round(vento),granizo,origem:"exemplo"});}});return linhas;}
export const ROTULO_EXEMPLO="Série por município de EXEMPLO (sintética, determinística), não é medição nem previsão oficial. Avisos reais: cartões INMET/Defesa Civil acima. Importe CSV agregado da fonte oficial para dado real nesta tela.";
export const ORIENTACOES=[
{id:"hidratacao",frente:"calor",titulo:"Água antes da sede",acao:"Beber água ao longo do dia; idosos, crianças e trabalho ao ar livre: pausas na sombra no pico 11h a 16h."},
{id:"esforco",frente:"calor",titulo:"Esforço fora do pico",acao:"Obra, entrega e esporte no início da manhã ou fim da tarde; tontura, náusea ou confusão pedem atendimento imediato."},
{id:"casa",frente:"calor",titulo:"Casa fresca",acao:"Cortinas do lado do sol fechadas, ventilar à noite; nunca criança ou animal em carro fechado, nem por minutos."},
{id:"alagamento",frente:"tempestade",titulo:"Nunca atravessar água na rua",acao:"30 cm de água corrente derrubam pessoa e arrastam carro. Desviar de alagamentos; não parar sob árvores."},
{id:"granizo",frente:"tempestade",titulo:"Granizo e vento forte",acao:"Veículo sob cobertura firme, longe de janelas; recolher objetos soltos antes da pancada."},
{id:"raios",frente:"tempestade",titulo:"Raios: 30 minutos",acao:"Ouviu trovão: abrigo fechado e esperar 30 min após o último trovão; longe de água, cercas e postes."},
{id:"fios",frente:"tempestade",titulo:"Fios e energia",acao:"Fio caído nunca é tocado: isolar e avisar concessionária/Defesa Civil; tirar aparelhos da tomada na tempestade."},
{id:"oficial",frente:"ambos",titulo:"Aviso oficial manda",acao:"Quem emite alerta é INMET/Defesa Civil. Emergência: 193 Bombeiros, 199 Defesa Civil."}];
