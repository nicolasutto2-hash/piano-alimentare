(function(){
'use strict';
var KEY='palestra.v1', SKEY='palestra.session.v1';
var DL=['L','M','M','G','V','S','D'];
var DS=['Lun','Mar','Mer','Gio','Ven','Sab','Dom'];
var DFULL=['Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato','Domenica'];
var MESI=['Gen','Feb','Mar','Apr','Mag','Giu','Lug','Ago','Set','Ott','Nov','Dic'];
var MESI_L=['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'];
var MUSC={chest:'Petto',shoulders:'Spalle',biceps:'Bicipiti',triceps:'Tricipiti',abs:'Addominali',lats:'Dorsali',back:'Schiena',lowback:'Lombari',glutes:'Glutei',quads:'Quadricipiti',hamstrings:'Femorali',calves:'Polpacci'};
var GROUPS=[['Petto',['chest']],['Schiena',['lats','back','lowback']],['Gambe',['quads','hamstrings','glutes','calves']],['Spalle',['shoulders']],['Braccia',['biceps','triceps']],['Core',['abs']]];
var GCOL=['#c8f03c','#9ac12b','#6e8c1c','#9a9aa0','#5f5f66','#3f3f45'];
var PRESETS=[['upper','Parte alta',['chest','shoulders','biceps','triceps','lats','back']],['lower','Parte bassa',['quads','hamstrings','glutes','calves']],['core','Core',['abs','lowback']],['push','Push',['chest','shoulders','triceps']],['pull','Pull',['lats','back','biceps']],['full','Total body',Object.keys(MUSC)]];
var TIMES=[10,15,20,30,45,60];
var EXLIB=[['Panca piana',['chest','triceps','shoulders']],['Panca inclinata',['chest','shoulders']],['Panca inclinata manubri',['chest','shoulders']],['Chest press',['chest','triceps']],['Croci ai cavi',['chest']],['Pec fly',['chest']],['Piegamenti',['chest','triceps']],['Alzate laterali',['shoulders']],['Alzate frontali',['shoulders']],['Face pull',['shoulders','back']],['Rear delt',['shoulders','back']],['Pushdown ai cavi',['triceps']],['French press',['triceps']],['Trazioni',['lats','biceps']],['Lat machine',['lats','biceps']],['Rematore con bilanciere',['back','lats','biceps']],['Rematore al cavo',['back','biceps']],['Pulley presa stretta',['back','lats']],['Low row',['back','biceps']],['Pullover',['lats','chest']],['Curl con bilanciere',['biceps']],['Curl con manubri',['biceps']],['Curl a martello',['biceps']],['Curl ai cavi',['biceps']],['Stacco da terra',['hamstrings','glutes','lowback','back']],['Stacco rumeno',['hamstrings','glutes','lowback']],['Leg press',['quads','glutes']],['Affondi',['quads','glutes']],['Bulgarian split squat',['quads','glutes']],['Leg extension',['quads']],['Leg curl',['hamstrings']],['Hip thrust',['glutes']],['Abductor',['glutes']],['Calf in piedi',['calves']],['Calf seduto',['calves']],['Iperestensioni',['lowback','glutes']],['Crunch ai cavi',['abs']],['Crunch',['abs']],['Plank',['abs']],['Sollevamento gambe',['abs']],['Russian twist',['abs']]];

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
 disc:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>',
 down:'<path d="M6 9l6 6 6-6"/>',
 chat:'<path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z"/>'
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
function setH(){document.documentElement.style.setProperty('--H',window.innerHeight+'px');}
setH();window.addEventListener('resize',setH);window.addEventListener('orientationchange',function(){setTimeout(setH,300);});
var VERSION='2026-12-22.1';
var SCH=[{"wd": 0, "title": "Petto e tricipiti", "warm": "1) 5–8 minuti di cyclette o camminata veloce. 2) Mobilità di spalle, gomiti e polsi, con movimenti lenti e senza dolore (2 minuti). 3) Una o due serie leggere di Chest Press (15 ripetizioni con poco peso).", "cardio": "Camminata in salita sul tapis roulant, pendenza 7–9%, passo svelto (10–12 min).", "ex": [["Chest Press a dischi (Plate Loaded)", 4, "6–8", 120, "Gomiti a 45°, spalle basse e indietro. Spingi senza bloccare i gomiti e scendi in 2–3 secondi.", "img/chestpl.jpg", "", [[30, 8], [30, 8], [35, 6], [35, 6]], "stima", ""], ["Panca inclinata con bilanciere (rack con fermi)", 3, "10", 75, "Usa il rack con le guide e i fermi, regolati in modo che i fermi siano appena sotto il petto. Bilanciere da 20 kg con 5 kg per parte: totale 30 kg. Gomiti a 45 gradi, spalle giù e indietro. Scendi piano fino a sfiorare il petto e spingi senza bloccare i gomiti. Se non ce la fai, appoggia sui fermi.", "img/bi0.jpg", "d", [[30, 10], [30, 10], [30, 10]], "stima", "img/bi1.jpg"], ["Pectoral (macchina)", 3, "8", 60, "Carico moderato, apertura controllata fino alla linea del petto, senza forzare l'allungamento.", "img/fly.jpg", "", [[15, 8], [15, 8], [15, 8]], "pt", "img/croci.jpg"], ["Alzate laterali con manubri", 3, "8", 60, "Manubri leggeri. Sali solo fino sotto la linea delle spalle, con i gomiti un po' piegati.", "img/sl1.jpg", "d", [[5, 8], [5, 8], [5, 8]], "pt", "img/alzate.jpg"], ["Pushdown ai cavi (corda)", 3, "12", 60, "Gomiti fermi lungo i fianchi, estendi completamente le braccia e risali con controllo.", "img/cavi.jpg", "", [[12.5, 12], [12.5, 12], [12.5, 12]], "stima", ""], ["Kickback tricipiti con manubrio", 3, "12", 60, "Un ginocchio e una mano sulla panca, schiena dritta. Gomito fermo vicino al fianco: si muove solo l'avambraccio.", "img/kb0.jpg", "d", [[4, 12], [4, 12], [4, 12]], "stima", "img/kb1.jpg"]]}, {"wd": 2, "title": "Schiena e bicipiti", "warm": "1) 5–8 minuti di camminata veloce o cyclette. 2) Mobilità di spalle e scapole, con movimenti lenti e senza dolore (2 minuti). 3) Una o due serie leggere di Lat Machine (15 ripetizioni con poco peso).", "cardio": "Camminata sul tapis roulant o cyclette a ritmo moderato-sostenuto (10–12 min).", "ex": [["Lat Machine presa neutra o stretta", 5, "6–8", 120, "Tira verso il petto, scapole basse, senza dondolare con il busto. Evita la presa dietro la testa.", "img/lat.jpg", "", [[35, 8], [35, 8], [35, 8], [40, 6], [40, 6]], "pt", "img/latd.jpg"], ["Row a petto appoggiato (Plate Loaded)", 5, "6–8", 120, "Petto sul supporto, tira con i gomiti e non con le mani, controlla il ritorno.", "img/rowpl.jpg", "", [[35, 8], [35, 8], [35, 8], [40, 6], [40, 6]], "pt", ""], ["Rematore con triangolo (Pulley)", 5, "6–8", 120, "Seduto, piedi sui poggiapiedi, busto eretto e petto in fuori. Tira il triangolo verso l'addome portando i gomiti indietro vicino ai fianchi. Stringi le scapole 1 secondo e torna piano, senza dondolare con il busto.", "img/pulley.jpg", "", [[35, 8], [35, 8], [35, 8], [40, 6], [40, 6]], "pt", "img/sr0.jpg"], ["Croci inverse alla Pectoral (Reverse Fly)", 5, "12", 60, "Usa la Pectoral al contrario: siediti con il petto appoggiato allo schienale e regola il sedile così le maniglie sono all'altezza delle spalle. Apri le braccia all'indietro fino alla linea del busto, gomiti appena piegati. Peso leggero, senza slanci.", "img/fly.jpg", "", [[7.5, 12], [7.5, 12], [7.5, 12], [7.5, 12], [7.5, 12]], "pt", "img/crociinv.jpg"], ["Curl con bilanciere (postazione Scott)", 4, "10", 60, "Siediti alla postazione apposita, braccia appoggiate sul cuscino inclinato. Sali piegando i gomiti, senza staccare le braccia. Scendi piano in 2–3 secondi fino a quasi distendere, senza rimbalzi. Il bilanciere da 20 kg può essere pesante: se serve, usa la barra più corta o togli peso.", "img/pc0.jpg", "", [[15, 10], [15, 10], [15, 10], [15, 10]], "stima", "img/pc1.jpg"], ["Curl ai cavi (Low Pulley)", 3, "12", 60, "Cavo basso, maniglia o barra. Gomiti fermi vicino ai fianchi, sali fino a contrarre il bicipite e scendi piano. Il cavo tiene la tensione per tutto il movimento.", "img/cc0.jpg", "", [[10, 12], [10, 12], [10, 12]], "stima", "img/cc1.jpg"], ["Alzate laterali al cavo (Low Pulley)", 3, "12", 60, "Cavo basso, maniglia nella mano lontana dal cavo, davanti al corpo. Sali di lato fino all'altezza della spalla, gomito appena piegato, senza strappi. Scendi piano. Fai tutte le ripetizioni con un braccio, poi cambia.", "img/cavi.jpg", "", [[2.5, 12], [2.5, 12], [2.5, 12]], "stima", ""]]}, {"wd": 4, "title": "Gambe e glutei", "warm": "1) 5–8 minuti di cyclette. 2) Mobilità di anche e caviglie, con affondi lenti e squat a corpo libero (2 minuti). 3) Una o due serie leggere di Leg Press (15 ripetizioni con poco peso).", "cardio": "Cyclette a ritmo sostenuto (10–12 min).", "ex": [["Leg Press (Plate Loaded)", 4, "6–8", 120, "Schiena e testa appoggiate, piedi alla larghezza delle spalle a metà pedana. Scendi controllando fino a ginocchia piegate a 90°, senza staccare il bacino. Spingi senza bloccare le ginocchia in alto.", "img/lppl.jpg", "", [[30, 8], [30, 8], [40, 6], [40, 6]], "pt", ""], ["Leg Extension (macchina)", 3, "12", 60, "Schiena appoggiata, il cuscino sopra le caviglie. Stendi le gambe fino in alto e fermati 1 secondo, contraendo la coscia. Scendi piano in 2–3 secondi. Non fare strappi.", "img/legext.jpg", "", [[20, 12], [20, 12], [20, 12]], "stima", ""], ["Leg Curl seduto o sdraiato", 4, "10", 60, "Movimento fluido e controllato sia nella flessione che nel ritorno, per i muscoli femorali.", "img/legcurl.jpg", "", [[20, 10], [20, 10], [20, 10], [20, 10]], "stima", ""], ["Stacco rumeno con manubri", 3, "10", 90, "Schiena dritta, manubri vicini alle gambe. Porta il sedere indietro e scendi fino a sentire il femorale che si allunga. Risali spingendo i fianchi in avanti.", "img/rd0.jpg", "d", [[8, 10], [8, 10], [8, 10]], "stima", "img/rd1.jpg"], ["Hip Thrust (plate loaded)", 3, "10", 75, "Spingi con i talloni, contrai i glutei in alto e scendi lentamente.", "img/hipthrust.jpg", "", [[0, 10], [0, 10], [0, 10]], "pt", "img/hipd.jpg"], ["Abductor (macchina)", 3, "8", 60, "Movimento lento, senza strappi, carico moderato.", "img/abduct.jpg", "", [[37.5, 8], [37.5, 8], [37.5, 8]], "pt", "img/abdd.jpg"], ["Adductor (macchina)", 3, "8", 60, "Schiena appoggiata, cuscini all'interno delle ginocchia. Chiudi le gambe piano e fermati 1 secondo. Riapri lentamente, senza far battere i pesi.", "img/abduct.jpg", "", [[15, 8], [15, 8], [15, 8]], "pt", ""], ["Calf all'Hack Squat (plate loaded)", 4, "12–15", 60, "Spalle sotto i cuscini, schiena appoggiata, punte dei piedi sul bordo basso della pedana e gambe quasi tese. Scendi con i talloni fino in fondo e fermati 2 secondi, poi sali sulle punte il più in alto possibile. Carico leggero e niente rimbalzi. Nell'ultima serie, quando non riesci più a salire, continua con mezze ripetizioni nella parte bassa.", "img/hackd.jpg", "", [[30, 12], [30, 12], [30, 12], [30, 12]], "stima", ""]]}, {"wd": null, "opt": true, "title": "Extra e addominali", "warm": "1) 5 minuti di cyclette o camminata. 2) Una serie leggera di calf (15 ripetizioni con poco peso). 3) Una o due serie leggere di crunch a terra (10 ripetizioni).", "cardio": "Facoltativo: 10 minuti di camminata in salita o cyclette, a ritmo facile.", "ex": [["Calf all'Hack Squat (plate loaded)", 4, "15", 60, "Spalle sotto i cuscini, schiena appoggiata, punte dei piedi sul bordo basso della pedana e gambe quasi tese. Scendi con i talloni fino in fondo e fermati 2 secondi, poi sali sulle punte il più in alto possibile. Carico leggero e niente rimbalzi. Nell'ultima serie, quando non riesci più a salire, continua con mezze ripetizioni nella parte bassa.", "img/hackd.jpg", "", [[30, 15], [30, 15], [30, 15], [30, 15]], "stima", ""], ["Curl ai cavi (Low Pulley)", 3, "12", 60, "Cavo basso, maniglia o barra. Gomiti fermi vicino ai fianchi, sali fino a contrarre il bicipite e scendi piano. Il cavo tiene la tensione per tutto il movimento.", "img/cc0.jpg", "", [[10, 12], [10, 12], [10, 12]], "stima", "img/cc1.jpg"], ["Bicicletta (crunch alternato)", 3, "20", 45, "Sdraiato, schiena bassa a terra, gambe sollevate. Porta il gomito verso il ginocchio opposto e stendi l'altra gamba, poi cambia. Movimento lento, 10 per lato.", "img/ab0.jpg", "", [], "stima", "img/ab1.jpg"], ["Crunch inverso a corpo libero", 3, "15", 45, "Sdraiato, mani lungo i fianchi, ginocchia piegate a 90°. Porta le ginocchia verso il petto alzando il bacino di pochi centimetri. Scendi piano senza appoggiare i piedi. La zona bassa della schiena resta a terra.", "img/rc0.jpg", "", [], "stima", "img/rc1.jpg"], ["Russian twist con palla medica", 3, "20", 45, "Seduto, schiena dritta, ginocchia piegate. Palla medica davanti al petto. Ruota il busto a destra e a sinistra (10 per lato). Tieni la palla vicina al corpo e muoviti piano.", "img/tw0.jpg", "", [[4, 20], [4, 20], [4, 20]], "stima", "img/tw1.jpg"], ["Plank sui gomiti (secondi)", 3, "40", 45, "Gomiti sotto le spalle, avambracci a terra, corpo in linea dritta dalla testa ai talloni. Stringi addome e glutei, non lasciar cadere il bacino. Le ripetizioni sono secondi: parti da 30–40 e prova ad aumentare.", "img/pl1.jpg", "", [], "stima", ""]]}];
function ex(name,sets,reps,rest,note,img,how,plan,src,demo){var k=window.moveKey?window.moveKey(name):null;return {id:uid(),name:name,sets:sets,reps:reps,rest:rest,muscles:window.muscleList?window.muscleList(name):[],alt:window.moveAlt?window.moveAlt(name):'',tips:[],note:note||'',img:img||(k&&k!=='twist'&&k!=='legraise'&&k!=='plank'&&k!=='bike'?'img/'+k+'.jpg':''),how:how||'',plan:plan||null,src:src||'',demo:demo||''};}
function starter(){
 return {days:SCH.map(function(d,i){return {id:uid(),optional:!!d.opt,weekday:d.wd,short:String.fromCharCode(65+i),title:d.title,warm:d.warm,cardio:d.cardio,exercises:d.ex.map(function(e){return ex(e[0],e[1],e[2],e[3],e[4],e[5]||'',e[6]||'',e[7],e[8],e[9]);})};}),seed:24};
}

function oldStarter(p){var d=p.days;return !p.seed&&d.length===3&&d[0].title==='Push'&&d[1].title==='Pull'&&d[2].title==='Gambe';}
starter().days.forEach(function(d){d.exercises.forEach(function(e){EXLIB.unshift([e.name,e.muscles,e.alt,e.tips]);if(e.alt)EXLIB.push([e.alt,e.muscles]);});});
function swapDays(p){
 var a=p.days.filter(function(d){return d.title==='Gambe e glutei';})[0],b=p.days.filter(function(d){return d.title==='Schiena e bicipiti';})[0];
 if(a&&b&&a.weekday===2&&b.weekday===4){
  var ia=p.days.indexOf(a),ib=p.days.indexOf(b),t=a.short;a.weekday=4;b.weekday=2;a.short=b.short;b.short=t;p.days[ia]=b;p.days[ib]=a;
 }
 p.seed=24;
}
var S=load();
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.plan&&s.logs){if(oldStarter(s.plan)||(s.plan.seed||0)<23)s.plan=starter();else if((s.plan.seed||0)<24)swapDays(s.plan);return norm(s);}}catch(e){}return norm({name:'',goal:0,plan:starter(),logs:[],weights:[],v:1});}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function loadSess(){try{return JSON.parse(localStorage.getItem(SKEY));}catch(e){return null;}}
var SESS=loadSess();
function saveSess(){try{if(SESS)localStorage.setItem(SKEY,JSON.stringify(SESS));else localStorage.removeItem(SKEY);}catch(e){}}

