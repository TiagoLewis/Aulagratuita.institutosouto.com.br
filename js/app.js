/* SISTEMA DEMO · Instituto Souto */
(()=>{
/* Troque pelo link real do checkout do Combo Reta Final (Hubla). */
const CHECKOUT_URL="https://pay.hub.la/LINK_DO_COMBO_RETA_FINAL?src=sistema_demo&utm_source=sistema_demo&utm_medium=plataforma&utm_campaign=gm_sao_goncalo_reta_final";
const {C,MAT,MODS,ALL,SEED,BYID,FREE,COURSES}=window.D;

/* ---------- estado ---------- */
const KEY="souto_demo_v4";
let S={done:{},likes:{},cm:{},pos:{},theme:"dark",last:"ini-1",course:"sg",unl:0,w:0,user:null};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
document.documentElement.dataset.theme=S.theme;

/* ---------- utilidades ---------- */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ic=(n,c="i")=>`<svg class="${c}"><use href="#i-${n}"/></svg>`;
const fmt=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const ago=t=>{const d=(Date.now()-t)/1e3;if(d<60)return"agora";if(d<3600)return`há ${Math.floor(d/60)} min`;if(d<86400)return`há ${Math.floor(d/3600)} h`;const k=Math.floor(d/86400);return k===1?"ontem":`há ${k} dias`};
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(10)}catch(e){}};
let tt;const toast=m=>{const t=$("#toast");t.querySelector("span").textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2400)};
const LK=(k,n)=>`data-lk="${k}"${n?` data-n="${esc(n)}"`:""}`;
const stars=n=>`<span class="stars">${"★".repeat(n)}<s>${"★".repeat(5-n)}</s></span>`;
const mob=()=>innerWidth<1024;
const CO=()=>COURSES.find(c=>c.id===S.course)||COURSES.find(c=>c.id==="sg");
const SHORT={sg:"GM São Gonçalo",marica:"GM Maricá",queimados:"GM Queimados",angra:"GCM Angra dos Reis",gcmsp:"GCM São Paulo"};
const CS=()=>SHORT[CO().id]||CO().n;
const BANCA=()=>CO().banca||"banca do seu edital";
const BR=()=>CO().br||"";
const fname=()=>S.user&&S.user.name?S.user.name.trim().split(/\s+/)[0]:"Lucas";
const uav=(cls="")=>S.user&&S.user.photo?`<span class="av ${cls}"><img src="${S.user.photo}" alt=""></span>`:`<span class="av ${cls}" style="--c:#2a2a2e">${esc((S.user&&S.user.name||"L")[0].toUpperCase())}</span>`;
const demoNote=()=>`<div class="dnote">${ic("help")}<p><b>Progresso de demonstração.</b> Os números deste perfil são de exemplo. Ao garantir o combo, seu progresso começa do zero e passa a ser só seu.</p></div>`;
const total=ALL.length;
const PROVA=new Date(2027,0,31);
const dias=Math.max(0,Math.round((PROVA-new Date(new Date().toDateString()))/864e5));

/* ---------- navegação lateral ---------- */
const NAV=[["ESTUDO",[["metas","Metas","home"],["jornada","Jornada","route"],["apostilas","Apostilas","book"],["aulas","Aulas","clap"],["flashcards","Flashcards","layers"],["mapas","Mapas mentais","tree"],["leis","Leis","scale"],["edital","Edital","globe"],["questoes","Questões","qlist"],["revisao","Revisão","brain",10],["discursiva","Discursiva","pen"],["mentor","Fale com o Mentor","chat"]]],
 ["TREINO",[["simulados","Simulados","file"],["cadernos","Cadernos","note"]]],
 ["ACOMPANHAR",[["cursos","Cursos","cap"],["desempenho","Desempenho","chart"],["perfil","Meu perfil","user"]]]];
const HINT=`<span class="hint" aria-hidden="true"><i>${ic("playf")}</i>Clique aqui e veja a aula grátis</span>`;
const drawNav=r=>{const act=r==="aula"?"aulas":r;$("#snav").innerHTML=NAV.map(([g,it])=>`<div class="grp">${g}</div>`+it.map(([id,n,i,ct])=>`<a class="nv tap ${id===act?"on":""} ${id==="aulas"?"nva":""}" href="#/${id==="aulas"?"aula/ini-1":id}" ${id===act?'aria-current="page"':""}>${ic(i)}${n}${ct?`<span class="ct">${ct}</span>`:""}${id==="aulas"?"":`<span class="glk">${ic("lock")}</span>`}</a>${id==="aulas"?`<a class="hint shint tap" href="#/aula/ini-1"><i>${ic("playf")}</i>Clique aqui e veja a aula grátis</a>`:""}`).join("")).join("");
 $("#maisl").innerHTML=NAV.flatMap(([g,it])=>it).filter(([id])=>!["metas","apostilas","questoes"].includes(id)).map(([id,n,i])=>`<a class="mli tap" href="#/${id==="aulas"?"aula/ini-1":id}">${ic(i)}${n}<span class="glk">${ic("lock")}</span></a>`).join("")+`<a class="mli tap" href="#/comousar">${ic("help")}Como usar a plataforma</a><button class="mli tap" data-theme-t>${ic("sun")}<span data-thl>${S.theme==="light"?"Tema escuro":"Tema claro"}</span></button><button class="mli tap" data-lk="oferta">${ic("gift")}Garantir meu combo</button>`;
 $$(".dk[data-r]").forEach(d=>d.classList.toggle("on",d.dataset.r===act))};

/* ---------- cabeçalho de página ---------- */
const ph=(eb,h,sub,right="")=>`<div class="ph"><div>${eb?`<span class="eb">${eb}</span>`:""}<h1>${h}</h1>${sub?`<p class="sub">${sub}</p>`:""}</div>${right?`<div class="r">${right}</div>`:""}</div>`;

/* ================= VIEWS ================= */
const V={};
const DIAS=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],MES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];

