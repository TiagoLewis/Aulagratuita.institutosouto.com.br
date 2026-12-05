/* Dados da demonstração · Combo Reta Final GM São Gonçalo */
window.D=(()=>{
const C={lp:"#f07a3d",dc:"#6c7cff",dp:"#ef5b4c",dpp:"#b45bd6",da:"#3ecf9a",lpe:"#8bcf3e",lgm:"#3fb6e8",inf:"#38bdf8"};
const MAT={lp:"Língua Portuguesa",dc:"Direito Constitucional",dp:"Direito Penal",dpp:"Direito Processual Penal",da:"Direito Administrativo",lpe:"Legislação Penal Especial",lgm:"Legislação da Guarda Municipal",inf:"Informática"};

/* módulos de videoaulas, como na plataforma */
const MODS_RAW=[
["Aborto","dp",1],["Administração Pública","dc",6],["Conflito Aparente de Normas","dp",2],["Correio Eletrônico","inf",2],["Crimes contra a Administração Pública","dp",13],
["Crimes contra a Honra","dp",3],["Crimes contra a Pessoa - Lesão Corporal","dp",5],["Crimes contra o Patrimônio - Dano (Art. 163)","dp",1],["Crimes contra o Patrimônio - Furto","dp",3],
["Direitos e Garantias Fundamentais","dc",7],["Direitos Políticos","dc",3],["Direitos Sociais","dc",3],["Excel","inf",9],["Hardware","inf",5],
["Improbidade Administrativa - Lei Federal n.º 8.429/1992 e alterações posteriores.","da",3],["Internet e Intranet","inf",2],["Lei 13.022/2014 - Estatuto Geral das Guardas Municipais","lgm",5],
["Lei n° 13.869/19 (Lei de abuso a autoridade)","lpe",1],["Lei Nº 1625/2026 - Estatuto da Guarda Municipal de São Gonçalo","lgm",5],["LibreOffice Calc","inf",4],["LibreOffice Impress","inf",1],
["LibreOffice Writer","inf",2],["Linux","inf",3],["Nacionalidade","dc",1],["Navegadores de internet","inf",5],["Organização Político-Administrativa","dc",3],["Partidos Políticos","dc",1],
["Poder Executivo","dc",3],["Poder Legislativo","dc",6],["Powerpoint","inf",2],["Princípios Fundamentais","dc",3],["Redação Oficial","lp",6],["Rede de computadores","inf",9],
["Responsabilidade civil do Estado.","da",6],["Roubo e Extorsão","dp",1],["Segurança da Informação","inf",4],["Sistema Operacional","inf",9],
["Sistema Único de Segurança Pública (SUSP) - Lei Federal nº 13.675/2018","lgm",4],["Teoria da Constituição","dc",4],["Word","inf",6]];
const TH=[1,2,3,4,5,7,8,9,10,11,12];
const FREEL={id:"ini-1",t:"Aula gratuita: ABORTO (art. 124 ao 128, CP)",d:"33:53",free:1,src:"video/aborto-720.mp4",srcHD:"video/aborto-1080.mp4",th:"img/aborto-th.webp",poster:"img/aborto-poster.webp",
 desc:"Aula completa do Prof. Ismael Souto sobre os crimes de aborto do Código Penal: autoaborto e consentimento (art. 124), aborto sem e com o consentimento da gestante (arts. 125 e 126), a forma majorada (art. 127) e as hipóteses do art. 128, com questões comentadas no estilo de prova.",
 pts:["Sujeito ativo, sujeito passivo e bem jurídico de cada tipo","Por que a gestante que consente responde pelo art. 124 e o terceiro pelo art. 126","Aborto necessário e aborto em gravidez resultante de estupro (art. 128)","Competência do Tribunal do Júri e ação penal pública incondicionada"]};
const MODS=[];
let k=0;
MODS_RAW.forEach(([n,m,q],i)=>{const aulas=[];for(let j=1;j<=q;j++)aulas.push(i===0&&j===1?{...FREEL}:{id:`a${i}-${j}`,t:q===1?n:`${n} - Parte ${j}`,d:`${12+((i*7+j*5)%19)}:${String((i*13+j*17)%60).padStart(2,"0")}`,th:`img/th${TH[k++%TH.length]}.webp`});
 MODS.push({id:"m"+(i+1),n,m,c:C[m],aulas})});
const ALL=[];MODS.forEach(md=>md.aulas.forEach(a=>{a.mod=md;ALL.push(a)}));

/* cursos (todos com as funções limitadas na demonstração) */
const COURSES=[
 {id:"pmerj",n:"PMERJ",s:"Soldado PM",full:"Polícia Militar do Estado do Rio de Janeiro",cat:"Polícia Militar",banca:"FGV",img:"img/cursos/pmerj.webp"},
 {id:"pmesp",n:"PMESP",s:"Soldado PM",full:"Polícia Militar do Estado de São Paulo",cat:"Polícia Militar",banca:"",img:"img/cursos/pmesp.webp"},
 {id:"pmes",n:"PMES",s:"Soldado PM",full:"Polícia Militar do Espírito Santo",cat:"Polícia Militar",banca:"",img:"img/cursos/pmes.webp"},
 {id:"ppmg",n:"PPMG",s:"Policial Penal",full:"Polícia Penal de Minas Gerais",cat:"Polícia Penal",banca:"",img:"img/cursos/ppmg.webp"},
 {id:"ppes",n:"PPES",s:"Policial Penal",full:"Polícia Penal do Espírito Santo",cat:"Polícia Penal",banca:"",img:"img/cursos/ppes.webp"},
 {id:"degase",n:"DEGASE",s:"Agente Socioeducativo",full:"DEGASE (RJ)",cat:"Socioeducativo",banca:"",img:"img/cursos/degase.webp"},
 {id:"gcmsp",n:"SÃO PAULO",pre:"GCM",s:"Guarda Civil",full:"Guarda Civil Metropolitana de São Paulo",cat:"Guarda Municipal",banca:"",img:"img/cursos/gcmsp.webp"},
 {id:"marica",n:"MARICÁ",pre:"GM",s:"Guarda Municipal",full:"Guarda Municipal de Maricá",cat:"Guarda Municipal",banca:"",img:"img/cursos/marica.webp"},
 {id:"sg",n:"SÃO GONÇALO",pre:"GM",s:"Guarda Municipal",full:"Guarda Municipal de São Gonçalo",cat:"Guarda Municipal",banca:"Instituto Selecon",img:"img/cursos/sg.webp",br:"img/brasao-gm-sao-goncalo.webp"},
 {id:"queimados",n:"QUEIMADOS",pre:"GM",s:"Guarda Municipal",full:"Guarda Municipal de Queimados",cat:"Guarda Municipal",banca:"",img:"img/cursos/queimados.webp"},
 {id:"angra",n:"ANGRA",pre:"GCM",s:"Guarda Municipal",full:"Guarda Civil Municipal de Angra dos Reis",cat:"Guarda Municipal",banca:"IDIB",img:"img/cursos/angra.webp"},
];

const H=36e5,MON={n:"Monitoria Souto",staff:1};
const SEED={"ini-1":[
 {id:"c1",n:"Rafaela M.",c:"#7c3aed",t:-.4*H,txt:"Se a gestante consente e outra pessoa faz o aborto, os dois respondem pelo mesmo crime?",l:14,rep:[{id:"c1r",...MON,t:-.3*H,txt:"Não. A gestante responde pelo art. 124 e quem provoca o aborto responde pelo art. 126. É uma exceção pluralista à teoria monista do concurso de pessoas.",l:10}]},
 {id:"c2",n:"Diego S.",c:"#0ea5e9",t:-1.1*H,txt:"Aborto é julgado pelo Tribunal do Júri mesmo quando é só tentativa?",l:9,rep:[{id:"c2r",...MON,t:-1*H,txt:"Sim. É crime doloso contra a vida, então a competência é do Júri, tentado ou consumado.",l:7}]},
 {id:"c3",n:"Patrícia N.",c:"#db2777",t:-1.8*H,txt:"Qual a diferença de pena entre o art. 125 e o 126?",l:8,rep:[{id:"c3r",...MON,t:-1.6*H,txt:"Sem consentimento da gestante (art. 125): reclusão de 3 a 10 anos. Com consentimento (art. 126): reclusão de 1 a 4 anos.",l:6}]},
 {id:"c4",n:"Anderson P.",c:"#0891b2",t:-2.5*H,txt:"E se a gestante tem menos de 14 anos e “consentiu”?",l:11,rep:[{id:"c4r",...MON,t:-2.3*H,txt:"O parágrafo único do art. 126 manda aplicar a pena do art. 125. O mesmo vale para consentimento obtido com fraude, grave ameaça ou violência.",l:8}]},
 {id:"c5",n:"Larissa F.",c:"#9333ea",t:-3.4*H,txt:"Anotei: crime de dupla subjetividade passiva no art. 125, gestante e feto.",l:6,rep:[]},
 {id:"c6",n:"Rodrigo A.",c:"#65a30d",t:-4.6*H,txt:"O art. 127 aumenta a pena em quanto?",l:7,rep:[{id:"c6r",...MON,t:-4.3*H,txt:"Nos arts. 125 e 126, aumenta de um terço se a gestante sofre lesão grave e duplica se ela morre.",l:5}]},
 {id:"c7",n:"Bruna C.",c:"#e11d48",t:-6*H,txt:"O aborto em caso de estupro precisa de autorização judicial?",l:10,rep:[{id:"c7r",...MON,t:-5.6*H,txt:"O art. 128, II, exige que seja praticado por médico e com consentimento da gestante ou, quando incapaz, do representante legal. A lei não pede autorização judicial.",l:7}]},
 {id:"c8",n:"Marcos V.",c:"#ef4444",t:-7.5*H,txt:"Anencefalia entra no art. 128?",l:9,rep:[{id:"c8r",...MON,t:-7.2*H,txt:"Não está no texto do art. 128. O STF, na ADPF 54, decidiu que a interrupção da gravidez de feto anencéfalo não é crime de aborto.",l:6}]},
 {id:"c9",n:"Thiago R.",c:"#16a34a",t:-9*H,txt:"A questão da Ana e do Robson no fim da aula pegou muita gente. Errei a primeira vez.",l:12,rep:[]},
 {id:"c10",n:"Jéssica L.",c:"#f97316",t:-11*H,txt:"Aborto eugênico é permitido no Brasil?",l:6,rep:[{id:"c10r",...MON,t:-10.5*H,txt:"Não. Fora do art. 128 e da hipótese da ADPF 54, a interrupção continua sendo crime.",l:4}]},
 {id:"c11",n:"Felipe G.",c:"#2563eb",t:-14*H,txt:"Admite tentativa? Ficou claro, é crime material.",l:5,rep:[]},
 {id:"c12",n:"Aline T.",c:"#c026d3",t:-18*H,txt:"O médico que faz o aborto necessário precisa do consentimento da gestante?",l:8,rep:[{id:"c12r",...MON,t:-17*H,txt:"No aborto necessário (art. 128, I) a lei não exige consentimento: basta não haver outro meio de salvar a vida da gestante.",l:6}]},
 {id:"c13",n:"Carlos E.",c:"#0d9488",t:-24*H,txt:"Vou revisar com os flashcards dessa aula antes do simulado.",l:4,rep:[]},
 {id:"c14",n:"Vanessa R.",c:"#ea580c",t:-30*H,txt:"Qual é a ação penal no aborto?",l:5,rep:[{id:"c14r",...MON,t:-29*H,txt:"Pública incondicionada, em todas as modalidades.",l:3}]},
]};

return {C,MAT,MODS,ALL,SEED,COURSES,BYID:Object.fromEntries(ALL.map(a=>[a.id,a])),FREE:ALL.filter(a=>a.free)};
})();