var V={chat:[],mv:'',min:false,hd:'',tab:'home',day:'all',sheet:null,range:'week',metric:'min',off:0,bar:-1,cust:{time:20,preset:'upper',muscles:PRESETS[0][2].slice()}};

/* ---------- logica ---------- */
function estMin(e,cap){var s=cap?Math.min(e.sets,cap):e.sets;return s*(40+(+e.rest||60))/60;}
function dayMin(d){return Math.round(d.exercises.reduce(function(a,e){return a+estMin(e);},0)+22);}
function dayMuscles(d){var m=[];d.exercises.forEach(function(e){e.muscles.forEach(function(x){if(m.indexOf(x)<0)m.push(x);});});return m;}
function dayById(id){return S.plan.days.filter(function(d){return d.id===id;})[0];}
function logDates(){var o={};S.logs.forEach(function(l){o[l.date]=(o[l.date]||0)+1;});(S.extra||[]).forEach(function(d){if(!o[d])o[d]=1;});return o;}
function goal(){return S.goal||Math.max(1,S.plan.days.filter(function(d){return !d.optional;}).length);}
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
 var t=today(),dates=logDates(),days=S.plan.days.filter(function(d){return !d.optional;});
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
 return {kg:top+(top>=20?2.5:1),reps:lo,up:up,last:l};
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
function mkVariant(name,reps,nsets,plan){
 var l=lastOf(name),sets=[],upAll=false,i;
 if(plan&&plan.length){
  var ls=l&&l.sets;
  upAll=!!(ls&&ls.length>=plan.length&&plan.every(function(p,k){return num(ls[k].reps)>=p[1];}));
  for(i=0;i<plan.length;i++){
   var b=ls&&ls[i]?num(ls[i].kg):plan[i][0],kg=b+(upAll?(b>=20?2.5:1):0);
   sets.push({kg:kg>0?String(kg):'',reps:String(plan[i][1]),done:false});
  }
  warmSet(sets);
  return {sets:sets,best:bestE1(name),last:l?l.sets.map(function(x){return fmtW(x.kg)+'×'+x.reps;}).join(' · '):'',up:upAll?Math.max.apply(null,sets.map(function(x){return num(x.kg);})):0};
 }
 var sg=sugg(name,reps,nsets);l=sg&&sg.last;
 for(i=0;i<nsets;i++){
  var ls2=l&&l.sets[Math.min(i,l.sets.length-1)],up=sg&&sg.up;
  sets.push({kg:up?String(sg.kg):(ls2?String(ls2.kg):''),reps:up?String(sg.reps):(ls2?String(ls2.reps):firstNum(reps)),done:false});
 }
 warmSet(sets);
 return {sets:sets,best:bestE1(name),last:l?l.sets.map(function(x){return fmtW(x.kg)+'×'+x.reps;}).join(' · '):'',up:sg&&sg.up?sg.kg:0};
}
function warmSet(sets){
 var f=sets[0],k=f?num(f.kg):0;
 if(k>=15)sets.unshift({kg:String(Math.max(5,Math.round(k*0.5/2.5)*2.5)),reps:'10',done:false,w:true});
}
function planTxt(p){
 if(!p||!p.length)return '';var g=[];p.forEach(function(x){var l=g[g.length-1];if(l&&l[0]===x[0]&&l[1]===x[1])l[2]++;else g.push([x[0],x[1],1]);});
 return g.map(function(x){return x[2]+' × '+x[1]+(x[0]>0?' a '+fmtW(x[0])+' kg':'');}).join(' + ');
}
function lastMin(){return S.logs.length?S.logs[S.logs.length-1].min:0;}
function startSession(day,exs,name){
 var list=exs||day.exercises;
 SESS={start:Date.now(),dayId:day?day.id:'custom',name:name||(day?day.title:'Allenamento'),warm:day&&!exs?day.warm:'',cardio:day&&!exs?day.cardio:'',warmDone:false,warn:false,open:0,rest:null,plan:60,
  exs:list.map(function(e){
   var pl=e.plan&&e.plan.length?e.plan:null,v=mkVariant(e.name,e.reps,e.sets,pl);
   return {name:e.name,main:e.name,alt:e.alt||'',img:e.img||'',mimg:e.img||'',mdemo:e.demo||'',mhow:e.how||'',mnote:e.note||'',demo:e.demo||'',how:e.how||'',plan:pl,src:e.src||'',reps:e.reps,nsets:pl?pl.length:e.sets,rest:e.rest||90,target:pl?planTxt(pl):e.sets+' × '+e.reps,note:e.note,muscles:e.muscles||[],sets:v.sets,best:v.best,last:v.last,up:v.up};
  })};
 V.min=false;saveSess();V.sheet=null;render();
}
function finishSession(){
 var s=SESS,min=Math.max(1,Math.round((Date.now()-s.start)/60000)),exs=[];
 s.exs.forEach(function(e){
  var ds=e.sets.filter(function(x){return x.done;}).map(function(x){return {kg:num(x.kg),reps:num(x.reps),w:!!x.w,pr:!!x.pr};});
  if(ds.length)exs.push({name:e.name,muscles:e.muscles,sets:ds});
 });
 if(!exs.some(function(e){return e.sets.some(function(x){return !x.w;});})){ask('Nessuna serie fatta. Vuoi uscire senza salvare?',function(){SESS=null;saveSess();render();},'Esci');return;}
 var log={id:uid(),date:ymd(new Date()),dayId:s.dayId,name:s.name,start:s.start,min:min,exs:exs};
 S.logs.push(log);save();SESS=null;saveSess();
 V.sheet={t:'done',log:log};V.tab='home';render();
}
function editRows(lg){
 var day=S.plan.days.filter(function(d){return d.id===lg.dayId;})[0]||S.plan.days.filter(function(d){return d.title===lg.name;})[0],rows=[],used={};
 function fromLog(name){return lg.exs.filter(function(e){return e.name===name;})[0];}
 function mk(name,muscles,want,plan){
  var le=fromLog(name),sets=[],nw=0;
  if(le){used[name]=1;le.sets.forEach(function(x){sets.push({kg:x.kg?String(x.kg):'',reps:String(x.reps||''),w:!!x.w,pr:!!x.pr,done:true});if(!x.w)nw++;});}
  for(var i=nw;i<want;i++){var p=plan&&plan[i]?plan[i]:null,pv=sets.length?sets[sets.length-1]:null;
   sets.push({kg:p?String(p[0]||''):(pv?pv.kg:''),reps:p?String(p[1]):(pv?pv.reps:''),w:false,pr:false,done:false});}
  rows.push({name:name,muscles:muscles||[],sets:sets});
 }
 if(day)day.exercises.forEach(function(e){mk(e.name,e.muscles,e.plan&&e.plan.length?e.plan.length:(parseInt(e.sets,10)||3),e.plan);});
 lg.exs.forEach(function(e){if(!used[e.name]&&(!day||!day.exercises.some(function(x){return x.name===e.name;})))mk(e.name,e.muscles,0,null);});
 return rows;
}
function curEx(){
 var s=SESS;if(s.open!=null&&s.exs[s.open])return s.open;
 for(var i=0;i<s.exs.length;i++)if(s.exs[i].sets.some(function(x){return !x.done;}))return i;
 return -1;
}
function workIdx(e,i){var n=0;for(var k=0;k<=i;k++)if(!e.sets[k].w)n++;return n;}
function nextSet(e){for(var i=0;i<e.sets.length;i++)if(!e.sets[i].done)return i;return -1;}
function leftMin(){return Math.max(0,Math.round(SESS.plan-(Date.now()-SESS.start)/60000));}
function restHtml(big){
 var r=SESS.rest;if(!r)return '';
 return '<div class="rest" id="restbox"><div class="mut sm">Recupero</div><div class="rt num" id="rtime">'+fmtT((r.end-Date.now())/1000)+'</div><div class="b"><i id="rbar" style="width:'+Math.min(100,(r.end-Date.now())/1000/r.total*100)+'%"></i></div><div class="row" style="margin-top:12px;gap:10px"><button class="btn sec2 sm sp" data-a="rplus">+15 s</button><button class="btn sm sp" data-a="rskip">Salta il recupero</button></div></div>';
}
function chipsHtml(e,cur){
 var n=nextSet(e);
 return '<div class="sch">'+e.sets.map(function(x,i){return '<span class="sc'+(x.w?' wu':'')+(x.done?' done':'')+(cur&&i===n?' now':'')+(x.pr?' pr':'')+'">'+(x.done?(num(x.kg)>0?fmtW(x.kg)+'×':'')+esc(x.reps):(x.w?'R':workIdx(e,i)))+'</span>';}).join('')+'</div>';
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
function skipKey(d,day){return ymd(monday(d))+'|'+day.id;}
function swMs(){var w=S.sw;return w.acc+(w.run?Date.now()-w.t0:0);}
function fmtSw(ms){var t=Math.floor(ms/1000),m=Math.floor(t/60),s=t%60;return pad(m)+':'+pad(s);}
function stepsOf(k){var h=S.health&&S.health[k];return h&&h.passi?+h.passi:0;}
function vHome(){
 var n=streak(),dates=logDates(),ws=monday(today()),c=weekCount(ws,dates),g=goal(),sg=suggested();
 var h='<div class="top"><div class="avatar">'+esc((S.name||'P').charAt(0).toUpperCase())+'</div><div class="sp"><h1>Ciao'+(S.name?', '+esc(S.name):'')+'</h1><div class="mut sm">Pronto ad allenarti?</div></div><button class="ibtn" aria-label="Assistente" data-a="ai">'+ic('chat')+'</button></div>';
 h+='<div class="card"><div class="streak" data-a="stk" style="cursor:pointer">'+ic('flame','flame')+'<div><div class="lab">Streak settimanale</div><div class="big">'+n+' '+(n===1?'settimana':'settimane')+'</div></div></div>'+weekRow()+
  '<div class="row sm" style="margin-top:14px"><span class="mut">Questa settimana</span><span class="sp"></span><b class="num">'+Math.min(c,g)+' / '+g+'</b></div><div class="bar"><i style="width:'+Math.min(100,c/g*100)+'%"></i></div>'+
  '<div class="mut sm" style="margin-top:8px">'+(c>=g?'Obiettivo della settimana raggiunto 💪':'Ancora '+(g-c)+' '+(g-c===1?'allenamento':'allenamenti')+' per tenere viva la streak')+'</div></div>';
 h+='<div class="sec"><h2>Allenamento</h2></div>';
 if(sg){
  var d=dayById(V.hd)||sg.day,isSug=d.id===sg.day.id,lab=isSug?(sg.isToday?(sg.done?'Fatto oggi ✓':'Oggi'):DFULL[wdOf(sg.date)]):(d.optional?'Facoltativo · lo segno oggi':'Scheda '+d.short+' · lo segno oggi');
  if(S.plan.days.length>1)h+='<div class="chips">'+S.plan.days.map(function(x){return '<button class="chip'+(x.id===d.id?' on':'')+'" data-a="hday" data-id="'+x.id+'">'+(x.weekday!=null?DS[x.weekday]:esc(x.title))+'</button>';}).join('')+'</div>';
  h+='<div class="hero"><span class="tag">'+lab+'</span><h3>'+esc(d.title)+'</h3><div class="meta"><span>'+ic('clock')+dayMin(d)+' min</span><span>'+ic('dumb')+d.exercises.length+' esercizi</span><span>'+ic('bolt')+dayRec(d)+'% pronto</span></div>'+(lastMin()?'<div class="meta" style="margin-top:4px">Ultima sessione: '+lastMin()+' min</div>':'')+
   '<button class="play" aria-label="Inizia" data-a="start" data-id="'+d.id+'">'+ic('play')+'</button></div>';
  if(isSug&&sg.isToday&&!sg.done)h+='<div class="card sm" style="margin-top:12px"><b>Prima di partire</b><div class="mut" style="margin-top:4px">Prepara la polvere pre-workout in 400 ml d\'acqua.</div></div>';
 }else h+='<div class="card empty">Nessun giorno in scheda. Aggiungine uno dalla tab Scheda.</div>';
 if(S.logs.length&&(!S.lastBackup||Date.now()-S.lastBackup>14*864e5))h+='<div class="card sm" style="margin-top:12px"><div class="row"><div class="sp"><b>Salva una copia dei dati</b><div class="mut">Sono solo su questo telefono.</div></div><button class="btn sm" style="flex:none" data-a="export">Salva</button></div></div>';
 var tdS=stepsOf(ymd(today()));
 if(tdS)h+='<div class="card" style="margin-top:12px"><div class="row"><b class="sp">Passi di oggi</b><b class="num '+(tdS>=7000?'lime':'')+'">'+tdS.toLocaleString('it-IT')+'</b></div><div class="bar"><i style="width:'+Math.min(100,tdS/10000*100)+'%"></i></div><div class="mut sm" style="margin-top:6px">Obiettivo: 7.000–10.000 passi</div></div>';
 h+='<div class="card" style="margin-top:12px"><div class="row"><div class="sp"><div class="mut sm">Cronometro libero</div><div class="num" style="font-size:30px;font-weight:800" id="swt">'+fmtSw(swMs())+'</div></div><button class="btn sm" style="flex:none" data-a="swgo">'+(S.sw.run?'Stop':'Avvia')+'</button><button class="btn sec2 sm" style="flex:none" data-a="swreset">Azzera</button></div></div>';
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
 h+='<div class="chips">'+days.map(function(d){return '<button class="chip'+(cur.id===d.id?' on':'')+'" data-a="dayf" data-id="'+d.id+'">'+(d.weekday!=null?DS[d.weekday]:esc(d.title))+'</button>';}).join('')+'<button class="chip" aria-label="Nuovo giorno" data-a="dayedit" data-id="">+</button></div>';
 var sk=S.skip&&S.skip[skipKey(today(),cur)];
 h+='<div class="hero"><span class="tag">'+(cur.weekday!=null?DFULL[cur.weekday]:(cur.optional?'Facoltativo':'Giorno libero'))+(sk?' · saltato questa settimana':'')+'</span><h3>'+esc(cur.title)+'</h3><div class="meta"><span>'+ic('clock')+dayMin(cur)+' min</span><span>'+ic('dumb')+cur.exercises.length+' esercizi</span></div><button class="play" aria-label="Inizia" data-a="start" data-id="'+cur.id+'">'+ic('play')+'</button></div>';
 if(cur.weekday!=null)h+='<button class="swap" style="margin-top:10px" data-a="skip" data-id="'+cur.id+'">'+(sk?'Rimetti questo allenamento nella settimana':'Togli questo allenamento dalla settimana')+'</button>';
 h+='<div class="sec"><h2>Esercizi</h2><button class="link" data-a="dayedit" data-id="'+cur.id+'">Modifica giorno</button></div>';
 if(cur.warm)h+='<div class="card sm" style="margin-bottom:14px"><b>Riscaldamento</b><div class="mut" style="margin-top:4px">'+esc(cur.warm)+'</div></div>';
 h+='<div class="card" style="padding:4px 16px">'+(cur.exercises.length?cur.exercises.map(function(e){
  var l=lastOf(e.name),best=l?l.sets.reduce(function(a,s){return Math.max(a,s.kg);},0):0;
  return '<button class="ex" data-a="exinfo" data-d="'+cur.id+'" data-id="'+e.id+'">'+(e.img?'<img class="exph s" src="'+esc(e.img)+'" alt="">':'<div class="thumb">'+esc(e.name.charAt(0).toUpperCase())+'</div>')+'<div class="sp"><b>'+esc(e.name)+'</b><span class="mut sm">'+(e.plan&&e.plan.length?planTxt(e.plan):e.sets+' × '+esc(e.reps))+' · rec. '+e.rest+' s</span></div>'+(window.muscleBadge?window.muscleBadge(e.name):'')+'<div class="r">'+(best?'<b class="lime">'+fmtW(best)+' kg</b>':'<span class="mut">—</span>')+'</div></button>';
 }).join(''):'<div class="empty">Nessun esercizio</div>')+'</div>';
 if(cur.cardio)h+='<div class="card sm" style="margin-top:14px"><b>Defaticamento</b><div class="mut" style="margin-top:4px">'+esc(cur.cardio)+'</div></div>';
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
 h+=machCard();
 var ws=S.weights.slice(-12),lw=ws.length?ws[ws.length-1]:null,dl=ws.length>1?lw.kg-ws[ws.length-2].kg:0;
 h+='<div class="card" style="margin-top:14px"><div class="row"><b class="sp">Peso corporeo</b>'+(lw?'<b class="num">'+fmtW(lw.kg)+' kg</b>'+(dl?'<span class="sm" style="color:'+(dl>0?'var(--red)':'var(--lime)')+'">'+(dl>0?'+':'')+fmtW(dl)+'</span>':''):'')+'</div>'+
  (ws.length>1?lineChart(ws.map(function(q){var d=parse(q.d);return {l:d.getDate()+' '+MESI[d.getMonth()],v:q.kg};}),'kg'):'')+
  '<div class="row" style="margin-top:10px"><input class="t" id="wkg" inputmode="decimal" placeholder="Peso di oggi (kg)"><button class="btn sm" data-a="wadd" style="flex:none">Salva</button></div></div>';
 return h;
}
function vProfile(){
 var key=localStorage.getItem(AKEY)||'';
 var h='<h1 class="title">Profilo</h1><div class="card"><label class="f" style="margin-top:0">Il tuo nome</label><input class="t" id="pname" value="'+esc(S.name)+'" placeholder="Come ti chiami?">'+
  '<label class="f">Allenamenti a settimana</label><select class="t" id="pgoal"><option value="0"'+(!S.goal?' selected':'')+'>Automatico ('+Math.max(1,S.plan.days.filter(function(d){return !d.optional;}).length)+' = giorni in scheda)</option>'+[1,2,3,4,5,6,7].map(function(n){return '<option value="'+n+'"'+(S.goal===n?' selected':'')+'>'+n+' a settimana</option>';}).join('')+'</select></div>';
 h+='<div class="sec"><h2>Assistente</h2></div><div class="card"><label class="f" style="margin-top:0">Note per l\'assistente</label><textarea class="t" id="pnote" rows="4" placeholder="Scrivi qui obiettivi, dolori o cose da evitare. L\'assistente le rispetta sempre.">'+esc(S.note||'')+'</textarea><p class="mut sm" style="margin-top:6px">Restano solo su questo telefono.</p>'+
  '<label class="f">Chiave API di Anthropic</label><input class="t" id="pkey" type="password" autocomplete="off" value="'+esc(key)+'" placeholder="sk-ant-…"><p class="mut sm" style="margin-top:6px">Resta solo su questo telefono.</p><div style="height:10px"></div><button class="btn sec2" data-a="ai">Apri l\'assistente</button></div>';
 h+='<div class="sec"><h2>Calendario</h2></div><div class="card"><div class="two2"><div><label class="f" style="margin-top:0">Ora di inizio</label><input class="t" id="ctime" type="time" value="'+esc(S.cal.time)+'"></div><div><label class="f" style="margin-top:0">Durata (min)</label><input class="t" id="cdur" inputmode="numeric" value="'+S.cal.dur+'"></div></div><label class="f">Nome della palestra</label><input class="t" id="cplace" value="'+esc(S.cal.place)+'" placeholder="Dove ti alleni"><label class="f">Quanti allenamenti aggiungere</label><div class="cweeks">'+[3,6,9,12].map(function(n){var w=n/3;return '<button class="chip'+((S.cal.n||3)===n?' on':'')+'" data-a="calN" data-v="'+n+'">'+n+'<small>'+(w===1?'1 settimana':w+' settimane')+'</small></button>';}).join('')+'</div><div style="height:12px"></div><button class="btn" data-a="ics">Aggiungi al calendario</button><p class="mut sm" style="margin-top:8px">Crea gli allenamenti nei giorni della scheda, per il numero di settimane scelto.</p></div>';
 h+='<div class="sec"><h2>Corpo e salute</h2></div><div class="card" style="padding:4px 16px">'+
  '<button class="ex" data-a="sheet" data-v="health"><div class="sp"><b>Passi e dati salute</b><span class="mut sm">Incolla la riga di Salute</span></div><span class="mut">›</span></button>'+
  '<button class="ex" data-a="sheet" data-v="meas"><div class="sp"><b>Misure</b><span class="mut sm">Vita, petto, braccio…</span></div><span class="mut">›</span></button>'+
  '<button class="ex" data-a="sheet" data-v="labs"><div class="sp"><b>Analisi del sangue</b><span class="mut sm">Valori con data</span></div><span class="mut">›</span></button></div>';
 h+='<div class="sec"><h2>Dati</h2></div><div class="card"><p class="mut sm" style="margin-bottom:12px">I dati restano solo su questo telefono, senza account. Salva una copia ogni tanto: se cancelli i dati del sito li perdi.'+(S.lastBackup?'<br>Ultima copia: '+parse(ymd(new Date(S.lastBackup))).getDate()+' '+MESI[new Date(S.lastBackup).getMonth()]:'')+'</p>'+
  '<button class="btn sec2" data-a="export">Salva una copia</button><div style="height:10px"></div><label class="btn sec2" style="cursor:pointer">Ripristina da copia<input type="file" id="pimp" accept="application/json,.json" hidden></label><div style="height:10px"></div><button class="btn sec2" data-a="rescheda">Ricarica la scheda originale</button><div style="height:10px"></div><button class="btn red" data-a="reset">Cancella tutto</button></div>';
 h+='<div class="card sm" style="margin-top:14px"><div class="row"><b class="sp">Versione dell\'app</b><b class="num">'+VERSION+'</b></div><div class="mut" style="margin-top:6px">Per vedere un aggiornamento sul telefono chiudi l\'app e riaprila due volte.</div><div class="mut sm" style="margin-top:6px">Schermo: '+window.innerHeight+' / '+screen.height+'</div></div>';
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
 var x=vSheetX();if(x!==null)return x;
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
  var hb=photoField(e)+'<label class="f">Nome</label><input class="t" id="xn" list="exlib" autocomplete="off" value="'+esc(e.name)+'" placeholder="Es. Chest press (macchina)"><label class="f">Alternativa (se manca l\'attrezzo)</label><input class="t" id="xa" list="exlib" autocomplete="off" value="'+esc(e.alt||'')+'" placeholder="Es. Panca piana con manubri"><datalist id="exlib">'+EXLIB.map(function(x){return '<option value="'+esc(x[0])+'">';}).join('')+'</datalist>'+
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
   '<label class="f">Riscaldamento</label><textarea class="t" id="dwm" rows="3">'+esc(dd.warm)+'</textarea><label class="f">Defaticamento</label><textarea class="t" id="dcd" rows="2">'+esc(dd.cardio||'')+'</textarea>';
  if(s.id)db+='<div style="height:14px"></div><button class="btn red" data-a="daydel">Elimina giorno</button>';
  return sheetShell(s.id?'Modifica giorno':'Nuovo giorno','Annulla',db,'<button class="btn" data-a="daysave">Salva</button>');
 }
 if(s.t==='plates'){return sheetShell('Calcolatore dischi','Chiudi','<label class="f" style="margin-top:0">Peso totale (kg)</label><input class="t" id="pk" inputmode="decimal" value="'+esc(s.kg)+'"><label class="f">Bilanciere</label><select class="t" id="pb"><option value="20">20 kg (olimpico)</option><option value="15">15 kg</option><option value="10">10 kg</option><option value="0">Nessuno</option></select><div class="card" style="margin-top:16px" id="pout">'+platesHtml(s.kg,20)+'</div>');}
 if(s.t==='ledit'){
  var bl='<label class="f" style="margin-top:0">Durata (minuti)</label><input class="t" id="lmin" inputmode="numeric" value="'+esc(s.min)+'"><p class="mut sm" style="margin-top:8px">Tocca il quadratino per segnare le serie che hai fatto. Puoi cambiare kg e ripetizioni.</p>';
  s.rows.forEach(function(e,ei){
   bl+='<div class="card" style="margin-top:14px"><div class="row" style="gap:10px"><b class="sp">'+esc(e.name)+'</b><button class="btn sec2 sm" style="flex:none" data-a="lchg" data-e="'+ei+'">Cambia</button></div><div class="setrow h"><span></span><span>KG</span><span>RIP.</span><span></span></div>';
   var n=0;e.sets.forEach(function(x,si){if(!x.w)n++;
    bl+='<div class="setrow'+(x.done?' done':'')+(x.w?' w':'')+'"><span class="n">'+(x.w?'R':n)+'</span><input inputmode="decimal" aria-label="Kg" data-le="'+ei+'" data-ls="'+si+'" data-lf="kg" value="'+esc(x.kg)+'"><input inputmode="numeric" aria-label="Ripetizioni" data-le="'+ei+'" data-ls="'+si+'" data-lf="reps" value="'+esc(x.reps)+'"><button class="cb" data-a="lstog" data-e="'+ei+'" data-s="'+si+'" aria-label="Fatta">'+ic('check')+'</button></div>';});
   bl+='</div>';});
  bl+='<button class="btn sec2" style="margin-top:14px" data-a="ladd">Aggiungi un esercizio</button>';
  return sheetShell('Modifica allenamento','Chiudi',bl,'<button class="btn" data-a="lsave">Salva</button>');
 }
 if(s.t==='hist'){
  var hh=S.logs.length?S.logs.slice().reverse().map(function(l){return '<div class="row">'+'<div class="sp">'+logRow(l)+'</div><button class="mut" aria-label="Elimina" data-a="ledit" data-id="'+l.id+'" data-f="hist" style="font-size:13px;padding:6px;color:var(--lime)">Modifica</button><button class="mut" aria-label="Elimina" data-a="logdel" data-id="'+l.id+'" style="font-size:22px;padding:6px">×</button></div>';}).join(''):'<div class="empty">Nessun allenamento ancora.<br>Il primo è il più difficile 💪</div>';
  return sheetShell('Storico','Chiudi',hh);
 }
 if(s.t==='done'){
  var lg=s.log,n=streak();
  return '<div class="ov"><div class="sheet"><div class="grab"></div><div class="sb" style="text-align:center;padding:26px 18px 8px"><div class="big-ok">'+ic('check')+'</div><h3 style="margin:0">Allenamento completato!</h3><p class="mut" style="margin:6px 0 20px">'+esc(lg.name)+'</p>'+
   (lg.exs.reduce(function(a,e){return a+e.sets.filter(function(x){return x.pr;}).length;},0)?'<div class="card" style="margin-bottom:12px;border-color:#3d4a14">🏆 <b class="lime">'+(function(n){return n===1?'Nuovo record personale!':n+' nuovi record personali!';})(lg.exs.reduce(function(a,e){return a+e.sets.filter(function(x){return x.pr;}).length;},0))+'</b></div>':'')+'<div class="card stats" style="text-align:left"><div><div class="mut sm">Tempo</div><div class="v num">'+lg.min+'m</div></div><div><div class="mut sm">Serie</div><div class="v num">'+lg.exs.reduce(function(a,e){return a+e.sets.filter(function(x){return !x.w;}).length;},0)+'</div></div><div><div class="mut sm">Volume</div><div class="v lime num">'+fmtKg(logVol(lg))+'</div></div></div>'+
   '<div class="card" style="margin-top:12px">'+weekRow()+'<div class="mut sm" style="margin-top:12px">Streak: <b class="lime">'+n+' '+(n===1?'settimana':'settimane')+'</b></div></div></div><div class="sf"><button class="btn sec2" data-a="ledit" data-id="'+lg.id+'" style="margin-bottom:10px">Modifica allenamento</button><button class="btn" data-a="close">Fatto</button></div></div></div>';
 }
 return '';
}