V.metas=()=>{const d=new Date(),h=d.getHours();const sd=h<12?"BOM DIA":h<18?"BOA TARDE":"BOA NOITE";
 const rows=[[10,"lp","TEORIA","Correspondência oficial: o Manual de Redação da Presidência (1/2)","Apostila · p. 3 a 16 · parte 1/2",2,"40 min",1],
 [11,"inf","TEORIA","Processador de texto: Word e LibreOffice Writer (1/2)","Apostila · p. 3 a 12 · parte 1/2",3,"30 min"],
 [12,"dc","TEORIA","Princípios fundamentais, direitos sociais, nacionalidade e direitos políticos (2/2)","Apostila · p. 21 a 37 · parte 2/2",3,"50 min"],
 [13,"lgm","TEORIA","Estatuto dos Servidores de São Gonçalo: provimento, vacância, remoção e substituição (1/2)","Apostila · p. 3 a 18 · parte 1/2",5,"50 min"],
 [14,"lgm","QUESTÕES","Estatuto dos Servidores de São Gonçalo","20 questões no padrão Selecon",5,"40 min"],
 [15,"dp","TEORIA","Teoria do crime: fato típico, ilicitude e culpabilidade (1/2)","Apostila · p. 5 a 22 · parte 1/2",4,"50 min"],
 [16,"lpe","QUESTÕES","Estatuto do Desarmamento","15 questões no padrão Selecon",3,"30 min"],
 [17,"lp","REVISÃO","Revisão dos erros da semana","10 questões da sua fila",4,"20 min"],
 [18,"dc","QUESTÕES","Direitos e garantias fundamentais","12 questões",4,"30 min"],
 [19,"inf","TEORIA","Planilhas eletrônicas: Excel e LibreOffice Calc (1/2)","Apostila · p. 3 a 14 · parte 1/2",3,"35 min"],
 [20,"lpe","TEORIA","Lavagem de dinheiro (Lei 9.613/1998) (1/2)","Apostila · p. 3 a 16 · parte 1/2",4,"40 min"],
 [21,"dp","TEORIA","Concurso de pessoas e de crimes (2/2)","Apostila · p. 14 a 24 · parte 2/2",2,"35 min"],
 [22,"lgm","TEORIA","Estatuto dos Servidores de São Gonçalo: remuneração, vantagens, férias, licenças e afastamentos (2/3)","Apostila · p. 20 a 36 · parte 2/3",5,"50 min"],
 [23,"da","TEORIA","Princípios do Direito Administrativo (2/2)","Apostila · p. 13 a 21 · parte 2/2",2,"25 min"],
 [24,"dpp","QUESTÕES","Inquérito policial","9 questões",4,"25 min","NOVO"],
 [25,"lpe","TEORIA","Lavagem de dinheiro (Lei 9.613/1998) (2/2)","Apostila · p. 17 a 29 · parte 2/2",4,"40 min"],
 [26,"lgm","TEORIA","Estatuto dos Servidores de São Gonçalo: remuneração, vantagens, férias, licenças e afastamentos (3/3)","Apostila · p. 37 a 51 · parte 3/3",5,"45 min",0,1],
 [27,"todas","REVISÃO","Revisão da semana","16 assuntos desta meta",5,"40 min"]];
 return `<div class="hello"><div><span class="eb dot">${DIAS[d.getDay()]}, ${String(d.getDate()).padStart(2,"0")} de ${MES[d.getMonth()]}</span><h1>${sd}, ${esc(fname().toUpperCase())}.</h1><p class="sub">Faltam 18 atividades para fechar a meta 2. Hoje, siga as 5 primeiras.</p></div>
 <div class="pn prep">${BR()?`<img src="${BR()}" alt="" width="42" height="55">`:`<span class="prep-i" style="background-image:url(${CO().img})"></span>`}<div class="t"><span class="lbl">Preparando para</span><b>${CO().full}</b><small>${CO().full} · ${CO().banca?"Banca "+CO().banca:"Banca a definir"}</small></div><button class="btn b sm rnd" data-open="cmod">Trocar ${ic("chevd")}</button></div>
 <button class="pn prova tap" ${LK("prova")}><b>Marque a data da prova</b><small>e veja a contagem regressiva</small></button></div>${contCard()}${demoNote()}
 <div class="sgrid g mt"><div class="pn stats">
  <div><span class="lbl">Seu desempenho</span><div class="big">75%</div><p class="warn">Faltam 5 pontos para a média de aprovação</p><div class="goal"><div class="bar"><i style="width:75%"></i></div><em style="left:80%"></em><span>Meta 80%</span></div><small class="mu" style="font-size:11px;display:block;margin-top:6px">189 acertos em 253 questões</small></div>
  <div><span class="lbl">Últimos 7 dias</span><div class="big">76%</div><span class="up">↗ +2 pontos</span><div class="minibars">${[48,90,70,70,84,66,0].map((v,i)=>`<i class="${v===0?"z":i%2?"g":""}" style="height:${v}%"></i>`).join("")}</div><small class="mu" style="font-size:11px">147 questões na semana</small></div>
  <div class="puxar"><span class="lbl">Matérias para puxar</span><div class="pux"><div class="t"><b>Direito Processual Penal</b><small>65% em 20 questões</small></div><button class="btn sm" ${LK("questoes","Direito Processual Penal")}>${ic("play")}Treinar</button></div><div class="pux r"><div class="t"><b>Direito Penal</b><small>67% em 30 questões</small></div><button class="btn sm" ${LK("questoes","Direito Penal")}>${ic("play")}Treinar</button></div><button class="lnk mt" ${LK("desempenho")}>Ver desempenho completo →</button></div>
 </div>
 <div class="pn rank"><div style="display:flex;justify-content:space-between;align-items:center"><span class="lbl">${ic("trophy")} Ranking de ${MES[d.getMonth()]}</span><button class="lnk" ${LK("ranking")}>Ver completo</button></div><div style="display:flex;gap:12px;align-items:center;margin-top:12px"><span class="big">2.887</span><p>pontos seus em ${MES[d.getMonth()]}<br><b>O ranking aparece quando houver conexão.</b></p></div></div></div>
 <div class="pn meta2 mt"><div><span class="lbl" style="color:#d4d6db">● Meta 2 · ${CO().full}</span><div class="big" style="margin-top:12px">9<small>/27</small></div><p class="line">atividades · até qui, 10/12 (dia 3 de 7)</p><div class="bar"><i style="width:33%"></i></div><p class="line" style="margin-top:12px">8 matérias · cerca de 16h55 na semana · 5h15 já feitas · 33% de acerto</p><span class="rit mt">${ic("clock")} Ritmo <b>Tático</b> · 28 atividades por meta · 3h por dia</span></div>
  <div class="act"><button class="btn b" ${LK("metas","Meta 2")}>${ic("play")}Continuar a meta</button><button ${LK("metas")}>Calibrar a próxima meta</button></div></div>
 <div class="pn atv mt"><div class="atvh"><div class="segs"><button class="on" ${LK("metas")}>Atividades <span class="n">27</span></button><button ${LK("metas")}>Reforços <span class="n">2</span></button></div><span class="mono">18 a fazer · 9 feitas</span></div>
 <div class="thd"><span>#</span><span>Disciplina</span><span>Tipo</span><span>Atividade</span><span>Relevância</span><span>Tempo</span><span>Desempenho</span><span></span></div>
 ${rows.map(([n,m,ty,a,s,rel,tm,cur,hl])=>`<div class="trow ${cur===1?"cur":""}" style="--c:${C[m]||"#ef5b4c"}"><span class="n">${n}</span><span class="d">${MAT[m]||"Todas"}</span><span class="ty"><span class="tag ${ty==="TEORIA"?"te":ty==="QUESTÕES"?"qu":"re"}">${ty}</span></span><div class="a"><b>${esc(a)}</b><small>${esc(s)}</small></div><div class="meta"><span class="tag ${ty==="TEORIA"?"te":ty==="QUESTÕES"?"qu":"re"}">${ty}</span>${stars(rel)}<span>${tm}</span></div><span class="rel">${stars(rel)}</span><span class="tm">${tm}</span><span class="de">${typeof cur==="string"?cur:"–"}</span><span class="go">${cur===1?`<button class="btn sm o" ${LK("metas",a)}>${ic("play")}Começar</button>`:`<button class="btn sm ${hl?"b":""}" ${LK("metas",a)}>Abrir</button>`}</span></div>`).join("")}
 <button class="mfoot" ${LK("metas")}>${ic("check")}<span>9 atividades já tratadas nesta meta</span><em>Mostrar ${ic("chevd")}</em></button>
 <p class="mlock">${ic("lock")} A meta 3 libera quando você finalizar todas as atividades desta ou marcar "Já estudei".</p></div>
 <div class="gk mt"><div class="gkc g1"><span class="lbl">Seu desempenho</span><i>${ic("target")}</i><b>75%</b><small>189 acertos em 253</small></div><div class="gkc g2"><span class="lbl">Questões resolvidas</span><i>${ic("qlist")}</i><b>253</b><small>9 nesta meta</small></div><div class="gkc g3"><span class="lbl">Horas estudadas</span><i>${ic("clock")}</i><b>27h 21min</b><small>média de 2h 06min por dia</small></div><div class="gkc g4"><span class="lbl">Sequência</span><i>${ic("flame")}</i><b>13 <small>dias</small></b><small>Patente: 3º Sargento</small></div></div>
 <div class="cgrp" style="justify-content:space-between"><h3>Cursos</h3><a class="lnk" href="#/cursos">Ver todos</a></div>
 <div class="ccs four">${[CO(),...COURSES.filter(c=>c.id!==CO().id&&/pmerj|pmesp|pmes$/.test(c.id))].slice(0,4).map(c=>ccard(c)).join("")}</div>
 <a class="pn profc mt" href="#/aula/ini-1"><img src="img/avatar-ismael.webp" alt="" width="42" height="42"><div><span class="lbl">Seu professor</span><b>Prof. Ismael Souto</b><small>Professor de Direito Penal e diretor do Instituto Souto. +3.000 alunos preparados para carreiras policiais e militares.</small></div>${ic("right")}</a>`};

V.jornada=()=>`${ph("Jornada · "+CS(),"Sua jornada de metas","Cada quadrado é uma meta de uma semana. A cor mostra o seu acerto nas questões daquela meta. Embaixo, quanto do programa de cada matéria você já percorreu.")}${demoNote()}
 <div class="jgrid g"><div class="pn pd"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><b>Metas</b><span class="mono mu" style="font-size:11px">2 metas · 21h55 registradas · cerca de 6 metas pela frente</span></div>
  <div class="jg"><i class="ok tap" role="button" ${LK("jornada","Meta 1")}><b>1</b><small>✓</small></i><i class="cur tap" role="button" ${LK("jornada","Meta 2")}><b>2</b><small>9/27</small></i>${[3,4,5,6,7,8].map(n=>`<i class="tap" role="button" ${LK("jornada","Meta "+n)}>${ic("lock")}</i>`).join("")}</div>
  <div class="lg"><span style="--c:#2f8f5a">80% ou mais</span><span style="--c:#3e7a52">70 a 79%</span><span style="--c:#b8862d">60 a 69%</span><span style="--c:#b3473f">abaixo de 60%</span></div></div>
 <div class="pn pd"><div style="display:flex;justify-content:space-between"><b>Meta 2</b><span class="mono mu" style="font-size:11px">03/12 a 10/12</span></div><div class="mkv"><div><span class="tag te">Teoria</span><b>22</b></div><div><span class="tag qu">Questões</span><b>4</b></div><div><span class="tag re">Revisão</span><b>1</b></div></div><p class="mu" style="font-size:11.5px">9 de 27 atividades · 5h15 de 16h55 · 33% de acerto</p><button class="btn b sm mt" ${LK("metas","Meta 2")}>Ir para a meta</button></div></div>
 <div class="pn pd mt"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:6px"><b>Andamento por matéria</b><span class="mono mu" style="font-size:10.5px">atividades feitas do programa</span></div>
  <div class="andam">${[["lgm",48,"12/25"],["lpe",15,"6/40"],["dp",19,"5/26"],["inf",20,"5/25"],["lp",20,"6/30"],["dpp",20,"3/15"],["dc",8,"2/24"],["da",4,"1/26"]].map(([m,p,x])=>`<div><span>${MAT[m]}</span><span class="bar"><i style="width:${p}%"></i></span><b>${p}%</b><small>${x}</small></div>`).join("")}</div></div>
 <div class="pn pd mt"><b>Arquivo de metas</b><div class="arq mt"><div><b>Meta 2</b><span class="mu">03/12 · em andamento</span><span>9/27 atividades · 5h15</span></div><div><b>Meta 1</b><span class="mu">26/11 · cumprida antes do prazo</span><span>28/28 atividades · 16h40</span></div></div></div>`;

const CAPS=[["Língua Portuguesa: módulo completo","16 seções · 1h · 47 testes · 16 flashcards",5],["Compreensão e interpretação de textos","13 seções · 45 min · 39 testes · 12 flashcards",5],["Tipologia textual, gêneros e marcas de subjetividade","14 seções · 45 min · 42 testes · 13 flashcards",2],["Sinônimos, antônimos, sentido próprio e figurado","10 seções · 35 min · 31 testes · 14 flashcards",1],["Figuras de linguagem","7 seções · 25 min · 21 testes · 12 flashcards",1],["Correspondência oficial: o Manual de Redação da Presidência","13 seções · 55 min · 37 testes · 16 flashcards",2],["Coesão textual, referenciação e reescrita de frases","13 seções · 55 min · 38 testes · 17 flashcards",2],["Tempos e modos verbais e correlação verbal","15 seções · 1h · 46 testes · 18 flashcards",0]];
V.apostilas=()=>`${ph("Material do Prof. Ismael Souto · "+CS(),"Apostilas","Estude pela apostila interativa, com testes, questões de prova, flashcards, grifos e anotações. Quer no papel? Cada capítulo tem o PDF para baixar. O que você faz aqui entra nas suas metas.")}
 <div class="atop g"><div class="pn cont"><span class="ic">${ic("doc")}</span><div class="t"><span class="eb">Continuar de onde parou</span><b>Estatuto da Guarda Municipal de São Gonçalo: natureza, competências, ingresso e carreira</b><small>Legislação da Guarda Municipal · seção 8 de 16</small><div class="bar"><i style="width:50%"></i></div></div><button class="btn b" ${LK("apostila","Estatuto da Guarda Municipal de São Gonçalo")}>${ic("play")}Continuar</button></div>
 <div class="kps"><div class="pn kp">${ic("doc")}<b>63</b><span>capítulos interativos</span></div><div class="pn kp">${ic("book")}<b>1<small>/63</small></b><span>capítulos concluídos</span></div><div class="pn kp">${ic("check")}<b>2.598</b><span>testes rápidos nos capítulos</span></div></div></div>
 <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:14px 0 10px"><div class="segs"><button class="on">Apostila</button></div><div class="srch" style="flex:1;max-width:282px;min-width:200px">${ic("search")}<input readonly placeholder="Buscar capítulo ou assunto" ${LK("apostila")}></div></div>
 <div class="apo"><div class="pn mlist">${[["lp","0/8",1],["dc","0/5"],["dp","0/10"],["dpp","0/3"],["da","0/7"],["lpe","0/13"],["lgm","0/8"],["inf","1/8"]].map(([m,x,on])=>`<button class="mi tap ${on?"on":""}" style="--c:${C[m]}" ${on?"":LK("apostila",MAT[m])}>${MAT[m]}<small>${x}</small></button>`).join("")}</div>
 <div class="pn caps"><div class="hd"><div style="display:flex;justify-content:space-between;gap:8px"><h3>Língua Portuguesa</h3><span class="mono mu" style="font-size:10.5px">8 capítulos</span></div><p>A teoria do edital, capítulo por capítulo, na versão interativa. O PDF de cada capítulo fica para baixar.</p></div>
 ${CAPS.map(([t,s,st],i)=>`<div class="cap" style="--c:${C.lp}"><span class="no">${String(i).padStart(2,"0")}</span><div class="t"><b>${t}</b><small>${s}</small></div><div class="x">${st?stars(st):'<span class="mu">–</span>'}<span class="st2">Não iniciado</span><span class="btns"><button class="btn b sm" ${LK("apostila",t)}>${ic("doc")}Estudar</button>${i<2?`<button class="btn sm" ${LK("pdf",t)}>${ic("download")}PDF</button>`:""}</span></div></div>`).join("")}</div></div>`;

let openMods=new Set(["m0"]);
V.aulas=()=>{const mods=MODS.length;
 return `${ph("Videoaulas · "+CS(),"Aulas","As aulas do professor, módulo por módulo. O ponto em que você parou fica guardado, e a aula retoma de onde você saiu.")}
 <div class="atop2 g"><div class="pn ahero"><span class="ic">${ic("clap")}</span><div class="t"><span class="eb" style="color:#a1a5ad">Videoaulas</span><b>Comece pela primeira aula</b><small>Assim que você assistir, o ponto em que parou aparece aqui.</small></div><a class="btn b" href="#/aula/ini-1">Começar</a></div>
 <div class="kps" style="display:contents"><div class="pn kp">${ic("clap")}<b>${total}</b><span>videoaulas</span></div><div class="pn kp">${ic("check")}<b>${FREE.filter(a=>S.done[a.id]).length}<small>/${total}</small></b><span>já assistidas</span></div><div class="pn kp">${ic("play")}<b>${mods}</b><span>módulos</span></div></div></div>
 <div class="srch mt">${ic("search")}<input readonly placeholder="Buscar aula, módulo ou professor" ${LK("aula")}></div>
 <div class="rows mt" id="modlist">${MODS.map(md=>{const o=openMods.has(md.id);const fr=md.aulas.filter(a=>a.free).length;return`<div class="acc ${o?"open":""}" style="--c:${md.c}"><button class="acch" data-mod="${md.id}" aria-expanded="${o}">${ic("chevr","i chev")}<span>${esc(md.n)}</span>${fr?'<span class="free">grátis</span>':""}<span class="n">${md.aulas.filter(a=>S.done[a.id]).length}/${md.aulas.length}</span></button><div class="coll"><div><div class="ls">${md.aulas.map(liHTML).join("")}</div></div></div></div>`}).join("")}</div>`};

const liHTML=a=>{const lk=!a.free,cur=CUR&&a===CUR&&ROUTE==="aula",dn=S.done[a.id];
 const st=lk?`<span class="stt lk">${ic("lock")}</span>`:cur?`<span class="stt pl"><span class="eq"><i></i><i></i><i></i></span></span>`:dn?`<span class="stt ok">${ic("check")}</span>`:`<span class="stt pl">${ic("play")}</span>`;
 return`<button class="li tap ${lk?"lk":""} ${cur?"cur":""}" data-aula="${a.id}"><span class="tb" style="background-image:url(${a.th})"><span>${lk?ic("lock"):ic("playf")}</span></span><span class="tx"><b>${esc(a.t)}</b><small>${a.free?'<span class="free">grátis</span>':""}${ic("clock")}${a.d}</small></span>${st}</button>`};

const MCOL={"Direito Administrativo":C.da,"Direito Constitucional":C.dc,"Direito Penal":C.dp,"Direito Processual Penal":C.dpp,"Direitos Humanos":"#f472b6","Informática":C.inf,"Legislação da Guarda Municipal":C.lgm,"Legislação Extravagante":"#a3e635","Legislação Penal Especial":C.lpe,"Língua Portuguesa":C.lp,"Matemática":"#facc15"};
V.flashcards=()=>`${ph("Flashcards · "+CS(),"Flashcards","Veja a pergunta, tente lembrar, vire o cartão e diga como foi. O que você erra volta logo; o que você sabe volta com folga. Revisar um pouco todo dia fixa mais do que um dia só.")}
 <div class="pn today"><div class="t"><span class="lbl">Para revisar hoje</span><div class="big">0</div><p>Nada vencendo hoje. Escolha um baralho abaixo para estudar cartões novos.</p></div><button class="btn b" ${LK("flash")}>${ic("play")}Revisar o que vence hoje</button></div>
 <div class="srch mt">${ic("search")}<input readonly placeholder="Buscar baralho ou matéria" ${LK("flash")}></div>
 ${(window.FLASH||[]).map(g=>`<div class="sech" style="--c:${MCOL[g.n]||"#3ecf9a"}"><b>${esc(g.n)}</b><span>${esc(g.c)}</span></div><div class="rows">${g.d.map(([t,a,q])=>`<div class="row deck" style="--c:${MCOL[g.n]||"#3ecf9a"}"><div class="t"><b>${esc(t)}</b><small>${a?"Das aulas":"Da apostila interativa"} · ${q} cartões · novo</small></div><button class="btn b sm" ${LK("flash",t)}>${ic("play")}Estudar</button></div>`).join("")}</div>`).join("")}`;
V.mapas=()=>`${ph("Mapas mentais · "+CS(),"Mapas mentais","O assunto inteiro numa página só, para ver o todo antes de estudar e revisar na véspera. Toque no mapa para ampliar.")}
 <div class="srch">${ic("search")}<input readonly placeholder="Buscar mapa ou matéria" ${LK("mapa")}></div>
 ${(window.MAPAS||[]).map(g=>`<div class="sech" style="--c:${MCOL[g.n]||"#3ecf9a"}"><b>${esc(g.n)}</b><span>${esc(g.c)}</span></div><div class="maps" style="--c:${MCOL[g.n]||"#3ecf9a"}">${g.d.map(([t,st])=>`<button class="mapc tap" ${LK("mapa",t)}><span class="th">${ic("doc")}</span><b>${esc(t)}</b>${st?`<small>${esc(st)}</small>`:""}</button>`).join("")}</div>`).join("")}`;

const LEIS=[["CF/88","Constituição da República Federativa do Brasil de 1988","432 artigos · 1988"],["Código Penal","Decreto-Lei nº 2.848, de 7 de dezembro de 1940 (Código Penal)","434 artigos · 1940"],["Código de Processo Penal","Decreto-Lei nº 3.689, de 3 de outubro de 1941 (Código de Processo Penal)","846 artigos · 1941"],["CTB","Lei nº 9.503, de 23 de setembro de 1997 (Código de Trânsito Brasileiro)","391 artigos · 1997"],["ECA","Lei nº 8.069, de 13 de julho de 1990 (Estatuto da Criança e do Adolescente)","329 artigos · 1990"],["Estatuto do Desarmamento","Lei nº 10.826, de 22 de dezembro de 2003 (Estatuto do Desarmamento)","43 artigos · 2003"],["Lei Maria da Penha","Lei nº 11.340, de 7 de agosto de 2006 (Lei Maria da Penha)","57 artigos · 2006"],["Lei de Drogas","Lei nº 11.343, de 23 de agosto de 2006 (Lei de Drogas)","100 artigos · 2006"],["Organizações Criminosas","Lei nº 12.850, de 2 de agosto de 2013 (Organizações Criminosas)","36 artigos · 2013"],["Estatuto Geral das Guardas Municipais","Lei nº 13.022, de 8 de agosto de 2014 (Estatuto Geral das Guardas Municipais)","23 artigos · 2014"],["SUSP","Lei nº 13.675, de 11 de junho de 2018 (Sistema Único de Segurança Pública)","56 artigos · 2018"],["Abuso de Autoridade","Lei nº 13.869, de 5 de setembro de 2019 (Abuso de Autoridade)","46 artigos · 2019"],["Nova Lei de Licitações","Lei nº 14.133, de 1º de abril de 2021 (Licitações e Contratos Administrativos)","196 artigos · 2021"],["Estatuto dos Servidores de São Gonçalo","Lei Municipal de São Gonçalo nº 1.416, de 21 de dezembro de 2022","309 artigos · 2022"],["Estatuto da Guarda Municipal de São Gonçalo","Lei Municipal de São Gonçalo nº 1.625, de maio de 2026","161 artigos · 2026"],["Crimes de Racismo","Lei nº 7.716, de 5 de janeiro de 1989 (Crimes de Racismo)","27 artigos · 1989"],["Prisão Temporária","Lei nº 7.960, de 21 de dezembro de 1989 (Prisão Temporária)","7 artigos · 1989"],["Crimes Hediondos","Lei nº 8.072, de 25 de julho de 1990 (Crimes Hediondos)","13 artigos · 1990"],["Improbidade Administrativa","Lei nº 8.429, de 2 de junho de 1992 (Improbidade Administrativa)","35 artigos · 1992"],["Juizados Especiais","Lei nº 9.099, de 26 de setembro de 1995 (Juizados Especiais)","99 artigos · 1995"],["Lei de Tortura","Lei nº 9.455, de 7 de abril de 1997 (Crimes de Tortura)","4 artigos · 1997"],["Crimes Ambientais","Lei nº 9.605, de 12 de fevereiro de 1998 (Crimes Ambientais)","87 artigos · 1998"],["Lavagem de Dinheiro","Lei nº 9.613, de 3 de março de 1998 (Lavagem de Dinheiro)","32 artigos · 1998"],["Processo Administrativo","Lei nº 9.784, de 29 de janeiro de 1999 (Processo Administrativo Federal)","80 artigos · 1999"]];
V.leis=()=>`${ph("Vade-mécum · "+CS(),"Leis","As leis do edital do seu curso, com o texto integral. Busque pelo artigo ou por uma palavra, marque o que importa e escreva as suas anotações.")}
 <div class="srch">${ic("search")}<input readonly placeholder="Buscar lei (ex.: Maria da Penha, CTB, 9.099)" ${LK("lei")}></div>
 <div class="leis mt">${LEIS.map(([g,t,s])=>`<button class="lei tap" ${LK("lei",t)}><span class="tg">${g}</span><span class="t"><b>${t}</b><small>${s}</small></span><span class="bk">${ic("bookmark")}</span></button>`).join("")}</div>`;

const ED=[["lp","13 tópicos · 80 questões","7/13",54,87],["dc","13 tópicos · 49 questões","6/13",46,92],["dp","11 tópicos · 54 questões · em foco","6/11",55,71,1],["dpp","6 tópicos · 30 questões","3/6",50,87],["da","12 tópicos · 60 questões","6/12",50,86],["lpe","13 tópicos · 94 questões","6/13",46,76],["lgm","4 tópicos · 196 questões","3/4",75,90],["inf","11 tópicos · 62 questões · em foco","5/11",45,74,1]];
const ring=(p,col,lab)=>{const r=46,c=2*Math.PI*r;return`<div class="ring"><svg viewBox="0 0 112 112"><circle cx="56" cy="56" r="${r}" stroke="rgba(255,255,255,.08)"/><circle cx="56" cy="56" r="${r}" stroke="${col}" stroke-dasharray="${c*p/100} ${c}" stroke-linecap="round"/></svg><div class="v"><b>${p}%</b><small>${lab}</small></div></div>`};
V.edital=()=>`${ph("Edital verticalizado · "+CS(),"Seu edital, tópico por tópico","Cada tópico mostra quanto cai no seu concurso, quanto você já treinou e quanto acerta. Marque o que já estudou e tire do plano o que não precisa: o ciclo se ajusta sozinho.",`<button class="btn" ${LK("edital")}>${ic("sliders")}Matérias e nível</button>`)}
 <div class="etop g"><div class="pn prt">${ring(73,"#3ecf7a","prontidão")}<div class="t"><h3>${ic("target")}Prontidão para a prova</h3><p>Um número só para saber como você está: junta quanto do edital você já treinou com o seu acerto em cada matéria.</p><small>229 de 625 questões das suas 8 matérias · 83% de acerto</small></div></div>
 <div class="k4"><div class="pn"><b style="color:var(--gr)">31</b><span>tópicos dominados</span></div><div class="pn"><b style="color:#ff7b6e">2</b><span>pontos fracos</span></div><div class="pn"><b>41</b><span>ainda não iniciados</span></div><div class="pn"><b>42<small>/83</small></b><span>tópicos treinados</span></div></div></div>
 <div class="chips mt">${["Tudo","Pontos fracos","Não iniciados","Em evolução","Dominados"].map((c,i)=>`<button class="chip ${i?"":"on"}" ${i?LK("edital",c):""}>${c}</button>`).join("")}</div>
 <div class="rows mt">${ED.map(([m,s,x,tr,ac,st])=>`<div class="row erow" style="--c:${C[m]}"><span class="chev">${ic("chevr")}</span><div class="t"><b>${MAT[m]}</b><small>${s}</small></div><div class="tr2"><span class="lbl" style="font-size:8.5px">Treinado</span><span class="bar"><i style="width:${tr}%"></i></span><span>${x}</span></div><div class="ac"><small>ACERTO</small>${ac}%</div><div class="bt"><span class="pill ok">Indo bem</span><button class="star ${st?"on":""}" ${LK("edital",MAT[m])} aria-label="Favoritar">${ic("star")}</button><button class="btn sm" ${LK("questoes",MAT[m])}>${ic("play")}Treinar</button></div></div>`).join("")}</div>`;

const QS=[["lp",80,13,30,87],["dc",49,13,26,92],["dp",54,11,28,71],["dpp",30,6,15,87],["da",60,12,36,86],["lpe",94,13,33,76],["lgm",196,4,30,90],["inf",62,11,31,74]];
V.questoes=()=>`${ph("","Questões",`625 questões no padrão da ${BANCA()}: provas oficiais da banca e inéditas no estilo dela, todas com gabarito comentado.`,`<div class="segs"><button class="on">Matéria e tópico</button><button ${LK("questoes")}>Concurso</button><button ${LK("questoes")}>Filtro completo</button></div>`)}
 <div class="pn qtop"><div><span class="lbl">Resolvidas</span><b>229 <small>de 625</small></b><div class="bar" style="margin-top:6px;max-width:150px"><i style="width:37%"></i></div></div><div><span class="lbl">Acerto</span><b class="g2">83%</b><span class="s">189 acertos</span></div><div><span class="lbl">Faltam</span><b>396</b><span class="s">questões novas</span></div><button class="btn b" ${LK("questoes","Treino rápido")}>${ic("bolt")}Treino rápido · 10 questões</button></div>
 <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:14px 0 10px"><div class="chips"><button class="chip on">Meu edital · ${CS()} <span class="n">8</span></button><button class="chip" ${LK("questoes")}>Todas as matérias <span class="n">8</span></button></div><div class="srch" style="flex:1;max-width:250px;min-width:200px">${ic("search")}<input readonly placeholder="Buscar matéria ou tópico" ${LK("questoes")}></div></div>
 <p class="note">${CO().banca?`A banca de ${CS()} é a <b>${CO().banca}</b>: aqui você treina só com as provas dela e com questões inéditas escritas no mesmo estilo.`:`Assim que a banca de ${CS()} for definida, as questões passam a seguir o estilo dela.`}</p>
 <div class="rows mt">${QS.map(([m,q,a,f,p])=>`<div class="row qrow" style="--c:${C[m]}"><span class="chev">${ic("chevr")}</span><div class="t"><b>${MAT[m]}</b><small>${q} questões · ${a} assuntos</small></div><div class="pr"><span class="bar"><i style="width:${f/q*100}%"></i></span><span>${f}/${q}</span><span class="pct ${p>=80?"g":"y"}">${p}%</span></div><button class="btn sm" ${LK("questoes",MAT[m])}>${ic("play")}Resolver</button></div>`).join("")}</div>`;

const FILA=[["Língua Portuguesa › Coesão e coerência","Leia o texto a seguir: Os mares na bijuteria Iesa Rodrigues Se existe um setor, além do jeans e da moda praia, em que o Brasil faz tendências de estilo…",1],["Direito Penal › Ilicitude e excludentes","Em um assalto a uma agência bancária, os criminosos mantinham clientes como reféns e ameaçavam agredi-los. O policial militar Marcos, observados os re…",0],["Informática › Internet e navegadores","No que diz respeito aos formatos de arquivos, duas extensões válidas e empregadas para imagens e figuras em sites na internet são:",1],["Legislação da Guarda Municipal › Estatuto Geral das Guardas Municipais (Lei 13.022/2014)","Após forte temporal, uma equipe da guarda municipal chega a um bairro alagado em que a Defesa Civil já atua. Nos termos do art. 5º, VIII, da Lei nº 13…",1],["Informática › Sistemas operacionais","Um usuário do sistema operacional MS Windows 10 BR precisa percorrer os aplicativos fixados na barra de tarefas, focando neles um por um, sem utilizar…",0],["Língua Portuguesa › Ortografia e acentuação","Texto I Brasil cria roupa contra a covid Pesquisadores brasileiros produziram um tecido capaz de inativar o novo coronavírus. Os testes preliminares,…",0],["Direito Penal › Teoria do crime","A omissão pode ser geradora de responsabilidade criminal quando o agente omisso estiver, nos termos das exigências do Código Penal, na posição de:",0]];
V.revisao=()=>`${ph("","Revisão de erros","Toda questão que você erra volta para você em 1, 3, 7, 15, 30 e 60 dias, até virar acerto garantido.")}
 <div class="pn rvh">${ic("brain")}<div class="t"><b>10 questões para revisar hoje</b><small>Leva poucos minutos e é o que mais fixa o conteúdo.</small></div><button class="btn b" ${LK("revisao")}>${ic("play")}Começar revisão</button></div>
 <div class="k3 mt"><div class="pn"><span class="h">${ic("refresh")}Na fila de revisão</span><b>55</b></div><div class="pn"><span class="h">${ic("cal")}Para hoje</span><b style="color:var(--am)">10</b></div><div class="pn"><span class="h">${ic("check")}Erros que viraram acerto</span><b style="color:var(--gr)">0</b><small>acertou em todas as etapas</small></div></div>
 <div class="rgrid g mt"><div class="pn pd"><b style="display:flex;gap:8px;align-items:center">${ic("cal")}Próximos 7 dias</b><div class="b7">${[["Dom",21],["Seg",10],["Ter",5],["Qua",3],["Qui",3],["Sex",3],["Sáb",0]].map(([d,v])=>`<div><em>${v||""}</em><i style="height:${v?Math.max(8,v/21*100):2}%"></i><span>${d}</span></div>`).join("")}</div></div>
 <div class="pn pd"><b style="display:flex;gap:8px;align-items:center">${ic("brain")}Como funciona</b><ol class="how"><li>Errou uma questão? Ela entra aqui sozinha, para o dia seguinte.</li><li>Acertou na revisão? Ela volta mais tarde: 1, 3, 7, 15, 30, 60 dias.</li><li>Errou de novo? Recomeça do primeiro passo.</li><li>Acertou todas as etapas? Ela sai da fila como dominada.</li></ol></div></div>
 <div class="pn fila mt"><div class="hd"><b>Questões na fila</b><button class="btn sm" ${LK("revisao")}>${ic("play")}Revisar todas (55)</button></div>${FILA.map(([m,t,d])=>`<button class="qf" ${LK("revisao",m)}><span class="m">${m}</span><p>${t}</p><span class="s"><span class="dots">${[0,1,2,3,4,5].map(i=>`<i class="${i<d?"on":""}"></i>`).join("")}</span><span class="hj">Hoje</span></span></button>`).join("")}</div>`;

V.discursiva=()=>`${ph("Discursiva · "+CS(),"Discursiva","Treine a escrita no formato da prova: tema, texto motivador, rascunho cronometrado e correção por critérios, com nota e comentários em cada parágrafo.")}
 <div class="k3"><div class="pn"><span class="h">${ic("pen")}Temas disponíveis</span><b>24</b></div><div class="pn"><span class="h">${ic("check")}Corrigidas</span><b>0</b></div><div class="pn"><span class="h">${ic("clock")}Tempo sugerido</span><b>40<small style="font-size:12px"> min</small></b></div></div>
 <div class="disc mt">${[["Segurança pública e o papel das Guardas Municipais","Dissertativo-argumentativo · 20 a 30 linhas"],["Ordem pública e convivência nos espaços urbanos","Dissertativo-argumentativo · 20 a 30 linhas"],["Tecnologia e proteção de dados na administração pública","Dissertativo-argumentativo · 20 a 30 linhas"],["Violência contra a mulher: prevenção e acolhimento","Dissertativo-argumentativo · 20 a 30 linhas"],["Ética no serviço público","Dissertativo-argumentativo · 20 a 30 linhas"]].map(([t,s],i)=>`<div class="pn dcard"><div class="top"><span class="lbl">Tema ${String(i+1).padStart(2,"0")}</span><span class="tag te">Novo</span></div><b>${t}</b><p>${s}</p><div class="ft"><span>Correção em até 72 h</span><button class="btn b sm" ${LK("discursiva",t)}>${ic("pen")}Escrever</button></div></div>`).join("")}</div>`;

V.mentor=()=>`${ph("","Fale com o Mentor","Tire dúvidas sobre <b>como estudar</b>: organização, método, desânimo, adaptação às metas. Dúvida de matéria ou de questão vai pelo botão “Reportar”, dentro da aula, questão ou apostila.")}
 <div class="pn mbox" style="max-width:682px"><div class="mwarn">Na demonstração o envio fica desligado. Com o seu acesso, a equipe responde por aqui.</div><b style="font-size:13px">Sua dúvida</b> <small class="mu" style="font-size:11px">${CO().full}</small>
 <textarea class="mt" readonly placeholder="Ex.: Trabalho o dia todo e só consigo estudar à noite. Como encaixo as metas da semana sem me atrasar?" ${LK("mentor")}></textarea><div style="text-align:right;font:500 10px var(--fm);color:var(--mu)">0/2000</div>
 <div class="ft"><button class="btn sm" ${LK("mentor")}>${ic("mic")}Gravar áudio</button><button class="btn sm" ${LK("mentor")}>${ic("clip")}Anexar imagem ou PDF</button></div>
 <label><input type="checkbox" ${LK("mentor")} onclick="return false"> Quero que o <b>Ismael</b> responda pessoalmente</label>
 <div class="sendrow"><button class="btn b" ${LK("mentor")} style="opacity:.7">${ic("send")}Enviar dúvida</button><small>Áudio até 3:00 · anexos até 10 MB (imagem ou PDF)</small></div></div>
 <h3 style="font-size:16px;margin:24px 0 0">Suas dúvidas</h3><div class="mempty"><span class="icb">${ic("chat")}</span><b>Nenhuma dúvida ainda</b><p>Quando você mandar a primeira, ela e a resposta ficam guardadas aqui.</p></div>`;

V.simulados=()=>`${ph("","Simulados","Treine no clima da prova: cronômetro correndo, gabarito só no final. Marque se respondeu com certeza, dúvida ou no chute e veja no fim o que você sabe de verdade.")}
 <div class="segs"><button class="on">Do meu concurso</button><button ${LK("simulado")}>Provas anteriores</button><button ${LK("simulado")}>Monte o seu</button><button ${LK("simulado")}>Histórico (2)</button></div>
 <div class="simh"><h3>Simulados ${CS()}</h3><p>Como a prova: 15 de Língua Portuguesa, 20 de Noções de Direito, 15 de Legislação Extravagante, 20 de Conhecimentos Específicos, 10 de Informática. 4h00, nota com o peso do edital. Todo aluno faz a mesma prova.</p></div>
 <div class="sims">${[1,2,3,4,5].map(n=>{const best=n===1?"69%":n===2?"80%":null;return`<button class="simc tap" ${LK("simulado","Simulado 0"+n)}><div class="im" style="background-image:url(${CO().id==="sg"?`img/sim${n}.webp`:CO().img})"><span class="k">${CO().full}</span><h4>SIMULADO <span>0${n}</span></h4><p>${CS()} · ${CO().s}</p><div class="nums"><div><small>QUESTÕES</small><b>80</b></div><div><small>TEMPO</small><b>4h00</b></div><div><small>MATÉRIAS</small><b>8</b></div></div></div>
 <div class="bd"><b>Simulado 0${n} · ${CS()}</b><div class="inf"><span>${ic("doc")}80 questões</span><span>${ic("clock")}4h00</span><span class="bnc">${BANCA()}</span></div><div class="ft"><span class="${n===2?"best":""}">${best?`${ic("trophy")} Melhor nota: ${best}`:"Ainda não feito"}</span><span class="btn sm">${best?"Refazer":"Fazer"} →</span></div></div></button>`}).join("")}</div>`;

V.cadernos=()=>`${ph("","Cadernos","Guarde listas de questões para estudar do seu jeito.",`<button class="btn b" ${LK("caderno")}>${ic("plus")}Novo caderno</button>`)}
 <p class="mu" style="font-size:12.5px;font-weight:600;margin-bottom:10px">Automáticos</p>
 <div class="cads">${[["star","Favoritas","Questões que você marcou com estrela","14 questões","93% de acerto"],["xc","Questões que errei","Sua última tentativa foi erro","40 questões","0% de acerto"],["edit","Com anotação","Questões em que você escreveu algo","0 questões",""]].map(([i,t,p,q,a])=>`<div class="pn cad"><span class="icb">${ic(i)}</span><b>${t}</b><p>${p}</p><div class="r"><span>${q}</span><button class="btn sm" ${LK("caderno",t)}>${ic("play")}Resolver</button></div>${a?`<p class="r2">${a}</p>`:""}</div>`).join("")}</div>
 <p class="mu" style="font-size:12.5px;font-weight:600;margin:18px 0 10px">Meus cadernos</p>
 <div class="cads"><div class="pn cad"><div class="top"><span class="icb" style="background:rgba(47,107,255,.14);color:var(--blt);border-color:rgba(47,107,255,.3)">${ic("note")}</span><span class="ac"><button ${LK("caderno")} aria-label="Editar">${ic("edit")}</button><button ${LK("caderno")} aria-label="Excluir">${ic("trash")}</button></span></div><b>Direito Penal que eu errei</b><p>Criado em 02 de dez · 8 questões</p><div class="r"><span>8/8 feitas · 0%</span><button class="btn b sm" ${LK("caderno","Direito Penal que eu errei")}>${ic("play")}Continuar</button></div></div></div>`;

const contCard=()=>{const p=S.pos["ini-1"]||0,T=2033,pc=Math.min(100,Math.round(p/T*100));return `<a class="pn cont tap" href="#/aula/ini-1"><span class="cpl">${ic("play")}</span><div class="ct"><span class="lbl">${p>5?"Continue de onde parou":"Comece por aqui"}</span><b>Aborto</b><small>Aula gratuita · ${p>5?`parou em ${fmt(p)} de 33:53`:"33:53 · liberada para você"}</small><div class="cbar"><i style="width:${Math.max(pc,p>5?2:0)}%"></i></div></div><span class="btn b sm">${p>5?"Continuar":"Assistir"} ${ic("right")}</span></a>`};
const ccard=(c,big)=>`<button class="cc tap ${c.id===CO().id?"cur":""}" data-course="${c.id}" style="background-image:url(${c.img})">${c.id===CO().id?`<span class="seu"><i></i>Seu curso</span>`:""}<span class="cct">${c.pre?`<em>${c.pre}</em>`:""}<h4>${c.n}</h4><small>${c.s}</small></span></button>`;
V.cursos=()=>{const c=CO();return `${ph("","Cursos","Cada concurso do Instituto Souto tem a própria área: edital, questões das matérias, provas anteriores e plano do dia. Na demonstração, todos os cursos ficam com as funções limitadas.")}
 <section class="chero"><div class="chbg" style="background-image:url(${c.id==="sg"?"img/curso-hero.webp":c.img})"></div>${BR()?`<img class="br" src="${BR()}" alt="" width="56" height="73">`:""}<span class="eb" style="color:#c9ccd3">Você está estudando</span><h2>${c.full}</h2><p>${c.full} · ${c.banca?"Banca "+c.banca:"Banca a definir"}</p><div class="nums"><div><b>69%</b><small>prontidão</small></div><div><b>229</b><small>questões feitas</small></div><div><b>83%</b><small>de acerto</small></div></div><div class="r"><a class="btn b" href="#/metas">${ic("qlist")}Ir para o plano de hoje</a><button class="btn" data-open="cmod">Trocar de curso</button></div></section>
 ${["Polícia Militar","Polícia Penal","Guarda Municipal","Socioeducativo"].map(g=>{const cs=COURSES.filter(x=>x.cat===g);return`<div class="cgrp"><h3>${g}</h3><span>${cs.length} curso${cs.length>1?"s":""}</span></div><div class="ccs">${cs.map(x=>ccard(x)).join("")}</div>`}).join("")}`};
V.desempenho=()=>{const ev=[[22,52,10],[23,80,20],[24,48,30],[25,14,6],[26,82,12],[27,6,3],[28,30,8],[29,58,20],[30,78,18],[1,70,12],[2,72,8],[3,52,40],[4,60,20],[5,0,0]];
 return `${demoNote()}${ph("","Desempenho","Onde você está forte, onde precisa reforçar e como está evoluindo.",`<div class="segs"><button class="on">Todo o período</button><button ${LK("desempenho")}>Este mês</button><button ${LK("desempenho")}>30 dias</button><button ${LK("desempenho")}>7 dias</button></div>`)}
 <div class="k4d"><div class="pn"><span class="h">${ic("target")}Questões resolvidas</span><b>229</b><small>253 tentativas no total</small></div><div class="pn"><span class="h">${ic("gauge")}Acerto geral</span><b style="color:var(--gr)">75%</b><small>189 acertos</small></div><div class="pn"><span class="h">${ic("clock")}Tempo médio</span><b>1 min 17s</b><small>por questão</small></div><div class="pn"><span class="h">${ic("flame")}Sequência</span><b style="color:var(--am)">13 dias</b><small>estudando sem parar</small></div></div>
 <div class="dgrid g mt"><div class="pn evo"><div class="hd"><b>${ic("chart")}Evolução</b><div class="segs"><button ${LK("desempenho")}>7 dias</button><button class="on">14 dias</button><button ${LK("desempenho")}>30 dias</button></div></div><div class="sbars">${ev.map(([d,a,e])=>`<div><span class="st" style="height:${a+e}%">${e?`<i style="height:${e/(a+e)*100}%;background:#f37a6f"></i>`:""}<i style="flex:1;background:#2fbf6a"></i></span><span>${String(d).padStart(2,"0")}</span></div>`).join("")}</div><div class="lgd"><span style="--c:#2fbf6a">Acertos</span><span style="--c:#f37a6f">Erros</span></div></div>
 <div class="pn ac2"><div class="hd"><b>${ic("gauge")}Acerto geral</b></div><div class="ringw">${ring(75,"#3ecf7a","de acerto")}</div><div class="difs">${[["Fácil",86,"#3ecf7a"],["Média",71,"#3ecf7a"],["Difícil",60,"#e8a83c"]].map(([n,p,c])=>`<div><span>${n}</span><span class="bar"><i style="width:${p}%;background:${c}"></i></span><b>${p}%</b></div>`).join("")}</div></div></div>
 <div class="dgrid2 g mt"><div class="pn ref"><div class="hd">${ic("down")}Onde reforçar</div>${[["Violência doméstica (Maria da Penha)","Legislação Penal Especial · 2/6 acertos",33],["Processo administrativo","Direito Administrativo · 1/3 acertos",33],["Culpabilidade","Direito Penal · 2/5 acertos",40],["Segurança da informação","Informática · 3/7 acertos",43],["Ilicitude e excludentes","Direito Penal · 2/4 acertos",50]].map(([t,s,p])=>`<div class="rf"><div><b>${t}</b><small>${s}</small></div><span class="pct ${p<50?"r":"y"}">${p}%</span><button class="btn sm" ${LK("questoes",t)}>${ic("play")}Treinar</button></div>`).join("")}</div>
 <div class="pn pat"><b style="display:flex;gap:8px;align-items:center;font-size:13.5px">${ic("award")}Patente</b><div class="r"><span class="bd2">${ic("award")}</span><div style="flex:1"><b>3º Sargento</b><small>1.890 XP · 10 XP por acerto</small><div class="bar" style="margin:8px 0 4px"><i style="width:94%"></i></div><small>Faltam 100 XP para 2º Sargento</small></div></div><span class="lbl" style="letter-spacing:.04em;text-transform:none;font-size:11px;font-family:var(--fb);font-weight:600;color:var(--tx2)">Atividade nas últimas semanas</span><div class="heat">${Array.from({length:126},(_,i)=>{const col=i%18;return`<i class="${col>=16?(i%3?"a":"b"):""}"></i>`}).join("")}</div></div></div>
 <div class="pn notas mt"><b style="display:flex;gap:8px;align-items:center;font-size:13.5px">${ic("trophy")}Notas nos simulados</b><div class="nbars"><i><b style="height:69%;background:#e8a83c"></b></i><i><b style="height:80%;background:#3ecf7a"></b></i></div><div style="display:flex;gap:20px;margin-top:6px;font:500 10px var(--fm);color:var(--mu)"><span style="width:30px;text-align:center">S01</span><span style="width:30px;text-align:center">S02</span></div></div>`};

V.comousar=()=>`${ph("Como usar","Como usar a plataforma","Um caminho simples para estudar todo dia sem precisar decidir o que fazer.")}
 <div class="howto">${[["Comece pela meta do dia","Em Metas, siga as atividades na ordem: teoria, questões e revisão já vêm intercaladas."],["Assista às aulas do módulo","Em Aulas, cada módulo guarda o ponto onde você parou."],["Estude pela apostila","Leia o capítulo, faça os testes rápidos e grife o que importa."],["Treine com questões da banca","Em Questões, resolva por matéria e tópico no padrão da Instituto Selecon."],["Revise os erros","Tudo o que você erra volta em Revisão nos dias certos."],["Meça com simulados","Faça o simulado completo e veja o resultado por matéria em Desempenho."]].map(([t,p],i)=>`<div class="pn hstep"><span class="n">${i+1}</span><div><b>${t}</b><p>${p}</p></div></div>`).join("")}</div>`;

/* ================= PLAYER ================= */
let CUR=FREE.find(a=>a.id===S.last)||FREE[0],ROUTE=null,ptab=mob()?"aulas":"coment",sortBy="rel",replyTo=null;
const omods=md=>{const fr=MODS.filter(m=>m!==md&&m.aulas.some(a=>a.free));const rest=MODS.filter(m=>m!==md&&!m.aulas.some(a=>a.free)).slice(0,5);
 return `<p class="osub">Outros módulos</p><div class="omods">${[...fr,...rest].map(m=>{const f=m.aulas.find(a=>a.free);return`<button class="omod tap" style="--c:${m.c}" ${f?`data-aula="${f.id}"`:LK("aula",m.n)}><span>${esc(m.n)}</span>${f?'<span class="free" style="flex:none">grátis</span>':`<small>${m.aulas.length} aulas</small>`}${ic(f?"playf":"lock")}</button>`}).join("")}</div>`};
V.aula=()=>{const a=CUR,md=a.mod,i=md.aulas.indexOf(a),gi=ALL.indexOf(a),nx=ALL[gi+1],pv=ALL[gi-1],dn=S.done[a.id],rt=(S.rate||{})[a.id]||0;
 return `<div class="pgrid"><div class="pv">
 <div class="phead"><a class="ib tap" href="#/aulas" aria-label="Voltar para as aulas">${ic("left")}</a><div><span class="crumb"><span>${esc(md.n)}</span>·<span>Ismael Souto</span></span><h2>${esc(md.n)}</h2></div></div>
 <div class="stage"><div class="player loading" id="pl"><video id="vd" playsinline webkit-playsinline preload="metadata"></video><div class="shade"></div>
  <div class="dt l" id="dtl"><span>${ic("back10")}10 s</span></div><div class="dt r" id="dtr"><span>${ic("fwd10")}10 s</span></div>
  <div class="ptop"><span class="ptag">Aula gratuita</span></div>
  <button class="pbig" id="big" aria-label="Reproduzir"><svg><use href="#i-playf"/></svg></button>
  <div class="pui"><div class="seek" id="seek" role="slider" aria-label="Posição do vídeo" tabindex="0"><div class="tr"><div class="bf" id="bf"></div><div class="pr" id="pr"></div></div><div class="th" id="th"></div></div>
  <div class="prow"><button class="ib fill" id="pp" aria-label="Reproduzir">${ic("playf")}</button><span class="ptime" id="tm">0:00 / 0:00</span><span class="psp"></span>${a.srcHD?`<button class="pspeed hdq ${S.hd?"on":""}" id="hdq" aria-label="Qualidade do vídeo">${S.hd?"HD":"SD"}</button>`:""}<button class="pspeed" id="spd">1x</button><button class="ib" id="fsb" aria-label="Tela cheia">${ic("fs")}</button></div></div>
  <div class="skel"></div><div class="endc" id="endc"></div></div></div>
 <div class="pinfo">
  <div class="pctl"><div class="segs spd" role="group" aria-label="Velocidade">${speeds.map((v,k)=>`<button class="${k===si?"on":""}" data-spd="${k}">${String(v).replace(".",",")}x</button>`).join("")}</div>
  <div class="pnv"><button class="btn sm" data-aula="${pv?pv.id:""}" ${pv?"":"disabled"}>${ic("left")}Anterior</button><button class="btn b sm" data-aula="${nx?nx.id:""}" ${nx?"":"disabled"}>Próxima ${nx&&!nx.free?ic("lock"):ic("right")}</button></div></div>
  <p class="keys"><kbd>Espaço</kbd> toca e pausa · <kbd>←</kbd><kbd>→</kbd> pulam 10 s · <kbd>F</kbd> tela cheia · <kbd>&lt;</kbd><kbd>&gt;</kbd> velocidade</p>
  <h1 class="ltit">${esc(a.t)}</h1>
  <div class="pmeta"><span><img src="img/avatar-ismael.webp" alt="" width="22" height="22">Prof. Ismael Souto</span><span>${ic("clock")}${a.d}</span><span>Aula ${i+1} de ${md.aulas.length}</span></div>
  <div class="viewbox"><span class="live"></span><div class="pcl-viewers">
<svg xmlns="http://www.w3.org/2000/svg" width="29" height="22" viewBox="0 0 29 22" fill="none"><g><path class="olho" d="M25.7203 9.69622C26.3156 10.4749 26.3156 11.5262 25.7203 12.3036C23.8451 14.7516 19.3462 19.7919 14.0936 19.7919C8.84105 19.7919 4.3421 14.7516 2.46691 12.3036C2.17726 11.9308 2.02002 11.4721 2.02002 10.9999C2.02002 10.5278 2.17726 10.0691 2.46691 9.69622C4.3421 7.2483 8.84105 2.20801 14.0936 2.20801C19.3462 2.20801 23.8451 7.2483 25.7203 9.69622Z" stroke="#fff" stroke-width="2.15313" stroke-linecap="round" stroke-linejoin="round"></path><path class="pupila" d="M14.0937 14.7679C16.1746 14.7679 17.8616 13.0809 17.8616 10.9999C17.8616 8.91891 16.1746 7.23193 14.0937 7.23193C12.0127 7.23193 10.3257 8.91891 10.3257 10.9999C10.3257 13.0809 12.0127 14.7679 14.0937 14.7679Z" stroke="#fff" stroke-width="2.15313" stroke-linecap="round" stroke-linejoin="round"></path></g></svg>
  <div class="usuarios"><div id="numberViewer">${VIEW.n}</div></div><div class="texto">assistindo agora</div></div></div>${gateHTML()}
  <div class="pn fin mt"><b>Terminou de assistir?</b><p>Conclua para somar na meta, no resumo e nos pontos.</p><button class="btn b fbtn ${dn?"ok":""}" data-done>${ic("check")}${dn?"Aula concluída":"Concluir aula"}</button></div>
  <div class="pn mats mt"><b>Materiais da aula</b><p>Apostila, questões e mapa mental desta aula ficam liberados no combo.</p>
   <button class="mrow tap" ${LK("apostila",md.n)}><span class="mi2">${ic("book")}</span><span><b>Apostila do capítulo</b><small>PDF e versão interativa</small></span>${ic("lock")}</button>
   <button class="mrow tap" ${LK("questoes",md.n)}><span class="mi2">${ic("target")}</span><span><b>Questões desta aula</b><small>No padrão da ${BANCA()}</small></span>${ic("lock")}</button>
   <button class="mrow tap" ${LK("mapa",md.n)}><span class="mi2">${ic("tree")}</span><span><b>Todos os mapas mentais</b><small>Por matéria</small></span>${ic("lock")}</button></div>
  <div class="pn rate mt"><b>Avalie esta aula</b><div class="stars2">${[1,2,3,4,5].map(n=>`<button data-rate="${n}" class="${n<=rt?"on":""}" aria-label="${n} estrela${n>1?"s":""}">${ic("star")}</button>`).join("")}</div></div>
  <button class="pn rep mt tap" ${LK("reportar",a.t)}><span class="mi2" style="color:#e8a83c">${ic("flag")}</span><span><b>Reportar problema nesta aula</b><small>Sem áudio, travando, erro no conteúdo ou dúvida. Vai com o minuto em que você está.</small></span>${ic("right")}</button>
 </div>
 <div class="ptabs" role="tablist"><button class="ptab" data-t="aulas">Aulas</button><button class="ptab" data-t="coment">Comentários <span class="ct" id="cct">0</span></button><button class="ptab" data-t="sobre">Sobre</button></div>
 <section class="pane" id="p-aulas"><div class="ls" style="padding:0">${md.aulas.map(liHTML).join("")}</div>${omods(md)}<a class="btn mt" style="width:100%" href="#/aulas">${ic("clap")}Ver todos os módulos</a></section>
 <section class="pane" id="p-coment"><div class="composer" id="composer"><div class="rto" id="rto">Respondendo a <b id="rton"></b><button id="rtx" aria-label="Cancelar resposta">${ic("x")}</button></div><div class="crow"><span id="cav">${uav()}</span><textarea class="cin" id="cin" rows="1" placeholder="Comente algo…" maxlength="600" aria-label="Escreva um comentário"></textarea><button class="send tap" id="send" disabled>${ic("send")}Publicar</button></div></div><div id="clist"></div><div class="cpad"></div></section>
 <section class="pane about" id="p-sobre"><p>${esc(a.desc||"")}</p><h4>Nesta aula</h4><ul class="chk">${(a.pts||[]).map(p=>`<li>${ic("check")}<span>${esc(p)}</span></li>`).join("")}</ul><div class="pn prof"><img src="img/avatar-ismael.webp" alt="" width="52" height="52"><div><b>Prof. Ismael Souto</b><small>Instrutor · Carreiras Policiais</small></div></div></section>
 </div>
 <aside class="pn pside"><div class="hd"><b>${esc(md.n)}</b><small>${md.aulas.length} aula${md.aulas.length>1?"s":""}</small></div><div class="ls">${md.aulas.map(liHTML).join("")}</div>${omods(md)}<div style="padding:0 14px 14px"><a class="btn sm" style="width:100%" href="#/aulas">Todos os módulos</a></div></aside></div>`};

/* contador "assistindo agora": começa em 5 e sobe de 2 em 2 até 15, depois oscila entre 15 e 16 */
const VIEW={n:5,up:1};
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const vtick=()=>{if(VIEW.up){VIEW.n+=2;if(VIEW.n>=15){VIEW.n=15;VIEW.up=0}}else{VIEW.n=Math.max(11,Math.min(19,VIEW.n+[-2,-1,1,2,1,-1][rnd(0,5)]))}
 const el=document.getElementById("numberViewer");if(el){el.textContent=VIEW.n;el.classList.remove("bump");void el.offsetWidth;el.classList.add("bump")}setTimeout(vtick,VIEW.up?4000:rnd(2200,3800))};setTimeout(vtick,4000);
/* player */
let vd,pl,hideT,dragging=false,endT,speeds=[1,1.25,1.5,2],si=0;
const setPP=()=>{const p=!vd.paused;pl.classList.toggle("playing",p);$("#pp").innerHTML=ic(p?"pause":"playf");$("#big").innerHTML=`<svg><use href="#i-${p?"pause":"playf"}"/></svg>`;document.body.classList.toggle("paused",!p)};
const showUI=()=>{pl.classList.remove("idle");clearTimeout(hideT);if(!vd.paused)hideT=setTimeout(()=>{if(!dragging)pl.classList.add("idle")},2600)};
const upd=()=>{const d=vd.duration||0,t=vd.currentTime||0,p=d?t/d*100:0;$("#pr").style.width=p+"%";$("#th").style.left=p+"%";$("#tm").textContent=`${fmt(t)} / ${fmt(d)}`;try{if(vd.buffered.length)$("#bf").style.width=vd.buffered.end(vd.buffered.length-1)/d*100+"%"}catch(e){}};
const setSpd=k=>{si=Math.max(0,Math.min(speeds.length-1,k));if(vd)vd.playbackRate=speeds[si];const b=$("#spd");if(b)b.textContent=String(speeds[si]).replace(".",",")+"x";$$("[data-spd]").forEach(x=>x.classList.toggle("on",+x.dataset.spd===si))};
const toggle=()=>{if(vd.paused)vd.play().catch(()=>{});else vd.pause()};
const slowNet=()=>{try{const c=navigator.connection;return !!(c&&(c.saveData||/(^|-)2g|3g/.test(c.effectiveType||"")))}catch(e){return false}};
if(S.hd==null)S.hd=innerWidth>=1024&&!slowNet()?1:0;
const vsrc=a=>a.srcHD&&S.hd?a.srcHD:a.src;
const initPlayer=auto=>{vd=$("#vd");pl=$("#pl");const V0=vd;const a=CUR;pl.style.backgroundImage=`url(${a.poster||a.th})`;vd.poster=a.poster||a.th;vd.src=vsrc(a);vd.playbackRate=speeds[si];$("#spd").textContent=speeds[si]+"x";
 vd.addEventListener("loadedmetadata",()=>{if(vd!==V0)return;pl.classList.remove("loading");const p=S.pos[a.id];if(p&&p<vd.duration-3)vd.currentTime=p;upd();if(auto)vd.play().catch(()=>{})},{once:true});
 setTimeout(()=>pl&&pl.classList.remove("loading"),2500);
 vd.addEventListener("play",()=>{if(vd!==V0)return;setPP();showUI()});vd.addEventListener("pause",()=>{if(vd!==V0)return;setPP();showUI();S.pos[a.id]=vd.currentTime;save()});
 let lastT=0;vd.addEventListener("timeupdate",()=>{if(vd!==V0)return;if(!dragging)upd();const ct=vd.currentTime;if(!vd.paused&&ct>lastT&&ct-lastT<1.6&&a.free){S.w=(S.w||0)+(ct-lastT);gateTick()}lastT=ct});vd.addEventListener("seeked",()=>{if(vd!==V0)return;lastT=vd.currentTime});vd.addEventListener("progress",()=>{if(vd===V0)upd()});
 vd.addEventListener("waiting",()=>{if(vd===V0)pl.classList.add("loading")});vd.addEventListener("playing",()=>{if(vd===V0)pl.classList.remove("loading")});
 vd.addEventListener("ended",()=>{if(vd!==V0)return;S.pos[a.id]=0;if(!S.done[a.id]){S.done[a.id]=1;save();afterDone()}endCard()});
 $("#big").onclick=e=>{e.stopPropagation();toggle()};$("#pp").onclick=e=>{e.stopPropagation();toggle()};
 const hq=$("#hdq");if(hq)hq.onclick=e=>{e.stopPropagation();const t=vd.currentTime,pz=vd.paused;S.hd=S.hd?0:1;save();hq.textContent=S.hd?"HD":"SD";hq.classList.toggle("on",!!S.hd);pl.classList.add("loading");vd.src=vsrc(a);vd.playbackRate=speeds[si];vd.addEventListener("loadedmetadata",()=>{vd.currentTime=t;pl.classList.remove("loading");if(!pz)vd.play().catch(()=>{})},{once:true});toast(S.hd?"Qualidade HD (1080p)":"Qualidade leve (720p)")};
 $("#spd").onclick=e=>{e.stopPropagation();setSpd((si+1)%speeds.length);showUI()};
 $("#fsb").onclick=e=>{e.stopPropagation();if(document.fullscreenElement||document.webkitFullscreenElement){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
  if(pl.requestFullscreen)pl.requestFullscreen().then(()=>{try{screen.orientation.lock("landscape").catch(()=>{})}catch(e){}}).catch(()=>vd.webkitEnterFullscreen&&vd.webkitEnterFullscreen());else if(pl.webkitRequestFullscreen)pl.webkitRequestFullscreen();else if(vd.webkitEnterFullscreen)vd.webkitEnterFullscreen()};
 let last=0,tapT;
 pl.onclick=e=>{if(e.target.closest(".pui,.pbig,.endc"))return;const now=Date.now(),r=pl.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;
  if(now-last<300&&(x<.38||x>.62)){clearTimeout(tapT);vd.currentTime=Math.max(0,Math.min((vd.duration||0)-.1,vd.currentTime+(x<.5?-10:10)));const d=$(x<.5?"#dtl":"#dtr");d.classList.remove("on");void d.offsetWidth;d.classList.add("on");upd();last=0;return}
  last=now;clearTimeout(tapT);tapT=setTimeout(()=>{if(matchMedia("(hover:hover)").matches){toggle();return}if(pl.classList.contains("idle")||vd.paused)showUI();else pl.classList.add("idle")},260)};
 pl.onmousemove=showUI;
 const seek=$("#seek");const seekTo=x=>{const r=seek.getBoundingClientRect(),p=Math.max(0,Math.min(1,(x-r.left)/r.width));if(vd.duration){vd.currentTime=p*vd.duration;$("#pr").style.width=p*100+"%";$("#th").style.left=p*100+"%";$("#tm").textContent=`${fmt(p*vd.duration)} / ${fmt(vd.duration)}`}};
 seek.onpointerdown=e=>{e.stopPropagation();dragging=true;seek.classList.add("drag");seek.setPointerCapture(e.pointerId);seekTo(e.clientX);showUI()};
 seek.onpointermove=e=>{if(dragging)seekTo(e.clientX)};
 seek.onpointerup=seek.onpointercancel=()=>{dragging=false;seek.classList.remove("drag");showUI()};
 seek.onclick=e=>e.stopPropagation();
 seek.onkeydown=e=>{if(e.key==="ArrowRight")vd.currentTime+=5;if(e.key==="ArrowLeft")vd.currentTime-=5};
 setPP()};
const endCard=()=>{const nx=ALL[ALL.indexOf(CUR)+1],ec=$("#endc");if(!ec)return;
 if(!nx||!nx.free){ec.innerHTML=`<div class="box"><small>${ic("lock")} Próxima aula · exclusiva do combo</small><b>${nx?esc(nx.t):"Fim das aulas liberadas"}</b><div class="r"><button class="btn b" ${LK("aula",nx&&nx.t)}>Desbloquear</button><button class="btn" data-replay>Rever aula</button></div></div>`;ec.classList.add("on");return}
 let n=5;const draw=()=>ec.innerHTML=`<div class="box"><small>Próxima aula em ${n} s</small><b>${esc(nx.t)}</b><div class="r"><button class="btn b" data-aula="${nx.id}">${ic("playf")}Assistir agora</button><button class="btn" data-cancel>Cancelar</button></div></div>`;
 draw();ec.classList.add("on");endT=setInterval(()=>{n--;if(n<=0){clearInterval(endT);go("aula/"+nx.id,true)}else draw()},1000)};

/* comentários */
const cmsOf=id=>{const now=Date.now();const base=(SEED[id]||[]).map(c=>({...c,t:now+c.t,rep:(c.rep||[]).map(r=>({...r,t:now+r.t}))}));const mine=S.cm[id]||[];
 return [...base,...mine.filter(c=>!c.to)].map(c=>({...c,rep:[...(c.rep||[]),...mine.filter(r=>r.to===c.id)]}))};
const avH=(c,sm)=>c.me&&S.user?(S.user.photo?`<span class="av ${sm?"sm":""}"><img src="${S.user.photo}" alt=""></span>`:`<span class="av ${sm?"sm":""}" style="--c:#2f6bff">${esc(S.user.name[0].toUpperCase())}</span>`):c.staff?`<span class="av ${sm?"sm":""}"><img src="img/avatar-ismael.webp" alt=""></span>`:`<span class="av ${sm?"sm":""}" style="--c:${c.c}">${esc(c.n[0])}</span>`;
const cmH=(c,sm,nw)=>{const lk=S.likes[c.id],l=(c.l||0)+(lk?1:0);return`<div class="cm ${nw===c.id?"new":""}" id="c-${c.id}">${avH(c,sm)}<div class="cb"><div class="ch"><b>${esc(c.n)}</b>${c.staff?'<span class="bdg">Equipe</span>':""}${c.me?'<span class="bdg me">Você</span>':""}<time>${ago(c.t)}</time></div><p class="ctx">${esc(c.txt)}</p><div class="ca"><button class="${lk?"liked":""}" data-like="${c.id}">${ic("heart")}${l||"Curtir"}</button>${sm?"":`<button data-reply="${c.id}" data-rn="${esc(c.n)}">${ic("reply")}Responder</button>`}</div>${!sm&&c.rep.length?`<div class="reps">${c.rep.map(r=>cmH({...r,rep:[]},1,nw)).join("")}</div>`:""}</div></div>`};
const renderCm=nw=>{const el=$("#clist");if(!el)return;let cs=cmsOf(CUR.id);const n=cs.reduce((s,c)=>s+1+c.rep.length,0);$("#cct").textContent=n;
 cs.sort(sortBy==="rel"?(a,b)=>((b.l||0)+(b.me?99:0))-((a.l||0)+(a.me?99:0)):(a,b)=>b.t-a.t);
 el.innerHTML=`<div class="ctop"><h3>${n} comentário${n===1?"":"s"}</h3><div class="segs"><button class="${sortBy==="rel"?"on":""}" data-sort="rel">Relevantes</button><button class="${sortBy==="new"?"on":""}" data-sort="new">Recentes</button></div></div>`+(cs.length?cs.map(c=>cmH(c,0,nw)).join(""):`<div class="empty"><b style="display:block;color:var(--tx)">Ninguém comentou ainda</b>Tire sua dúvida ou deixe uma anotação sobre esta aula.</div>`)};
const setReply=(id,n)=>{replyTo=id;$("#rto").classList.toggle("on",!!id);$("#rton").textContent=n||"";if(id)$("#cin").focus()};
const autosize=()=>{const t=$("#cin");t.classList.toggle("has",!!t.value);t.style.height="auto";t.style.height=Math.min(140,t.scrollHeight)+"px";$("#send").disabled=!t.value.trim()};
const publish=()=>{const v=$("#cin").value.trim();if(!v)return;if(!S.user){openAcct(true);return}const c={id:"m"+Date.now(),n:S.user.name,photo:S.user.photo,me:1,c:"#2a2a2e",t:Date.now(),txt:v,l:0};if(replyTo)c.to=replyTo;(S.cm[CUR.id]=S.cm[CUR.id]||[]).push(c);save();
 $("#cin").value="";autosize();setReply(null);$("#cin").blur();if(!c.to)sortBy="new";renderCm(c.id);buzz();toast("Comentário publicado");const el=document.getElementById("c-"+c.id);el&&el.scrollIntoView({behavior:"smooth",block:"start"})};
const setTab=t=>{ptab=t;$$(".ptab").forEach(b=>b.classList.toggle("on",b.dataset.t===t));$$(".pane").forEach(p=>p.classList.toggle("on",p.id==="p-"+t));$("#composer").classList.toggle("on",t==="coment");document.body.classList.toggle("ctab",t==="coment"&&innerWidth<640)};

/* ================= BLOQUEIO ================= */
const LOCK={
 aula:["Aula exclusiva do combo","Essa aula é do Combo Reta Final","Esta aula faz parte do Combo Reta Final. Garanta o combo para liberar esta e todas as outras videoaulas da GM de São Gonçalo."],
 metas:["Plano de metas","Suas metas ficam liberadas no combo","As metas semanais montam o seu dia: teoria, questões e revisão na ordem certa até a prova. Liberadas no Combo Reta Final."],
 jornada:["Jornada de metas","Acompanhe cada semana até a prova","A jornada mostra o seu acerto em cada meta e o andamento de cada matéria. Liberada no Combo Reta Final."],
 apostila:["Apostilas interativas","A teoria do edital, direta ao ponto","As apostilas trazem teoria objetiva, testes rápidos, flashcards e as pegadinhas que a banca costuma cobrar."],
 pdf:["PDF da apostila","Baixe e estude no papel","O PDF de cada capítulo fica disponível para baixar no Combo Reta Final."],
 flash:["Flashcards","Memorize com repetição espaçada","Os baralhos de cada matéria voltam nos dias certos para você não esquecer o que estudou."],
 mapa:["Mapas mentais","O assunto inteiro numa página","Os mapas mentais de cada matéria ficam liberados no Combo Reta Final."],
 lei:["Vade-mécum","As leis do edital com o texto integral","Busque artigos, marque o que importa e anote nas leis do seu edital."],
 edital:["Edital verticalizado","Saiba exatamente o que falta estudar","Cada tópico do edital mostra quanto você treinou e quanto acerta. Liberado no Combo Reta Final."],
 questoes:["Banco de questões","Treine no padrão da Selecon","As questões por matéria e tópico, com gabarito comentado, fazem parte do Combo Reta Final."],
 revisao:["Revisão de erros","Transforme erro em acerto","Cada questão errada volta em 1, 3, 7, 15, 30 e 60 dias até você dominar o assunto."],
 discursiva:["Discursiva","Treine a escrita com correção","Os temas com correção por critérios ficam liberados no combo."],
 mentor:["Fale com o Mentor","Tire dúvidas sobre como estudar","Com o seu acesso, a equipe responde por aqui as dúvidas de organização e método."],
 simulado:["Simulados com diagnóstico","Descubra onde você perde pontos","Os simulados no formato da prova mostram o seu acerto em cada disciplina e o que revisar primeiro."],
 reportar:["Reportar problema","Fale direto com a equipe","Com o seu acesso, você reporta qualquer problema da aula e a equipe responde por aqui, com o minuto exato em que você estava."],
 caderno:["Cadernos","Monte listas de questões do seu jeito","Os cadernos de questões ficam liberados no Combo Reta Final."],
 curso:["Cursos","Sua área de estudo completa","Cada curso tem edital, questões, provas anteriores e plano do dia."],
 desempenho:["Desempenho","Veja onde você está forte e fraco","O painel completo de desempenho fica liberado no Combo Reta Final."],
 ranking:["Ranking","Compare o seu resultado","O ranking mensal fica liberado no Combo Reta Final."],
 prova:["Contagem regressiva",`Faltam ${dias} dias para a prova`,"Marque a data da prova e acompanhe a contagem regressiva no seu plano."],
 oferta:["Combo Reta Final · GM São Gonçalo","Libere a plataforma completa",`Faltam ${dias} dias para a prova. Leve todas as aulas, apostilas, simulados, questões e o plano de estudos.`],
};
const stack=[];let skipPop=0;
const openLayer=(id,rep)=>{if(stack.includes(id))return;stack.push(id);$("#scrim").classList.add("on");const el=$("#"+id);el.classList.add("on");el.setAttribute("aria-hidden","false");document.body.classList.toggle("lock",id!=="ntf");try{rep?history.replaceState({layer:id},""):history.pushState({layer:id},"")}catch(e){}};
const closeLayer=(id,fromPop)=>{const i=stack.indexOf(id);if(i<0)return;stack.splice(i,1);const el=$("#"+id);el.classList.remove("on");el.setAttribute("aria-hidden","true");el.style.transform="";if(!stack.length){$("#scrim").classList.remove("on");document.body.classList.remove("lock")}if(!fromPop){skipPop++;try{history.back()}catch(e){skipPop=0}}};
const closeAll=()=>[...stack].reverse().forEach(id=>closeLayer(id));
addEventListener("popstate",e=>{if(skipPop>0){skipPop--;return}const top=stack[stack.length-1];if(top){closeLayer(top,true);return}});
const openLock=(k,name)=>{const L=LOCK[k]||LOCK.oferta;buzz();
 $("#sbody").innerHTML=`<div class="lockhero"><div class="lockic">${ic(k==="oferta"?"gift":"lock")}</div><span class="eb">${esc(L[0])}</span><h2 id="sh-t">${esc(L[1])}</h2><p>${esc(L[2])}</p>${name?`<span class="lpill">${ic("lock")}<span>${esc(name)}</span></span>`:""}</div>
 <ul class="inc"><li>${ic("check")}Todas as ${total} videoaulas</li><li>${ic("check")}Pacote de Simulados com diagnóstico</li><li>${ic("check")}Apostilas Interativas do edital</li><li>${ic("check")}Banco de Questões no padrão Selecon</li><li>${ic("check")}Plano de Estudos Individualizado</li></ul>
 <div class="price"><s>R$ 179,60</s><b><small>R$</small> 79,90</b><em>-55%</em></div><p class="pnote">Pagamento único no PIX ou cartão</p>
 ${S.course!=="sg"?`<p class="pnote" style="margin-top:8px">Nesta demonstração, o combo disponível é o da GM de São Gonçalo.</p>`:""}<div class="trust"><span>${ic("bolt")}Acesso imediato</span><span>${ic("shield")}Garantia de 7 dias</span><span>${ic("lock")}Compra segura</span></div>`;
 $("#sbody").scrollTop=0;const sw=stack.includes("side")||stack.includes("ntf");if(sw)[...stack].forEach(id=>closeLayer(id,true));openLayer("sheet",sw);setTimeout(()=>$("#sheet .sx").focus({preventScroll:true}),350)};
// arrastar para fechar a folha
(()=>{const sh=$("#sheet");let y0=null,dy=0;
 sh.addEventListener("touchstart",e=>{if(innerWidth>=640)return;if(e.target.closest(".sbody")&&$("#sbody").scrollTop>0)return;y0=e.touches[0].clientY;dy=0;sh.classList.add("drag")},{passive:true});
 sh.addEventListener("touchmove",e=>{if(y0==null)return;dy=Math.max(0,e.touches[0].clientY-y0);if(dy>0){sh.style.transform=`translateY(${dy}px)`;if(e.cancelable&&dy>6)e.preventDefault()}},{passive:false});
 const end=()=>{if(y0==null)return;sh.classList.remove("drag");if(dy>100)closeLayer("sheet");else sh.style.transform="";y0=null};sh.addEventListener("touchend",end);sh.addEventListener("touchcancel",end)})();
// deslizar para fechar o menu lateral
(()=>{const sd=$("#side");let x0=null,y0=0,dx=0,ax=null;
 sd.addEventListener("touchstart",e=>{if(!mob())return;x0=e.touches[0].clientX;y0=e.touches[0].clientY;dx=0;ax=null},{passive:true});
 sd.addEventListener("touchmove",e=>{if(x0==null)return;const mx=e.touches[0].clientX-x0,my=e.touches[0].clientY-y0;if(!ax)ax=Math.abs(mx)>Math.abs(my)+4?"x":Math.abs(my)>6?"y":null;if(ax!=="x")return;dx=Math.min(0,mx);sd.style.transition="none";sd.style.transform=`translateX(${dx}px)`},{passive:true});
 sd.addEventListener("touchend",()=>{if(x0==null)return;sd.style.transition="";if(dx<-80)closeLayer("side");else sd.style.transform="";x0=null})})();


/* ================= PORTÃO DOS 20 SEGUNDOS ================= */
const GATE=20;
const gateHTML=()=>S.unl?"":`<div class="gate" id="gate"><span class="gi">${ic("lock")}</span><div class="gt"><b>Para navegar pelo sistema, assista pelo menos ${GATE} segundos do vídeo</b><div class="gbar"><i id="gfill" style="width:${Math.min(100,(S.w||0)/GATE*100)}%"></i></div><small id="gleft">Faltam ${Math.max(0,Math.ceil(GATE-(S.w||0)))} s · depois a navegação é liberada, com limitações</small></div></div>`;
let gsave=0;
const gateTick=()=>{if(S.unl)return;const f=$("#gfill"),l=$("#gleft");if(f)f.style.width=Math.min(100,S.w/GATE*100)+"%";if(l)l.textContent=`Faltam ${Math.max(0,Math.ceil(GATE-S.w))} s · depois a navegação é liberada, com limitações`;
 if(++gsave%4===0)save();if(S.w>=GATE)unlock()};
const unlock=()=>{S.unl=1;save();document.body.classList.remove("gated");const g=$("#gate");if(g){g.classList.add("ok");g.innerHTML=`<span class="gi">${ic("check")}</span><div class="gt"><b>Navegação liberada</b><small>Entre em qualquer área do menu para ver como funciona. O conteúdo completo é liberado no combo.</small></div>`}
 buzz();gnote(`<b>Navegação liberada</b><p>Explore o sistema, com conteúdo limitado.</p><div class="gr"><a class="btn b sm" href="#/metas">Explorar</a><button class="btn sm" data-gx>Continuar aula</button></div>`,{ic:"check",t:7000})};
const gated=r=>!S.unl&&r&&r!=="aula";
const gateBlock=()=>{const g=$("#gate");if(g){g.classList.remove("shake");void g.offsetWidth;g.classList.add("shake")}
 toast(`Assista ${Math.max(1,Math.ceil(GATE-(S.w||0)))} s da aula para liberar a navegação`);if(vd&&vd.paused)vd.play().catch(()=>{})};

/* ================= NOTIFICAÇÕES (vidro) ================= */
let gnT;
const gnote=(html,o={})=>{const n=$("#gnote");n.innerHTML=`<span class="gni">${ic(o.ic||"bell")}</span><div class="gnb">${html}</div><button class="gnx" data-gx aria-label="Fechar">${ic("x")}</button>`;n.classList.remove("on");void n.offsetWidth;n.classList.add("on");clearTimeout(gnT);gnT=setTimeout(()=>n.classList.remove("on"),o.t||9000)};
const afterDone=()=>gnote(`<b>Aula concluída!</b><p>Navegue pelo sistema e veja o que você ganha.</p><div class="gr"><a class="btn b sm" href="#/metas">Navegar</a></div>`,{ic:"trophy",t:8000});
const leaveNote=()=>gnote(`<b>Sua aula grátis continua aqui</b><div class="gr"><a class="btn b sm" href="#/aula/ini-1">${ic("playf")}Voltar para a aula</a></div>`,{ic:"playf",t:6000});

/* ================= CONTA DO VISITANTE ================= */
let pendingPub=false,acctPhoto=null;
const openAcct=pend=>{pendingPub=!!pend;acctPhoto=S.user&&S.user.photo||null;
 $("#abody").innerHTML=`<div class="lockhero"><div class="lockic">${ic("help")}</div><span class="eb">${S.user?"Sua conta":"Crie sua conta grátis"}</span><h2 id="ac-t">${S.user?"Editar perfil":"Entre para comentar"}</h2><p>Coloque seu nome e uma foto para aparecer nos comentários das aulas.</p></div>
 <div class="afrm"><label class="aph tap" title="Escolher foto"><span id="aprev">${acctPhoto?`<img src="${acctPhoto}" alt="">`:ic("plus")}</span><input type="file" accept="image/*" id="afile" hidden><small>${acctPhoto?"Trocar foto":"Adicionar foto"}</small></label>
 <label class="afl"><span class="lbl">Seu nome</span><input id="aname" maxlength="40" autocomplete="name" placeholder="Como quer aparecer" value="${esc(S.user&&S.user.name||"")}"></label>
 <button class="cta" id="asave" style="min-height:54px;font-size:15px">${S.user?"Salvar":"Criar minha conta"}</button><p class="pnote mt">Conta de demonstração: fica salva só neste aparelho.</p></div>`;
 openLayer("acct");setTimeout(()=>{const n=$("#aname");n&&!mob()&&n.focus()},350)};
const shrink=(file,cb)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const W=240,sc=Math.min(1,W/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext("2d").drawImage(im,0,0,c.width,c.height);cb(c.toDataURL("image/jpeg",.82))};im.src=r.result};r.readAsDataURL(file)};
document.addEventListener("change",e=>{if(e.target.id==="afile"&&e.target.files[0]){shrink(e.target.files[0],u=>{acctPhoto=u;$("#aprev").innerHTML=`<img src="${u}" alt="">`})}
 if(e.target.id==="pfile"&&e.target.files[0]){shrink(e.target.files[0],u=>{S.user=Object.assign(S.user||{name:"Visitante"},{photo:u});save();paintUser();render()})}});
const saveAcct=()=>{const n=$("#aname").value.trim();if(n.length<2){$("#aname").focus();toast("Digite seu nome");return}S.user={name:n,photo:acctPhoto};save();closeLayer("acct");paintUser();toast(pendingPub?"Conta criada. Publicando seu comentário…":"Conta salva");if(pendingPub){pendingPub=false;setTimeout(publish,250)}else if(ROUTE==="perfil"||ROUTE==="metas")render()};
const paintUser=()=>{$$("[data-uav]").forEach(el=>el.innerHTML=uav());const nm=S.user?S.user.name:"Lucas Andrade";$$("[data-uname]").forEach(el=>el.textContent=nm);const c=$("#cav");if(c)c.innerHTML=uav()};

/* ================= TROCAR DE CURSO ================= */
let cfil="Todos";
const drawCmod=()=>{$("#cgrid").innerHTML=COURSES.filter(c=>cfil==="Todos"||c.cat===cfil).map(c=>ccard(c)).join("");$$("#cchips .chip").forEach(b=>b.classList.toggle("on",b.dataset.cf===cfil))};
const setCourse=id=>{S.course=id;save();closeLayer("cmod");toast("Curso alterado: "+CS());render()};

/* ================= PERFIL ================= */
V.perfil=()=>`${ph("","Meu perfil","Seus dados e o progresso da demonstração.")}
 <div class="pn pfh"><label class="pfav tap">${S.user&&S.user.photo?`<img src="${S.user.photo}" alt="">`:`<span>${esc((S.user&&S.user.name||"L")[0].toUpperCase())}</span>`}<input type="file" accept="image/*" id="pfile" hidden><em>${ic("plus")}</em></label><div><b>${esc(S.user?S.user.name:"Lucas Andrade")}</b><small>${CO().full} · ${S.user?"conta de demonstração":"aluno fictício"}</small><button class="btn sm mt" data-acct>${S.user?"Editar nome e foto":"Criar minha conta"}</button></div></div>
 <div class="pn pwarn mt"><span class="icb">${ic("refresh")}</span><div><b>Este perfil está com um progresso de demonstração</b><p>Metas, desempenho, patente e sequência mostram como o sistema fica depois de duas semanas de estudo. Ao garantir o combo, o progresso é renovado: você começa do zero e conquista o seu próprio progresso.</p><button class="btn b sm mt" data-lk="oferta">${ic("bolt")}Garantir meu combo</button></div></div>
 <div class="gk mt"><div class="gkc g1"><span class="lbl">Desempenho · demo</span><b>75%</b><small>189 acertos em 253</small></div><div class="gkc g2"><span class="lbl">Questões · demo</span><b>253</b><small>resolvidas</small></div><div class="gkc g3"><span class="lbl">Horas · demo</span><b>27h 21min</b><small>estudadas</small></div><div class="gkc g4"><span class="lbl">Patente · demo</span><b>3º Sgt</b><small>13 dias de sequência</small></div></div>`;

const posHint=()=>{const h=$("#dhint"),a=$(".nva");if(!h||!a||mob())return;const r=a.getBoundingClientRect();h.style.left=(r.right+14)+"px";h.style.top=(r.top+r.height/2)+"px";h.style.visibility=r.top<0||r.bottom>innerHeight?"hidden":"visible"};
addEventListener("resize",posHint);
/* ================= ROTEADOR ================= */
const go=(r,auto)=>{if(location.hash==="#/"+r)render(auto);else{AUTO=auto;location.hash="#/"+r}};
let AUTO=false;
let lastLeave=0,conteudoP=null;
const needConteudo=()=>conteudoP||(conteudoP=new Promise(r=>{const sc=document.createElement("script");sc.src="js/conteudo.js?v=1796488309";sc.onload=r;sc.onerror=r;document.head.appendChild(sc)}));
const render=auto=>{auto=auto||AUTO;AUTO=false;clearInterval(endT);const prev=ROUTE;
 let r=(location.hash.replace(/^#\/?/,"")||"aula").split("/");let name=r[0];
 if(gated(name)&&V[name]){gateBlock();name="aula";r=["aula","ini-1"];try{history.replaceState(null,"","#/aula/ini-1")}catch(e){}}
 if(name==="aula"){const a=BYID[r[1]]||CUR;if(!a.free){openLock("aula",a.t);name="aulas"}else{if(vd&&!vd.paused&&CUR)S.pos[CUR.id]=vd.currentTime;CUR=a;S.last=a.id;save()}}
 if(!V[name])name="aula";
 if((name==="flashcards"||name==="mapas")&&!window.FLASH){$("#main").innerHTML='<div class="sk" style="height:46px;width:60%;margin:20px 0"></div><div class="sk" style="height:300px;border-radius:16px"></div>';needConteudo().then(()=>render());return}
 ROUTE=name;[...stack].forEach(id=>{if(id!=="sheet")closeLayer(id,true)});
 document.body.classList.toggle("onaula",name==="aula");document.body.classList.toggle("gated",!S.unl);
 if(prev==="aula"&&name!=="aula"&&S.unl&&!S.done["ini-1"]&&Date.now()-lastLeave>45000){lastLeave=Date.now();setTimeout(leaveNote,700)}
 drawNav(name);
 if(vd){const o=vd;vd=null;try{o.pause();o.removeAttribute("src");o.load()}catch(e){}}
 const m=$("#main");m.innerHTML=`<div class="view">${V[name]()}</div>`;
 document.body.classList.remove("ctab");
 if(name!=="aula")animView(m);
 posHint();if(name==="aula"){$("#gnote").classList.remove("on");initPlayer(auto);renderCm();setTab(mob()?ptab:(ptab==="aulas"?"coment":ptab))}
 scrollTo(0,0)};
addEventListener("hashchange",()=>render());
/* baixa flashcards e mapas em segundo plano para abrirem na hora */
addEventListener("load",()=>setTimeout(()=>{(window.requestIdleCallback||setTimeout)(()=>needConteudo())},2500));
/* animações de entrada: blocos surgem ao rolar e números contam */
const RM=matchMedia("(prefers-reduced-motion:reduce)");let revIO=null;
const countUp=el=>{const tn=[...el.childNodes].find(n=>n.nodeType===3&&/\d/.test(n.textContent));if(!tn)return;const m=tn.textContent.match(/^(\s*)(\d{1,3}(?:\.\d{3})*|\d+)(.*)$/s);if(!m)return;
 const end=parseInt(m[2].replace(/\./g,""),10),dot=m[2].includes("."),t0=performance.now(),D=Math.min(1300,600+end*2);
 const f=v=>dot?v.toLocaleString("pt-BR"):String(v);
 const step=t=>{const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);tn.textContent=m[1]+f(Math.round(end*e))+m[3];if(k<1)requestAnimationFrame(step)};tn.textContent=m[1]+f(0)+m[3];requestAnimationFrame(step)};
const animView=root=>{if(RM.matches||!("IntersectionObserver" in window))return;
 if(revIO)revIO.disconnect();
 revIO=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;revIO.unobserve(el);el.classList.add("in");
  el.querySelectorAll(".big,.gkc>b,.k4d b,.k3 b,.kp b,.qtop b").forEach(n=>{if(!n.dataset.cu){n.dataset.cu=1;countUp(n)}});
  setTimeout(()=>el.classList.remove("rv","in"),1400)}),{rootMargin:"0px 0px -4% 0px",threshold:0});
 const sel=".view>*,.view .sgrid>*,.view .gk>*,.view .trow,.view .cc,.view .row,.view .acc,.view .k4d>*,.view .lei,.view .mapc,.view .simc";
 const seen=new Map();const vh=innerHeight;root.querySelectorAll(sel).forEach(el=>{if(el.offsetHeight>vh*.9)return;const p=el.parentElement;const i=seen.get(p)||0;seen.set(p,i+1);el.classList.add("rv");el.style.setProperty("--rd",Math.min(i,8)*55+"ms");revIO.observe(el)})};

