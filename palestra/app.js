(function(){
'use strict';
var KEY='palestra.v1', SKEY='palestra.session.v1';
var DL=['L','M','M','G','V','S','D'];
var DFULL=['Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato','Domenica'];
var MESI=['Gen','Feb','Mar','Apr','Mag','Giu','Lug','Ago','Set','Ott','Nov','Dic'];
var MESI_L=['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'];
var MUSC={chest:'Petto',shoulders:'Spalle',biceps:'Bicipiti',triceps:'Tricipiti',abs:'Addominali',lats:'Dorsali',back:'Schiena',lowback:'Lombari',glutes:'Glutei',quads:'Quadricipiti',hamstrings:'Femorali',calves:'Polpacci'};
var GROUPS=[['Petto',['chest']],['Schiena',['lats','back','lowback']],['Gambe',['quads','hamstrings','glutes','calves']],['Spalle',['shoulders']],['Braccia',['biceps','triceps']],['Core',['abs']]];
var GCOL=['#c8f03c','#9ac12b','#6e8c1c','#9a9aa0','#5f5f66','#3f3f45'];
var PRESETS=[['upper','Parte alta',['chest','shoulders','biceps','triceps','lats','back']],['lower','Parte bassa',['quads','hamstrings','glutes','calves']],['core','Core',['abs','lowback']],['push','Push',['chest','shoulders','triceps']],['pull','Pull',['lats','back','biceps']],['full','Total body',Object.keys(MUSC)]];
var TIMES=[10,15,20,30,45,60];
var EXLIB=[['Panca piana',['chest','triceps','shoulders']],['Panca inclinata',['chest','shoulders']],['Panca inclinata manubri',['chest','shoulders']],['Chest press',['chest','triceps']],['Croci ai cavi',['chest']],['Pec fly',['chest']],['Piegamenti',['chest','triceps']],['Dip alle parallele',['chest','triceps']],['Military press',['shoulders','triceps']],['Lento avanti manubri',['shoulders','triceps']],['Alzate laterali',['shoulders']],['Alzate frontali',['shoulders']],['Face pull',['shoulders','back']],['Rear delt',['shoulders','back']],['Pushdown ai cavi',['triceps']],['French press',['triceps']],['Estensioni sopra la testa',['triceps']],['Trazioni',['lats','biceps']],['Lat machine',['lats','biceps']],['Rematore con bilanciere',['back','lats','biceps']],['Rematore al cavo',['back','biceps']],['Pulley presa stretta',['back','lats']],['Low row',['back','biceps']],['Pullover',['lats','chest']],['Curl con bilanciere',['biceps']],['Curl con manubri',['biceps']],['Curl a martello',['biceps']],['Curl ai cavi',['biceps']],['Stacco da terra',['hamstrings','glutes','lowback','back']],['Stacco rumeno',['hamstrings','glutes','lowback']],['Squat',['quads','glutes']],['Front squat',['quads','glutes','abs']],['Leg press',['quads','glutes']],['Affondi',['quads','glutes']],['Bulgarian split squat',['quads','glutes']],['Leg extension',['quads']],['Leg curl',['hamstrings']],['Hip thrust',['glutes']],['Abductor',['glutes']],['Calf in piedi',['calves']],['Calf seduto',['calves']],['Iperestensioni',['lowback','glutes']],['Crunch ai cavi',['abs']],['Crunch',['abs']],['Plank',['abs']],['Sollevamento gambe',['abs']],['Russian twist',['abs']]];

var I={
 home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
 dumb:'<path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
 hist:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 8v4l3 2"/>',
 sliders:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
 flame:'<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-2 1-3.5 2-4.5.3 1.5 1 2.5 2 3 0-4 0-7 2-10.5z" fill="currentColor" stroke="none"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 disc:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>'
};
function ic(n,c){return '<svg class="i'+(c?' '+c:'')+'" viewBox="0 0 24 24">'+I[n]+'</svg>';}

/* ---------- utils ---------- */
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function uid(){return Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-3);}
function pad(n){return n<10?'0'+n:''+n;}
function ymd(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function parse(s){var p=s.split('-');return new Date(+p[0],+p[1]-1,+p[2],12);}
function addDays(d,n){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12);return x;}
function wdOf(d){return (d.getDay()+6)%7;}
function monday(d){return addDays(d,-wdOf(d));}
function today(){return new Date(new Date().getFullYear(),new Date().getMonth(),new Date().getDate(),12);}
function fmtT(sec){sec=Math.max(0,Math.round(sec));var m=Math.floor(sec/60),s=sec%60;return pad(m)+':'+pad(s);}
function fmtDur(min){var h=Math.floor(min/60),m=min%60;return h?h+'h '+pad(m)+'m':m+'m';}
function num(v){var n=parseFloat(String(v).replace(',','.'));return isFinite(n)?n:0;}
function fmtKg(n){return Math.round(n).toLocaleString('it-IT');}
function fmtW(n){return (Math.round(num(n)*100)/100).toLocaleString('it-IT');}
function firstNum(s,d){var m=/\d+/.exec(String(s));return m?m[0]:(d||'');}

/* ---------- dati ---------- */
function ex(name,sets,reps,rest,muscles,alt,tips){return {id:uid(),name:name,sets:sets,reps:reps,rest:rest,muscles:muscles,alt:alt||'',tips:tips||[],note:''};}
function starter(){
 return {days:[
  {id:uid(),weekday:0,short:'A',title:"Petto, spalle e tricipiti",warm:"5-8 minuti di cyclette o camminata veloce, mobilità di spalle e polsi, poi 1-2 serie leggere (15 ripetizioni) di chest press.",cardio:'',exercises:[
   ex("Chest press (macchina)",4,"8-10",120,['chest','triceps','shoulders'],"Panca piana con manubri",["Regola il sedile: le maniglie devono stare all'altezza del petto, a metà sterno.","Scapole indietro e in basso, schiena appoggiata: spingi senza alzare le spalle verso le orecchie.","Scendi in 2-3 secondi, spingi con decisione e non bloccare i gomiti in alto."]),
   ex("Chest press inclinata (macchina)",4,"10-12",75,['chest','shoulders'],"Panca inclinata con manubri",["Inclinazione moderata (circa 30°): più alta lavora soprattutto le spalle.","Gomiti a circa 45° dal busto, non aperti a 90°.","Porta le mani all'altezza della parte alta del petto e senti lo stiramento in basso."]),
   ex("Pec fly (macchina)",3,"12-15",60,['chest'],"Croci ai cavi",["Gomiti leggermente flessi e fissi: è un abbraccio, non una spinta.","Fermati quando senti lo stiramento del petto, senza portare le braccia dietro le spalle.","Porta le mani davanti a te e contrai il petto per un secondo."]),
   ex("Shoulder press (macchina)",4,"8-10",120,['shoulders','triceps'],"Lento avanti con manubri",["Regola il sedile: le maniglie partono all'altezza delle spalle.","Addome contratto e schiena appoggiata, senza inarcare i lombari.","Spingi in alto senza bloccare i gomiti e scendi controllando fino a circa 90°."]),
   ex("Alzate laterali (macchina)",4,"12-15",45,['shoulders'],"Alzate laterali con manubri",["Guida con i gomiti, non con le mani: portali in alto e verso l'esterno.","Fermati all'altezza delle spalle, mai sopra.","Peso leggero e ritmo lento: niente slancio col busto."]),
   ex("Triceps extension (macchina)",4,"10-12",60,['triceps'],"French press con manubrio",["Gomiti fermi e vicini al corpo: si muovono solo gli avambracci.","Estendi quasi del tutto e contrai il tricipite per un secondo.","Ritorno lento di 2-3 secondi, senza rimbalzi."]),
   ex("Pushdown ai cavi",3,"12",60,['triceps'],"Kickback con manubrio",["Busto leggermente inclinato in avanti e gomiti attaccati ai fianchi.","Spingi verso il basso fino a distendere le braccia, senza muovere le spalle.","Risali controllando fino a gomiti a 90°."]),
   ex("Dip assistite (macchina)",3,"8-10",90,['chest','triceps'],"Dip alle parallele",["Busto leggermente in avanti per lavorare di più il petto, dritto per il tricipite.","Scendi fino a gomiti a 90° senza far cadere le spalle in avanti.","Spingi senza bloccare i gomiti in alto."])]},
  {id:uid(),weekday:2,short:'B',title:"Schiena e bicipiti",warm:"5-8 minuti di vogatore o cyclette, mobilità delle scapole con elastico, poi 2 serie leggere di lat machine.",cardio:'',exercises:[
   ex("Lat machine",4,"8-10",120,['lats','biceps'],"Trazioni alla sbarra",["Presa poco più larga delle spalle, petto in fuori e scapole verso il basso.","Tira portando i gomiti verso i fianchi, fino alla parte alta del petto.","Risali piano fino a braccia quasi distese, senza dondolare col busto."]),
   ex("Low row (macchina)",4,"10",90,['back','biceps'],"Rematore con bilanciere",["Schiena sempre neutra, mai curva; petto in fuori.","Tira i gomiti indietro e stringi le scapole per un secondo.","Pensa a portare i gomiti dietro, non a tirare con le braccia."]),
   ex("Rematore a petto appoggiato (macchina)",3,"12",75,['back','lats'],"Rematore con manubri su panca inclinata",["Petto ben appoggiato: così lavora tutta la schiena e non i lombari.","Gomiti più larghi per la parte alta della schiena, più vicini al corpo per i dorsali.","Scapole che si avvicinano a fine movimento, ritorno controllato."]),
   ex("Pulley presa stretta",3,"10-12",75,['lats','back'],"Rematore a un braccio con manubrio",["Busto fermo e leggermente inclinato: non usare lo slancio.","Tira verso l'addome portando i gomiti vicino ai fianchi.","Allunga bene le braccia in avanti a ogni ripetizione."]),
   ex("Pullover (macchina)",3,"12",60,['lats'],"Pullover con manubrio",["Braccia quasi tese, gomiti appena flessi.","Il movimento parte dalle spalle: senti i dorsali, non i tricipiti.","Stiramento completo in alto, schiena neutra."]),
   ex("Rear delt (pec deck inverso)",3,"12-15",45,['shoulders','back'],"Alzate posteriori con manubri",["Petto appoggiato, braccia all'altezza delle spalle.","Apri portando i gomiti indietro, non le mani.","Peso leggero: è un muscolo piccolo, niente slanci."]),
   ex("Preacher curl (macchina)",4,"10-12",75,['biceps'],"Curl con bilanciere EZ",["Ascelle appoggiate al cuscino, spalle basse.","Sali senza staccare i gomiti e contrai in alto.","Scendi in 3 secondi fino quasi alla distensione completa."]),
   ex("Biceps curl ai cavi",3,"12",45,['biceps'],"Curl a martello con manubri",["Gomiti fermi ai fianchi, polsi in linea con gli avambracci.","Niente dondolio col busto.","Controlla la discesa senza abbandonare il peso."]),
   ex("Lombari (macchina)",3,"12",60,['lowback','glutes'],"Iperestensioni",["Movimento corto e controllato: non iperestendere in alto.","Contrai glutei e lombari risalendo, schiena neutra.","Peso moderato e ripetizioni lente."])]},
  {id:uid(),weekday:4,short:'C',title:"Gambe e glutei",warm:"5-8 minuti di bici, mobilità di anche e caviglie, poi 2 serie leggere di leg press.",cardio:'',exercises:[
   ex("Leg press",5,"10-12",120,['quads','glutes'],"Squat con bilanciere",["Piedi alla larghezza delle spalle, schiena e bacino appoggiati.","Scendi fino a circa 90° di ginocchio senza staccare il bacino.","Spingi dai talloni, ginocchia in linea con i piedi, senza bloccarle in alto."]),
   ex("Hack squat (macchina)",4,"10",90,['quads','glutes'],"Squat goblet con manubrio",["Piedi alla larghezza delle spalle, schiena appoggiata.","Scendi controllando, con le ginocchia in linea con le punte dei piedi.","Spingi dal centro del piede, senza rimbalzare in basso."]),
   ex("Leg extension",4,"12-15",60,['quads'],"Squat bulgaro",["Regola lo schienale: le ginocchia stanno in linea con l'asse della macchina.","Estendi con forza e contrai il quadricipite per un secondo.","Scendi piano, senza far battere i pesi."]),
   ex("Leg curl seduto",4,"12",75,['hamstrings'],"Stacco rumeno con manubri",["Il cuscino sta appena sopra la caviglia, ginocchia allineate.","Fletti portando i talloni verso i glutei e contrai.","Ritorno in 2-3 secondi, bacino sempre fermo."]),
   ex("Glute (macchina)",3,"10-12",90,['glutes'],"Hip thrust con bilanciere",["Spingi con i talloni, mento leggermente verso il petto.","Contrai i glutei in alto per un secondo senza inarcare la schiena.","Ginocchia in linea con i piedi, ritorno controllato."]),
   ex("Abductor (macchina)",3,"15",60,['glutes'],"Abduzioni con elastico",["Schiena appoggiata; con il busto un po' in avanti lavorano di più i glutei.","Apri in modo fluido e fermati un attimo con le gambe aperte.","Ritorno lento, senza far sbattere i pesi."]),
   ex("Calf (macchina)",4,"15",45,['calves'],"Calf in piedi con manubri su un gradino",["Stiramento completo in basso, salita fino sulle punte.","Pausa di un secondo in alto e in basso.","Movimento lento, niente rimbalzi."]),
   ex("Total abdominal (macchina)",3,"15",45,['abs'],"Crunch ai cavi",["Fletti il busto portando le costole verso il bacino: non tirare con le braccia.","Espira mentre contrai l'addome.","Ritorno controllato senza staccare la schiena bassa."])]}
 ],seed:3};
}
function oldStarter(p){var d=p.days;return !p.seed&&d.length===3&&d[0].title==='Push'&&d[1].title==='Pull'&&d[2].title==='Gambe';}
starter().days.forEach(function(d){d.exercises.forEach(function(e){EXLIB.unshift([e.name,e.muscles,e.alt,e.tips]);if(e.alt)EXLIB.push([e.alt,e.muscles]);});});
var S=load();
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.plan&&s.logs){s.weights=s.weights||[];if(oldStarter(s.plan)||s.plan.seed===2)s.plan=starter();return s;}}catch(e){}return {name:'',goal:0,plan:starter(),logs:[],weights:[],v:1};}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function loadSess(){try{return JSON.parse(localStorage.getItem(SKEY));}catch(e){return null;}}
var SESS=loadSess();
function saveSess(){try{if(SESS)localStorage.setItem(SKEY,JSON.stringify(SESS));else localStorage.removeItem(SKEY);}catch(e){}}