var AKEY='palestra.apikey';
function norm(s){
 s.weights=s.weights||[];s.health=s.health||{};s.meas=s.meas||[];s.labs=s.labs||[];s.skip=s.skip||{};s.extra=s.extra||[];delete s.sbonus;s.note=s.note||'';
 s.cal=s.cal||{time:'09:00',dur:60,place:''};s.sw=s.sw||{run:false,t0:0,acc:0};
 return s;
}
function photoField(e){
 var im=V.sheet.img!=null?V.sheet.img:e.img;
 return '<label class="f" style="margin-top:0">Foto della macchina</label><div class="row" style="gap:12px">'+(im?'<img id="xphimg" class="exph s" src="'+esc(im)+'" alt="">':'<img id="xphimg" class="exph s" style="display:none" alt="">')+'<label class="btn sec2 sm sp" style="cursor:pointer;flex:1">Scatta o scegli<input type="file" id="xph" accept="image/*" hidden></label>'+(im?'<button class="btn red sm" data-a="xphclear" style="flex:none">Togli</button>':'')+'</div><div style="height:6px"></div>';
}
function shrink(file,cb){
 var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var m=720,sc=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',0.8));};im.src=r.result;};r.readAsDataURL(file);
}
function exFrom(s){
 if(s.src==='s'){var x=SESS.exs[s.e];return x?{name:x.name,img:x.img,demo:x.demo,note:x.note,alt:x.alt,how:x.how}:null;}
 var d=dayById(s.d),e=d&&d.exercises.filter(function(q){return q.id===s.id;})[0];return e||null;
}
var ALTS={chest:['Chest Press (macchina)','Panca piana con manubri'],incline:['Panca inclinata con manubri','Chest Press a dischi (Plate Loaded)','Chest Press (macchina)'],fly:['Croci ai cavi','Croci con manubri (leggeri)'],lateral:['Alzate laterali ai cavi'],pushdown:['Kickback tricipiti con manubrio'],triext:['Pushdown ai cavi (corda)'],legpress:['Leg Press'],legext:['Hack Squat (plate loaded)'],adduct:['Squat sumo con manubrio'],legcurl:['Stacco rumeno con manubri'],glute:['Hip Thrust con manubrio'],abduct:['Abductor (macchina)'],calf:['Calf in piedi con manubri su un gradino'],lat:['Pulldown (plate loaded)','Rematore a un braccio con manubrio'],lowrow:['Pulley rematore con triangolo','Rematore a un braccio con manubrio'],csrow:['Low Row (macchina)','Rematore a un braccio con manubrio'],reardelt:['Alzate posteriori con manubri'],curl:['Curl ai cavi'],crunch:['Crunch a corpo libero']};
var CATALOG=[
 ['triceps','Tricipiti','Pushdown con barra a V (cavo)',3,'12',60,'Gomiti fermi lungo i fianchi. Estendi del tutto le braccia e risali con controllo.','tpv',''],
 ['triceps','Tricipiti','Pushdown a presa inversa (cavo)',3,'12',60,'Palmi verso l\'alto. Gomiti fermi, estendi senza strappi. Carico leggero.','tpr',''],
 ['triceps','Tricipiti','Estensioni da sdraiato con manubri',3,'12',60,'Sdraiato sulla panca, manubri sopra il petto a braccia distese. Piega solo i gomiti portando i manubri ai lati della testa, poi estendi. Gomiti fermi, carico leggero.','tld','d'],
 ['triceps','Tricipiti','Estensioni da sdraiato al cavo',3,'12',60,'Sdraiato sulla panca, maniglia o corda dietro la testa al cavo basso. Piega solo i gomiti e poi estendi. Gomiti fermi, senza strappi.','tlc',''],
 ['triceps','Tricipiti','Estensione a un braccio da piegato (manubrio)',3,'12',60,'Busto in avanti con la schiena dritta, un ginocchio e una mano sulla panca. Gomito fermo vicino al fianco: stendi il braccio all\'indietro e torna piano.','tbo','d'],
 ['triceps','Tricipiti','Skullcrusher con barra EZ',3,'10',75,'Sdraiato, barra sopra il petto a braccia distese. Piega i gomiti portando la barra verso la fronte, poi estendi. Gomiti fermi, scendi piano, carico leggero.','tsk',''],
 ['biceps','Bicipiti','Curl con manubri',3,'10',60,'Gomiti fermi, controlla la discesa, non oscillare con la schiena.','dc','d'],
 ['biceps','Bicipiti','Curl a martello con manubri',3,'12',60,'In piedi, manubri lungo i fianchi con i palmi uno verso l\'altro. Gomiti fermi vicino al busto, scendi piano.','hm','d'],
 ['biceps','Bicipiti','Curl con barra EZ',3,'10',60,'In piedi, presa sulle parti oblique della barra. Gomiti fermi, sali e scendi piano, senza dondolare.','bez',''],
 ['biceps','Bicipiti','Curl concentrato con manubrio',3,'12',60,'Seduto, gomito appoggiato all\'interno della coscia. Sali piano, stringi in alto e scendi controllando.','bco','d'],
 ['biceps','Bicipiti','Curl a martello al cavo (corda)',3,'12',60,'Cavo basso con la corda, palmi uno verso l\'altro. Gomiti fermi ai fianchi, sali e scendi piano.','bhc',''],
 ['biceps','Bicipiti','Curl a ragno (barra EZ)',3,'10',60,'Petto appoggiato a uno schienale inclinato, braccia che pendono davanti. Sali piegando i gomiti, senza staccare il petto, e scendi piano.','bsp',''],
 ['biceps','Bicipiti','Curl Zottman',3,'10',60,'Sali con i palmi in su, in alto ruota i polsi e scendi piano con i palmi in giù. Carico leggero.','bzo','d'],
 ['biceps','Bicipiti','Curl a un braccio al cavo',3,'12',60,'Cavo basso, un braccio alla volta. Gomito fermo vicino al fianco, sali e scendi senza strappi.','boc',''],
 ['biceps','Bicipiti','Curl da seduto con manubri',3,'10',60,'Seduto con la schiena appoggiata, manubri lungo i fianchi. Sali piegando i gomiti e scendi piano.','bsd','d'],
 ['biceps','Bicipiti','Curl inverso al cavo',3,'12',60,'Cavo basso, presa con i palmi in giù. Gomiti fermi, sali e scendi piano. Lavora anche gli avambracci. Carico leggero.','brc','']
];
function catEx(name){
 var r=null;CATALOG.forEach(function(c){if(!r&&c[2]===name)r={name:c[2],muscles:[c[0]],sets:c[3],reps:c[4],rest:c[5],note:c[6],img:'img/'+c[7]+'0.jpg',demo:'img/'+c[7]+'1.jpg',how:c[8],plan:null};});return r;
}
function musFor(name){var e=planEx(name);return e&&e.muscles&&e.muscles.length?e.muscles:(window.muscleList?window.muscleList(name):[]);}
function planEx(name){
 var r=null;S.plan.days.forEach(function(d){d.exercises.forEach(function(e){if(!r&&e.name===name)r=e;});});return r||catEx(name);
}
function pickGroups(){
 var seen={},g=[];
 S.plan.days.forEach(function(d){
  var l=[];d.exercises.forEach(function(e){if(!seen[e.name]){seen[e.name]=1;l.push(e.name);}});
  if(l.length)g.push({t:d.title,l:l});
 });
 var o=[];Object.keys(ALTS).forEach(function(k){ALTS[k].forEach(function(n){if(!seen[n]){seen[n]=1;o.push(n);}});});
 [['triceps','Tricipiti'],['biceps','Bicipiti']].forEach(function(q){var l=[];CATALOG.forEach(function(c){if(c[0]===q[0]&&!seen[c[2]]){seen[c[2]]=1;l.push(c[2]);}});if(l.length)g.push({t:q[1]+' · altri esercizi',l:l,g:q[0]});});
 if(o.length)g.push({t:'Altri esercizi',l:o});
 return g;
}
function swapEx(xv,to){
 var isMain=to===xv.main,src=isMain?null:planEx(to),pl=null,reps=xv.reps,ns=xv.nsets;
 if(!xv.mplan&&xv.name===xv.main)xv.mplan=xv.plan;
 if(isMain)pl=xv.mplan||null;
 else if(src){reps=src.reps;if(src.plan&&src.plan.length)pl=src.plan;else ns=parseInt(src.sets,10)||3;}
 var vv=mkVariant(to,reps,pl?pl.length:ns,pl);
 xv.name=to;xv.plan=pl;xv.sets=vv.sets;xv.last=vv.last;xv.up=vv.up;xv.best=vv.best;
 xv.muscles=musFor(to);
 xv.img=isMain?xv.mimg:(src&&src.img||'');
 xv.demo=isMain?(xv.mdemo||''):(src&&src.demo||'');
 xv.how=isMain?(xv.mhow||''):(src?(src.how||''):'d');
 xv.note=isMain?(xv.mnote!=null?xv.mnote:xv.note):(src?src.note:'');
 xv.target=pl?planTxt(pl):ns+' × '+reps;
 if(src&&src.rest)xv.rest=src.rest;
}
function altList(x){
 var k=window.moveKey?window.moveKey(x.main):null,l=[];
 if(x.name!==x.main)l.push(x.main);
 (ALTS[k]||[]).forEach(function(n){l.push(n);});
 if(x.alt)l.push(x.alt);
 var gm=x.muscles&&x.muscles[0];if(gm==='triceps'||gm==='biceps'){var cn=0;CATALOG.forEach(function(c){if(c[0]===gm&&cn<5){l.push(c[2]);cn++;}});}
 return l.filter(function(n,i){return n&&n!==x.name&&l.indexOf(n)===i;});
}
function exStats(name){
 var pts=[],best=0;
 S.logs.forEach(function(l){var top=0;l.exs.forEach(function(e){if(e.name!==name)return;e.sets.forEach(function(x){if(!x.w&&x.kg>top)top=x.kg;});});if(top>0){pts.push({d:l.date,v:top});best=Math.max(best,top);}});
 return {pts:pts,best:best};
}
function machCard(){
 var names=[],seen={};
 S.logs.slice().reverse().forEach(function(l){l.exs.forEach(function(e){if(!seen[e.name]){seen[e.name]=1;names.push(e.name);}});});
 if(!names.length)return '<div class="card" style="margin-top:14px"><b>Macchinari</b><p class="mut sm" style="margin-top:6px">Dopo il primo allenamento vedi qui i chili di ogni macchina e come stai migliorando.</p></div>';
 var h='<div class="card" style="margin-top:14px;padding-bottom:4px"><b>Macchinari</b>';
 names.forEach(function(n){
  var st=exStats(n),p=st.pts,first=p.length?p[0].v:0,last=p.length?p[p.length-1].v:0,dl=last-first;
  h+='<button class="ex" data-a="exprog" data-n="'+esc(n)+'" style="padding:12px 0"><div class="sp"><b>'+esc(n)+'</b><span class="mut sm">'+p.length+(p.length===1?' sessione':' sessioni')+' · massimo '+fmtW(st.best)+' kg</span></div><div class="r"><b class="lime num">'+fmtW(last)+' kg</b>'+(p.length>1?'<span class="sm" style="display:block;color:'+(dl>=0?'var(--lime)':'var(--red)')+'">'+(dl>0?'+':'')+fmtW(dl)+' kg</span>':'')+'</div></button>';
 });
 return h+'</div>';
}
function vSheetX(){
 var s=V.sheet;if(!s)return null;
 if(s.t==='exinfo'){
  var e=exFrom(s);if(!e)return '';
  var b=(e.img?'<img class="exph" src="'+esc(e.img)+'" alt="'+esc(e.name)+'" style="margin-bottom:12px">':'')+(e.note?'<p class="sm" style="color:#cfd0d4;margin-bottom:6px">'+esc(e.note)+'</p>':'')+(e.alt&&e.alt!==e.name?'<p class="sm mut">Senza macchina: '+esc(e.alt)+'</p>':'')+
   (e.demo?'<div class="mvbox"><b>Così si fa</b><img class="exph" src="'+esc(e.demo)+'" alt="" style="margin-top:8px"><p class="small muted" style="margin:6px 0 0">Foto di esempio.</p></div>':'')+(window.moveBlock?window.moveBlock(e.name,V.mv||e.how||'m'):'')+'<a class="swap" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query='+encodeURIComponent(e.name+' esecuzione')+'" style="text-decoration:none">▶ Guarda un video di come si fa</a>'+(window.muscleBlock?window.muscleBlock(e.name):'');
  return sheetShell(e.name,'Chiudi',b,s.src==='p'||!s.src?'<button class="btn sec2" data-a="exedit" data-d="'+s.d+'" data-id="'+s.id+'">Modifica esercizio</button>':'');
 }
 if(s.t==='alts'){
  var xa=SESS.exs[s.e],ol=altList(xa);
  return sheetShell('Cambia esercizio','Chiudi','<p class="mut sm" style="margin-bottom:12px">Scegli un esercizio simile. Il resto della scheda non cambia.</p>'+(ol.length?ol.map(function(n){return '<button class="swap" style="margin-top:8px" data-a="apick" data-n="'+esc(n)+'">'+(n===xa.main?'↩ Torna a: ':'')+esc(n)+'</button>';}).join(''):'<div class="empty">Nessuna alternativa.</div>')+'<button class="btn sec2" style="margin-top:16px" data-a="pickopen" data-e="'+s.e+'">Scegli un altro esercizio</button>');
 }
 if(s.t==='pick'){
  var ph='<label class="f" style="margin-top:0">Scrivi un esercizio tuo</label><div class="row" style="gap:10px"><input class="t" id="pickn" autocomplete="off" placeholder="Es. Pulley presa larga" style="flex:1"><button class="btn sm" style="flex:none" data-a="pickc">Usa</button></div>';
  var pg=pickGroups(),pm=s.mode==='ses'&&SESS&&SESS.exs[s.e]&&SESS.exs[s.e].muscles?SESS.exs[s.e].muscles[0]:'';
  pg.sort(function(a,b){return (b.g===pm?1:0)-(a.g===pm?1:0);});
  pg.forEach(function(g){ph+='<div class="mut sm" style="margin:18px 0 2px">'+esc(g.t)+'</div>'+g.l.map(function(n){return '<button class="swap" style="margin-top:8px" data-a="pickp" data-n="'+esc(n)+'">'+esc(n)+'</button>';}).join('');});
  return sheetShell('Scegli esercizio','Indietro',ph);
 }
 if(s.t==='exprog'){
  var sp=exStats(s.n),pts=sp.pts.map(function(q){var d=parse(q.d);return {l:d.getDate()+' '+MESI[d.getMonth()],v:q.v};});
  var rows=[];S.logs.slice().reverse().forEach(function(l){l.exs.forEach(function(e){if(e.name===s.n)rows.push({d:l.date,sets:e.sets});});});
  return sheetShell(s.n,'Chiudi',(pts.length>1?'<div class="mut sm">Chili più alto di ogni allenamento</div>'+lineChart(pts.slice(-16),'kg'):'<p class="mut sm">Servono almeno due allenamenti per vedere il grafico.</p>')+'<div class="card" style="margin-top:14px;padding:4px 16px">'+rows.slice(0,10).map(function(r){var p=parse(r.d);return '<div class="ex"><div class="sp"><b>'+p.getDate()+' '+MESI[p.getMonth()]+'</b><span class="mut sm">'+r.sets.map(function(x){return (x.w?'R ':'')+fmtW(x.kg)+'×'+x.reps;}).join(' · ')+'</span></div></div>';}).join('')+'</div>');
 }
 if(s.t==='stk'){
  var mo=s.m||ymd(today()).slice(0,7),mp=mo.split('-'),y=+mp[0],mi=+mp[1]-1,first=new Date(y,mi,1,12),dim=new Date(y,mi+1,0).getDate(),dts=logDates(),td=ymd(today()),ex=S.extra||[],cells='',cnt=0,k;
  var lead=wdOf(first);
  for(k=0;k<lead;k++)cells+='<span></span>';
  for(k=1;k<=dim;k++){var ds=y+'-'+pad(mi+1)+'-'+pad(k),on=!!dts[ds],real=S.logs.some(function(l){return l.date===ds;}),fut=ds>td;if(on)cnt++;
   cells+='<button class="cd'+(on?' on':'')+(ds===td?' td':'')+(fut?' fut':'')+'" '+(fut||real?'':'data-a="stkd" data-d="'+ds+'"')+'>'+k+'</button>';}
  var b3='<div class="cmh"><button class="ibtn" data-a="stkm" data-d="-1" aria-label="Mese prima">‹</button><b>'+MESI_L[mi]+' '+y+'</b><button class="ibtn" data-a="stkm" data-d="1" aria-label="Mese dopo">›</button></div>'+
   '<div class="cgrid">'+['L','M','M','G','V','S','D'].map(function(x){return '<i>'+x+'</i>';}).join('')+cells+'</div>'+
   '<div class="row sm" style="margin-top:14px"><span class="mut">Allenamenti nel mese</span><span class="sp"></span><b class="num">'+cnt+'</b></div>'+
   '<div class="row sm" style="margin-top:6px"><span class="mut">Streak ora</span><span class="sp"></span><b class="num">'+streak()+(streak()===1?' settimana':' settimane')+'</b></div>'+
   '<p class="mut sm" style="margin-top:12px">Tocca un giorno passato per segnare che ti sei allenato, oppure per toglierlo. I giorni registrati dall\'app non si possono togliere.</p>';
  return sheetShell('Streak','Chiudi',b3,'<button class="btn" data-a="close">Fatto</button>');
 }
 if(s.t==='health'){
  var ks=Object.keys(S.health).sort().reverse().slice(0,10);
  var b2='<p class="mut sm">Incolla qui la riga che crea il Comando Rapido di Salute. Puoi incollarne più di una, una per riga.</p><textarea class="t" id="hin" rows="4" placeholder="PIANO-SALUTE;data=2026-12-01;passi=8123;attive=540;esercizio=35;piedi=10;peso=80.5;allenamenti=1" style="margin-top:10px"></textarea><div style="height:10px"></div><button class="btn" data-a="himp">Importa</button>'+
   (ks.length?'<div class="card" style="margin-top:16px;padding:4px 16px">'+ks.map(function(k){var h=S.health[k],p=parse(k);return '<div class="ex"><div class="sp"><b>'+p.getDate()+' '+MESI[p.getMonth()]+'</b><span class="mut sm">'+(h.esercizio?h.esercizio+' min esercizio · ':'')+(h.attive?h.attive+' kcal attive':'')+'</span></div><b class="num '+(h.passi>=7000?'lime':'')+'">'+(h.passi||0).toLocaleString('it-IT')+' passi</b></div>';}).join('')+'</div>':'');
  return sheetShell('Passi e salute','Chiudi',b2);
 }
 if(s.t==='meas'){
  var F=[['vita','Vita'],['petto','Petto'],['braccio','Braccio'],['coscia','Coscia'],['fianchi','Fianchi']];
  var b3='<p class="mut sm">Misure in cm. Compila solo quelle che vuoi.</p><div class="two" style="grid-template-columns:1fr 1fr">'+F.map(function(f){return '<div><label class="f">'+f[1]+'</label><input class="t" id="m_'+f[0]+'" inputmode="decimal"></div>';}).join('')+'</div><div style="height:12px"></div><button class="btn" data-a="measave">Salva</button>'+
   (S.meas.length?'<div class="card" style="margin-top:16px;padding:4px 16px">'+S.meas.slice().reverse().slice(0,8).map(function(m){var p=parse(m.d);return '<div class="ex"><div class="sp"><b>'+p.getDate()+' '+MESI[p.getMonth()]+'</b><span class="mut sm">'+F.filter(function(f){return m[f[0]];}).map(function(f){return f[1]+' '+fmtW(m[f[0]]);}).join(' · ')+'</span></div><button class="mut" aria-label="Elimina" data-a="measdel" data-d="'+m.d+'" style="font-size:22px;padding:6px">×</button></div>';}).join('')+'</div>':'');
  return sheetShell('Misure','Chiudi',b3);
 }
 if(s.t==='labs'){
  var b4='<label class="f" style="margin-top:0">Esame</label><input class="t" id="l_n" placeholder="Es. Glicemia"><div class="two" style="grid-template-columns:1fr 1fr"><div><label class="f">Valore</label><input class="t" id="l_v" inputmode="decimal"></div><div><label class="f">Unità</label><input class="t" id="l_u" placeholder="mg/dL"></div></div><label class="f">Data</label><input class="t" id="l_d" type="date" value="'+ymd(new Date())+'"><div style="height:12px"></div><button class="btn" data-a="labadd">Aggiungi</button>'+
   (S.labs.length?'<div class="card" style="margin-top:16px;padding:4px 16px">'+S.labs.slice().sort(function(a,b){return a.d<b.d?1:-1;}).map(function(l){var p=parse(l.d);return '<div class="ex"><div class="sp"><b>'+esc(l.n)+'</b><span class="mut sm">'+p.getDate()+' '+MESI[p.getMonth()]+' '+p.getFullYear()+'</span></div><b class="num">'+fmtW(l.v)+' '+esc(l.u)+'</b><button class="mut" aria-label="Elimina" data-a="labdel" data-id="'+l.id+'" style="font-size:22px;padding:6px">×</button></div>';}).join('')+'</div>':'');
  return sheetShell('Analisi del sangue','Chiudi',b4);
 }
 if(s.t==='ai'){
  var key=localStorage.getItem(AKEY)||'';
  var msgs=V.chat.map(function(m){return '<div class="bub '+(m.role==='user'?'me':'ai')+'">'+esc(m.content).replace(/\n/g,'<br>')+'</div>';}).join('');
  var b5=(key?'':'<div class="card sm" style="margin-bottom:12px">Serve la chiave API di Anthropic. Inseriscila in Profilo → Assistente. Resta solo su questo telefono.</div>')+
   (msgs||'<p class="mut sm">Chiedimi cosa vuoi: un esercizio, il peso da usare, un dubbio sulla scheda.</p>')+(V.aibusy?'<div class="bub ai mut">Sto scrivendo…</div>':'');
  return sheetShell('Assistente','Chiudi','<div id="aibox">'+b5+'</div>','<div class="row" style="gap:8px"><textarea class="t" id="aiq" rows="1" placeholder="Scrivi qui" style="flex:1"></textarea><button class="btn sm" data-a="aisend" style="flex:none">Invia</button></div>');
 }
 return null;
}
function parseHealth(txt){
 var n=0;
 String(txt).split(/\r?\n/).forEach(function(line){
  line=line.trim();if(line.indexOf('PIANO-SALUTE')!==0)return;
  var o={};line.split(';').slice(1).forEach(function(p){var i=p.indexOf('=');if(i>0)o[p.slice(0,i).trim()]=p.slice(i+1).trim().replace(',','.');});
  if(!/^\d{4}-\d{2}-\d{2}$/.test(o.data||''))return;
  var h=S.health[o.data]||{};
  ['passi','attive','esercizio','piedi','allenamenti'].forEach(function(k){if(o[k]!=null&&o[k]!=='')h[k]=Math.round(num(o[k]));});
  S.health[o.data]=h;
  if(o.peso&&num(o.peso)>=20&&num(o.peso)<=400){S.weights=S.weights.filter(function(q){return q.d!==o.data;});S.weights.push({d:o.data,kg:num(o.peso)});S.weights.sort(function(x,y){return x.d<y.d?-1:1;});}
  n++;
 });
 return n;
}
function icsEsc(t){return String(t).replace(/\\/g,'\\\\').replace(/;/g,'\;').replace(/,/g,'\\,').replace(/\n/g,'\\n');}
function makeIcs(){
 var codes=['MO','TU','WE','TH','FR','SA','SU'],tm=(S.cal.time||'09:00').split(':'),st=(+tm[0]||9)*60+(+tm[1]||0),en=st+(parseInt(S.cal.dur,10)||60);
 function hm(m){return pad(Math.floor(m/60)%24)+pad(m%60)+'00';}
 function dd(d){return d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate());}
 var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Palestra//IT','CALSCALE:GREGORIAN'],t=today(),stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
 var dys=S.plan.days.filter(function(d){return d.weekday!=null;}),N=S.cal.n||3,made=0,k=0;
 while(dys.length&&made<N&&k<400){
  var dt=addDays(t,k++),d=null;
  dys.forEach(function(x){if(x.weekday===wdOf(dt))d=x;});
  if(!d)continue;
  made++;
  L.push('BEGIN:VEVENT','UID:palestra-'+d.id+'-'+dd(dt)+'@palestra','DTSTAMP:'+stamp,'DTSTART:'+dd(dt)+'T'+hm(st),'DTEND:'+dd(dt)+'T'+hm(en),
   'SUMMARY:'+icsEsc('Palestra – '+d.title),'DESCRIPTION:'+icsEsc("Prepara la polvere pre-workout in 400 ml d'acqua."));
  if(S.cal.place)L.push('LOCATION:'+icsEsc(S.cal.place));
  L.push('BEGIN:VALARM','TRIGGER:-PT60M','ACTION:DISPLAY','DESCRIPTION:Palestra','END:VALARM','END:VEVENT');
 }
 L.push('END:VCALENDAR');return L.join('\r\n');
}
function aiSystem(){
 var plan=S.plan.days.map(function(d){return (d.weekday!=null?DFULL[d.weekday]+': ':'')+d.title+' → '+d.exercises.map(function(e){return e.name+' '+e.sets+'×'+e.reps;}).join('; ');}).join('\n');
 var last=S.logs.slice(-4).map(function(l){return l.date+' '+l.name+': '+l.exs.map(function(e){return e.name+' '+e.sets.map(function(x){return x.kg+'×'+x.reps;}).join(',');}).join('; ');}).join('\n');
 return "Sei il personal trainer di un'app di palestra personale. Rispondi in italiano semplice, con frasi corte e poco gergo. In palestra ci sono macchine Technogym.\n"+
  "REGOLA SEMPRE VALIDA: le note dell'utente qui sotto sono vincoli di sicurezza. Rispettale in ogni risposta, anche se l'utente non le ricorda. Se un esercizio può andare contro le note, scegli quello più sicuro e spiega perché. Se hai dubbi, scegli l'opzione più prudente.\n"+
  "Note dell'utente:\n"+(S.note||'(nessuna nota)')+"\n\nScheda:\n"+plan+"\n\nUltimi allenamenti:\n"+(last||'(nessuno)');
}
function more(a,el,D,ev){
 if(a==='exprog'){V.sheet={t:'exprog',n:D('n')};render();return true;}
 if(a==='hday'){V.hd=D('id');render();return true;}
 if(a==='skip'){var d=dayById(D('id')),k=skipKey(today(),d);if(S.skip[k])delete S.skip[k];else S.skip[k]=1;save();render();return true;}
 if(a==='swgo'){var w=S.sw;if(w.run){w.acc+=Date.now()-w.t0;w.run=false;}else{w.t0=Date.now();w.run=true;}save();render();return true;}
 if(a==='swreset'){S.sw={run:false,t0:0,acc:0};save();render();return true;}
 if(a==='ai'){V.sheet={t:'ai'};render();return true;}
 if(a==='sheet'){V.sheet={t:D('v')};render();return true;}
 if(a==='exinfo'){V.mv='';V.sheet={t:'exinfo',src:'p',d:D('d'),id:D('id')};render();return true;}
 if(a==='einfo'){V.mv='';V.sheet={t:'exinfo',src:'s',e:+D('e')};render();return true;}
 if(a==='mvtab'){V.mv=D('v');render();return true;}
 if(a==='stp'){var xs=SESS.exs[+D('e')].sets[+D('s')],f=D('f'),v=Math.max(0,num(xs[f])+(+D('d')));xs[f]=String(Math.round(v*100)/100);saveSess();render();return true;}
 if(a==='sset'){
  unlockAudio();
  var ei=+D('e'),xe=SESS.exs[ei],ns=nextSet(xe);if(ns<0)return true;
  var st=xe.sets[ns];if(!(num(st.reps)>0))st.reps=firstNum(xe.reps,'10');
  st.done=true;
  var tot=0;SESS.exs.forEach(function(q){q.sets.forEach(function(x){if(x.done&&!x.w)tot++;});});if(st.w)tot=2;
  if(tot===1&&!SESS.warmDone&&SESS.warm)SESS.warn=true;
  var rs=st.w?Math.min(30,xe.rest):xe.rest;SESS.rest=rs>0?{end:Date.now()+rs*1000,total:rs}:null;
  if(xe.best>0&&!st.w){var bb=xe.best;xe.sets.forEach(function(o){if(o!==st&&o.done)bb=Math.max(bb,e1rm(o.kg,o.reps));});st.pr=e1rm(st.kg,st.reps)>bb+0.01;if(st.pr){try{navigator.vibrate&&navigator.vibrate(120);}catch(e){}}}
  var nx=xe.sets[ns+1];if(nx&&!nx.done&&!xe.plan&&!st.w){nx.kg=st.kg;nx.reps=st.reps;}
  if(nextSet(xe)<0)SESS.open=null;
  saveSess();render();return true;
 }
 if(a==='sundo'){var xu=SESS.exs[+D('e')];for(var i=xu.sets.length-1;i>=0;i--)if(xu.sets[i].done){xu.sets[i].done=false;xu.sets[i].pr=false;break;}SESS.rest=null;SESS.open=+D('e');saveSess();render();return true;}
 if(a==='eopen'){SESS.open=+D('e');saveSess();render();return true;}
 if(a==='wdone'){SESS.warmDone=true;SESS.warn=false;saveSess();render();return true;}
 if(a==='smin'){V.min=true;render();return true;}
 if(a==='sresume'){V.min=false;render();return true;}
 if(a==='xphclear'){V.sheet.img='';var im=document.getElementById('xphimg');if(im){im.removeAttribute('src');im.style.display='none';}el.remove();return true;}
 if(a==='pickopen'){V.sheet={t:'pick',mode:'ses',e:+D('e'),ret:V.sheet};render();return true;}
 if(a==='lchg'){V.sheet={t:'pick',mode:'led',e:+D('e'),ret:V.sheet};render();return true;}
 if(a==='ladd'){V.sheet={t:'pick',mode:'ladd',ret:V.sheet};render();return true;}
 if(a==='pickp'||a==='pickc'){
  var pn=a==='pickp'?D('n'):val('pickn'),ps=V.sheet;if(!pn)return true;
  if(ps.mode==='ses'){swapEx(SESS.exs[ps.e],pn);V.sheet=null;saveSess();}
  else{
   var pr=ps.ret,mu=musFor(pn);
   if(ps.mode==='led'){pr.rows[ps.e].name=pn;pr.rows[ps.e].muscles=mu;}
   else{var pe=planEx(pn),pc=pe&&pe.plan&&pe.plan.length?pe.plan.length:(pe&&parseInt(pe.sets,10))||3,sr=[];for(var q2=0;q2<pc;q2++){var pp=pe&&pe.plan&&pe.plan[q2];sr.push({kg:pp?String(pp[0]||''):'',reps:pp?String(pp[1]):'10',w:false,pr:false,done:false});}pr.rows.push({name:pn,muscles:mu,sets:sr});}
   V.sheet=pr;
  }
  render();return true;
 }
 if(a==='ledit'){var lg0=S.logs.filter(function(q){return q.id===D('id');})[0];if(lg0){V.sheet={t:'ledit',id:lg0.id,from:D('f')||'done',min:String(lg0.min),rows:editRows(lg0)};render();}return true;}
 if(a==='lstog'){var rw=V.sheet.rows[+D('e')].sets[+D('s')];rw.done=!rw.done;render();return true;}
 if(a==='lsave'){
  var lg1=S.logs.filter(function(q){return q.id===V.sheet.id;})[0],nex=[];
  V.sheet.rows.forEach(function(e){var ds=e.sets.filter(function(x){return x.done;}).map(function(x){return {kg:num(x.kg),reps:num(x.reps),w:!!x.w,pr:!!x.pr};});if(ds.length)nex.push({name:e.name,muscles:e.muscles,sets:ds});});
  if(!lg1||!nex.some(function(e){return e.sets.some(function(x){return !x.w;});})){ask('Segna almeno una serie fatta.',function(){},'Ok');return true;}
  lg1.exs=nex;lg1.min=Math.max(1,parseInt(V.sheet.min,10)||lg1.min);save();
  V.sheet=V.sheet.from==='hist'?{t:'hist'}:{t:'done',log:lg1};render();return true;
 }
 if(a==='stk'){V.sheet={t:'stk',m:ymd(today()).slice(0,7)};render();return true;}
 if(a==='stkm'){var q=V.sheet.m.split('-'),dd2=new Date(+q[0],+q[1]-1+(parseInt(D('d'),10)||0),1,12);V.sheet.m=dd2.getFullYear()+'-'+pad(dd2.getMonth()+1);render();return true;}
 if(a==='stkd'){var dk=D('d'),ix=S.extra.indexOf(dk);if(ix>=0)S.extra.splice(ix,1);else S.extra.push(dk);save();render();return true;}
 if(a==='calN'){S.cal.n=parseInt(D('v'),10)||3;save();render();return true;}
 if(a==='ics'){
  if(!S.plan.days.some(function(d){return d.weekday!=null;}))return true;
  var u=URL.createObjectURL(new Blob([makeIcs()],{type:'text/calendar'})),lk=document.createElement('a');lk.href=u;lk.download='palestra.ics';document.body.appendChild(lk);lk.click();lk.remove();setTimeout(function(){URL.revokeObjectURL(u);},4000);return true;
 }
 if(a==='himp'){var n=parseHealth(val('hin'));if(n){save();render();}else{ask('Non ho trovato nessuna riga valida. Deve iniziare con PIANO-SALUTE.',function(){},'Ok');}return true;}
 if(a==='measave'){var o={d:ymd(new Date())},any=false;['vita','petto','braccio','coscia','fianchi'].forEach(function(k){var v=num(val('m_'+k));if(v>0){o[k]=v;any=true;}});if(any){S.meas=S.meas.filter(function(q){return q.d!==o.d;});S.meas.push(o);S.meas.sort(function(x,y){return x.d<y.d?-1:1;});save();render();}return true;}
 if(a==='measdel'){var md=D('d');S.meas=S.meas.filter(function(q){return q.d!==md;});save();render();return true;}
 if(a==='labadd'){var nm=val('l_n'),lv=num(val('l_v'));if(!nm||!lv){return true;}S.labs.push({id:uid(),n:nm,v:lv,u:val('l_u'),d:val('l_d')||ymd(new Date())});save();render();return true;}
 if(a==='labdel'){var li=D('id');S.labs=S.labs.filter(function(q){return q.id!==li;});save();render();return true;}
 if(a==='rescheda'){ask('Ricaricare la scheda originale? Le tue modifiche alla scheda andranno perse. Lo storico resta.',function(){S.plan=starter();V.day='';V.hd='';save();render();},'Ricarica');return true;}
 if(a==='aisend'){
  var q=val('aiq'),key=localStorage.getItem(AKEY)||'';if(!q||V.aibusy)return true;
  if(!key){V.chat.push({role:'user',content:q},{role:'assistant',content:'Manca la chiave API. Inseriscila in Profilo → Assistente.'});render();return true;}
  V.chat.push({role:'user',content:q});V.aibusy=true;render();
  fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:'claude-sonnet-5-5',max_tokens:900,system:aiSystem(),messages:V.chat.slice(-12)})})
   .then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error((j.error&&j.error.message)||('Errore '+r.status));return j;});})
   .then(function(j){V.chat.push({role:'assistant',content:(j.content||[]).map(function(c){return c.text||'';}).join('')||'(nessuna risposta)'});})
   .catch(function(e){V.chat.push({role:'assistant',content:'Non riesco a rispondere: '+e.message});})
   .then(function(){V.aibusy=false;render();var b=document.querySelector('[data-keep=sheet]');if(b)b.scrollTop=b.scrollHeight;});
  return true;
 }
 return false;
}
function vRecovery(){
 var r=recovery(),keys=Object.keys(MUSC),tired=keys.filter(function(k){return r[k]<85;}).sort(function(a,b){return r[a]-r[b];});
 var h='<div class="sec"><h2>Recupero muscoli</h2></div><div class="card">'+(window.muscleMap?window.muscleMap(r,recCol):'');
 if(!tired.length)h+='<b>Tutto pronto 💪</b><div class="mut sm" style="margin-top:4px">Tutti i muscoli sono recuperati.</div>';
 else h+=tired.slice(0,6).map(function(k){return '<div class="row sm" style="margin-top:8px"><i style="width:9px;height:9px;border-radius:50%;background:'+recCol(r[k])+'"></i><span class="sp">'+MUSC[k]+'</span><b class="num">'+r[k]+'%</b></div>';}).join('');
 h+='<div class="mut sm" style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap"><span><i class="ld" style="background:#c8f03c"></i>Pronto</span><span><i class="ld" style="background:#f5c542"></i>In recupero</span><span><i class="ld" style="background:#ff6b57"></i>Riposo</span></div></div>';
 return h;
}

