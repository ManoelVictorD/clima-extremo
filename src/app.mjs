// app.mjs — interface do Clima Extremo MG.
// Só textContent/createElement (zero innerHTML com dado), zero rede
// (CSP connect-src 'none'): CSV é leitura local, export é Blob local.
import{CONTEXTO_REAL,MUNICIPIOS_EXEMPLO,ORIENTACOES,ROTULO_EXEMPLO,gerarSerieExemplo}from"./data.mjs";
import{agregadosHora,enriquecer,filtrar,formatarDecimal,gerarCsv,gerarJson,naHora,nivel,orientacaoHora,rankingDual,resumoMunicipio}from"./analytics.mjs";
import{parseCsvClima}from"./pipeline.mjs";

// Frame-buster (Pages sem header frame-ancestors).
if(window.top!==window.self){try{window.top.location.href=window.self.location.href;}catch{document.body.textContent="Conteúdo bloqueado em frame de terceiro.";}}

/** @param {string} id @returns {any} */
const $=id=>document.getElementById(id);
const el=(tag,classe,texto)=>{const n=document.createElement(tag);if(classe)n.className=classe;if(texto!==undefined)n.textContent=texto;return n;};

let linhas=gerarSerieExemplo();
let origemAtual="exemplo";
let horaAtual=39; // dom 15h: calor alto, tempestade chegando
let municipioFoco="Belo Horizonte";
let tocando=null;