var V={tab:'home',day:'all',sheet:null,range:'week',metric:'min',off:0,bar:-1,cust:{time:20,preset:'upper',muscles:PRESETS[0][2].slice()}};

/* ---------- logica ---------- */
function estMin(e,cap){var s=cap?Math.min(e.sets,cap):e.sets;return s*(40+(+e.rest||60))/60;}
function dayMin(d){return Math.round(d.exercises.reduce(function(a,e){return a+estMin(e);},0)+5);}
function dayMuscles(d){var m=[];d.exercises.forEach(function(e){e.muscles.forEach(function(x){if(m.indexOf(x)<0)m.push(x);});});return m;}
function dayById(id){return S.plan.days.filter(function(d){return d.id===id;})[0];}
function logDates(){var o={};S.logs.forEach(function(l){o[l.date]=(o[l.date]||0)+1;});return o;}
function goal(){return S.goal||Math.max(1,S.plan.days.length);}
function weekCount(ws,dates){var c=0;for(var i=0;i<7;i++)if(dates[ymd(addDays(ws,i))])c++;return c;}
function streak(){
 var dates=logDates(),g=goal(),ws=monday(today()),n=0;
 if(weekCount(ws,dates)>=g)n++;
 ws=addDays(ws,-7);
 for(var k=0;k<520;k++){if(weekCount(ws,dates)>=g){n++;ws=addDays(ws,-7);}else break;}
 return n;
}
function planFor(d){var w=wdOf(d);return S.plan.days.filter(function(x){return x.weekday===w;})[0];}
function suggested(){
 var t=today(),dates=logDates(),days=S.plan.days;
 if(!days.length)return null;
 var p=planFor(t);
 if(p)return {day:p,date:t,isToday:true,done:!!dates[ymd(t)]};
 if(days.some(function(d){return d.weekday!=null;})){
  for(var i=1;i<=7;i++){var dd=addDays(t,i),pp=planFor(dd);if(pp)return {day:pp,date:dd,isToday:false,done:false};}
 }
 var last=S.logs.length?S.logs[S.logs.length-1]:null,idx=0;
 if(last){var li=days.map(function(d){return d.id;}).indexOf(last.dayId);idx=(li+1)%days.length;}
 return {day:days[idx],date:t,isToday:true,done:!!dates[ymd(t)]};
}
function lastOf(name){
 for(var i=S.logs.length-1;i>=0;i--){
  var e=S.logs[i].exs.filter(function(x){return x.name===name;})[0];
  if(e){var ws=e.sets.filter(function(x){return !x.w;});if(ws.length)return {name:e.name,muscles:e.muscles,sets:ws,date:S.logs[i].date};}
 }
 return null;
}
function logVol(l){var v=0;l.exs.forEach(function(e){e.sets.forEach(function(s){if(!s.w)v+=num(s.kg)*num(s.reps);});});return v;}
function e1rm(kg,reps){kg=num(kg);reps=num(reps);return (kg<=0||reps<=0)?0:(reps===1?kg:kg*(1+reps/30));}
function bestE1(name){var b=0;S.logs.forEach(function(l){l.exs.forEach(function(e){if(e.name!==name)return;e.sets.forEach(function(x){if(!x.w)b=Math.max(b,e1rm(x.kg,x.reps));});});});return b;}
function recovery(){
 var now=Date.now(),res={};
 Object.keys(MUSC).forEach(function(m){res[m]=100;});
 S.logs.forEach(function(l){
  var t=l.start>86400000?l.start+l.min*60000:parse(l.date).getTime(),hrs=(now-t)/3600000;
  if(hrs>120||hrs<0)return;
  var st={};
  l.exs.forEach(function(e){(e.sets||[]).forEach(function(x){if(x.w)return;(e.muscles||[]).forEach(function(m,i){st[m]=(st[m]||0)+(i===0?1:.5);});});});
  Object.keys(st).forEach(function(m){var need=36+6*Math.min(st[m],10),p=Math.min(100,Math.round(hrs/need*100));if(p<res[m])res[m]=p;});
 });
 return res;
}
function recCol(p){return p>=85?'#c8f03c':p>=50?'#f5c542':'#ff6b57';}
function sugg(name,repsStr,nsets){
 var l=lastOf(name);if(!l)return null;
 var nums=String(repsStr).match(/\d+/g)||['10'],lo=+nums[0],hi=+nums[nums.length-1];
 var top=l.sets.reduce(function(a,x){return Math.max(a,num(x.kg));},0);
 var up=top>0&&l.sets.length>=nsets&&l.sets.every(function(x){return num(x.reps)>=hi;});
 return {kg:top+2.5,reps:lo,up:up,last:l};
}
function bestStreak(){
 if(!S.logs.length)return 0;
 var dates=logDates(),g=goal(),first=S.logs.reduce(function(a,l){return l.date<a?l.date:a;},S.logs[0].date),ws=monday(parse(first)),end=monday(today()),best=0,run=0;
 for(;ws<=end;ws=addDays(ws,7)){if(weekCount(ws,dates)>=g){run++;best=Math.max(best,run);}else if(ws<end)run=0;}
 return best;
}
function groupOf(m){for(var i=0;i<GROUPS.length;i++)if(GROUPS[i][1].indexOf(m)>=0)return i;return 0;}