function vSess(){
 var s=SESS;if(!s||V.min)return '';
 var done=0,tot=0;s.exs.forEach(function(e){e.sets.forEach(function(x){if(x.w)return;tot++;if(x.done)done++;});});
 var pct=tot?Math.round(done/tot*100):0,cur=curEx();
 var h='<div class="sess"><div class="hd"><button class="ibtn" aria-label="Riduci" data-a="smin">'+ic('down')+'</button><div class="sp"><h2>'+esc(s.name)+'</h2><div class="mut sm">'+(lastMin()?'Ultima sessione: '+lastMin()+' min':'Prima sessione')+'</div></div><div class="pct num">'+pct+'%</div></div><div class="bd" data-keep="sess">';
 h+='<div class="prog"><div class="row sm"><b>'+done+' di '+tot+' serie</b><span class="sp"></span><span class="mut">'+(tot-done)+' da fare</span></div><div class="bar"><i style="width:'+pct+'%"></i></div></div>';
 if(s.warm){
  h+='<div class="card warm'+(s.warmDone?' ok':'')+'"><div class="row"><b class="sp">Riscaldamento</b>'+(s.warmDone?'<span class="lime sm">fatto ✓</span>':'')+'</div><p class="sm" style="margin-top:8px;color:#cfd0d4">'+esc(s.warm)+'</p>'+(s.warmDone?'':'<button class="btn" style="margin-top:12px" data-a="wdone">Riscaldamento fatto</button>')+(s.warn&&!s.warmDone?'<div class="warn sm">Hai iniziato senza riscaldamento. La prossima volta fallo prima: fa bene alle articolazioni.</div>':'')+'</div>';
 }
 s.exs.forEach(function(e,ei){
  var open=ei===cur,nd=e.sets.filter(function(x){return x.done;}).length,alld=nd===e.sets.length,ns=nextSet(e),st=ns>=0?e.sets[ns]:null;
  if(!open){
   h+='<button class="card exc'+(alld?' fin':'')+'" data-a="eopen" data-e="'+ei+'">'+(e.img?'<img class="exph s" src="'+esc(e.img)+'" alt="">':'<div class="thumb">'+esc(e.name.charAt(0))+'</div>')+'<div class="sp"><b>'+esc(e.name)+'</b><div class="mut sm">'+esc(e.target)+' · '+e.rest+' s</div>'+chipsHtml(e,false)+'</div>'+(alld?'<span class="lime">'+ic('check')+'</span>':'')+'</button>';
   return;
  }
  h+='<div class="card exo">'+(e.img?'<img class="exph" src="'+esc(e.img)+'" alt="'+esc(e.name)+'">':'')+
   '<div class="row" style="margin-top:12px;align-items:flex-start"><div class="sp"><b style="font-size:19px">'+esc(e.name)+'</b><div class="mut sm" style="margin-top:2px">'+esc(e.target)+' · recupero '+e.rest+' s</div></div>'+(window.muscleBadge?window.muscleBadge(e.name):'')+'</div>'+
   '<button class="swap" data-a="einfo" data-e="'+ei+'">Come si fa e muscoli che lavorano</button>'+
   (!nd?'<button class="swap" data-a="valt" data-e="'+ei+'" style="margin-top:8px">⇄ Macchina occupata? Cambia esercizio</button>':'')+
   (e.plan?'<div class="sm" style="margin-top:10px;color:#cfd0d4">Carichi: '+(e.src==='pt'?'presi dalla scheda del tuo personal trainer.':'stima, partendo dai carichi del tuo personal trainer. Regolali al primo allenamento.')+'</div>':'')+(e.note?'<div class="mut sm" style="margin-top:10px">'+esc(e.note)+'</div>':'')+
   '<div class="sm" style="margin-top:10px">'+(e.last?'<span class="mut">Ultima volta: '+esc(e.last)+'</span>':'<span class="mut">'+(e.plan?'Prima volta: parti dal carico indicato.':'Prima volta: scegli un carico leggero.')+'</span>')+(e.up?'<br><span class="lime">↑ Hai chiuso tutte le serie: oggi prova '+fmtW(e.up)+' kg</span>':'')+'</div>'+
   chipsHtml(e,true);
  if(st){
   h+='<div class="stps"><div class="stp"><div class="lab">KG</div><div class="row"><button data-a="stp" data-e="'+ei+'" data-s="'+ns+'" data-f="kg" data-d="-2.5">−</button><input inputmode="decimal" aria-label="Kg" data-e="'+ei+'" data-s="'+ns+'" data-f="kg" value="'+esc(st.kg)+'" placeholder="0"><button data-a="stp" data-e="'+ei+'" data-s="'+ns+'" data-f="kg" data-d="2.5">+</button></div></div>'+
    '<div class="stp"><div class="lab">RIPETIZIONI</div><div class="row"><button data-a="stp" data-e="'+ei+'" data-s="'+ns+'" data-f="reps" data-d="-1">−</button><input inputmode="numeric" aria-label="Ripetizioni" data-e="'+ei+'" data-s="'+ns+'" data-f="reps" value="'+esc(st.reps)+'" placeholder="0"><button data-a="stp" data-e="'+ei+'" data-s="'+ns+'" data-f="reps" data-d="1">+</button></div></div></div>'+
    '<button class="btn big" data-a="sset" data-e="'+ei+'">'+(st.w?'Serie di riscaldamento fatta':'Serie '+workIdx(e,ns)+' fatta')+'</button>';
  }else h+='<div class="lime" style="margin:14px 0 4px;font-weight:700;text-align:center">Esercizio completato ✓</div>';
  h+='<div class="row" style="margin-top:12px;gap:22px">'+(nd?'<button class="link" data-a="sundo" data-e="'+ei+'">Annulla l\'ultima serie</button>':'')+'<span class="sp"></span><button class="link" data-a="sadd" data-e="'+ei+'">+ Serie</button></div></div>';
 });
 if(s.cardio)h+='<div class="card"><b>Defaticamento</b><p class="sm" style="margin-top:8px;color:#cfd0d4">'+esc(s.cardio)+'</p></div>';
 h+='<button class="link" data-a="sexit" style="display:block;margin:18px auto 6px;color:var(--mut)">Esci senza salvare</button>';
 h+='</div><div class="ft">'+restHtml()+'<div class="row" style="gap:12px"><div class="sp"><div class="mut sm">Sessione</div><div class="num" style="font-weight:800;font-size:20px"><span id="stime">'+fmtT((Date.now()-s.start)/1000)+'</span> <span class="mut sm" style="font-weight:500" id="sleft">· restano '+leftMin()+' min</span></div></div><button class="btn sm" style="flex:none;padding-inline:22px" data-a="sfin">Termina</button></div></div></div>';
 return h;
}
function pillHtml(){
 if(!SESS||!V.min)return '';
 var r=SESS.rest;
 return '<button class="pill" data-a="sresume"><i></i>Sessione <b class="num" id="pilltime">'+fmtT((Date.now()-SESS.start)/1000)+'</b>'+(r?' · recupero <b class="num" id="pillrest">'+fmtT((r.end-Date.now())/1000)+'</b>':'')+'</button>';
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
 var APP=document.getElementById('app'),wy=APP.scrollTop,main={home:vHome,plan:vPlan,prog:vProg,prof:vProfile}[V.tab]();
 app.innerHTML='<div class="wrap">'+main+'</div>'+pillHtml()+nav()+vSheet()+vSess()+vDlg();
 document.body.classList.toggle('lock',!!(V.sheet||(SESS&&!V.min)));
 wake();
 [].forEach.call(document.querySelectorAll('[data-keep]'),function(e){var k=e.getAttribute('data-keep');if(keep[k])e.scrollTop=keep[k];});
 APP.scrollTop=wy;
 tick();
}
function tick(){
 var sw=document.getElementById('swt');if(sw)sw.textContent=fmtSw(swMs());
 if(!SESS)return;
 var pt=document.getElementById('pilltime');if(pt)pt.textContent=fmtT((Date.now()-SESS.start)/1000);
 var sl=document.getElementById('sleft');if(sl)sl.textContent='· restano '+leftMin()+' min';
 var pr=document.getElementById('pillrest');if(pr&&SESS.rest)pr.textContent=fmtT((SESS.rest.end-Date.now())/1000);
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
function closeSheet(){V.sheet=(V.sheet&&V.sheet.ret)||null;render();}
document.addEventListener('click',function(ev){
 var el=ev.target.closest('[data-a]');if(!el)return;
 var a=el.getAttribute('data-a'),D=function(k){return el.getAttribute('data-'+k);};
 if(a==='dlgok'){var f=V.dlg.fn;V.dlg=null;render();f();return;}
 if(a==='dlgno'){if(ev.target===el||el.tagName==='BUTTON'){V.dlg=null;render();}return;}
 if(a==='ovclose'){if(ev.target===el&&V.sheet&&V.sheet.t!=='done')closeSheet();return;}
 if(more(a,el,D,ev))return;
 if(a==='tab'){V.tab=D('v');V.bar=-1;render();document.getElementById('app').scrollTop=0;}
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
  var o={img:(V.sheet.img!=null?V.sheet.img:((V.sheet.id&&dd.exercises.filter(function(q){return q.id===V.sheet.id;})[0]||{}).img||'')),name:name,sets:Math.max(1,Math.min(12,parseInt(val('xs'),10)||3)),reps:val('xr')||'10',rest:Math.max(0,parseInt(val('xp'),10)||60),muscles:selMuscles('xm'),note:val('xo'),alt:val('xa'),tips:val('xt').split('\n').map(function(q){return q.trim();}).filter(Boolean)};
  if(V.sheet.id){var x=dd.exercises.filter(function(q){return q.id===V.sheet.id;})[0];Object.keys(o).forEach(function(k){x[k]=o[k];});}
  else{o.id=uid();dd.exercises.push(o);}
  save();closeSheet();
 }
 else if(a==='exdel'){var xd=V.sheet.d,xi=V.sheet.id;ask('Eliminare questo esercizio dalla scheda?',function(){var d2=dayById(xd);d2.exercises=d2.exercises.filter(function(q){return q.id!==xi;});save();closeSheet();},'Elimina');}
 else if(a==='dayedit'){V.sheet={t:'day',id:D('id')||null};render();}
 else if(a==='daysave'){
  var t=val('dt');if(!t){document.getElementById('dt').focus();return;}
  var w=val('dw'),o2={title:t,weekday:w===''?null:+w,warm:val('dwm'),cardio:val('dcd')};
  if(V.sheet.id){var dx=dayById(V.sheet.id);Object.keys(o2).forEach(function(k){dx[k]=o2[k];});}
  else{o2.id=uid();o2.short=String.fromCharCode(65+S.plan.days.length);o2.exercises=[];S.plan.days.push(o2);V.day=o2.id;}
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
 else if(a==='valt'){V.sheet={t:'alts',e:+D('e')};render();}
 else if(a==='apick'){swapEx(SESS.exs[V.sheet.e],D('n'));V.sheet=null;saveSess();render();}
 else if(a==='sw'){var sx=SESS.exs[+D('e')].sets[+D('s')];sx.w=!sx.w;if(sx.w)sx.pr=false;saveSess();render();}
 else if(a==='sadw'){var ew=SESS.exs[+D('e')],f1=ew.sets.filter(function(q){return !q.w;})[0],wk2=f1&&num(f1.kg)>0?String(Math.round(num(f1.kg)*0.5/2.5)*2.5):'';ew.sets.unshift({kg:wk2,reps:'8',done:false,ph:'',w:true});saveSess();render();}
 else if(a==='plates'){var ep=SESS.exs[+D('e')],fp=ep.sets.filter(function(q){return !q.w;})[0];V.sheet={t:'plates',kg:fp?fp.kg:''};render();}
 else if(a==='metric'){V.metric=D('v');V.bar=-1;render();}
 else if(a==='wadd'){var wv=num(val('wkg'));if(wv>=20&&wv<=400){var td=ymd(new Date());S.weights=S.weights.filter(function(q){return q.d!==td;});S.weights.push({d:td,kg:wv});S.weights.sort(function(x,y){return x.d<y.d?-1:1;});save();render();}else{document.getElementById('wkg').focus();}}
 else if(a==='sadd'){var e1=SESS.exs[+D('e')],ls=e1.sets[e1.sets.length-1];e1.sets.push({kg:ls?ls.kg:'',reps:ls?ls.reps:'10',done:false,ph:ls?ls.kg:''});saveSess();render();}
 else if(a==='sdel'){var e2=SESS.exs[+D('e')];if(e2.sets.length>1)e2.sets.pop();saveSess();render();}
 else if(a==='rplus'||a==='rmin'){if(SESS.rest){SESS.rest.end+=(a==='rplus'?15000:-15000);SESS.rest.total=Math.max(SESS.rest.total,(SESS.rest.end-Date.now())/1000);saveSess();tick();}}
 else if(a==='rskip'){SESS.rest=null;saveSess();render();}
 else if(a==='sfin'){var anyDone=SESS&&SESS.exs.some(function(e){return e.sets.some(function(x){return x.done&&!x.w;});});if(anyDone)ask('Vuoi terminare l\'allenamento? Potrai comunque aggiungere dopo le serie che non hai segnato.',function(){finishSession();},'Termina');else finishSession();}
 else if(a==='sexit'){ask('Uscire dall\'allenamento? Le serie non salvate andranno perse.',function(){SESS=null;saveSess();render();},'Esci');}
 else if(a==='export'){
  S.lastBackup=Date.now();save();var blob=new Blob([JSON.stringify({kind:'palestra-backup',version:1,data:S})],{type:'application/json'}),u=URL.createObjectURL(blob),lk=document.createElement('a');
  lk.href=u;lk.download='palestra-'+ymd(new Date())+'.json';document.body.appendChild(lk);lk.click();lk.remove();setTimeout(function(){URL.revokeObjectURL(u);},1000);
 }
 else if(a==='reset'){ask('Cancellare scheda, storico e impostazioni? Non si può annullare.',function(){S=norm({name:'',goal:0,plan:starter(),logs:[],weights:[],v:1});SESS=null;saveSess();save();V.day='';V.tab='home';render();},'Cancella tutto');}
});
document.addEventListener('toggle',function(ev){var el=ev.target;if(el.tagName==='DETAILS'&&el.hasAttribute('data-hi')&&SESS){SESS.exs[+el.getAttribute('data-hi')].how=el.open;saveSess();}else if(el.tagName==='DETAILS'&&el.hasAttribute('data-warm')&&SESS){SESS.warmOpen=el.open;saveSess();}},true);
document.addEventListener('input',function(ev){
 var el=ev.target;
 if(el.hasAttribute&&el.hasAttribute('data-f')&&SESS){SESS.exs[+el.getAttribute('data-e')].sets[+el.getAttribute('data-s')][el.getAttribute('data-f')]=el.value;saveSess();}
 else if(el.hasAttribute&&el.hasAttribute('data-lf')&&V.sheet&&V.sheet.t==='ledit'){V.sheet.rows[+el.getAttribute('data-le')].sets[+el.getAttribute('data-ls')][el.getAttribute('data-lf')]=el.value;}
 else if(el.id==='lmin'&&V.sheet&&V.sheet.t==='ledit'){V.sheet.min=el.value;}
 else if(el.id==='pname'){S.name=el.value.trim();save();}
 else if(el.id==='pnote'){S.note=el.value;save();}
 else if(el.id==='pkey'){try{localStorage.setItem(AKEY,el.value.trim());}catch(e){}}
 else if(el.id==='ctime'){S.cal.time=el.value||'09:00';save();}
 else if(el.id==='cdur'){S.cal.dur=parseInt(el.value,10)||60;save();}
 else if(el.id==='cplace'){S.cal.place=el.value;save();}
 else if(el.id==='pk'||el.id==='pb'){var po=document.getElementById('pout');if(po)po.innerHTML=platesHtml(val('pk'),val('pb'));}
});
document.addEventListener('change',function(ev){
 var el=ev.target;
 if(el.id==='pgoal'){S.goal=+el.value;save();}
 else if(el.id==='xn'){var nm=el.value.trim().toLowerCase(),hit=EXLIB.filter(function(q){return q[0].toLowerCase()===nm;})[0];if(hit&&hit[2]&&!val('xa'))document.getElementById('xa').value=hit[2];
  if(hit&&hit[3]&&!val('xt'))document.getElementById('xt').value=hit[3].join('\n');
  if(hit&&!selMuscles('xm').length){[].forEach.call(document.querySelectorAll('#xm .chip'),function(c){if(hit[1].indexOf(c.getAttribute('data-m'))>=0)c.classList.add('on');});}}
 else if(el.id==='xph'){var f0=el.files&&el.files[0];el.value='';if(f0)shrink(f0,function(u){V.sheet.img=u;var im=document.getElementById('xphimg');if(im){im.src=u;im.style.display='';}});}
 else if(el.id==='pimp'){
  var f=el.files&&el.files[0];el.value='';if(!f)return;
  var r=new FileReader();r.onload=function(){
   try{var j=JSON.parse(r.result);if(j.kind!=='palestra-backup'||!j.data||!j.data.plan||!j.data.logs)throw 0;
    ask('Sostituire i dati attuali con la copia ('+j.data.logs.length+' allenamenti)?',function(){S=norm(j.data);save();V.day='';render();},'Ripristina');
   }catch(e){ask('Questo file non è una copia di Palestra.',function(){},'Ok');}
  };r.readAsText(f);
 }
});
render();
})();
