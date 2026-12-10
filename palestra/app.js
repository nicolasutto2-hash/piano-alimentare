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
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'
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
function firstNum(s,d){var m=/\d+/.exec(String(s));return m?m[0]:(d||'');}

/* ---------- dati ---------- */
function ex(name,sets,reps,rest,muscles,note){return {id:uid(),name:name,sets:sets,reps:reps,rest:rest,muscles:muscles,note:note||''};}
function starter(){
 return {days:[
  {id:uid(),weekday:0,short:'A',title:'Push',warm:'5 min di cyclette o corda, poi mobilità spalle e 1-2 serie leggere del primo esercizio.',cardio:'',exercises:[
   ex('Panca piana',4,'8-10',90,['chest','triceps','shoulders']),ex('Panca inclinata manubri',3,'10-12',75,['chest','shoulders']),
   ex('Alzate laterali',3,'12-15',60,['shoulders']),ex('Pushdown ai cavi',3,'12',60,['triceps']),ex('Estensioni sopra la testa',3,'12',60,['triceps'])]},
  {id:uid(),weekday:2,short:'B',title:'Pull',warm:'5 min di vogatore, poi scapole e spalle con elastico.',cardio:'',exercises:[
   ex('Lat machine',4,'8-10',90,['lats','biceps']),ex('Rematore al cavo',3,'10-12',75,['back','biceps']),
   ex('Pulley presa stretta',3,'12',75,['back','lats']),ex('Face pull',3,'15',60,['shoulders','back']),ex('Curl con manubri',3,'10-12',60,['biceps'])]},
  {id:uid(),weekday:4,short:'C',title:'Gambe',warm:'5 min di bici, poi squat a corpo libero e affondi leggeri.',cardio:'',exercises:[
   ex('Squat',4,'8',120,['quads','glutes']),ex('Leg press',3,'10-12',90,['quads','glutes']),ex('Leg curl',3,'12',60,['hamstrings']),
   ex('Hip thrust',3,'10-12',75,['glutes']),ex('Calf in piedi',4,'15',45,['calves']),ex('Crunch ai cavi',3,'15',45,['abs'])]}
 ]};
}
var S=load();
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.plan&&s.logs)return s;}catch(e){}return {name:'',goal:0,plan:starter(),logs:[],v:1};}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function loadSess(){try{return JSON.parse(localStorage.getItem(SKEY));}catch(e){return null;}}
var SESS=loadSess();
function saveSess(){try{if(SESS)localStorage.setItem(SKEY,JSON.stringify(SESS));else localStorage.removeItem(SKEY);}catch(e){}}

var V={tab:'home',day:'all',sheet:null,range:'week',off:0,bar:-1,cust:{time:20,preset:'upper',muscles:PRESETS[0][2].slice()}};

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
 for(var i=S.logs.length-1;i>=0;i--){var e=S.logs[i].exs.filter(function(x){return x.name===name;})[0];if(e&&e.sets.length)return e;}
 return null;
}
function logVol(l){var v=0;l.exs.forEach(function(e){e.sets.forEach(function(s){v+=num(s.kg)*num(s.reps);});});return v;}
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
 return chosen.map(function(p){var e=p.e;return {id:uid(),name:e.name,sets:Math.min(e.sets,cap),reps:e.reps,rest:e.rest,muscles:e.muscles,note:e.note};});
}