function buildCustom(time,muscles){
 var cap=time<=15?2:time<=30?3:99,pool=[];
 S.plan.days.forEach(function(d){d.exercises.forEach(function(e){
  var hit=e.muscles.filter(function(m){return muscles.indexOf(m)>=0;}).length;
  if(hit&&!pool.some(function(p){return p.e.name===e.name;}))pool.push({e:e,hit:hit,first:muscles.indexOf(e.muscles[0])>=0?1:0});
 });});
 pool.sort(function(a,b){return (b.first-a.first)||(b.hit-a.hit);});
 var chosen=[],budget=time-3,used=0,cov={};
 function tryAdd(p){var m=estMin(p.e,cap);if(chosen.length&&used+m>budget)return false;chosen.push(p);used+=m;p.e.muscles.forEach(function(x){cov[x]=(cov[x]||0)+1;});return true;}
 // prima un esercizio per muscolo, poi il resto
 muscles.forEach(function(mu){
  if(cov[mu])return;
  var p=pool.filter(function(q){return chosen.indexOf(q)<0&&q.e.muscles.indexOf(mu)>=0;})[0];
  if(p)tryAdd(p);
 });
 pool.forEach(function(p){if(chosen.indexOf(p)<0)tryAdd(p);});
 return chosen.map(function(p){var e=p.e;return {id:uid(),name:e.name,sets:Math.min(e.sets,cap),reps:e.reps,rest:e.rest,muscles:e.muscles,alt:e.alt||'',tips:e.tips||[],note:e.note};});
}

/* ---------- sessione ---------- */
function mkVariant(name,reps,nsets){
 var sg=sugg(name,reps,nsets),l=sg&&sg.last,sets=[];
 for(var i=0;i<nsets;i++){
  var ls=l&&l.sets[Math.min(i,l.sets.length-1)],up=sg&&sg.up;
  sets.push({kg:up?String(sg.kg):(ls?String(ls.kg):''),reps:up?String(sg.reps):(ls?String(ls.reps):firstNum(reps)),done:false,ph:ls?String(ls.kg):''});
 }
 return {sets:sets,best:bestE1(name),last:l?l.sets.map(function(x){return fmtW(x.kg)+'×'+x.reps;}).join(' · '):'',up:sg&&sg.up?sg.kg:0};
}
function startSession(day,exs,name){
 var list=exs||day.exercises;
 SESS={start:Date.now(),dayId:day?day.id:'custom',name:name||(day?day.title:'Allenamento'),warm:day&&!exs?day.warm:'',cardio:day&&!exs?day.cardio:'',rest:null,
  exs:list.map(function(e){
   var v=mkVariant(e.name,e.reps,e.sets);
   return {name:e.name,main:e.name,alt:e.alt||'',tips:e.tips||[],reps:e.reps,nsets:e.sets,rest:e.rest,target:e.sets+' × '+e.reps,note:e.note,muscles:e.muscles,sets:v.sets,best:v.best,last:v.last,up:v.up};
  })};
 saveSess();V.sheet=null;render();
}
function finishSession(){
 var s=SESS,min=Math.max(1,Math.round((Date.now()-s.start)/60000)),exs=[];
 s.exs.forEach(function(e){
  var ds=e.sets.filter(function(x){return x.done;}).map(function(x){return {kg:num(x.kg),reps:num(x.reps),w:!!x.w,pr:!!x.pr};});
  if(ds.length)exs.push({name:e.name,muscles:e.muscles,sets:ds});
 });
 if(!exs.some(function(e){return e.sets.some(function(x){return !x.w;});})){ask('Nessuna serie completata. Vuoi uscire senza salvare?',function(){SESS=null;saveSess();render();},'Esci');return;}
 var log={id:uid(),date:ymd(new Date()),dayId:s.dayId,name:s.name,start:s.start,min:min,exs:exs};
 S.logs.push(log);save();SESS=null;saveSess();
 V.sheet={t:'done',log:log};V.tab='home';render();
}

/* ---------- viste ---------- */
function weekRow(){
 var dates=logDates(),ws=monday(today()),t=ymd(today()),h='<div class="week">';
 for(var i=0;i<7;i++){
  var d=addDays(ws,i),k=ymd(d),ok=dates[k],pl=planFor(d),cls=ok?'ok':(pl&&k>=t?'plan':(k<t?'miss':'')),isT=k===t;
  h+='<div><div class="d'+(isT?' today':'')+'">'+DL[i]+'</div><div class="dot '+cls+(isT?' today':'')+'">'+(ok?ic('check'):'')+'</div></div>';
 }
 return h+'</div>';
}
function dayRec(d){var r=recovery(),m=dayMuscles(d);return m.length?Math.round(m.reduce(function(a,k){return a+r[k];},0)/m.length):100;}
function vRecovery(){
 var r=recovery(),keys=Object.keys(MUSC),tired=keys.filter(function(k){return r[k]<85;}).sort(function(a,b){return r[a]-r[b];});
 var h='<div class="sec"><h2>Mappa muscolare</h2></div><div class="card"><div class="row" style="gap:6px;align-items:center">'+body('rec',r)+'<div class="sp">';
 if(!tired.length)h+='<b>Tutto pronto 💪</b><div class="mut sm" style="margin-top:4px">Tutti i muscoli sono recuperati: puoi spingere.</div>';
 else h+='<div class="mut sm" style="margin-bottom:8px">Da recuperare</div>'+tired.slice(0,5).map(function(k){return '<div class="row sm" style="margin-top:6px"><i style="width:9px;height:9px;border-radius:50%;background:'+recCol(r[k])+'"></i><span class="sp">'+MUSC[k]+'</span><b class="num">'+r[k]+'%</b></div>';}).join('');
 h+='<div class="mut sm" style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap"><span><i class="ld" style="background:#c8f03c"></i>Pronto</span><span><i class="ld" style="background:#f5c542"></i>In recupero</span><span><i class="ld" style="background:#ff6b57"></i>Riposo</span></div></div></div></div>';
 return h;
}
function vHome(){
 var n=streak(),dates=logDates(),ws=monday(today()),c=weekCount(ws,dates),g=goal(),sg=suggested();
 var h='<div class="top"><div class="avatar">'+esc((S.name||'A').charAt(0).toUpperCase())+'</div><div><h1>Ciao'+(S.name?', '+esc(S.name):'')+' 👋</h1><div class="mut sm">Pronto a spaccare i tuoi obiettivi?</div></div></div>';
 h+='<div class="card"><div class="streak">'+ic('flame','flame')+'<div><div class="lab">Streak settimanale</div><div class="big">'+n+' '+(n===1?'settimana':'settimane')+'</div></div></div>'+weekRow()+
  '<div class="row sm" style="margin-top:14px"><span class="mut">Questa settimana</span><span class="sp"></span><b class="num">'+Math.min(c,g)+' / '+g+'</b></div><div class="bar"><i style="width:'+Math.min(100,c/g*100)+'%"></i></div>'+
  '<div class="mut sm" style="margin-top:8px">'+(c>=g?'Obiettivo della settimana raggiunto 💪':'Ancora '+(g-c)+' '+(g-c===1?'allenamento':'allenamenti')+' per tenere viva la streak')+'</div></div>';
 h+='<div class="sec"><h2>Piano di oggi</h2></div>';
 if(sg){
  var d=sg.day,lab=sg.isToday?(sg.done?'Fatto oggi ✓':'Oggi'):DFULL[wdOf(sg.date)];
  h+='<div class="hero"><span class="tag">'+lab+'</span><h3>'+esc(d.title)+'</h3><div class="meta"><span>'+ic('clock')+dayMin(d)+' min</span><span>'+ic('dumb')+d.exercises.length+' esercizi</span><span>'+ic('bolt')+dayRec(d)+'% pronto</span></div><div class="meta" style="margin-top:4px">'+esc(dayMuscles(d).slice(0,4).map(function(m){return MUSC[m];}).join(' • '))+'</div>'+
   '<button class="play" aria-label="Inizia" data-a="start" data-id="'+d.id+'">'+ic('play')+'</button></div>';
 }else h+='<div class="card empty">Nessun giorno in scheda. Aggiungine uno dalla tab Scheda.</div>';
 if(S.logs.length)h+=vRecovery();
 var rec=S.logs.slice(-3).reverse();
 if(rec.length){h+='<div class="sec"><h2>Ultimi allenamenti</h2><button class="link" data-a="hist">Tutti</button></div><div class="card" style="padding:4px 16px">'+rec.map(logRow).join('')+'</div>';}
 return h;
}
function logRow(l){
 var d=parse(l.date);
 return '<div class="ex"><div class="thumb" style="font-size:14px">'+d.getDate()+'<br>'+MESI[d.getMonth()].toLowerCase()+'</div><div><b>'+esc(l.name)+'</b><span class="mut sm">'+l.min+' min · '+fmtKg(logVol(l))+' kg sollevati</span></div></div>';
}
function vPlan(){
 var days=S.plan.days,h='<h1 class="title">Scheda</h1>';
 if(!days.length)return h+'<div class="card empty">La scheda è vuota.</div><div style="height:14px"></div><button class="btn" data-a="dayedit" data-id="">Aggiungi un giorno</button>';
 var cur=dayById(V.day)||(suggested()||{}).day||days[0];V.day=cur.id;
 var DS=['Lun','Mar','Mer','Gio','Ven','Sab','Dom'];
 h+='<div class="chips">'+days.map(function(d){return '<button class="chip'+(cur.id===d.id?' on':'')+'" data-a="dayf" data-id="'+d.id+'">'+(d.weekday!=null?DS[d.weekday]:esc(d.title))+'</button>';}).join('')+'<button class="chip" aria-label="Nuovo giorno" data-a="dayedit" data-id="">+</button></div>';
 h+='<div class="hero"><span class="tag">'+(cur.weekday!=null?DFULL[cur.weekday]:'Giorno libero')+'</span><h3>'+esc(cur.title)+'</h3><div class="meta"><span>'+ic('clock')+dayMin(cur)+' min</span><span>'+ic('dumb')+cur.exercises.length+' esercizi</span></div><div class="meta" style="margin-top:4px">'+esc(dayMuscles(cur).slice(0,4).map(function(m){return MUSC[m];}).join(' • '))+'</div><button class="play" aria-label="Inizia" data-a="start" data-id="'+cur.id+'">'+ic('play')+'</button></div>';
 h+='<div class="sec"><h2>Esercizi</h2><button class="link" data-a="dayedit" data-id="'+cur.id+'">Modifica giorno</button></div>';
 if(cur.warm)h+='<div class="card sm" style="margin-bottom:14px"><b>Riscaldamento</b><div class="mut" style="margin-top:4px">'+esc(cur.warm)+'</div></div>';
 h+='<div class="card" style="padding:4px 16px">'+(cur.exercises.length?cur.exercises.map(function(e){
  var l=lastOf(e.name),best=l?l.sets.reduce(function(a,s){return Math.max(a,s.kg);},0):0;
  return '<button class="ex" data-a="exedit" data-d="'+cur.id+'" data-id="'+e.id+'"><div class="thumb">'+esc(e.name.charAt(0).toUpperCase())+'</div><div class="sp"><b>'+esc(e.name)+'</b><span class="mut sm">'+e.sets+' serie · '+esc(e.reps)+' rip · '+e.rest+'s rec</span>'+(e.alt?'<span class="altl">Alternativa: '+esc(e.alt)+'</span>':'')+'</div><div class="r">'+(best?'<b class="lime">'+fmtW(best)+' kg</b><span class="mut">ultimo</span>':'<span class="mut">—</span>')+'</div></button>';
 }).join(''):'<div class="empty">Nessun esercizio</div>')+'</div>';
 h+='<div style="height:14px"></div><button class="btn sec2" data-a="exedit" data-d="'+cur.id+'" data-id="">'+ic('plus')+'Aggiungi esercizio</button>';
 return h;
}

