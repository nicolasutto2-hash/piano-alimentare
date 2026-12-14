// Disegni "Come si fa": per ogni esercizio, posizione di inizio e di fine, con la macchina e con i manubri.
// Figure semplici disegnate dal codice (nessuna immagine esterna, funzionano anche senza internet).
(function(){
var R = Math.PI/180, L = {t:34, ua:20, fa:19, th:29, sh:29};
function pt(p,l,a){ return [p[0]+l*Math.cos(a*R), p[1]-l*Math.sin(a*R)]; }
function n(v){ return Math.round(v*10)/10; }
function ln(a,b,w,c){ return '<line class="'+(c||'b')+'" x1="'+n(a[0])+'" y1="'+n(a[1])+'" x2="'+n(b[0])+'" y2="'+n(b[1])+'" stroke-width="'+w+'" stroke-linecap="round"/>'; }
function rc(x,y,w,h,c,r){ return '<rect class="'+c+'" x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'" rx="'+(r==null?2:r)+'"/>'; }
function ci(p,r,c){ return '<circle class="'+c+'" cx="'+n(p[0])+'" cy="'+n(p[1])+'" r="'+r+'"/>'; }
function J(p){ const H=p.h, S=pt(H,L.t,p.t), E=pt(S,L.ua,p.ua), W=pt(E,L.fa,p.fa), K=pt(H,L.th,p.th), A=pt(K,L.sh,p.sh); return {H,S,E,W,K,A,p}; }

// ---- vista laterale ----
function dSide(p,eq,i,fl){
  const j = J(p); let s = '';
  s += '<line class="f" x1="8" x2="192" y1="'+fl+'" y2="'+fl+'" stroke-width="1.5"/>';
  s += eq(j,i,fl,0);
  if(p.th2!=null){ const K2=pt(p.h,L.th,p.th2), A2=pt(K2,L.sh,p.sh2); s += ln(p.h,K2,6,'b2')+ln(K2,A2,5.5,'b2')+ln(A2,pt(A2,8,p.ft2||0),4,'b2'); }
  s += ln(j.H,j.K,7)+ln(j.K,j.A,6)+ln(j.A,pt(j.A,8,p.ft||0),4)+ln(j.H,j.S,11);
  s += ci(pt(j.S,11,p.t+(p.hd||0)),7.5,'h') + ln(j.S,j.E,5.5)+ln(j.E,j.W,5);
  s += eq(j,i,fl,1);
  return s;
}
// ---- vista dall'alto (braccia in orizzontale) ----
function dTop(p,eq,i){
  const Sr=[114,64], Sl=[86,64], Er=pt(Sr,L.ua,p.ua), Wr=pt(Er,L.fa,p.fa), El=pt(Sl,L.ua,180-p.ua), Wl=pt(El,L.fa,180-p.fa);
  const j = {Sr,Sl,Er,El,Wr,Wl}; let s = eq(j,i,0);
  s += '<ellipse class="b3" cx="100" cy="84" rx="21" ry="26"/>'+ci([100,60],8,'h')+ln(Sl,Sr,9);
  s += ln(Sr,Er,5.5)+ln(Er,Wr,5)+ln(Sl,El,5.5)+ln(El,Wl,5);
  return s + eq(j,i,1);
}
// ---- vista frontale ----
function dFront(p,eq,i,fl){
  const hy=p.hy, H=[100,hy], Sy=hy-34, Sr=[113,Sy], Sl=[87,Sy];
  const Er=pt(Sr,L.ua,p.ua), Wr=pt(Er,L.fa,p.fa), El=pt(Sl,L.ua,180-p.ua), Wl=pt(El,L.fa,180-p.fa);
  const Hr=[106,hy], Hl=[94,hy], Kr=pt(Hr,L.th,p.th), Kl=pt(Hl,L.th,180-p.th), Ar=pt(Kr,L.sh,p.sh), Al=pt(Kl,L.sh,180-p.sh);
  const j={H,Sr,Sl,Er,El,Wr,Wl,Kr,Kl,Ar,Al,p}; let s='';
  s += '<line class="f" x1="8" x2="192" y1="'+fl+'" y2="'+fl+'" stroke-width="1.5"/>' + eq(j,i,fl,0);
  s += ln(Hr,Kr,7)+ln(Kr,Ar,6)+ln(Hl,Kl,7)+ln(Kl,Al,6)+ln(Ar,[Ar[0]+6,Ar[1]],4)+ln(Al,[Al[0]-6,Al[1]],4);
  s += ln([100,Sy],H,13)+ci([100,Sy-12],7.5,'h')+ln(Sl,Sr,9)+ln(Sr,Er,5.5)+ln(Er,Wr,5)+ln(Sl,El,5.5)+ln(El,Wl,5);
  return s + eq(j,i,fl,1);
}

// ---- attrezzi ----
const seat = (j,w) => rc(j.H[0]-14,j.H[1]+4,w||44,6,'f',3)+ln([j.H[0]+6,j.H[1]+10],[j.H[0]+6,j.H[1]+30],4,'f');
const bpad = (j,o) => ln([j.H[0]-(o||9),j.H[1]+4],[j.S[0]-(o||9),j.S[1]-4],7,'fp');
const hnd  = W => ci(W,4,'q');
const dbl  = W => ci(W,5.5,'q')+ci(W,2,'qi');
const stack = (x,y) => rc(x,y,12,50,'f',2)+ln([x+1,y+10],[x+11,y+10],1,'fl')+ln([x+1,y+22],[x+11,y+22],1,'fl')+ln([x+1,y+34],[x+11,y+34],1,'fl');
const bench = (x1,x2,y,fl) => rc(x1,y,x2-x1,6,'fp',3)+ln([x1+6,y+6],[x1+6,fl],3,'f')+ln([x2-6,y+6],[x2-6,fl],3,'f');

function seatedEq(mode){ return (j,i,fl,top)=>{ let s='';
  if(!top){ s+=seat(j)+bpad(j); if(mode==='m') s+=stack(58,fl-50); return s; }
  return hnd(j.W); }; }
const dbOnly = (j,i,fl,top) => top ? dbl(j.W) : '';

// ---- movimenti ----
// ogni variante: v (vista), fl (pavimento), p (due pose), eq (attrezzi)
const M = {};
function mv(k,o){ M[k]=o; }

mv('chest',{
  m:{v:'s',fl:118,p:[{h:[100,88],t:98,ua:250,fa:75,th:0,sh:-90},{h:[100,88],t:98,ua:2,fa:2,th:0,sh:-90}],eq:seatedEq('m')},
  d:{v:'s',fl:94,p:[{h:[120,70],t:180,ua:262,fa:96,th:25,sh:-85},{h:[120,70],t:180,ua:92,fa:92,th:25,sh:-85}],
     eq:(j,i,fl,top)=> top ? dbl(j.W) : bench(60,160,j.H[1]+6,fl)},
  name:'Panca piana con manubri',
  ms:["Regola il sedile: le maniglie all'altezza del petto.","Schiena appoggiata, spalle basse e indietro.","Spingi senza bloccare i gomiti e torna piano in 3 secondi."],
  ds:["Sdraiato sulla panca, piedi a terra, spalle basse e indietro.","Gomiti a 45° dal busto, non aperti.","Spingi in alto e scendi piano. Peso moderato."]});

mv('incline',{
  m:{v:'s',fl:118,p:[{h:[100,88],t:118,ua:250,fa:80,th:0,sh:-90},{h:[100,88],t:118,ua:62,fa:62,th:0,sh:-90}],eq:seatedEq('m')},
  d:{v:'s',fl:118,p:[{h:[100,88],t:118,ua:250,fa:80,th:0,sh:-90},{h:[100,88],t:118,ua:62,fa:62,th:0,sh:-90}],
     eq:(j,i,fl,top)=> top ? dbl(j.W) : seat(j,40)+bpad(j,10)},
  name:'Panca inclinata con manubri',
  ms:["Regola lo schienale se puoi, circa 30°.","Gomiti a 45° dal busto, spalle basse.","Spingi in avanti e in alto, scendi controllando."],
  ds:["Panca a circa 30°, non di più.","Manubri ai lati della parte alta del petto, gomiti a 45°.","Spingi senza bloccare i gomiti. Peso moderato."]});

mv('fly',{
  m:{v:'t',p:[{ua:12,fa:62},{ua:90,fa:150}],eq:(j,i)=> i ? hnd(j.Wr)+hnd(j.Wl) : rc(78,96,44,8,'fp',4)},
  d:{v:'t',p:[{ua:12,fa:62},{ua:90,fa:150}],eq:(j,i)=> i ? dbl(j.Wr)+dbl(j.Wl) : rc(78,96,44,8,'fp',4)},
  name:'Croci con manubri',
  ms:["Schiena appoggiata, gomiti leggermente piegati e fermi.","Porta le mani davanti a te, come un abbraccio.","Torna indietro piano e fermati quando senti tensione."],
  ds:["Sdraiato, gomiti leggermente piegati e fermi.","Scendi poco: fermati prima di superare la linea del petto.","Peso leggero. Risali stringendo il petto."]});

mv('lateral',{
  m:{v:'f',fl:118,p:[{hy:60,ua:282,fa:280,th:270,sh:270},{hy:60,ua:340,fa:346,th:270,sh:270}],
     eq:(j,i,fl,top)=> top ? '' : rc(70,10,6,fl-10,'f',2)+rc(124,10,6,fl-10,'f',2)+rc(j.Er[0]-3,j.Er[1]-3,6,14,'q',3)+rc(j.El[0]-3,j.El[1]-3,6,14,'q',3)},
  d:{v:'f',fl:118,p:[{hy:60,ua:282,fa:280,th:270,sh:270},{hy:60,ua:340,fa:346,th:270,sh:270}],
     eq:(j,i,fl,top)=> top ? dbl(j.Wr)+dbl(j.Wl) : ''},
  name:'Alzate laterali con manubri',
  ms:["Sedile regolato: spalle all'altezza dei perni.","Spalle basse e lontane dalle orecchie.","Alza solo fino a poco sotto l'altezza delle spalle, scendi piano."],
  ds:["In piedi, gomiti leggermente piegati.","Alza i gomiti di lato, spalle basse.","Fermati sotto l'altezza delle spalle. Peso leggero."]});

const cable = (j,top)=>'';
mv('pushdown',{
  m:{v:'s',fl:122,p:[{h:[100,62],t:84,ua:268,fa:30,th:270,sh:270},{h:[100,62],t:84,ua:268,fa:278,th:270,sh:270}],
     eq:(j,i,fl,top)=> top ? hnd(j.W) : rc(132,4,6,fl-4,'f',2)+ci([128,6],4,'f')+ln([128,6],j.W,1.5,'fl')},
  d:{v:'s',fl:122,p:[{h:[100,62],t:22,ua:188,fa:270,th:266,sh:274},{h:[100,62],t:22,ua:188,fa:186,th:266,sh:274}],
     eq:(j,i,fl,top)=> top ? dbl(j.W) : bench(130,170,j.S[1]+22,fl)+ln(j.S,[j.S[0]+3,j.S[1]+22],5,'b2')},
  name:'Kickback con manubrio',
  ms:["Gomiti attaccati ai fianchi, busto leggermente avanti.","Spingi la presa in basso fino a distendere le braccia.","Risali piano fino a 90°, spalle ferme."],
  ds:["Appoggia un ginocchio e una mano sulla panca. Schiena dritta, quasi orizzontale.","Con l'altra mano prendi il manubrio. Il braccio è fermo: gomito alto, attaccato al fianco, piegato a 90°.","Stendi l'avambraccio all'indietro fino a distendere il braccio. Stringi il tricipite per 1 secondo.","Torna a 90° piano. Si muove solo l'avambraccio, la spalla resta ferma. Peso leggero."]});

mv('triext',{
  m:{v:'s',fl:118,p:[{h:[100,88],t:95,ua:330,fa:60,th:0,sh:-90},{h:[100,88],t:95,ua:330,fa:297,th:0,sh:-90}],
     eq:(j,i,fl,top)=> top ? hnd(j.W) : seat(j)+bpad(j)+rc(j.E[0]-14,j.E[1]-2,26,5,'fp',2)},
  d:{v:'s',fl:122,p:[{h:[100,62],t:22,ua:188,fa:270,th:266,sh:274},{h:[100,62],t:22,ua:188,fa:186,th:266,sh:274}],
     eq:(j,i,fl,top)=> top ? dbl(j.W) : bench(130,170,j.S[1]+22,fl)+ln(j.S,[j.S[0]+3,j.S[1]+22],5,'b2')},
  name:'Kickback con manubrio',
  ms:["Regola il sedile: gomiti appoggiati al cuscino.","Spingi in basso fino a distendere le braccia.","Risali piano, senza staccare i gomiti."],
  ds:["Appoggia un ginocchio e una mano sulla panca. Schiena dritta, quasi orizzontale.","Con l'altra mano prendi il manubrio. Il braccio è fermo: gomito alto, attaccato al fianco, piegato a 90°.","Stendi l'avambraccio all'indietro fino a distendere il braccio. Stringi il tricipite per 1 secondo.","Torna a 90° piano. Si muove solo l'avambraccio, la spalla resta ferma. Peso leggero."]});

mv('legpress',{
  m:{v:'s',fl:118,p:[{h:[62,90],t:125,ua:300,fa:350,th:60,sh:-20},{h:[62,90],t:125,ua:300,fa:350,th:35,sh:28}],
     eq:(j,i,fl,top)=> top ? '' : ln([40,104],[150,44],3,'f')+ln(pt(j.A,13,(j.p.sh)+90),pt(j.A,-13,(j.p.sh)+90),5,'q')+ln([36,100],[58,104],7,'fp')},
  d:{v:'s',fl:118,p:[{h:[100,60],t:90,ua:290,fa:95,th:270,sh:270},{h:[88,86],t:72,ua:290,fa:95,th:5,sh:-100}],
     eq:(j,i,fl,top)=> top ? dbl(j.W) : ''},
  name:'Squat goblet con manubrio',
  ms:["Piedi alla larghezza delle spalle, schiena e bacino appoggiati.","Scendi fino a circa 90° senza staccare il bacino.","Spingi dai talloni, senza bloccare le ginocchia."],
  ds:["Manubrio al petto con le due mani, piedi larghi come le spalle.","Scendi con la schiena dritta, ginocchia in linea con i piedi.","Spingi dai talloni per risalire."]});

mv('legext',{
  m:{v:'s',fl:118,p:[{h:[95,86],t:95,ua:290,fa:330,th:0,sh:-90},{h:[95,86],t:95,ua:290,fa:330,th:0,sh:0}],
     eq:(j,i,fl,top)=> top ? rc(j.A[0]-3,j.A[1]-4,6,12,'q',3) : seat(j)+bpad(j)},
  d:{v:'s',fl:118,p:[{h:[100,60],t:90,ua:275,fa:275,th:270,sh:270,th2:270,sh2:270},{h:[100,89],t:90,ua:275,fa:275,th:0,sh:-90,th2:240,sh2:185}],
     eq:(j,i,fl,top)=> top ? dbl(j.W) : ''},
  name:'Affondi con manubri',
  ms:["Regola lo schienale: ginocchia in linea con il perno.","Estendi con forza e contrai la coscia un secondo.","Scendi piano, senza far battere i pesi."],
  ds:["In piedi con i manubri lungo i fianchi.","Fai un passo avanti e scendi con il busto dritto.","Spingi sul piede davanti per tornare su."]});

mv('legcurl',{
  m:{v:'s',fl:118,p:[{h:[95,86],t:95,ua:290,fa:330,th:0,sh:-14},{h:[95,86],t:95,ua:290,fa:330,th:0,sh:-120}],
     eq:(j,i,fl,top)=> top ? rc(j.A[0]-3,j.A[1]-5,6,12,'q',3) : seat(j)+bpad(j)},
  d:{v:'s',fl:118,p:[{h:[100,60],t:90,ua:275,fa:275,th:270,sh:270},{h:[90,62],t:25,ua:270,fa:265,th:262,sh:275}],
     eq:(j,i,fl,top)=> top ? dbl(j.W) : ''},
  name:'Stacco rumeno con manubri',
  ms:["Regola il cuscino appena sopra la caviglia.","Fletti portando i talloni verso i glutei.","Torna piano in 2-3 secondi, bacino fermo."],
  ds:["In piedi, ginocchia appena piegate, manubri davanti alle cosce.","Porta il bacino indietro, schiena dritta, manubri vicino alle gambe.","Scendi fino a metà stinco, poi risali spingendo il bacino in avanti."]});

mv('glute',{
  m:{v:'s',fl:118,p:[{h:[98,106],t:156,ua:345,fa:340,th:38,sh:-90},{h:[98,88],t:180,ua:345,fa:340,th:0,sh:-90}],
     eq:(j,i,fl,top)=> top ? rc(j.H[0]-9,j.H[1]-12,18,7,'q',3) : bench(34,76,94,fl)},
  d:{v:'s',fl:118,p:[{h:[98,106],t:156,ua:345,fa:340,th:38,sh:-90},{h:[98,88],t:180,ua:345,fa:340,th:0,sh:-90}],
     eq:(j,i,fl,top)=> top ? dbl([j.H[0],j.H[1]-10]) : bench(34,76,94,fl)},
  name:'Hip thrust con manubrio',
  ms:["Spingi con i talloni, mento verso il petto.","Sali fino a vedere busto e cosce in linea.","Stringi i glutei un secondo, scendi piano."],
  ds:["Schiena alta appoggiata alla panca, manubrio sul bacino.","Spingi con i talloni e solleva il bacino.","Stringi i glutei in alto, scendi piano."]});

mv('abduct',{
  m:{v:'f',fl:118,p:[{hy:76,ua:268,fa:272,th:287,sh:270},{hy:76,ua:268,fa:272,th:326,sh:270}],
     eq:(j,i,fl,top)=> top ? rc(j.Kr[0]-1,j.Kr[1]-10,6,20,'q',3)+rc(j.Kl[0]-5,j.Kl[1]-10,6,20,'q',3) : rc(84,j.H[1]+4,32,6,'f',3)},
  d:{v:'f',fl:118,p:[{hy:60,ua:272,fa:275,th:296,sh:263},{hy:74,ua:272,fa:275,th:336,sh:270}],
     eq:(j,i,fl,top)=> top ? dbl([100,(j.Wr[1]+j.Wl[1])/2+3]) : ''},
  name:'Squat sumo con manubrio',
  ms:["Schiena appoggiata, ginocchia sui cuscini.","Apri le gambe in modo fluido e fermati un attimo.","Richiudi piano, senza far battere i pesi."],
  ds:["Gambe più larghe delle spalle, punte in fuori, manubrio tra le mani.","Scendi con la schiena dritta, ginocchia nella direzione dei piedi.","Spingi sui piedi per tornare su."]});

mv('adduct',{
  m:{v:'f',fl:118,p:[{hy:76,ua:268,fa:272,th:326,sh:270},{hy:76,ua:268,fa:272,th:287,sh:270}],
     eq:(j,i,fl,top)=> top ? rc(j.Kr[0]-1,j.Kr[1]-10,6,20,'q',3)+rc(j.Kl[0]-5,j.Kl[1]-10,6,20,'q',3) : rc(84,j.H[1]+4,32,6,'f',3)},
  d:{v:'f',fl:118,p:[{hy:60,ua:272,fa:275,th:296,sh:263},{hy:74,ua:272,fa:275,th:336,sh:270}],
     eq:(j,i,fl,top)=> top ? dbl([100,(j.Wr[1]+j.Wl[1])/2+3]) : ''},
  name:'Squat sumo con manubrio',
  ms:["Schiena appoggiata, cuscini all'interno delle ginocchia.","Chiudi le gambe in modo fluido e fermati un attimo.","Riapri piano, senza far battere i pesi."],
  ds:["Gambe più larghe delle spalle, punte in fuori, manubrio tra le mani.","Scendi con la schiena dritta, ginocchia nella direzione dei piedi.","Spingi sui piedi per tornare su."]});

mv('calf',{
  m:{v:'s',fl:116,p:[{h:[95,80],t:95,ua:290,fa:330,th:0,sh:-90,ft:15},{h:[95,74],t:95,ua:290,fa:330,th:0,sh:-90,ft:-48}],
     eq:(j,i,fl,top)=> top ? rc(j.K[0]-9,j.K[1]-10,18,7,'q',3) : seat(j)+bpad(j)},
  d:{v:'s',fl:124,p:[{h:[100,60],t:90,ua:275,fa:272,th:270,sh:270,ft:12},{h:[100,52],t:90,ua:275,fa:272,th:270,sh:270,ft:-55}],
     eq:(j,i,fl,top)=> top ? dbl(j.W) : rc(98,117,26,7,'fp',2)},
  name:'Calf in piedi con manubri',
  ms:["Spingi sulle punte, fino a sollevare i talloni.","Pausa di un secondo in alto.","Scendi piano fino a sentire lo stiramento."],
  ds:["In piedi sulla punta di un gradino, manubri lungo i fianchi.","Sali sulle punte e fermati un secondo.","Scendi piano sotto il gradino."]});

const dbrowM = {v:'s',fl:122,p:[{h:[100,62],t:20,ua:270,fa:270,th:266,sh:274},{h:[100,62],t:20,ua:200,fa:270,th:266,sh:274}],
  eq:(j,i,fl,top)=> top ? dbl(j.W) : bench(122,158,j.S[1]+30,fl)+ln(j.S,[138,j.S[1]+30],5,'b2')};
mv('lat',{
  m:{v:'s',fl:118,p:[{h:[110,92],t:100,ua:80,fa:85,th:0,sh:-90},{h:[110,92],t:100,ua:285,fa:62,th:0,sh:-90}],
     eq:(j,i,fl,top)=> top ? ln([j.W[0]-12,j.W[1]],[j.W[0]+12,j.W[1]],3,'q') : seat(j)+rc(j.K[0]-14,j.K[1]-9,20,5,'fp',2)+ci([108,6],4,'f')+ln([108,6],j.W,1.5,'fl')},
  d:dbrowM, name:'Rematore a un braccio con manubrio',
  ms:["Sedile regolato: cosce bloccate sotto i cuscini.","Presa neutra o stretta, petto in fuori.","Porta la barra al petto con i gomiti verso i fianchi. Mai dietro la testa."],
  ds:["Una mano e un ginocchio sulla panca, schiena dritta.","Tira il gomito verso il fianco, spalla bassa.","Scendi piano fino a braccio disteso."]});
mv('lowrow',{
  m:{v:'s',fl:118,p:[{h:[100,92],t:75,ua:355,fa:355,th:15,sh:0},{h:[100,92],t:100,ua:190,fa:5,th:15,sh:0}],
     eq:(j,i,fl,top)=> top ? hnd(j.W) : rc(80,j.H[1]+4,40,6,'f',3)+ln([j.A[0]+4,j.A[1]-14],[j.A[0]+4,j.A[1]+14],4,'f')+ln([170,j.W[1]],j.W,1.5,'fl')+stack(164,50)},
  d:dbrowM, name:'Rematore a un braccio con manubrio',
  ms:["Schiena dritta, petto in fuori.","Tira i gomiti indietro vicino al corpo.","Stringi le scapole un secondo, torna piano."],
  ds:["Una mano e un ginocchio sulla panca, schiena dritta.","Tira il gomito verso il fianco.","Scendi piano fino a braccio disteso."]});
mv('csrow',{
  m:{v:'s',fl:118,p:[{h:[110,90],t:82,ua:5,fa:5,th:0,sh:-90},{h:[110,90],t:82,ua:190,fa:8,th:0,sh:-90}],
     eq:(j,i,fl,top)=> top ? hnd(j.W) : seat(j)+rc(j.S[0]+7,j.S[1]-6,7,30,'fp',3)},
  d:dbrowM, name:'Rematore a un braccio con manubrio',
  ms:["Petto appoggiato al cuscino: lavora la schiena, non i lombari.","Tira i gomiti verso i fianchi.","Stringi le scapole, torna piano."],
  ds:["Una mano e un ginocchio sulla panca, schiena dritta.","Tira il gomito verso il fianco.","Scendi piano fino a braccio disteso."]});

mv('reardelt',{
  m:{v:'t',p:[{ua:90,fa:150},{ua:12,fa:62}],eq:(j,i)=> i ? hnd(j.Wr)+hnd(j.Wl) : rc(80,108,40,8,'fp',4)},
  d:{v:'t',p:[{ua:90,fa:150},{ua:12,fa:62}],eq:(j,i)=> i ? dbl(j.Wr)+dbl(j.Wl) : rc(80,108,40,8,'fp',4)},
  name:'Alzate posteriori con manubri',
  ms:["Petto appoggiato al cuscino, braccia all'altezza delle spalle.","Apri portando indietro i gomiti, non le mani.","Peso leggero, niente slanci."],
  ds:["Busto inclinato in avanti, schiena dritta, ginocchia piegate.","Apri le braccia di lato portando indietro i gomiti.","Peso leggero, scendi piano."]});

mv('curl',{
  m:{v:'s',fl:118,p:[{h:[100,88],t:95,ua:320,fa:312,th:0,sh:-90},{h:[100,88],t:95,ua:320,fa:122,th:0,sh:-90}],
     eq:(j,i,fl,top)=> top ? hnd(j.W) : seat(j)+bpad(j)+ln([j.S[0]+5,j.S[1]+6],[j.E[0]+3,j.E[1]+6],7,'fp')},
  d:{v:'s',fl:122,p:[{h:[100,62],t:90,ua:290,fa:292,th:270,sh:270},{h:[100,62],t:90,ua:290,fa:62,th:270,sh:270}],
     eq:(j,i,fl,top)=> top ? dbl(j.W) : ''},
  name:'Curl con manubri',
  ms:["Regola il sedile: ascelle sul cuscino.","Sali senza staccare i gomiti e contrai.","Scendi in 3 secondi fino quasi a braccio disteso."],
  ds:["In piedi, gomiti fermi accanto ai fianchi.","Sali senza dondolare con il busto.","Scendi piano fino a braccio disteso."]});

mv('twist',{txt:1,name:'Russian twist con palla medica',ms:["Seduto, schiena dritta, ginocchia piegate, palla medica al petto.","Ruota il busto da un lato, poi dall'altro, tenendo la palla vicina.","Muoviti piano e respira."]});
mv('bike',{txt:1,name:'Bicicletta (crunch alternato)',ms:["Sdraiato, schiena bassa a terra, gambe sollevate.","Porta un gomito verso il ginocchio opposto e stendi l'altra gamba.","Cambia lato lentamente, 10 per lato."]});
mv('legraise',{txt:1,name:'Crunch inverso a corpo libero',ms:["Sdraiato, mani lungo i fianchi, ginocchia piegate a 90 gradi.","Porta le ginocchia verso il petto alzando il bacino di poco.","Scendi piano, schiena bassa sempre a terra."]});
mv('plank',{txt:1,name:'Plank sui gomiti',ms:["Avambracci a terra, gomiti sotto le spalle.","Corpo dritto dalla testa ai talloni, addome e glutei stretti.","Respira normale e tieni la posizione per i secondi indicati."]});

mv('crunch',{
  m:{v:'s',fl:118,p:[{h:[100,88],t:97,ua:300,fa:85,th:0,sh:-90,hd:0},{h:[100,88],t:62,ua:300,fa:85,th:0,sh:-90,hd:-10}],
     eq:(j,i,fl,top)=> top ? rc(j.S[0]+3,j.S[1]+1,8,20,'q',3) : seat(j)+stack(58,fl-50)},
  d:{v:'s',fl:98,p:[{h:[120,92],t:180,ua:330,fa:175,th:55,sh:-85},{h:[120,92],t:158,ua:330,fa:175,th:55,sh:-85,hd:-8}],
     eq:(j,i,fl,top)=> ''},
  name:'Crunch a terra',
  ms:["Regola il sedile: cuscino sul petto.","Fletti il busto portando le costole verso il bacino.","Espira mentre contrai, torna piano."],
  ds:["Sdraiato, ginocchia piegate, piedi a terra.","Solleva le spalle contraendo l'addome, collo rilassato.","Espira salendo, scendi piano."]});

// ---- scelta del movimento in base al nome ----
function moveOf(name){
  const t = String(name||'').toLowerCase();
  if(/rear delt|posterior|upper back|croci inverse|reverse fly/.test(t)) return 'reardelt';
  if(/incline|inclinat/.test(t)) return 'incline';
  if(/chest press|panca|distension/.test(t)) return 'chest';
  if(/pec|fly|croci/.test(t)) return 'fly';
  if(/lateral|alzate lat/.test(t)) return 'lateral';
  if(/pushdown|push down/.test(t)) return 'pushdown';
  if(/tricip|triceps/.test(t)) return 'triext';
  if(/calf|polpacc/.test(t)) return 'calf';
  if(/hack/.test(t)) return 'legpress';
  if(/leg press|pressa/.test(t)) return 'legpress';
  if(/leg ext/.test(t)) return 'legext';
  if(/leg curl|femoral|rumeno|stacco/.test(t)) return 'legcurl';
  if(/glute|gluteo|hip thrust/.test(t)) return 'glute';
  if(/adduct/.test(t)) return 'adduct';
  if(/abduct/.test(t)) return 'abduct';
  if(/lat machine|pulldown|lat pull/.test(t)) return 'lat';
  if(/low row|triangolo/.test(t)) return 'lowrow';
  if(/appoggiat|chest.?support/.test(t)) return 'csrow';
  if(/curl|bicip/.test(t)) return 'curl';
  if(/bicicletta|bicycle/.test(t)) return 'bike';
  if(/russian|twist|palla medica/.test(t)) return 'twist';
  if(/crunch inverso|leg raise|sollevamento gambe/.test(t)) return 'legraise';
  if(/plank/.test(t)) return 'plank';
  if(/abdominal|crunch|addom/.test(t)) return 'crunch';
  return null;
}
function fig(v,i){
  const f = v.v==='t' ? dTop(v.p[i],v.eq,i) : v.v==='f' ? dFront(v.p[i],v.eq,i,v.fl) : dSide(v.p[i],v.eq,i,v.fl);
  return '<svg class="mvfig" viewBox="28 0 150 130" role="img" aria-label="'+(i?'Fine':'Inizio')+' del movimento">'+f+'</svg>';
}
const VIEWN = {t:' (vista dall\'alto)', f:' (vista da davanti)', s:''};
window.moveKey = moveOf;
window.moveBlock = function(name, which){
  const k = moveOf(name); if(!k) return '';
  const m = M[k];
  if(m.txt) return '<div class="mvbox"><b>Come si fa</b><ol class="small mvsteps" style="margin-top:8px">'+m.ms.map(x=>'<li>'+x+'</li>').join('')+'</ol></div>';
  const w = which==='d' ? 'd' : 'm', v = m[w];
  const steps = (w==='d' ? m.ds : m.ms).map(x=>'<li>'+x+'</li>').join('');
  return '<div class="mvbox"><div class="row between" style="margin-bottom:8px"><b>Come si fa</b></div>'+
    '<div class="chips" style="margin-bottom:8px"><button class="chip '+(w==='m'?'on':'')+'" data-a="mvtab" data-v="m">Macchina</button><button class="chip '+(w==='d'?'on':'')+'" data-a="mvtab" data-v="d">Manubri</button></div>'+
    (w==='d'?'<p class="small" style="margin:0 0 8px;font-weight:600">'+m.name+'</p>':'')+
    '<div class="mvgrid"><figure>'+fig(v,0)+'<figcaption>Inizio</figcaption></figure><figure>'+fig(v,1)+'<figcaption>Fine</figcaption></figure></div>'+
    '<p class="small muted" style="margin:0 0 4px">Disegno semplificato'+VIEWN[v.v]+'.</p><ol class="small mvsteps">'+steps+'</ol></div>';
};
window.moveNames = () => Object.keys(M);
window.moveAlt = name => { const k = moveOf(name); return k ? M[k].name : ''; };
})();