/* ================= EVENTOS ================= */
document.addEventListener("click",e=>{const t=e.target;
 const ln=t.closest('a[href^="#/"]');if(ln){const rr=ln.getAttribute("href").slice(2).split("/")[0];if(gated(rr)){e.preventDefault();[...stack].forEach(id=>closeLayer(id,true));gateBlock();return}}
 if(t.closest("[data-gx]")){$("#gnote").classList.remove("on");return}
 const crs=t.closest("[data-course]");if(crs){if(stack.includes("cmod")||ROUTE==="cursos"||ROUTE==="metas"){setCourse(crs.dataset.course)}return}
 const cf=t.closest("[data-cf]");if(cf){cfil=cf.dataset.cf;drawCmod();return}
 if(t.closest("[data-acct]")){openAcct(false);return}
 if(t.closest("#asave")){saveAcct();return}
 const lk=t.closest("[data-lk]");if(lk){e.preventDefault();openLock(lk.dataset.lk,lk.dataset.n);return}
 const au=t.closest("[data-aula]");if(au){const a=BYID[au.dataset.aula];if(!a)return;if(!a.free){openLock("aula",a.t);return}if(ROUTE==="aula"&&a===CUR){scrollTo({top:0,behavior:"smooth"});return}go("aula/"+a.id,true);return}
 const md=t.closest("[data-mod]");if(md){const id=md.dataset.mod,box=md.parentElement,o=!box.classList.contains("open");box.classList.toggle("open",o);md.setAttribute("aria-expanded",o);o?openMods.add(id):openMods.delete(id);return}
 const op=t.closest("[data-open]");if(op){const id=op.dataset.open;if(id==="cmod"){cfil="Todos";drawCmod()}if(stack.includes(id))closeLayer(id);else{if(id==="ntf"&&stack.includes("side"))closeLayer("side",true);openLayer(id)}return}
 if(t.closest("[data-close]")){const top=stack[stack.length-1];top&&closeLayer(top);return}
 if(t.closest("#scrim")){const top=stack[stack.length-1];top&&closeLayer(top);return}
 const tb=t.closest(".ptab");if(tb){setTab(tb.dataset.t);const tabs=$(".ptabs"),y=tabs.getBoundingClientRect().top,st=parseFloat(getComputedStyle(tabs).top)||0;if(y<st-1)scrollTo({top:scrollY+y-st,behavior:"smooth"});return}
 if(t.closest("[data-done]")){const was=S.done[CUR.id];S.done[CUR.id]=was?0:1;save();const b=t.closest("[data-done]");b.classList.toggle("ok",!!S.done[CUR.id]);b.innerHTML=ic("check")+(S.done[CUR.id]?"Aula concluída":"Concluir aula");if(S.done[CUR.id]){buzz();toast("Aula concluída");if(CUR.free)setTimeout(afterDone,600)}return}
 const sp=t.closest("[data-spd]");if(sp){setSpd(+sp.dataset.spd);return}
 const rtb=t.closest("[data-rate]");if(rtb){S.rate=S.rate||{};S.rate[CUR.id]=+rtb.dataset.rate;save();$$("[data-rate]").forEach(x=>x.classList.toggle("on",+x.dataset.rate<=S.rate[CUR.id]));buzz();toast("Obrigado pela avaliação");return}
 const like=t.closest("[data-like]");if(like){S.likes[like.dataset.like]=!S.likes[like.dataset.like];save();renderCm();buzz();return}
 const rp=t.closest("[data-reply]");if(rp){setReply(rp.dataset.reply,rp.dataset.rn);return}
 const so=t.closest("[data-sort]");if(so){sortBy=so.dataset.sort;renderCm();return}
 if(t.closest("#send")){publish();return}
 if(t.closest("#rtx")){setReply(null);return}
 if(t.closest("[data-cancel]")){clearInterval(endT);$("#endc").classList.remove("on");return}
 if(t.closest("[data-replay]")){$("#endc").classList.remove("on");vd.currentTime=0;vd.play().catch(()=>{});return}
 if(t.closest("[data-theme-t]")){S.theme=S.theme==="light"?"dark":"light";document.documentElement.dataset.theme=S.theme;save();$$("#thl,[data-thl]").forEach(x=>x.textContent=S.theme==="light"?"Tema escuro":"Tema claro");return}
 if(t.closest("[data-reset]")){S={done:{},likes:{},cm:{},pos:{},theme:S.theme,last:"ini-1",course:"sg",unl:0,w:0,user:null};paintUser();save();CUR=FREE[0];toast("Demonstração reiniciada");go("aula/ini-1");return}
});
document.addEventListener("input",e=>{if(e.target.id==="cin")autosize()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const top=stack[stack.length-1];top&&closeLayer(top)}if(e.target.id==="cin"&&e.key==="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault();publish()}
 if(!vd||e.target.matches("input,textarea"))return;
 if(e.key===" "&&(document.activeElement===document.body||document.activeElement.closest(".player"))){e.preventDefault();toggle()}
 else if(e.key==="ArrowRight"){vd.currentTime=Math.min((vd.duration||0)-.1,vd.currentTime+10)}else if(e.key==="ArrowLeft"){vd.currentTime=Math.max(0,vd.currentTime-10)}
 else if(e.key==="f"||e.key==="F"){$("#fsb").click()}else if(e.key===">"||e.key==="."){setSpd(si+1)}else if(e.key==="<"||e.key===","){setSpd(si-1)}});