/* progressi */
function period(){
 var t=today(),b=[],from,to;
 if(V.range==='week'){
  from=addDays(monday(t),V.off*7);to=addDays(from,6);
  for(var i=0;i<7;i++)b.push({l:DL[i],f:addDays(from,i),t:addDays(from,i)});
  return {from:from,to:to,b:b,title:V.off===0?'Questa settimana':ymdShort(from)+' – '+ymdShort(to)};
 }
 if(V.range==='month'){
  var m=new Date(t.getFullYear(),t.getMonth()+V.off,1,12),dim=new Date(m.getFullYear(),m.getMonth()+1,0,12).getDate();
  from=m;to=new Date(m.getFullYear(),m.getMonth(),dim,12);
  for(var w=0;w*7<dim;w++)b.push({l:'S'+(w+1),f:addDays(m,w*7),t:addDays(m,Math.min(dim-1,w*7+6))});
  return {from:from,to:to,b:b,title:MESI_L[m.getMonth()]+' '+m.getFullYear()};
 }
 var y=t.getFullYear()+V.off;from=new Date(y,0,1,12);to=new Date(y,11,31,12);
 for(var k=0;k<12;k++)b.push({l:MESI[k].charAt(0),f:new Date(y,k,1,12),t:new Date(y,k+1,0,12)});
 return {from:from,to:to,b:b,title:''+y};
}
function ymdShort(d){return d.getDate()+' '+MESI[d.getMonth()];}
function niceTop(m){if(m<=0)return 1;var mag=Math.pow(10,Math.floor(Math.log10(m))),n=m/mag;return (n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*mag;}
function axis(v){v=Math.round(v*10)/10;return v>=1000?(v/1000)+'k':String(v);}
function barChart(vals,labels,sel,unit){
 var max=Math.max.apply(null,vals.concat([0])),top=niceTop(max);
 var W=320,H=170,L=34,B=24,T=22,pw=W-L-4,ph=H-B-T,n=vals.length,bw=Math.min(22,pw/n*0.5),s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="Grafico">';
 [0,.5,1].forEach(function(f){var y=T+ph-ph*f;s+='<line x1="'+L+'" x2="'+W+'" y1="'+y+'" y2="'+y+'" stroke="#2a2a2e" stroke-dasharray="3 4"/><text x="'+(L-6)+'" y="'+(y+4)+'" fill="#8e8e95" font-size="10" text-anchor="end">'+axis(top*f)+'</text>';});
 vals.forEach(function(v,i){
  var cx=L+pw/n*(i+.5),h=Math.max(v?4:0,ph*v/top),y=T+ph-h;
  s+='<rect x="'+(cx-bw/2)+'" y="'+y+'" width="'+bw+'" height="'+h+'" rx="4" fill="'+(i===sel?'#c8f03c':'#a3c52f')+'" opacity="'+(sel>=0&&i!==sel?.55:1)+'"/>';
  s+='<text x="'+cx+'" y="'+(H-7)+'" fill="'+(i===sel?'#fff':'#8e8e95')+'" font-size="11" text-anchor="middle" font-weight="'+(i===sel?700:500)+'">'+labels[i]+'</text>';
  s+='<rect data-a="bar" data-i="'+i+'" x="'+(cx-pw/n/2)+'" y="0" width="'+(pw/n)+'" height="'+(H-B)+'" fill="transparent"/>';
  if(i===sel){var txt=fmtKg(v)+' '+unit,tw=txt.length*7+14;s+='<rect x="'+Math.max(0,Math.min(W-tw,cx-tw/2))+'" y="'+Math.max(0,y-24)+'" width="'+tw+'" height="19" rx="6" fill="#f4f4f5"/><text class="tt" x="'+Math.max(tw/2,Math.min(W-tw/2,cx))+'" y="'+(Math.max(0,y-24)+13)+'" text-anchor="middle">'+txt+'</text>';}
 });
 return s+'</svg>';
}
function lineChart(pts,unit){
 var W=320,H=130,L=36,R=12,T=16,B=22,vs=pts.map(function(q){return q.v;}),mn=Math.min.apply(null,vs),mx=Math.max.apply(null,vs);
 if(mn===mx){mn-=1;mx+=1;}var pad=(mx-mn)*.15;mn-=pad;mx+=pad;
 var X=function(i){return L+(W-L-R)*(pts.length>1?i/(pts.length-1):.5);},Y=function(v){return T+(H-T-B)*(1-(v-mn)/(mx-mn));};
 var s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="Andamento">';
 [mn+pad,mx-pad].forEach(function(v){s+='<line x1="'+L+'" x2="'+W+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="#2a2a2e" stroke-dasharray="3 4"/><text x="'+(L-6)+'" y="'+(Y(v)+4)+'" fill="#8e8e95" font-size="10" text-anchor="end">'+(Math.round(v*10)/10)+'</text>';});
 s+='<polyline fill="none" stroke="#c8f03c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="'+pts.map(function(q,i){return X(i)+','+Y(q.v);}).join(' ')+'"/>';
 pts.forEach(function(q,i){s+='<circle cx="'+X(i)+'" cy="'+Y(q.v)+'" r="'+(i===pts.length-1?4.5:3)+'" fill="'+(i===pts.length-1?'#c8f03c':'#0b0b0c')+'" stroke="#c8f03c" stroke-width="2"/>';});
 s+='<text x="'+X(0)+'" y="'+(H-6)+'" fill="#8e8e95" font-size="10" text-anchor="'+(pts.length>1?'start':'middle')+'">'+pts[0].l+'</text>';
 if(pts.length>1)s+='<text x="'+X(pts.length-1)+'" y="'+(H-6)+'" fill="#8e8e95" font-size="10" text-anchor="end">'+pts[pts.length-1].l+'</text>';
 return s+'</svg>';
}
function donut(vals){
 var tot=vals.reduce(function(a,b){return a+b;},0),R=44,C=2*Math.PI*R,off=0,s='<svg viewBox="0 0 120 120" width="130" height="130"><circle cx="60" cy="60" r="'+R+'" fill="none" stroke="#26262a" stroke-width="16"/>';
 if(tot)vals.forEach(function(v,i){if(!v)return;var len=C*v/tot;s+='<circle cx="60" cy="60" r="'+R+'" fill="none" stroke="'+GCOL[i]+'" stroke-width="16" stroke-dasharray="'+Math.max(0,len-2)+' '+(C-len+2)+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 60 60)"/>';off+=len;});
 return s+'</svg>';
}
function vProg(){
 var p=period(),fk=ymd(p.from),tk=ymd(p.to),logs=S.logs.filter(function(l){return l.date>=fk&&l.date<=tk;});
 var mins=logs.reduce(function(a,l){return a+l.min;},0),vol=logs.reduce(function(a,l){return a+logVol(l);},0),vm=V.metric==='vol';
 var vals=p.b.map(function(b){var a=ymd(b.f),z=ymd(b.t);return Math.round(logs.filter(function(l){return l.date>=a&&l.date<=z;}).reduce(function(s,l){return s+(vm?logVol(l):l.min);},0));});
 var gv=GROUPS.map(function(){return 0;}),mv={};
 logs.forEach(function(l){l.exs.forEach(function(e){var ms=e.muscles&&e.muscles.length?e.muscles:['chest'];e.sets.forEach(function(x){if(x.w)return;ms.forEach(function(m){gv[groupOf(m)]+=1/ms.length;mv[m]=(mv[m]||0)+1/ms.length;});});});});
 var gt=gv.reduce(function(a,b){return a+b;},0);
 var h='<h1 class="title" style="text-align:center">Progressi</h1><div class="seg">'+[['week','Settimana'],['month','Mese'],['year','Anno']].map(function(r){return '<button class="'+(V.range===r[0]?'on':'')+'" data-a="range" data-v="'+r[0]+'">'+r[1]+'</button>';}).join('')+'</div>';
 h+='<div class="nav2"><button class="ibtn" aria-label="Precedente" data-a="off" data-v="-1" style="width:36px;height:36px">‹</button><b>'+esc(p.title)+'</b><button class="ibtn" aria-label="Successivo" data-a="off" data-v="1" style="width:36px;height:36px;'+(V.off>=0?'opacity:.3':'')+'">›</button></div>';
 h+='<div class="card"><div class="row" style="margin-bottom:14px"><span style="color:var(--lime)">'+ic('chart')+'</span><b>Riepilogo</b></div><div class="stats"><div><div class="mut sm">Allenamenti</div><div class="v num">'+logs.length+'</div></div><div><div class="mut sm">Tempo totale</div><div class="v num">'+fmtDur(mins)+'</div></div><div><div class="mut sm">Volume</div><div class="v lime num">'+fmtKg(vol)+' <span class="sm">kg</span></div></div></div></div>';
 h+='<div class="card"><div class="row" style="margin-bottom:10px"><b class="sp">Andamento</b><div class="seg" style="margin:0;width:170px"><button class="'+(!vm?'on':'')+'" data-a="metric" data-v="min" style="padding:6px">Minuti</button><button class="'+(vm?'on':'')+'" data-a="metric" data-v="vol" style="padding:6px">Volume</button></div></div>'+barChart(vals,p.b.map(function(b){return b.l;}),V.bar,vm?'kg':'min')+'</div>';
 h+='<div class="card"><b>Muscoli allenati</b><div class="row" style="margin-top:10px;gap:18px">'+donut(gv)+'<div class="legend sp">'+GROUPS.map(function(g,i){return '<div><i style="background:'+GCOL[i]+'"></i><span class="sp">'+g[0]+'</span><b class="num">'+(gt?Math.round(gv[i]/gt*100):0)+'%</b></div>';}).join('')+'</div></div></div>';
 var mk=Object.keys(mv).sort(function(a,b){return mv[b]-mv[a];});
 if(mk.length){var mm=mv[mk[0]];h+='<div class="card"><b>Serie per muscolo</b>'+mk.map(function(k){return '<div class="mrow"><span>'+MUSC[k]+'</span><div class="mbar"><i style="width:'+Math.max(4,mv[k]/mm*100)+'%"></i></div><b class="num">'+Math.round(mv[k])+'</b></div>';}).join('')+'</div>';}
 // totali
 var allSets=0;S.logs.forEach(function(l){l.exs.forEach(function(e){e.sets.forEach(function(x){if(!x.w)allSets++;});});});
 var wk=1;if(S.logs.length){var f0=S.logs.reduce(function(a,l){return l.date<a?l.date:a;},S.logs[0].date);wk=Math.max(1,Math.floor((today()-parse(f0))/604800000)+1);}
 h+='<div class="sec"><h2>In totale</h2></div><div class="grid2"><div class="card"><div class="mut sm">Allenamenti</div><div class="v2 num">'+S.logs.length+'</div></div><div class="card"><div class="mut sm">Serie totali</div><div class="v2 num">'+allSets+'</div></div><div class="card"><div class="mut sm">Media a settimana</div><div class="v2 num">'+(S.logs.length/wk).toFixed(1).replace('.',',')+'</div></div><div class="card"><div class="mut sm">Miglior streak</div><div class="v2 lime num">'+bestStreak()+' <span class="sm">sett.</span></div></div></div>';
 var pr={};
 S.logs.forEach(function(l){l.exs.forEach(function(e){e.sets.forEach(function(x){if(x.w)return;var v=e1rm(x.kg,x.reps);if(v>(pr[e.name]?pr[e.name].v:0))pr[e.name]={v:v,kg:x.kg,reps:x.reps};});});});
 var prs=Object.keys(pr).sort(function(a,b){return pr[b].v-pr[a].v;}).slice(0,6);
 if(prs.length)h+='<div class="card" style="margin-top:14px"><b>Record personali</b>'+prs.map(function(n){var q=pr[n];return '<div class="row" style="padding:10px 0;border-top:1px solid var(--line);margin-top:8px"><div class="sp"><div>'+esc(n)+'</div><div class="mut sm">1RM stimato ~ '+fmtW(q.v)+' kg</div></div><b class="lime num">'+fmtW(q.kg)+' × '+q.reps+'</b></div>';}).join('')+'</div>';
 var ws=S.weights.slice(-12),lw=ws.length?ws[ws.length-1]:null,dl=ws.length>1?lw.kg-ws[ws.length-2].kg:0;
 h+='<div class="card" style="margin-top:14px"><div class="row"><b class="sp">Peso corporeo</b>'+(lw?'<b class="num">'+fmtW(lw.kg)+' kg</b>'+(dl?'<span class="sm" style="color:'+(dl>0?'var(--red)':'var(--lime)')+'">'+(dl>0?'+':'')+fmtW(dl)+'</span>':''):'')+'</div>'+
  (ws.length>1?lineChart(ws.map(function(q){var d=parse(q.d);return {l:d.getDate()+' '+MESI[d.getMonth()],v:q.kg};}),'kg'):'')+
  '<div class="row" style="margin-top:10px"><input class="t" id="wkg" inputmode="decimal" placeholder="Peso di oggi (kg)"><button class="btn sm" data-a="wadd" style="flex:none">Salva</button></div></div>';
 return h;
}
function vProfile(){
 var h='<h1 class="title">Profilo</h1><div class="card"><label class="f" style="margin-top:0">Il tuo nome</label><input class="t" id="pname" value="'+esc(S.name)+'" placeholder="Come ti chiami?">'+
  '<label class="f">Obiettivo settimanale (allenamenti)</label><select class="t" id="pgoal"><option value="0"'+(!S.goal?' selected':'')+'>Automatico ('+Math.max(1,S.plan.days.length)+' = giorni in scheda)</option>'+[1,2,3,4,5,6,7].map(function(n){return '<option value="'+n+'"'+(S.goal===n?' selected':'')+'>'+n+' a settimana</option>';}).join('')+'</select></div>';
 h+='<div class="sec"><h2>Dati</h2></div><div class="card"><p class="mut sm" style="margin-bottom:12px">I dati restano solo su questo telefono, senza account. Salva una copia ogni tanto: se cancelli i dati del sito li perdi.</p>'+
  '<button class="btn sec2" data-a="export">Salva una copia</button><div style="height:10px"></div><label class="btn sec2" style="cursor:pointer">Ripristina da copia<input type="file" id="pimp" accept="application/json,.json" hidden></label><div style="height:10px"></div><button class="btn red" data-a="reset">Cancella tutto</button></div>';
 h+='<p class="mut sm" style="text-align:center;margin-top:20px">Per installarla: da Safari tocca Condividi → Aggiungi alla schermata Home.</p>';
 return h;
}
function nav(){
 function t(id,l,i){return '<button class="'+(V.tab===id?'on':'')+'" data-a="tab" data-v="'+id+'">'+ic(i)+l+'</button>';}
 return '<nav class="tabs"><div>'+t('home','Home','home')+t('plan','Scheda','dumb')+'<button class="plus" aria-label="Allenamento personalizzato" data-a="cust">'+ic('plus')+'</button>'+t('prog','Progressi','chart')+t('prof','Profilo','user')+'</div></nav>';
}

/* corpo umano */
function body(mode,rec){
 var front='<svg viewBox="0 0 200 420" aria-label="Fronte"><circle class="base" cx="100" cy="28" r="19"/><rect class="base" x="92" y="44" width="16" height="16" rx="5"/>'+
  '<path class="base" d="M66 70Q100 58 134 70L130 128L122 205H78L70 128Z"/>'+
  '<path class="base" d="M66 74Q52 80 50 100L40 172Q38 184 48 186Q56 184 58 172L68 120Z"/><path class="base" d="M134 74Q148 80 150 100L160 172Q162 184 152 186Q144 184 142 172L132 120Z"/>'+
  '<path class="base" d="M78 200L72 300L72 392Q74 402 86 400Q96 398 96 388L100 300L100 205Z"/><path class="base" d="M122 200L128 300L128 392Q126 402 114 400Q104 398 104 388L100 300L100 205Z"/>'+
  m('shoulders','ellipse cx="62" cy="86" rx="13" ry="12"')+m('shoulders','ellipse cx="138" cy="86" rx="13" ry="12"')+
  m('chest','path d="M98 88Q80 82 70 96Q68 112 80 120Q92 124 98 116Z"')+m('chest','path d="M102 88Q120 82 130 96Q132 112 120 120Q108 124 102 116Z"')+
  m('biceps','ellipse cx="55" cy="128" rx="8" ry="20" transform="rotate(8 55 128)"')+m('biceps','ellipse cx="145" cy="128" rx="8" ry="20" transform="rotate(-8 145 128)"')+
  m('abs','rect x="84" y="126" width="32" height="56" rx="10"')+
  m('quads','ellipse cx="86" cy="250" rx="15" ry="46"')+m('quads','ellipse cx="114" cy="250" rx="15" ry="46"')+
  m('calves','ellipse cx="84" cy="346" rx="10" ry="28"')+m('calves','ellipse cx="116" cy="346" rx="10" ry="28"')+'</svg>';
 var back='<svg viewBox="0 0 200 420" aria-label="Retro"><circle class="base" cx="100" cy="28" r="19"/><rect class="base" x="92" y="44" width="16" height="16" rx="5"/>'+
  '<path class="base" d="M66 70Q100 58 134 70L130 128L122 205H78L70 128Z"/>'+
  '<path class="base" d="M66 74Q52 80 50 100L40 172Q38 184 48 186Q56 184 58 172L68 120Z"/><path class="base" d="M134 74Q148 80 150 100L160 172Q162 184 152 186Q144 184 142 172L132 120Z"/>'+
  '<path class="base" d="M78 200L72 300L72 392Q74 402 86 400Q96 398 96 388L100 300L100 205Z"/><path class="base" d="M122 200L128 300L128 392Q126 402 114 400Q104 398 104 388L100 300L100 205Z"/>'+
  m('shoulders','ellipse cx="62" cy="86" rx="13" ry="12"')+m('shoulders','ellipse cx="138" cy="86" rx="13" ry="12"')+
  m('back','path d="M100 70L116 84L112 112L88 112L84 84Z"')+
  m('lats','path d="M82 96Q70 108 76 138L94 140L94 116Z"')+m('lats','path d="M118 96Q130 108 124 138L106 140L106 116Z"')+
  m('triceps','ellipse cx="55" cy="128" rx="8" ry="20" transform="rotate(8 55 128)"')+m('triceps','ellipse cx="145" cy="128" rx="8" ry="20" transform="rotate(-8 145 128)"')+
  m('lowback','path d="M86 146Q100 140 114 146L110 172L90 172Z"')+
  m('glutes','ellipse cx="87" cy="192" rx="16" ry="15"')+m('glutes','ellipse cx="113" cy="192" rx="16" ry="15"')+
  m('hamstrings','ellipse cx="86" cy="256" rx="14" ry="38"')+m('hamstrings','ellipse cx="114" cy="256" rx="14" ry="38"')+
  m('calves','ellipse cx="84" cy="346" rx="10" ry="28"')+m('calves','ellipse cx="116" cy="346" rx="10" ry="28"')+'</svg>';
 function m(id,shape){
  if(mode==='rec'){return '<'+shape.replace(/^(\w+)/,'$1 style="fill:'+recCol(rec[id])+'"')+'/>';}
  var on=V.cust.muscles.indexOf(id)>=0;return '<'+shape.replace(/^(\w+)/,'$1 class="m'+(on?' on':'')+'" data-a="mus" data-m="'+id+'"')+'/>';}
 return '<div class="bodies'+(mode==='rec'?' sm':'')+'">'+front+back+'</div>';
}

/* sheet */
function platesHtml(kg,bar){
 kg=num(kg);var b=parseFloat(bar);if(!isFinite(b))b=20;
 if(kg<=0)return '<span class="mut">Inserisci il peso totale del bilanciere carico.</span>';
 var side=(kg-b)/2;if(side<0)return '<span class="mut">Il peso è sotto quello del bilanciere ('+b+' kg).</span>';
 var P=[25,20,15,10,5,2.5,1.25],out=[],rem=Math.round(side*100)/100;
 P.forEach(function(q){var n=Math.floor(rem/q+1e-9);if(n>0){out.push([q,n]);rem=Math.round((rem-n*q)*100)/100;}});
 var h='<div class="mut sm" style="margin-bottom:10px">Per lato ('+fmtW(side)+' kg)</div><div class="mchips">'+(out.length?out.map(function(o){return '<span class="chip on" style="font-size:16px;padding:10px 16px">'+o[1]+' × '+fmtW(o[0])+'</span>';}).join(''):'<span class="mut">Solo bilanciere</span>')+'</div>';
 if(rem>0)h+='<div class="sm" style="margin-top:10px;color:var(--red)">Restano '+fmtW(rem)+' kg per lato non caricabili.</div>';
 return h;
}
function sheetShell(title,left,bodyH,foot){
 return '<div class="ov" data-a="ovclose"><div class="sheet" role="dialog" aria-label="'+esc(title)+'"><div class="grab"></div><div class="sh"><button data-a="close">'+left+'</button><span>'+esc(title)+'</span><span style="min-width:60px"></span></div><div class="sb" data-keep="sheet">'+bodyH+'</div>'+(foot?'<div class="sf">'+foot+'</div>':'')+'</div></div>';
}
function mchips(sel){return '<div class="mchips">'+Object.keys(MUSC).map(function(k){return '<button type="button" class="chip'+(sel.indexOf(k)>=0?' on':'')+'" data-a="mtog" data-m="'+k+'">'+MUSC[k]+'</button>';}).join('')+'</div>';}
function vSheet(){
 var s=V.sheet;if(!s)return '';
 if(s.t==='cust'){
  var c=V.cust,list=buildCustom(c.time,c.muscles),tot=Math.round(list.reduce(function(a,e){return a+estMin(e);},0));
  var b='<h3>Durata</h3><div class="grid3">'+TIMES.map(function(t){return '<button class="opt'+(c.time===t?' on':'')+'" data-a="ctime" data-v="'+t+'">'+t+' min</button>';}).join('')+'</div>'+
   '<h3 style="margin-top:26px">Muscoli</h3><div class="grid3">'+PRESETS.map(function(p){return '<button class="opt'+(c.preset===p[0]?' on':'')+'" data-a="cpre" data-v="'+p[0]+'">'+p[1]+'</button>';}).join('')+'</div>'+body('sel')+
   '<div style="text-align:center"><button class="opt'+(c.preset==='custom'?' on':'')+'" style="display:inline-block;padding:12px 22px;border-radius:99px" data-a="cclear">Muscoli a scelta</button></div>'+
   '<div class="card" style="margin-top:18px">'+(list.length?'<b>'+list.length+' esercizi · ~'+tot+' min</b><div class="mut sm" style="margin-top:6px">'+list.map(function(e){return esc(e.name)+' ('+e.sets+'×'+esc(e.reps)+')';}).join(' · ')+'</div>':'<span class="mut">Scegli almeno un muscolo, oppure aggiungi esercizi in scheda.</span>')+'</div>';
  return sheetShell('Personalizza allenamento','Annulla',b,'<button class="btn" data-a="cgo"'+(list.length?'':' disabled style="opacity:.4"')+'>Inizia allenamento</button>');
 }
 if(s.t==='ex'){
  var d=dayById(s.d),e=s.id?d.exercises.filter(function(x){return x.id===s.id;})[0]:null,l=e?lastOf(e.name):null;
  e=e||{name:'',sets:3,reps:'10',rest:60,muscles:[],note:'',alt:'',tips:[]};
  var hb='<label class="f" style="margin-top:0">Nome</label><input class="t" id="xn" list="exlib" autocomplete="off" value="'+esc(e.name)+'" placeholder="Es. Chest press (macchina)"><label class="f">Alternativa (se manca l\'attrezzo)</label><input class="t" id="xa" list="exlib" autocomplete="off" value="'+esc(e.alt||'')+'" placeholder="Es. Panca piana con manubri"><datalist id="exlib">'+EXLIB.map(function(x){return '<option value="'+esc(x[0])+'">';}).join('')+'</datalist>'+
   '<div class="two"><div><label class="f">Serie</label><input class="t" id="xs" inputmode="numeric" value="'+e.sets+'"></div><div><label class="f">Ripetizioni</label><input class="t" id="xr" value="'+esc(e.reps)+'"></div><div><label class="f">Recupero (s)</label><input class="t" id="xp" inputmode="numeric" value="'+e.rest+'"></div></div>'+
   '<label class="f">Muscoli</label><div id="xm">'+mchips(e.muscles)+'</div><label class="f">Come eseguirlo (un consiglio per riga)</label><textarea class="t" id="xt" rows="5">'+esc((e.tips||[]).join('\n'))+'</textarea><label class="f">Note</label><textarea class="t" id="xo" rows="2" placeholder="Regolazioni macchina, tecnica…">'+esc(e.note)+'</textarea>';
  if(l){hb+='<div class="card" style="margin-top:16px"><b>Ultima volta</b><div class="mut sm" style="margin:4px 0 8px">'+l.sets.map(function(x){return fmtW(x.kg)+'×'+x.reps;}).join(' · ')+'</div>';
   var pts=[];S.logs.forEach(function(lg){var b=0;lg.exs.forEach(function(q){if(q.name===e.name)q.sets.forEach(function(x){if(!x.w)b=Math.max(b,e1rm(x.kg,x.reps));});});if(b)pts.push({l:parse(lg.date).getDate()+' '+MESI[parse(lg.date).getMonth()],v:Math.round(b*10)/10});});
   if(pts.length>1)hb+='<div class="mut sm">Forza stimata (1RM)</div>'+lineChart(pts.slice(-12),'kg');
   hb+='</div>';}
  if(s.id)hb+='<div style="height:14px"></div><button class="btn red" data-a="exdel">Elimina esercizio</button>';
  return sheetShell(s.id?'Esercizio':'Nuovo esercizio','Annulla',hb,'<button class="btn" data-a="exsave">Salva</button>');
 }
 if(s.t==='day'){
  var dd=s.id?dayById(s.id):null;dd=dd||{short:String.fromCharCode(65+S.plan.days.length),title:'',weekday:null,warm:'',cardio:''};
  var db='<label class="f" style="margin-top:0">Titolo</label><input class="t" id="dt" value="'+esc(dd.title)+'" placeholder="Es. Petto e tricipiti">'+
   '<label class="f">Giorno della settimana</label><select class="t" id="dw"><option value="">Nessuno (a rotazione)</option>'+DFULL.map(function(n,i){return '<option value="'+i+'"'+(dd.weekday===i?' selected':'')+'>'+n+'</option>';}).join('')+'</select>'+
   '<label class="f">Riscaldamento</label><textarea class="t" id="dwm" rows="3">'+esc(dd.warm)+'</textarea>';
  if(s.id)db+='<div style="height:14px"></div><button class="btn red" data-a="daydel">Elimina giorno</button>';
  return sheetShell(s.id?'Modifica giorno':'Nuovo giorno','Annulla',db,'<button class="btn" data-a="daysave">Salva</button>');
 }
 if(s.t==='plates'){return sheetShell('Calcolatore dischi','Chiudi','<label class="f" style="margin-top:0">Peso totale (kg)</label><input class="t" id="pk" inputmode="decimal" value="'+esc(s.kg)+'"><label class="f">Bilanciere</label><select class="t" id="pb"><option value="20">20 kg (olimpico)</option><option value="15">15 kg</option><option value="10">10 kg</option><option value="0">Nessuno</option></select><div class="card" style="margin-top:16px" id="pout">'+platesHtml(s.kg,20)+'</div>');}
 if(s.t==='hist'){
  var hh=S.logs.length?S.logs.slice().reverse().map(function(l){return '<div class="row">'+'<div class="sp">'+logRow(l)+'</div><button class="mut" aria-label="Elimina" data-a="logdel" data-id="'+l.id+'" style="font-size:22px;padding:6px">×</button></div>';}).join(''):'<div class="empty">Nessun allenamento ancora.<br>Il primo è il più difficile 💪</div>';
  return sheetShell('Storico','Chiudi',hh);
 }
 if(s.t==='done'){
  var lg=s.log,n=streak();
  return '<div class="ov"><div class="sheet"><div class="grab"></div><div class="sb" style="text-align:center;padding:26px 18px 8px"><div class="big-ok">'+ic('check')+'</div><h3 style="margin:0">Allenamento completato!</h3><p class="mut" style="margin:6px 0 20px">'+esc(lg.name)+'</p>'+
   (lg.exs.reduce(function(a,e){return a+e.sets.filter(function(x){return x.pr;}).length;},0)?'<div class="card" style="margin-bottom:12px;border-color:#3d4a14">🏆 <b class="lime">'+(function(n){return n===1?'Nuovo record personale!':n+' nuovi record personali!';})(lg.exs.reduce(function(a,e){return a+e.sets.filter(function(x){return x.pr;}).length;},0))+'</b></div>':'')+'<div class="card stats" style="text-align:left"><div><div class="mut sm">Tempo</div><div class="v num">'+lg.min+'m</div></div><div><div class="mut sm">Serie</div><div class="v num">'+lg.exs.reduce(function(a,e){return a+e.sets.filter(function(x){return !x.w;}).length;},0)+'</div></div><div><div class="mut sm">Volume</div><div class="v lime num">'+fmtKg(logVol(lg))+'</div></div></div>'+
   '<div class="card" style="margin-top:12px">'+weekRow()+'<div class="mut sm" style="margin-top:12px">Streak: <b class="lime">'+n+' '+(n===1?'settimana':'settimane')+'</b></div></div></div><div class="sf"><button class="btn" data-a="close">Fatto</button></div></div></div>';
 }
 return '';
}

/* sessione */
function vSess(){
 var s=SESS;if(!s)return '';
 var done=0,tot=0;s.exs.forEach(function(e){e.sets.forEach(function(x){tot++;if(x.done)done++;});});
 var h='<div class="sess"><div class="hd"><button class="ibtn" aria-label="Esci" data-a="sexit">'+ic('plus').replace('<svg class="i"','<svg style="transform:rotate(45deg)" class="i"')+'</button><div class="sp"><h2>'+esc(s.name)+'</h2><div class="mut sm">'+done+' / '+tot+' serie</div></div><div class="timer num" id="stime">'+fmtT((Date.now()-s.start)/1000)+'</div></div><div class="bd" data-keep="sess">';
 if(s.warm||s.cardio)h+='<details class="card" data-warm="1"'+(s.warmOpen?' open':'')+' style="margin-bottom:12px"><summary>Riscaldamento <span class="mut sm" style="font-weight:400">· tocca per aprire</span></summary><p class="mut sm" style="margin-top:8px">'+esc(s.warm)+(s.cardio?'<br>'+esc(s.cardio):'')+'</p></details>';
 s.exs.forEach(function(e,ei){
  h+='<div class="card" style="margin-bottom:12px"><div class="row"><div class="thumb">'+esc(e.name.charAt(0).toUpperCase())+'</div><div class="sp"><b>'+esc(e.name)+'</b><div class="mut sm">'+esc(e.target)+' · recupero '+e.rest+'s</div></div><button class="ibtn" aria-label="Calcolatore dischi" data-a="plates" data-e="'+ei+'" style="width:38px;height:38px;background:var(--card2)">'+ic('disc')+'</button></div>'+
   (e.alt&&!e.sets.some(function(x){return x.done;})?'<button class="swap" data-a="valt" data-e="'+ei+'">⇄ '+(e.name===e.main?'Non disponibile? Usa: '+esc(e.alt):'Torna a: '+esc(e.main))+'</button>':'')+
   (e.tips&&e.tips.length?'<details class="how" data-hi="'+ei+'"'+(e.how?' open':'')+'><summary>Come eseguirlo</summary><ul>'+e.tips.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ul></details>':'')+
   (e.last?'<div class="sm" style="margin-top:10px"><span class="mut">Ultima volta: '+esc(e.last)+'</span>'+(e.up?'<br><span class="lime">↑ Hai chiuso tutte le serie: oggi prova '+fmtW(e.up)+' kg</span>':'')+'</div>':'')+
   (e.note?'<div class="mut sm" style="margin-top:6px">'+esc(e.note)+'</div>':'')+
   '<div class="setrow h"><span>SET</span><span>KG</span><span>RIP</span><span></span></div>';
  e.sets.forEach(function(x,si){
   h+='<div class="setrow'+(x.done?' done':'')+(x.w?' w':'')+'"><button class="n" aria-label="Tipo di serie" data-a="sw" data-e="'+ei+'" data-s="'+si+'">'+(x.pr?'🏆':x.w?'W':(e.sets.slice(0,si).filter(function(q){return !q.w;}).length+1))+'</button><input inputmode="decimal" aria-label="Kg" data-e="'+ei+'" data-s="'+si+'" data-f="kg" value="'+esc(x.kg)+'" placeholder="'+esc(x.ph||'0')+'"><input inputmode="numeric" aria-label="Ripetizioni" data-e="'+ei+'" data-s="'+si+'" data-f="reps" value="'+esc(x.reps)+'" placeholder="0"><button class="cb" aria-label="Serie fatta" data-a="sdone" data-e="'+ei+'" data-s="'+si+'">'+ic('check')+'</button></div>';
  });
  h+='<div class="row" style="margin-top:12px;gap:22px"><button class="link" data-a="sadd" data-e="'+ei+'">+ Serie</button>'+(e.sets.length>1?'<button class="link" data-a="sdel" data-e="'+ei+'" style="color:var(--mut)">− Serie</button>':'')+'</div>'+(ei===0?'<div class="mut sm" style="margin-top:10px;font-size:12px">Tocca il numero del set per segnarlo come riscaldamento (W).</div>':'')+'</div>';
 });
 h+='</div><div class="ft">'+(s.rest?'<div class="rest" id="restbox"><div class="row"><div class="sp"><div class="mut sm">Recupero</div><div class="t num" id="rtime">'+fmtT((s.rest.end-Date.now())/1000)+'</div></div><button data-a="rplus">+15 s</button><button data-a="rskip">Salta</button></div><div class="b"><i id="rbar" style="width:100%"></i></div></div>':'')+'<button class="btn" data-a="sfin">Termina allenamento</button></div></div>';
 return h;
}

var wl=null,AC=null;
function wake(){try{if(SESS&&!wl&&navigator.wakeLock){navigator.wakeLock.request('screen').then(function(l){wl=l;l.addEventListener('release',function(){wl=null;});}).catch(function(){});}else if(!SESS&&wl){wl.release();wl=null;}}catch(e){}}
document.addEventListener('visibilitychange',function(){if(!document.hidden)wake();});
function unlockAudio(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();}catch(e){}}
function beep(){try{if(!AC)return;[0,.22,.44].forEach(function(t,i){var o=AC.createOscillator(),g=AC.createGain();o.frequency.value=i===2?1046:784;g.gain.value=.15;o.connect(g);g.connect(AC.destination);o.start(AC.currentTime+t);o.stop(AC.currentTime+t+.14);});}catch(e){}}
function ask(msg,fn,ok){V.dlg={msg:msg,fn:fn,ok:ok||'Conferma'};render();}
function vDlg(){return V.dlg?'<div class="ov dlg" data-a="dlgno"><div class="dbox"><p>'+esc(V.dlg.msg)+'</p><div class="row" style="gap:10px;margin-top:18px"><button class="btn sec2 sm sp" data-a="dlgno">Annulla</button><button class="btn sm sp" data-a="dlgok">'+esc(V.dlg.ok)+'</button></div></div></div>':'';}
/* render */
var app=document.getElementById('app');
function render(){
 var keep={};[].forEach.call(document.querySelectorAll('[data-keep]'),function(e){keep[e.getAttribute('data-keep')]=e.scrollTop;});
 var wy=window.scrollY,main={home:vHome,plan:vPlan,prog:vProg,prof:vProfile}[V.tab]();
 app.innerHTML='<div class="wrap">'+main+'</div>'+nav()+vSheet()+vSess()+vDlg();
 document.body.classList.toggle('lock',!!(V.sheet||SESS));
 wake();
 [].forEach.call(document.querySelectorAll('[data-keep]'),function(e){var k=e.getAttribute('data-keep');if(keep[k])e.scrollTop=keep[k];});
 window.scrollTo(0,wy);
 tick();
}
function tick(){
 if(!SESS)return;
 var t=document.getElementById('stime');if(t)t.textContent=fmtT((Date.now()-SESS.start)/1000);
 var r=SESS.rest;
 if(r){
  var left=(r.end-Date.now())/1000;
  if(left<=0){SESS.rest=null;saveSess();try{navigator.vibrate&&navigator.vibrate([200,100,200]);}catch(e){}beep();render();return;}
  var rt=document.getElementById('rtime'),rb=document.getElementById('rbar');
  if(rt)rt.textContent=fmtT(left);if(rb)rb.style.width=Math.min(100,left/r.total*100)+'%';
 }
}
setInterval(tick,500);

/* eventi */
function val(id){var e=document.getElementById(id);return e?e.value.trim():'';}
function selMuscles(id){return [].map.call(document.querySelectorAll('#'+id+' .chip.on'),function(e){return e.getAttribute('data-m');});}
function closeSheet(){V.sheet=null;render();}
document.addEventListener('click',function(ev){
 var el=ev.target.closest('[data-a]');if(!el)return;
 var a=el.getAttribute('data-a'),D=function(k){return el.getAttribute('data-'+k);};
 if(a==='dlgok'){var f=V.dlg.fn;V.dlg=null;render();f();return;}
 if(a==='dlgno'){if(ev.target===el||el.tagName==='BUTTON'){V.dlg=null;render();}return;}
 if(a==='ovclose'){if(ev.target===el&&V.sheet&&V.sheet.t!=='done')closeSheet();return;}
 if(a==='tab'){V.tab=D('v');V.bar=-1;render();window.scrollTo(0,0);}
 else if(a==='close')closeSheet();
 else if(a==='dayf'){V.day=D('id');render();}
 else if(a==='start'){var d=dayById(D('id'));if(d){var go=function(){startSession(d);};if(SESS)ask('Hai già un allenamento in corso. Vuoi sostituirlo?',go,'Sostituisci');else go();}}
 else if(a==='cust'){V.sheet={t:'cust'};render();}
 else if(a==='ctime'){V.cust.time=+D('v');render();}
 else if(a==='cpre'){var p=PRESETS.filter(function(x){return x[0]===D('v');})[0];V.cust.preset=p[0];V.cust.muscles=p[2].slice();render();}
 else if(a==='cclear'){V.cust.preset='custom';V.cust.muscles=[];render();}
 else if(a==='mus'){var m=D('m'),i=V.cust.muscles.indexOf(m);if(i>=0)V.cust.muscles.splice(i,1);else V.cust.muscles.push(m);V.cust.preset='custom';render();}
 else if(a==='cgo'){var l=buildCustom(V.cust.time,V.cust.muscles);if(l.length){var go2=function(){startSession(null,l,'Personalizzato · '+V.cust.time+' min');};if(SESS)ask('Hai già un allenamento in corso. Vuoi sostituirlo?',go2,'Sostituisci');else go2();}}
 else if(a==='mtog')el.classList.toggle('on');
 else if(a==='exedit'){V.sheet={t:'ex',d:D('d'),id:D('id')||null};render();}
 else if(a==='exsave'){
  var dd=dayById(V.sheet.d),name=val('xn');if(!name){document.getElementById('xn').focus();return;}
  var o={name:name,sets:Math.max(1,Math.min(12,parseInt(val('xs'),10)||3)),reps:val('xr')||'10',rest:Math.max(0,parseInt(val('xp'),10)||60),muscles:selMuscles('xm'),note:val('xo'),alt:val('xa'),tips:val('xt').split('\n').map(function(q){return q.trim();}).filter(Boolean)};
  if(V.sheet.id){var x=dd.exercises.filter(function(q){return q.id===V.sheet.id;})[0];Object.keys(o).forEach(function(k){x[k]=o[k];});}
  else{o.id=uid();dd.exercises.push(o);}
  save();closeSheet();
 }
 else if(a==='exdel'){var xd=V.sheet.d,xi=V.sheet.id;ask('Eliminare questo esercizio dalla scheda?',function(){var d2=dayById(xd);d2.exercises=d2.exercises.filter(function(q){return q.id!==xi;});save();closeSheet();},'Elimina');}
 else if(a==='dayedit'){V.sheet={t:'day',id:D('id')||null};render();}
 else if(a==='daysave'){
  var t=val('dt');if(!t){document.getElementById('dt').focus();return;}
  var w=val('dw'),o2={title:t,weekday:w===''?null:+w,warm:val('dwm')};
  if(V.sheet.id){var dx=dayById(V.sheet.id);Object.keys(o2).forEach(function(k){dx[k]=o2[k];});}
  else{o2.id=uid();o2.short=String.fromCharCode(65+S.plan.days.length);o2.cardio='';o2.exercises=[];S.plan.days.push(o2);V.day=o2.id;}
  save();closeSheet();
 }
 else if(a==='daydel'){var di=V.sheet.id;ask('Eliminare questo giorno e i suoi esercizi? Lo storico resta.',function(){S.plan.days=S.plan.days.filter(function(q){return q.id!==di;});V.day='';save();closeSheet();},'Elimina');}
 else if(a==='hist'){V.sheet={t:'hist'};render();}
 else if(a==='logdel'){var li=D('id');ask('Eliminare questo allenamento dallo storico?',function(){S.logs=S.logs.filter(function(q){return q.id!==li;});save();render();},'Elimina');}
 else if(a==='range'){V.range=D('v');V.off=0;V.bar=-1;render();}
 else if(a==='off'){var n=V.off+(+D('v'));if(n<=0){V.off=n;V.bar=-1;render();}}
 else if(a==='bar'){var i2=+D('i');V.bar=V.bar===i2?-1:i2;render();}
 else if(a==='sdone'){
  unlockAudio();
  var xe=SESS.exs[+D('e')],st=xe.sets[+D('s')];st.done=!st.done;
  if(st.done){
   var r=st.w?Math.min(30,xe.rest):xe.rest;SESS.rest=r>0?{end:Date.now()+r*1000,total:r}:null;
   if(!st.w&&xe.best>0){var bb=xe.best;xe.sets.forEach(function(o){if(o!==st&&o.done&&!o.w)bb=Math.max(bb,e1rm(o.kg,o.reps));});st.pr=e1rm(st.kg,st.reps)>bb+0.01;if(st.pr){try{navigator.vibrate&&navigator.vibrate(120);}catch(e){}}}
  }else st.pr=false;
  saveSess();render();}
 else if(a==='valt'){var xv=SESS.exs[+D('e')];if(xv.sets.some(function(q){return q.done;}))return;var to=xv.name===xv.main?xv.alt:xv.main,vv=mkVariant(to,xv.reps,xv.nsets);xv.name=to;xv.sets=vv.sets;xv.last=vv.last;xv.up=vv.up;xv.best=vv.best;saveSess();render();}
 else if(a==='sw'){var sx=SESS.exs[+D('e')].sets[+D('s')];sx.w=!sx.w;if(sx.w)sx.pr=false;saveSess();render();}
 else if(a==='sadw'){var ew=SESS.exs[+D('e')],f1=ew.sets.filter(function(q){return !q.w;})[0],wk2=f1&&num(f1.kg)>0?String(Math.round(num(f1.kg)*0.5/2.5)*2.5):'';ew.sets.unshift({kg:wk2,reps:'8',done:false,ph:'',w:true});saveSess();render();}
 else if(a==='plates'){var ep=SESS.exs[+D('e')],fp=ep.sets.filter(function(q){return !q.w;})[0];V.sheet={t:'plates',kg:fp?fp.kg:''};render();}
 else if(a==='metric'){V.metric=D('v');V.bar=-1;render();}
 else if(a==='wadd'){var wv=num(val('wkg'));if(wv>=20&&wv<=400){var td=ymd(new Date());S.weights=S.weights.filter(function(q){return q.d!==td;});S.weights.push({d:td,kg:wv});S.weights.sort(function(x,y){return x.d<y.d?-1:1;});save();render();}else{document.getElementById('wkg').focus();}}
 else if(a==='sadd'){var e1=SESS.exs[+D('e')],ls=e1.sets[e1.sets.length-1];e1.sets.push({kg:ls?ls.kg:'',reps:ls?ls.reps:'10',done:false,ph:ls?ls.kg:''});saveSess();render();}
 else if(a==='sdel'){var e2=SESS.exs[+D('e')];if(e2.sets.length>1)e2.sets.pop();saveSess();render();}
 else if(a==='rplus'||a==='rmin'){if(SESS.rest){SESS.rest.end+=(a==='rplus'?15000:-15000);SESS.rest.total=Math.max(SESS.rest.total,(SESS.rest.end-Date.now())/1000);saveSess();tick();}}
 else if(a==='rskip'){SESS.rest=null;saveSess();render();}
 else if(a==='sfin'){finishSession();}
 else if(a==='sexit'){ask('Uscire dall\'allenamento? Le serie non salvate andranno perse.',function(){SESS=null;saveSess();render();},'Esci');}
 else if(a==='export'){
  var blob=new Blob([JSON.stringify({kind:'palestra-backup',version:1,data:S})],{type:'application/json'}),u=URL.createObjectURL(blob),lk=document.createElement('a');
  lk.href=u;lk.download='palestra-'+ymd(new Date())+'.json';document.body.appendChild(lk);lk.click();lk.remove();setTimeout(function(){URL.revokeObjectURL(u);},1000);
 }
 else if(a==='reset'){ask('Cancellare scheda, storico e impostazioni? Non si può annullare.',function(){S={name:'',goal:0,plan:starter(),logs:[],weights:[],v:1};SESS=null;saveSess();save();V.day='';V.tab='home';render();},'Cancella tutto');}
});
document.addEventListener('toggle',function(ev){var el=ev.target;if(el.tagName==='DETAILS'&&el.hasAttribute('data-hi')&&SESS){SESS.exs[+el.getAttribute('data-hi')].how=el.open;saveSess();}else if(el.tagName==='DETAILS'&&el.hasAttribute('data-warm')&&SESS){SESS.warmOpen=el.open;saveSess();}},true);
document.addEventListener('input',function(ev){
 var el=ev.target;
 if(el.hasAttribute&&el.hasAttribute('data-f')&&SESS){SESS.exs[+el.getAttribute('data-e')].sets[+el.getAttribute('data-s')][el.getAttribute('data-f')]=el.value;saveSess();}
 else if(el.id==='pname'){S.name=el.value.trim();save();}
 else if(el.id==='pk'||el.id==='pb'){var po=document.getElementById('pout');if(po)po.innerHTML=platesHtml(val('pk'),val('pb'));}
});
document.addEventListener('change',function(ev){
 var el=ev.target;
 if(el.id==='pgoal'){S.goal=+el.value;save();}
 else if(el.id==='xn'){var nm=el.value.trim().toLowerCase(),hit=EXLIB.filter(function(q){return q[0].toLowerCase()===nm;})[0];if(hit&&hit[2]&&!val('xa'))document.getElementById('xa').value=hit[2];
  if(hit&&hit[3]&&!val('xt'))document.getElementById('xt').value=hit[3].join('\n');
  if(hit&&!selMuscles('xm').length){[].forEach.call(document.querySelectorAll('#xm .chip'),function(c){if(hit[1].indexOf(c.getAttribute('data-m'))>=0)c.classList.add('on');});}}
 else if(el.id==='pimp'){
  var f=el.files&&el.files[0];el.value='';if(!f)return;
  var r=new FileReader();r.onload=function(){
   try{var j=JSON.parse(r.result);if(j.kind!=='palestra-backup'||!j.data||!j.data.plan||!j.data.logs)throw 0;
    ask('Sostituire i dati attuali con la copia ('+j.data.logs.length+' allenamenti)?',function(){S=j.data;S.weights=S.weights||[];save();V.day='';render();},'Ripristina');
   }catch(e){ask('Questo file non è una copia di Palestra.',function(){},'Ok');}
  };r.readAsText(f);
 }
});
render();
})();