/* ---------- sessione ---------- */
function startSession(day,exs,name){
 var list=exs||day.exercises;
 SESS={start:Date.now(),dayId:day?day.id:'custom',name:name||(day?day.short+' · '+day.title:'Allenamento'),warm:day&&!exs?day.warm:'',cardio:day&&!exs?day.cardio:'',rest:null,
  exs:list.map(function(e){
   var l=lastOf(e.name),sets=[];
   for(var i=0;i<e.sets;i++){var ls=l&&l.sets[Math.min(i,l.sets.length-1)];sets.push({kg:ls?String(ls.kg):'',reps:ls?String(ls.reps):firstNum(e.reps),done:false,ph:ls?String(ls.kg):''});}
   return {name:e.name,rest:e.rest,target:e.sets+' × '+e.reps,note:e.note,muscles:e.muscles,sets:sets};
  })};
 saveSess();V.sheet=null;render();
}
function finishSession(){
 var s=SESS,min=Math.max(1,Math.round((Date.now()-s.start)/60000)),exs=[];
 s.exs.forEach(function(e){
  var ds=e.sets.filter(function(x){return x.done;}).map(function(x){return {kg:num(x.kg),reps:num(x.reps)};});
  if(ds.length)exs.push({name:e.name,muscles:e.muscles,sets:ds});
 });
 if(!exs.length){if(!confirm('Nessuna serie completata. Vuoi uscire senza salvare?'))return;SESS=null;saveSess();render();return;}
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
function vHome(){
 var n=streak(),dates=logDates(),ws=monday(today()),c=weekCount(ws,dates),g=goal(),sg=suggested();
 var h='<div class="top"><div class="avatar">'+esc((S.name||'A').charAt(0).toUpperCase())+'</div><div><h1>Ciao'+(S.name?', '+esc(S.name):'')+' 👋</h1><div class="mut sm">Pronto a spaccare i tuoi obiettivi?</div></div></div>';
 h+='<div class="card"><div class="streak">'+ic('flame','flame')+'<div><div class="lab">Streak settimanale</div><div class="big">'+n+' '+(n===1?'settimana':'settimane')+'</div></div></div>'+weekRow()+
  '<div class="row sm" style="margin-top:14px"><span class="mut">Questa settimana</span><span class="sp"></span><b class="num">'+Math.min(c,g)+' / '+g+'</b></div><div class="bar"><i style="width:'+Math.min(100,c/g*100)+'%"></i></div>'+
  '<div class="mut sm" style="margin-top:8px">'+(c>=g?'Obiettivo della settimana raggiunto 💪':'Ancora '+(g-c)+' '+(g-c===1?'allenamento':'allenamenti')+' per tenere viva la streak')+'</div></div>';
 h+='<div class="sec"><h2>Piano di oggi</h2><button class="link" data-a="tab" data-v="plan">Vedi scheda</button></div>';
 if(sg){
  var d=sg.day,lab=sg.isToday?(sg.done?'Fatto oggi ✓':'Oggi'):DFULL[wdOf(sg.date)];
  h+='<div class="hero"><span class="tag">'+lab+'</span><h3>'+esc(d.short)+' · '+esc(d.title)+'</h3><div class="meta"><span>'+ic('clock')+dayMin(d)+' min</span><span>'+ic('dumb')+d.exercises.length+' esercizi</span></div><div class="meta" style="margin-top:4px">'+esc(dayMuscles(d).slice(0,4).map(function(m){return MUSC[m];}).join(' • '))+'</div>'+
   '<button class="play" aria-label="Inizia" data-a="start" data-id="'+d.id+'">'+ic('play')+'</button></div>';
 }else h+='<div class="card empty">Nessun giorno in scheda. Aggiungine uno dalla tab Scheda.</div>';
 h+='<div class="sec"><h2>Azioni rapide</h2></div><div class="quick">'+
  '<button data-a="tab" data-v="plan">'+ic('dumb')+'Scheda</button><button data-a="cust">'+ic('sliders')+'Personalizza</button><button data-a="hist">'+ic('hist')+'Storico</button><button data-a="tab" data-v="prog">'+ic('chart')+'Progressi</button></div>';
 var rec=S.logs.slice(-3).reverse();
 if(rec.length){h+='<div class="sec"><h2>Ultimi allenamenti</h2><button class="link" data-a="hist">Tutti</button></div><div class="card" style="padding:4px 16px">'+rec.map(logRow).join('')+'</div>';}
 return h;
}
function logRow(l){
 var d=parse(l.date);
 return '<div class="ex"><div class="thumb" style="font-size:14px">'+d.getDate()+'<br>'+MESI[d.getMonth()].toLowerCase()+'</div><div><b>'+esc(l.name)+'</b><span class="mut sm">'+l.min+' min · '+fmtKg(logVol(l))+' kg sollevati</span></div></div>';
}
function dayCard(d){
 return '<button class="card daycard" data-a="day" data-id="'+d.id+'" style="display:flex"><div class="thumb">'+esc(d.short)+'</div><div class="sp"><b>'+esc(d.title)+'</b><span class="mut sm">'+(d.weekday!=null?DFULL[d.weekday]+' · ':'')+d.exercises.length+' esercizi · ~'+dayMin(d)+' min</span><div class="mut sm" style="margin-top:2px">'+esc(dayMuscles(d).slice(0,4).map(function(m){return MUSC[m];}).join(', '))+'</div></div>'+ic('play','f')+'</button>';
}
function vPlan(){
 var days=S.plan.days,h='<div class="row"><h1 class="title sp">Scheda</h1><button class="ibtn" aria-label="Nuovo giorno" data-a="dayedit" data-id="">'+ic('plus')+'</button></div>';
 h+='<div class="chips"><button class="chip'+(V.day==='all'?' on':'')+'" data-a="dayf" data-id="all">Tutti</button>'+days.map(function(d){return '<button class="chip'+(V.day===d.id?' on':'')+'" data-a="dayf" data-id="'+d.id+'">'+esc(d.short)+'</button>';}).join('')+'</div>';
 var cur=dayById(V.day);
 if(!cur){
  if(!days.length)return h+'<div class="card empty">La scheda è vuota.<br>Tocca + per aggiungere il primo giorno.</div>';
  return h+days.map(function(d){return dayCard(d);}).join('<div style="height:12px"></div>');
 }
 h+='<div class="hero"><span class="tag">'+(cur.weekday!=null?DFULL[cur.weekday]:'Giorno '+esc(cur.short))+'</span><h3>'+esc(cur.title)+'</h3><div class="meta"><span>'+ic('clock')+dayMin(cur)+' min</span><span>'+ic('dumb')+cur.exercises.length+' esercizi</span></div><div class="meta" style="margin-top:4px">'+esc(dayMuscles(cur).map(function(m){return MUSC[m];}).join(' • '))+'</div><button class="play" aria-label="Inizia" data-a="start" data-id="'+cur.id+'">'+ic('play')+'</button></div>';
 h+='<div class="sec"><h2>Esercizi</h2><button class="link" data-a="dayedit" data-id="'+cur.id+'">Modifica giorno</button></div>';
 if(cur.warm)h+='<div class="card sm" style="margin-bottom:14px"><b>Riscaldamento</b><div class="mut" style="margin-top:4px">'+esc(cur.warm)+'</div></div>';
 h+='<div class="card" style="padding:4px 16px">'+(cur.exercises.length?cur.exercises.map(function(e){
  var l=lastOf(e.name),best=l?l.sets.reduce(function(a,s){return Math.max(a,s.kg);},0):0;
  return '<button class="ex" data-a="exedit" data-d="'+cur.id+'" data-id="'+e.id+'"><div class="thumb">'+esc(e.name.charAt(0).toUpperCase())+'</div><div class="sp"><b>'+esc(e.name)+'</b><span class="mut sm">'+e.sets+' serie · '+esc(e.reps)+' rip · '+e.rest+'s rec</span></div><div class="r">'+(best?'<b class="lime">'+fmtKg(best)+' kg</b><span class="mut">ultimo</span>':'<span class="mut">—</span>')+'</div></button>';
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
function barChart(vals,labels,sel){
 var max=Math.max.apply(null,vals.concat([1])),steps=[15,30,60,90,120,180,240,300,480,600,900,1200,1800,3000],top=steps.filter(function(s){return s>=max;})[0]||Math.ceil(max/100)*100;
 var W=320,H=170,L=34,B=24,T=22,pw=W-L-4,ph=H-B-T,n=vals.length,bw=Math.min(22,pw/n*0.5),s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="Minuti di allenamento">';
 [0,.5,1].forEach(function(f){var y=T+ph-ph*f;s+='<line x1="'+L+'" x2="'+W+'" y1="'+y+'" y2="'+y+'" stroke="#2a2a2e" stroke-dasharray="3 4"/><text x="'+(L-6)+'" y="'+(y+4)+'" fill="#8e8e95" font-size="10" text-anchor="end">'+Math.round(top*f)+'</text>';});
 vals.forEach(function(v,i){
  var cx=L+pw/n*(i+.5),h=Math.max(v?4:0,ph*v/top),y=T+ph-h;
  s+='<rect x="'+(cx-bw/2)+'" y="'+y+'" width="'+bw+'" height="'+h+'" rx="4" fill="'+(i===sel?'#c8f03c':'#a3c52f')+'" opacity="'+(sel>=0&&i!==sel?.55:1)+'"/>';
  s+='<text x="'+cx+'" y="'+(H-7)+'" fill="'+(i===sel?'#fff':'#8e8e95')+'" font-size="11" text-anchor="middle" font-weight="'+(i===sel?700:500)+'">'+labels[i]+'</text>';
  s+='<rect data-a="bar" data-i="'+i+'" x="'+(cx-pw/n/2)+'" y="0" width="'+(pw/n)+'" height="'+(H-B)+'" fill="transparent"/>';
  if(i===sel){var tw=String(v).length*7+34;s+='<rect x="'+(cx-tw/2)+'" y="'+Math.max(0,y-24)+'" width="'+tw+'" height="19" rx="6" fill="#f4f4f5"/><text class="tt" x="'+cx+'" y="'+(Math.max(0,y-24)+13)+'" text-anchor="middle">'+v+' min</text>';}
 });
 return s+'</svg>';
}
function donut(vals){
 var tot=vals.reduce(function(a,b){return a+b;},0),R=44,C=2*Math.PI*R,off=0,s='<svg viewBox="0 0 120 120" width="130" height="130"><circle cx="60" cy="60" r="'+R+'" fill="none" stroke="#26262a" stroke-width="16"/>';
 if(tot)vals.forEach(function(v,i){if(!v)return;var len=C*v/tot;s+='<circle cx="60" cy="60" r="'+R+'" fill="none" stroke="'+GCOL[i]+'" stroke-width="16" stroke-dasharray="'+Math.max(0,len-2)+' '+(C-len+2)+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 60 60)"/>';off+=len;});
 return s+'</svg>';
}
function vProg(){
 var p=period(),fk=ymd(p.from),tk=ymd(p.to),logs=S.logs.filter(function(l){return l.date>=fk&&l.date<=tk;});
 var mins=logs.reduce(function(a,l){return a+l.min;},0),vol=logs.reduce(function(a,l){return a+logVol(l);},0);
 var vals=p.b.map(function(b){var a=ymd(b.f),z=ymd(b.t);return logs.filter(function(l){return l.date>=a&&l.date<=z;}).reduce(function(s,l){return s+l.min;},0);});
 var gv=GROUPS.map(function(){return 0;});
 logs.forEach(function(l){l.exs.forEach(function(e){var ms=e.muscles&&e.muscles.length?e.muscles:['chest'];e.sets.forEach(function(){ms.forEach(function(m){gv[groupOf(m)]+=1/ms.length;});});});});
 var gt=gv.reduce(function(a,b){return a+b;},0);
 var h='<h1 class="title" style="text-align:center">Progressi</h1><div class="seg">'+[['week','Settimana'],['month','Mese'],['year','Anno']].map(function(r){return '<button class="'+(V.range===r[0]?'on':'')+'" data-a="range" data-v="'+r[0]+'">'+r[1]+'</button>';}).join('')+'</div>';
 h+='<div class="nav2"><button class="ibtn" aria-label="Precedente" data-a="off" data-v="-1" style="width:36px;height:36px">‹</button><b>'+esc(p.title)+'</b><button class="ibtn" aria-label="Successivo" data-a="off" data-v="1" style="width:36px;height:36px;'+(V.off>=0?'opacity:.3':'')+'">›</button></div>';
 h+='<div class="card"><div class="row" style="margin-bottom:14px"><span style="color:var(--lime)">'+ic('chart')+'</span><b>Riepilogo</b></div><div class="stats"><div><div class="mut sm">Allenamenti</div><div class="v num">'+logs.length+'</div></div><div><div class="mut sm">Tempo totale</div><div class="v num">'+fmtDur(mins)+'</div></div><div><div class="mut sm">Volume</div><div class="v lime num">'+fmtKg(vol)+' <span class="sm">kg</span></div></div></div></div>';
 h+='<div class="card"><div class="row" style="margin-bottom:6px"><b class="sp">Minuti di allenamento</b><span class="mut sm">'+mins+' min</span></div>'+barChart(vals,p.b.map(function(b){return b.l;}),V.bar)+'</div>';
 h+='<div class="card"><b>Muscoli allenati</b><div class="row" style="margin-top:10px;gap:18px">'+donut(gv)+'<div class="legend sp">'+GROUPS.map(function(g,i){return '<div><i style="background:'+GCOL[i]+'"></i><span class="sp">'+g[0]+'</span><b class="num">'+(gt?Math.round(gv[i]/gt*100):0)+'%</b></div>';}).join('')+'</div></div></div>';
 var pr={};
 S.logs.forEach(function(l){l.exs.forEach(function(e){e.sets.forEach(function(s){if(s.kg>(pr[e.name]||0))pr[e.name]=s.kg;});});});
 var prs=Object.keys(pr).sort(function(a,b){return pr[b]-pr[a];}).slice(0,5);
 if(prs.length)h+='<div class="card"><b>Record personali</b>'+prs.map(function(n){return '<div class="row" style="padding:10px 0;border-top:1px solid var(--line);margin-top:8px"><span class="sp">'+esc(n)+'</span><b class="lime num">'+fmtKg(pr[n])+' kg</b></div>';}).join('')+'</div>';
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
function body(){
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
 function m(id,shape){var on=V.cust.muscles.indexOf(id)>=0;return '<'+shape.replace(/^(\w+)/,'$1 class="m'+(on?' on':'')+'" data-a="mus" data-m="'+id+'"')+'/>';}
 return '<div class="bodies">'+front+back+'</div>';
}

/* sheet */
function sheetShell(title,left,bodyH,foot){
 return '<div class="ov" data-a="ovclose"><div class="sheet" role="dialog" aria-label="'+esc(title)+'"><div class="grab"></div><div class="sh"><button data-a="close">'+left+'</button><span>'+esc(title)+'</span><span style="min-width:60px"></span></div><div class="sb" data-keep="sheet">'+bodyH+'</div>'+(foot?'<div class="sf">'+foot+'</div>':'')+'</div></div>';
}
function mchips(sel){return '<div class="mchips">'+Object.keys(MUSC).map(function(k){return '<button type="button" class="chip'+(sel.indexOf(k)>=0?' on':'')+'" data-a="mtog" data-m="'+k+'">'+MUSC[k]+'</button>';}).join('')+'</div>';}
function vSheet(){
 var s=V.sheet;if(!s)return '';
 if(s.t==='cust'){
  var c=V.cust,list=buildCustom(c.time,c.muscles),tot=Math.round(list.reduce(function(a,e){return a+estMin(e);},0));
  var b='<h3>Durata</h3><div class="grid3">'+TIMES.map(function(t){return '<button class="opt'+(c.time===t?' on':'')+'" data-a="ctime" data-v="'+t+'">'+t+' min</button>';}).join('')+'</div>'+
   '<h3 style="margin-top:26px">Muscoli</h3><div class="grid3">'+PRESETS.map(function(p){return '<button class="opt'+(c.preset===p[0]?' on':'')+'" data-a="cpre" data-v="'+p[0]+'">'+p[1]+'</button>';}).join('')+'</div>'+body()+
   '<div style="text-align:center"><button class="opt'+(c.preset==='custom'?' on':'')+'" style="display:inline-block;padding:12px 22px;border-radius:99px" data-a="cclear">Muscoli a scelta</button></div>'+
   '<div class="card" style="margin-top:18px">'+(list.length?'<b>'+list.length+' esercizi · ~'+tot+' min</b><div class="mut sm" style="margin-top:6px">'+list.map(function(e){return esc(e.name)+' ('+e.sets+'×'+esc(e.reps)+')';}).join(' · ')+'</div>':'<span class="mut">Scegli almeno un muscolo, oppure aggiungi esercizi in scheda.</span>')+'</div>';
  return sheetShell('Personalizza allenamento','Annulla',b,'<button class="btn" data-a="cgo"'+(list.length?'':' disabled style="opacity:.4"')+'>Inizia allenamento</button>');
 }
 if(s.t==='ex'){
  var d=dayById(s.d),e=s.id?d.exercises.filter(function(x){return x.id===s.id;})[0]:null,l=e?lastOf(e.name):null;
  e=e||{name:'',sets:3,reps:'10',rest:60,muscles:[],note:''};
  var hb='<label class="f" style="margin-top:0">Nome</label><input class="t" id="xn" value="'+esc(e.name)+'" placeholder="Es. Panca piana">'+
   '<div class="two"><div><label class="f">Serie</label><input class="t" id="xs" inputmode="numeric" value="'+e.sets+'"></div><div><label class="f">Ripetizioni</label><input class="t" id="xr" value="'+esc(e.reps)+'"></div><div><label class="f">Recupero (s)</label><input class="t" id="xp" inputmode="numeric" value="'+e.rest+'"></div></div>'+
   '<label class="f">Muscoli</label><div id="xm">'+mchips(e.muscles)+'</div><label class="f">Note</label><textarea class="t" id="xo" rows="2" placeholder="Regolazioni macchina, tecnica…">'+esc(e.note)+'</textarea>';
  if(l)hb+='<div class="card" style="margin-top:16px"><b>Ultima volta</b><div class="mut sm" style="margin-top:4px">'+l.sets.map(function(x){return fmtKg(x.kg)+'×'+x.reps;}).join(' · ')+'</div></div>';
  if(s.id)hb+='<div style="height:14px"></div><button class="btn red" data-a="exdel">Elimina esercizio</button>';
  return sheetShell(s.id?'Esercizio':'Nuovo esercizio','Annulla',hb,'<button class="btn" data-a="exsave">Salva</button>');
 }
 if(s.t==='day'){
  var dd=s.id?dayById(s.id):null;dd=dd||{short:String.fromCharCode(65+S.plan.days.length),title:'',weekday:null,warm:'',cardio:''};
  var db='<div class="two" style="grid-template-columns:1fr 3fr"><div><label class="f" style="margin-top:0">Sigla</label><input class="t" id="dsn" maxlength="3" value="'+esc(dd.short)+'"></div><div><label class="f" style="margin-top:0">Titolo</label><input class="t" id="dt" value="'+esc(dd.title)+'" placeholder="Es. Petto e tricipiti"></div></div>'+
   '<label class="f">Giorno della settimana</label><select class="t" id="dw"><option value="">Nessuno (a rotazione)</option>'+DFULL.map(function(n,i){return '<option value="'+i+'"'+(dd.weekday===i?' selected':'')+'>'+n+'</option>';}).join('')+'</select>'+
   '<label class="f">Riscaldamento</label><textarea class="t" id="dwm" rows="3">'+esc(dd.warm)+'</textarea>';
  if(s.id)db+='<div style="height:14px"></div><button class="btn red" data-a="daydel">Elimina giorno</button>';
  return sheetShell(s.id?'Modifica giorno':'Nuovo giorno','Annulla',db,'<button class="btn" data-a="daysave">Salva</button>');
 }
 if(s.t==='hist'){
  var hh=S.logs.length?S.logs.slice().reverse().map(function(l){return '<div class="row">'+'<div class="sp">'+logRow(l)+'</div><button class="mut" aria-label="Elimina" data-a="logdel" data-id="'+l.id+'" style="font-size:22px;padding:6px">×</button></div>';}).join(''):'<div class="empty">Nessun allenamento ancora.<br>Il primo è il più difficile 💪</div>';
  return sheetShell('Storico','Chiudi',hh);
 }
 if(s.t==='done'){
  var lg=s.log,n=streak();
  return '<div class="ov"><div class="sheet"><div class="grab"></div><div class="sb" style="text-align:center;padding:26px 18px 8px"><div class="big-ok">'+ic('check')+'</div><h3 style="margin:0">Allenamento completato!</h3><p class="mut" style="margin:6px 0 20px">'+esc(lg.name)+'</p>'+
   '<div class="card stats" style="text-align:left"><div><div class="mut sm">Tempo</div><div class="v num">'+lg.min+'m</div></div><div><div class="mut sm">Serie</div><div class="v num">'+lg.exs.reduce(function(a,e){return a+e.sets.length;},0)+'</div></div><div><div class="mut sm">Volume</div><div class="v lime num">'+fmtKg(logVol(lg))+'</div></div></div>'+
   '<div class="card" style="margin-top:12px">'+weekRow()+'<div class="mut sm" style="margin-top:12px">Streak: <b class="lime">'+n+' '+(n===1?'settimana':'settimane')+'</b></div></div></div><div class="sf"><button class="btn" data-a="close">Fatto</button></div></div></div>';
 }
 return '';
}

/* sessione */
function vSess(){
 var s=SESS;if(!s)return '';
 var done=0,tot=0;s.exs.forEach(function(e){e.sets.forEach(function(x){tot++;if(x.done)done++;});});
 var h='<div class="sess"><div class="hd"><button class="ibtn" aria-label="Esci" data-a="sexit">'+ic('plus').replace('<svg class="i"','<svg style="transform:rotate(45deg)" class="i"')+'</button><div class="sp"><h2>'+esc(s.name)+'</h2><div class="mut sm">'+done+' / '+tot+' serie</div></div><div class="timer num" id="stime">'+fmtT((Date.now()-s.start)/1000)+'</div></div><div class="bd" data-keep="sess">';
 if(s.warm||s.cardio)h+='<details class="card" style="margin-bottom:12px"><summary>Riscaldamento <span class="mut sm" style="font-weight:400">· tocca per aprire</span></summary><p class="mut sm" style="margin-top:8px">'+esc(s.warm)+(s.cardio?'<br>'+esc(s.cardio):'')+'</p></details>';
 s.exs.forEach(function(e,ei){
  h+='<div class="card" style="margin-bottom:12px"><div class="row"><div class="thumb">'+esc(e.name.charAt(0).toUpperCase())+'</div><div class="sp"><b>'+esc(e.name)+'</b><div class="mut sm">'+esc(e.target)+' · recupero '+e.rest+'s</div></div></div>'+(e.note?'<div class="mut sm" style="margin-top:8px">'+esc(e.note)+'</div>':'')+
   '<div class="setrow h"><span>SET</span><span>KG</span><span>RIP</span><span></span></div>';
  e.sets.forEach(function(x,si){
   h+='<div class="setrow'+(x.done?' done':'')+'"><span class="n">'+(si+1)+'</span><input inputmode="decimal" aria-label="Kg" data-e="'+ei+'" data-s="'+si+'" data-f="kg" value="'+esc(x.kg)+'" placeholder="'+esc(x.ph||'0')+'"><input inputmode="numeric" aria-label="Ripetizioni" data-e="'+ei+'" data-s="'+si+'" data-f="reps" value="'+esc(x.reps)+'" placeholder="0"><button class="cb" aria-label="Serie fatta" data-a="sdone" data-e="'+ei+'" data-s="'+si+'">'+ic('check')+'</button></div>';
  });
  h+='<div class="row" style="margin-top:12px"><button class="link" data-a="sadd" data-e="'+ei+'">+ Serie</button><span class="sp"></span>'+(e.sets.length>1?'<button class="mut sm" data-a="sdel" data-e="'+ei+'">– Togli ultima</button>':'')+'</div></div>';
 });
 h+='</div><div class="ft">'+(s.rest?'<div class="rest" id="restbox"><div class="row"><div class="sp"><div class="mut sm">Recupero</div><div class="t num" id="rtime">'+fmtT((s.rest.end-Date.now())/1000)+'</div></div><button data-a="rmin">−15</button><button data-a="rplus">+15</button><button data-a="rskip">Salta</button></div><div class="b"><i id="rbar" style="width:100%"></i></div></div>':'')+'<button class="btn" data-a="sfin">Termina allenamento</button></div></div>';
 return h;
}

/* render */
var app=document.getElementById('app');
function render(){
 var keep={};[].forEach.call(document.querySelectorAll('[data-keep]'),function(e){keep[e.getAttribute('data-keep')]=e.scrollTop;});
 var wy=window.scrollY,main={home:vHome,plan:vPlan,prog:vProg,prof:vProfile}[V.tab]();
 app.innerHTML='<div class="wrap">'+main+'</div>'+nav()+vSheet()+vSess();
 document.body.classList.toggle('lock',!!(V.sheet||SESS));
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
  if(left<=0){SESS.rest=null;saveSess();try{navigator.vibrate&&navigator.vibrate([200,100,200]);}catch(e){}render();return;}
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
 if(a==='ovclose'){if(ev.target===el&&V.sheet&&V.sheet.t!=='done')closeSheet();return;}
 if(a==='tab'){V.tab=D('v');V.bar=-1;render();window.scrollTo(0,0);}
 else if(a==='close')closeSheet();
 else if(a==='dayf'){V.day=D('id');render();}
 else if(a==='day'){V.day=D('id');V.tab='plan';render();window.scrollTo(0,0);}
 else if(a==='start'){var d=dayById(D('id'));if(d){if(SESS&&!confirm('Hai già un allenamento in corso. Vuoi sostituirlo?'))return;startSession(d);}}
 else if(a==='cust'){V.sheet={t:'cust'};render();}
 else if(a==='ctime'){V.cust.time=+D('v');render();}
 else if(a==='cpre'){var p=PRESETS.filter(function(x){return x[0]===D('v');})[0];V.cust.preset=p[0];V.cust.muscles=p[2].slice();render();}
 else if(a==='cclear'){V.cust.preset='custom';V.cust.muscles=[];render();}
 else if(a==='mus'){var m=D('m'),i=V.cust.muscles.indexOf(m);if(i>=0)V.cust.muscles.splice(i,1);else V.cust.muscles.push(m);V.cust.preset='custom';render();}
 else if(a==='cgo'){var l=buildCustom(V.cust.time,V.cust.muscles);if(l.length){if(SESS&&!confirm('Hai già un allenamento in corso. Vuoi sostituirlo?'))return;startSession(null,l,'Personalizzato · '+V.cust.time+' min');}}
 else if(a==='mtog')el.classList.toggle('on');
 else if(a==='exedit'){V.sheet={t:'ex',d:D('d'),id:D('id')||null};render();}
 else if(a==='exsave'){
  var dd=dayById(V.sheet.d),name=val('xn');if(!name){document.getElementById('xn').focus();return;}
  var o={name:name,sets:Math.max(1,Math.min(12,parseInt(val('xs'),10)||3)),reps:val('xr')||'10',rest:Math.max(0,parseInt(val('xp'),10)||60),muscles:selMuscles('xm'),note:val('xo')};
  if(V.sheet.id){var x=dd.exercises.filter(function(q){return q.id===V.sheet.id;})[0];Object.keys(o).forEach(function(k){x[k]=o[k];});}
  else{o.id=uid();dd.exercises.push(o);}
  save();closeSheet();
 }
 else if(a==='exdel'){if(confirm('Eliminare questo esercizio dalla scheda?')){var d2=dayById(V.sheet.d);d2.exercises=d2.exercises.filter(function(q){return q.id!==V.sheet.id;});save();closeSheet();}}
 else if(a==='dayedit'){V.sheet={t:'day',id:D('id')||null};render();}
 else if(a==='daysave'){
  var t=val('dt');if(!t){document.getElementById('dt').focus();return;}
  var w=val('dw'),o2={short:val('dsn')||'?',title:t,weekday:w===''?null:+w,warm:val('dwm')};
  if(V.sheet.id){var dx=dayById(V.sheet.id);Object.keys(o2).forEach(function(k){dx[k]=o2[k];});}
  else{o2.id=uid();o2.cardio='';o2.exercises=[];S.plan.days.push(o2);V.day=o2.id;}
  save();closeSheet();
 }
 else if(a==='daydel'){if(confirm('Eliminare questo giorno e i suoi esercizi? Lo storico resta.')){S.plan.days=S.plan.days.filter(function(q){return q.id!==V.sheet.id;});V.day='all';save();closeSheet();}}
 else if(a==='hist'){V.sheet={t:'hist'};render();}
 else if(a==='logdel'){if(confirm('Eliminare questo allenamento dallo storico?')){S.logs=S.logs.filter(function(q){return q.id!==D('id');});save();render();}}
 else if(a==='range'){V.range=D('v');V.off=0;V.bar=-1;render();}
 else if(a==='off'){var n=V.off+(+D('v'));if(n<=0){V.off=n;V.bar=-1;render();}}
 else if(a==='bar'){var i2=+D('i');V.bar=V.bar===i2?-1:i2;render();}
 else if(a==='sdone'){var st=SESS.exs[+D('e')].sets[+D('s')];st.done=!st.done;if(st.done){var r=SESS.exs[+D('e')].rest;SESS.rest=r>0?{end:Date.now()+r*1000,total:r}:null;}saveSess();render();}
 else if(a==='sadd'){var e1=SESS.exs[+D('e')],ls=e1.sets[e1.sets.length-1];e1.sets.push({kg:ls?ls.kg:'',reps:ls?ls.reps:'10',done:false,ph:ls?ls.kg:''});saveSess();render();}
 else if(a==='sdel'){var e2=SESS.exs[+D('e')];if(e2.sets.length>1)e2.sets.pop();saveSess();render();}
 else if(a==='rplus'||a==='rmin'){if(SESS.rest){SESS.rest.end+=(a==='rplus'?15000:-15000);SESS.rest.total=Math.max(SESS.rest.total,(SESS.rest.end-Date.now())/1000);saveSess();tick();}}
 else if(a==='rskip'){SESS.rest=null;saveSess();render();}
 else if(a==='sfin'){finishSession();}
 else if(a==='sexit'){if(confirm('Uscire dall\'allenamento? Le serie non salvate andranno perse.')){SESS=null;saveSess();render();}}
 else if(a==='export'){
  var blob=new Blob([JSON.stringify({kind:'palestra-backup',version:1,data:S})],{type:'application/json'}),u=URL.createObjectURL(blob),lk=document.createElement('a');
  lk.href=u;lk.download='palestra-'+ymd(new Date())+'.json';document.body.appendChild(lk);lk.click();lk.remove();setTimeout(function(){URL.revokeObjectURL(u);},1000);
 }
 else if(a==='reset'){if(confirm('Cancellare scheda, storico e impostazioni? Non si può annullare.')&&confirm('Sicuro?')){S={name:'',goal:0,plan:starter(),logs:[],v:1};SESS=null;saveSess();save();V.day='all';V.tab='home';render();}}
});
document.addEventListener('input',function(ev){
 var el=ev.target;
 if(el.hasAttribute&&el.hasAttribute('data-f')&&SESS){SESS.exs[+el.getAttribute('data-e')].sets[+el.getAttribute('data-s')][el.getAttribute('data-f')]=el.value;saveSess();}
 else if(el.id==='pname'){S.name=el.value.trim();save();}
});
document.addEventListener('change',function(ev){
 var el=ev.target;
 if(el.id==='pgoal'){S.goal=+el.value;save();}
 else if(el.id==='pimp'){
  var f=el.files&&el.files[0];el.value='';if(!f)return;
  var r=new FileReader();r.onload=function(){
   try{var j=JSON.parse(r.result);if(j.kind!=='palestra-backup'||!j.data||!j.data.plan||!j.data.logs)throw 0;
    if(!confirm('Sostituire i dati attuali con la copia ('+j.data.logs.length+' allenamenti)?'))return;
    S=j.data;save();V.day='all';render();
   }catch(e){alert('Questo file non è una copia di Palestra.');}
  };r.readAsText(f);
 }
});
render();
})();