function rotuloOrigem(){
  return origemAtual==="exemplo"?ROTULO_EXEMPLO:"Dado IMPORTADO por você nesta sessão (CSV local) — confira a fonte e a data da coleta antes de citar.";
}
function preencherContexto(){
  const wrap=$("contexto-kpis");wrap.replaceChildren();
  for(const item of CONTEXTO_REAL){
    const card=el("article","kpi "+(item.id.includes("tempestade")||item.id==="acumulado"?"kpi-tempestade":"kpi-calor"));
    card.append(el("p","kpi-valor",item.exibicao),el("p","kpi-rotulo",item.rotulo));
    const fonte=el("p","fonte",`${item.periodo} · `);
    const a=el("a",null,item.fonte.nome);a.href=item.fonte.url;a.target="_blank";a.rel="noopener noreferrer";
    fonte.append(a,document.createTextNode(` · publicado ${item.fonte.publicadoEm}, verificado ${item.fonte.verificadoEm}`));
    card.append(fonte);wrap.append(card);
  }
  $("contexto-fonte").textContent="Avisos reais INMET/Defesa Civil MG divulgados em 12/12/2026. Aviso muda: confira sempre a página oficial vigente antes de decidir.";
  $("aviso-origem").textContent=rotuloOrigem();
  document.querySelectorAll("[data-origem]").forEach(n=>{n.textContent=origemAtual==="exemplo"?"série de exemplo rotulada":"CSV importado localmente";});
}
function preencherFiltros(){
  const regioes=[...new Set(linhas.map(l=>l.regiao))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
  const selR=$("filtro-regiao");const atualR=selR.value||"todas";selR.replaceChildren();
  selR.append(new Option("Todas as regiões","todas"));
  regioes.forEach(r=>selR.append(new Option(r,r)));
  selR.value=regioes.includes(atualR)?atualR:"todas";
  const municipios=[...new Set(linhas.map(l=>l.municipio))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
  const selM=$("filtro-municipio");selM.replaceChildren();
  municipios.forEach(m=>selM.append(new Option(m,m)));
  if(!municipios.includes(municipioFoco))municipioFoco=municipios[0]??"";
  selM.value=municipioFoco;
}
function recorte(){
  return filtrar(linhas,{regiao:$("filtro-regiao").value,busca:$("filtro-busca").value});
}
function scoreCamada(l){
  const camada=$("filtro-camada").value;
  return camada==="calor"?l.scoreCalor:camada==="tempestade"?l.scoreTempestade:l.scoreCombinado;
}
function renderizarMapa(){
  const daHora=naHora(recorte(),horaAtual);
  const porNome=new Map(daHora.map(l=>[l.municipio,l]));
  const mapa=$("mapa-grade");mapa.replaceChildren();
  // Grade fixa dos municípios conhecidos; importado sem posição vai
  // para o fim da grade, em ordem alfabética.
  const conhecidos=MUNICIPIOS_EXEMPLO.map(m=>m.municipio);
  const extras=[...porNome.keys()].filter(n=>!conhecidos.includes(n)).sort();
  const ordem=[...MUNICIPIOS_EXEMPLO.map(m=>({nome:m.municipio,x:m.x,y:m.y})),
    ...extras.map((nome,i)=>({nome,x:i%9,y:9+Math.floor(i/9)}))];
  // Tela estreita: a grade geográfica de 9 colunas espremia e sobrepõe os
  // blocos (auditoria 2026-12-19). Mantém a ordem norte-sul/oeste-leste,
  // mas deixa o fluxo da grade empilhar em 3 a 4 colunas legíveis.
  const estreito=window.matchMedia("(max-width: 900px)").matches;
  if(estreito)ordem.sort((a,b)=>a.y-b.y||a.x-b.x);
  for(const pos of ordem){
    const l=porNome.get(pos.nome);
    if(!l&&extras.length===0&&recorte().length&&!recorte().some(r=>r.municipio===pos.nome))continue;
    const score=l?scoreCamada(l):null;
    const n=nivel(score);
    const bloco=el("button",`mapa-bloco ${n.classe}${l?.granizo?" granizo":""}${pos.nome===municipioFoco?" selecionado":""}`);
    bloco.type="button";
    if(!estreito){bloco.style.gridColumn=String(pos.x+1);bloco.style.gridRow=String(pos.y+1);}
    const detalheAcessivel=el("span","sr-only",l?` — índice ${score} (${n.rotulo})${l.granizo?", com granizo":""}`:" — sem dado nesta hora");
    bloco.append(el("span","nome",pos.nome),
      el("span","valor",l?`${formatarDecimal(l.temperaturaC,0)}°C · ${formatarDecimal(l.chuvaMmH,0)}mm/h`:"sem dado"),detalheAcessivel);
    bloco.addEventListener("click",()=>{
      municipioFoco=pos.nome;$("filtro-municipio").value=pos.nome;renderizarTudo();
      $("mapa-detalhe").textContent=l?detalheHora(l):`${pos.nome}: sem dado nesta hora no recorte.`;
    });
    mapa.append(bloco);
  }
  const ag=agregadosHora(daHora);
  $("kpi-tempmax").textContent=ag.tempMaxima===null?"—":`${formatarDecimal(ag.tempMaxima)}°C`;
  $("kpi-chuvamax").textContent=ag.chuvaMaxima===null?"—":formatarDecimal(ag.chuvaMaxima);
  $("kpi-extremos").textContent=String(ag.extremos);
  $("kpi-granizo").textContent=String(ag.granizo);
  const rotulo=daHora[0]?.rotuloHora??linhas.find(l=>l.horaGlobal===horaAtual)?.rotuloHora??`hora ${horaAtual}`;
  $("rotulo-hora").textContent=rotulo;
  $("linha-tempo").value=String(horaAtual);
}
function detalheHora(l){
  return`${l.municipio} (${l.regiao}) · ${l.rotuloHora}: ${formatarDecimal(l.temperaturaC)}°C (sensação ${formatarDecimal(l.sensacaoC)}°C), umidade ${l.umidadePct}%, chuva ${formatarDecimal(l.chuvaMmH)} mm/h, vento ${l.ventoKmh} km/h${l.granizo?", GRANIZO":""} · calor ${l.scoreCalor} · tempestade ${l.scoreTempestade} · combinado ${l.scoreCombinado} (${nivel(l.scoreCombinado).rotulo}) · origem: ${l.origem}`;
}
function renderizarGrafico(){
  const serie=linhas.filter(l=>l.municipio===municipioFoco).sort((a,b)=>a.horaGlobal-b.horaGlobal).map(enriquecer);
  const wrap=$("grafico-dual");wrap.replaceChildren();
  if(!serie.length){$("grafico-detalhe").textContent="Sem série para o município em foco.";return;}
  const W=1080,H=300,padL=44,padR=44,padT=18,padB=34;
  const tempMax=Math.max(42,...serie.map(l=>l.temperaturaC)),tempMin=Math.min(14,...serie.map(l=>l.temperaturaC));
  const chuvaMax=Math.max(32,...serie.map(l=>l.chuvaMmH));
  const x=i=>padL+(i/(serie.length-1))*(W-padL-padR);
  const yTemp=v=>padT+(1-(v-tempMin)/(tempMax-tempMin))*(H-padT-padB);
  const yChuva=v=>H-padB-(v/chuvaMax)*(H-padT-padB);
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("viewBox",`0 0 ${W} ${H}`);svg.setAttribute("role","img");
  svg.setAttribute("aria-label",`Gráfico de 72 horas de ${municipioFoco}: temperatura e chuva`);
  const mk=(tag,attrs)=>{const n=document.createElementNS("http://www.w3.org/2000/svg",tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,String(v));return n;};
  for(const t of[20,30,40]){const tx=mk("text",{x:6,y:yTemp(t)+4,class:"eixo"});tx.textContent=`${t}°C`;svg.append(tx);}
  for(const c of[10,20,30]){const tx=mk("text",{x:W-padR+6,y:yChuva(c)+4,class:"eixo"});tx.textContent=`${c}mm`;svg.append(tx);}
  const larguraBarra=Math.max(3,(W-padL-padR)/serie.length-2);
  serie.forEach((l,i)=>{
    const barra=mk("rect",{x:x(i)-larguraBarra/2,y:yChuva(l.chuvaMmH),width:larguraBarra,height:Math.max(2,(H-padB)-yChuva(l.chuvaMmH)),class:"barra-chuva"});
    const titulo=mk("title",{});titulo.textContent=detalheHora(l);barra.append(titulo);
    barra.addEventListener("click",()=>{horaAtual=l.horaGlobal;renderizarTudo();$("grafico-detalhe").textContent=detalheHora(l);});
    svg.append(barra);
  });
  const pontos=serie.map((l,i)=>`${x(i)},${yTemp(l.temperaturaC)}`).join(" ");
  svg.append(mk("polyline",{points:pontos,class:"linha-temp"}));
  serie.forEach((l,i)=>{
    if(i%6!==0&&l.horaGlobal!==horaAtual)return;
    const p=mk("circle",{cx:x(i),cy:yTemp(l.temperaturaC),r:l.horaGlobal===horaAtual?6:3.5,class:"ponto-temp"});
    const titulo=mk("title",{});titulo.textContent=detalheHora(l);p.append(titulo);
    p.addEventListener("click",()=>{horaAtual=l.horaGlobal;renderizarTudo();$("grafico-detalhe").textContent=detalheHora(l);});
    svg.append(p);
  });
  for(const[i,rotulo]of[[0,"sáb 13/12"],[24,"dom 14/12"],[48,"seg 15/12"],[71,"23h"]]){
    const tx=mk("text",{x:x(i)-22,y:H-10,class:"eixo"});tx.textContent=rotulo;svg.append(tx);
  }
  wrap.append(svg);
  const atual=serie.find(l=>l.horaGlobal===horaAtual);
  $("grafico-detalhe").textContent=atual?detalheHora(atual):"";
  // Resumo + orientação da hora
  const r=resumoMunicipio(linhas,municipioFoco);
  const resumo=$("resumo-municipio");resumo.replaceChildren();
  if(r){
    const itens=[["Máxima 72h",`${formatarDecimal(r.tempMaxima)}°C`],["Sensação máx.",`${formatarDecimal(r.sensacaoMaxima)}°C`],
      ["Chuva acumulada",`${formatarDecimal(r.chuvaAcumuladaMm)} mm`],["Pico de chuva",`${formatarDecimal(r.chuvaPicoMmH)} mm/h`],
      ["Vento máximo",`${r.ventoMaximoKmh} km/h`],["Horas de granizo",String(r.horasGranizo)],
      ["Pior combinado",`${r.piorCombinado} (${nivel(r.piorCombinado).rotulo})`]];
    for(const[rotulo,valor]of itens){
      const card=el("article","kpi");card.append(el("p","kpi-valor",valor),el("p","kpi-rotulo",`${rotulo} — ${r.municipio}`));
      resumo.append(card);
    }
  }
  const lista=$("orientacao-hora");lista.replaceChildren();
  for(const dica of orientacaoHora(atual))lista.append(el("li",null,dica));
}
function renderizarRanking(){
  const corpo=document.querySelector("#tabela-ranking tbody");corpo.replaceChildren();
  for(const r of rankingDual(recorte())){
    const tr=el("tr");
    const pilula=v=>{const s=el("span",`pilula ${nivel(v).classe}`,String(v));return s;};
    const celulas=[r.municipio,r.regiao,`${formatarDecimal(r.tempMaxima)}°C`,`${formatarDecimal(r.sensacaoMaxima)}°C`,
      `${formatarDecimal(r.chuvaAcumuladaMm)} mm`,`${formatarDecimal(r.chuvaPicoMmH)}`,`${r.ventoMaximoKmh}`,String(r.horasGranizo)];
    celulas.forEach((c,i)=>tr.append(el("td",i>=2?"num":null,c)));
    for(const v of[r.piorCalor,r.piorTempestade,r.piorCombinado]){const td=el("td","num");td.append(pilula(v));tr.append(td);}
    corpo.append(tr);
  }
}
function renderizarChecklist(){
  const ul=$("checklist");ul.replaceChildren();
  for(const o of ORIENTACOES){
    const li=el("li",`frente-${o.frente}`);
    const label=el("label");const caixa=el("input");caixa.type="checkbox";caixa.dataset.id=o.id;
    caixa.addEventListener("change",atualizarProgresso);
    label.append(caixa,el("span",null,`${o.titulo} (${o.frente})`));
    li.append(label,el("p","acao",o.acao));ul.append(li);
  }
  atualizarProgresso();
}
function atualizarProgresso(){
  const caixas=[...document.querySelectorAll("#checklist input")];
  const feitas=caixas.filter(c=>/** @type {any} */(c).checked).length;
  $("checklist-progresso").textContent=`${feitas} de ${caixas.length} preparações marcadas nesta sessão (nada é enviado).`;
}
function renderizarFontes(){
  const wrap=$("fontes-lista");wrap.replaceChildren();
  for(const fonte of[CONTEXTO_REAL[0].fonte,CONTEXTO_REAL[3].fonte]){
    const p=el("p");const a=el("a",null,fonte.nome);a.href=fonte.url;a.target="_blank";a.rel="noopener noreferrer";
    p.append(a,document.createTextNode(` — avisos publicados em ${fonte.publicadoEm}, conferidos em ${fonte.verificadoEm}.`));
    wrap.append(p);
  }
}
function renderizarTudo(){preencherContexto();renderizarMapa();renderizarGrafico();renderizarRanking();}
function baixar(nome,conteudo,tipo){
  const url=URL.createObjectURL(new Blob([conteudo],{type:tipo}));
  const a=el("a");a.href=url;a.download=nome;a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function ligarEventos(){
  window.matchMedia("(max-width: 900px)").addEventListener("change",renderizarMapa);
  $("filtro-regiao").addEventListener("change",renderizarTudo);
  $("filtro-camada").addEventListener("change",renderizarMapa);
  $("filtro-busca").addEventListener("input",renderizarTudo);
  $("filtro-municipio").addEventListener("change",e=>{municipioFoco=/** @type {any} */(e.target).value;renderizarTudo();});
  $("linha-tempo").addEventListener("input",e=>{horaAtual=Number(/** @type {any} */(e.target).value);renderizarMapa();renderizarGrafico();});
  document.querySelectorAll("[data-hora]").forEach(b=>b.addEventListener("click",()=>{
    horaAtual=Number(/** @type {any} */(b).dataset.hora);renderizarTudo();
  }));
  $("botao-play").addEventListener("click",()=>{
    if(tocando){clearInterval(tocando);tocando=null;$("botao-play").textContent="▶ Reproduzir 72h";return;}
    $("botao-play").textContent="⏸ Pausar";
    tocando=setInterval(()=>{
      horaAtual=(horaAtual+1)%72;renderizarMapa();renderizarGrafico();
      if(horaAtual===71){clearInterval(tocando);tocando=null;$("botao-play").textContent="▶ Reproduzir 72h";}
    },220);
  });
  $("importar-csv").addEventListener("change",async e=>{
    const arquivo=/** @type {any} */(e.target).files?.[0];if(!arquivo)return;
    const{ linhas:novas,rejeitadas,erro}=parseCsvClima(await arquivo.text(),"importado");
    if(erro||novas.length===0){
      $("importacao-status").textContent=`Importação recusada: ${erro??"nenhuma linha válida"} (${rejeitadas.length} rejeitadas). Dados anteriores mantidos.`;
      return;
    }
    linhas=novas;origemAtual="importado";preencherFiltros();renderizarTudo();
    $("importacao-status").textContent=`${novas.length} linhas importadas localmente; ${rejeitadas.length} rejeitadas${rejeitadas.length?` (ex.: linha ${rejeitadas[0].numero}: ${rejeitadas[0].motivo})`:""}. Confira fonte e data da coleta antes de citar.`;
  });
  $("restaurar-exemplo").addEventListener("click",()=>{
    linhas=gerarSerieExemplo();origemAtual="exemplo";preencherFiltros();renderizarTudo();
    $("importacao-status").textContent="Dataset de exemplo restaurado (rotulado).";
  });
  $("exportar-csv").addEventListener("click",()=>baixar("clima-extremo-recorte.csv",gerarCsv(recorte()),"text/csv;charset=utf-8"));
  $("exportar-json").addEventListener("click",()=>baixar("clima-extremo-recorte.json",gerarJson(recorte()),"application/json"));
}
preencherFiltros();renderizarChecklist();renderizarFontes();ligarEventos();renderizarTudo();

// Estado carregando (A95): inicialização concluída — remove o skeleton
// inicial do HTML (sem ele, a tela nunca fica presa em "Carregando…").
document.querySelector('[data-estado="carregando"]')?.remove();