document.addEventListener("focusin",e=>{if(e.target.id==="cin"){if(!S.user){e.target.blur();openAcct(true);return}if(innerWidth<640)document.body.classList.add("typing")}});
document.addEventListener("focusout",e=>{if(e.target.id==="cin")setTimeout(()=>document.body.classList.remove("typing"),120)});
addEventListener("pagehide",()=>{if(vd&&!vd.paused){S.pos[CUR.id]=vd.currentTime;save()}});

/* ================= INÍCIO ================= */
$("#ctaBtn").href=CHECKOUT_URL;$("#thl").textContent=S.theme==="light"?"Tema escuro":"Tema claro";paintUser();document.body.classList.toggle("gated",!S.unl);$("#snav").addEventListener("scroll",posHint,{passive:true});
if(!S.unl&&location.hash&&!/^#\/aula/.test(location.hash)){try{history.replaceState(null,"","#/aula/ini-1")}catch(e){}}
setTimeout(()=>{if(!S.unl&&ROUTE==="aula")gnote(`<b>Bem-vindo à aula grátis</b><p>Dê o play: com ${GATE} s de vídeo o menu é liberado.</p>`,{ic:"playf",t:5500})},1600);
render(false);
const boot=()=>{const b=$("#boot");if(!b||b.dataset.out)return;b.dataset.out=1;b.classList.add("out");setTimeout(()=>b.remove(),400)};
requestAnimationFrame(()=>setTimeout(boot,120));setTimeout(boot,1500);
})();
