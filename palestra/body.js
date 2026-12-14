// Manichino con i muscoli: davanti e dietro. Principali in verde, di supporto in verde scuro, gli altri in grigio.
// Disegnato dal codice (nessuna immagine esterna). Serve js/moves.js per capire che movimento è.
(function(){
const NAMES = {chest:'Petto', shoulders:'Spalle', biceps:'Bicipiti', triceps:'Tricipiti', abs:'Addominali', lats:'Dorsali', back:'Schiena', lowback:'Lombari', glutes:'Glutei', quads:'Quadricipiti', hamstrings:'Femorali', calves:'Polpacci'};
// muscoli per movimento: m = principali, s = di supporto
const MUS = {
  chest:{m:['chest'],s:['shoulders','triceps']}, incline:{m:['chest'],s:['shoulders','triceps']}, fly:{m:['chest'],s:['shoulders']},
  lateral:{m:['shoulders'],s:[]}, pushdown:{m:['triceps'],s:[]}, triext:{m:['triceps'],s:[]},
  legpress:{m:['quads','glutes'],s:['hamstrings','calves']}, legext:{m:['quads'],s:[]}, legcurl:{m:['hamstrings'],s:['calves']},
  glute:{m:['glutes'],s:['hamstrings']}, abduct:{m:['glutes'],s:[]}, adduct:{m:['quads'],s:['glutes']}, calf:{m:['calves'],s:[]},
  lat:{m:['lats'],s:['biceps','back']}, lowrow:{m:['back','lats'],s:['biceps','shoulders']}, csrow:{m:['back'],s:['lats','biceps']},
  reardelt:{m:['shoulders'],s:['back']}, curl:{m:['biceps'],s:[]}, crunch:{m:['abs'],s:[]}, twist:{m:['abs'],s:[]}, bike:{m:['abs'],s:[]}, legraise:{m:['abs'],s:[]}, plank:{m:['abs'],s:['shoulders','back']}
};
const BACKV = ['lats','back','lowback','triceps','hamstrings','glutes','calves'];

// forme del lato destro (il sinistro è lo specchio). id = muscolo, v = vista
const FRONT = [
  ['shoulders','M120,64 C134,62 150,68 154,84 C156,96 152,106 146,110 C138,104 128,92 124,82 C120,76 118,70 120,64Z'],
  ['chest','M101,72 C110,66 120,66 128,72 C132,84 128,98 118,102 C110,104 104,102 101,100Z'],
  ['biceps','M147,114 C152,120 156,132 156,146 C155,152 149,154 146,150 C143,140 142,126 147,114Z'],
  [null,'M146,156 C152,156 160,168 164,184 C166,196 164,204 162,208 C155,200 148,184 146,172Z'],
  ['abs','M102,106 h11 a4,4 0 0 1 4,4 v7 a4,4 0 0 1 -4,4 h-11Z M102,122 h11 a4,4 0 0 1 4,4 v7 a4,4 0 0 1 -4,4 h-11Z M102,138 h11 a4,4 0 0 1 4,4 v7 a4,4 0 0 1 -4,4 h-11Z M102,154 h10 a4,4 0 0 1 4,4 v6 a4,4 0 0 1 -4,4 h-10Z'],
  ['abs','M119,108 C126,114 130,134 126,158 C122,160 119,158 118,154 C120,138 120,122 119,108Z'],
  ['quads','M104,194 C116,190 130,198 132,218 C134,240 130,256 122,266 C112,264 106,252 104,236 C102,220 102,206 104,194Z'],
  ['calves','M112,290 C122,292 126,310 124,332 C122,344 118,352 114,354 C108,338 106,312 112,290Z']
];
const BACK = [
  ['back','M100,54 C112,58 126,62 132,70 L124,86 C116,92 108,96 100,112Z'],
  ['shoulders','M126,66 C138,66 152,72 154,86 C156,98 152,106 146,110 C140,102 134,92 130,82 C128,76 126,70 126,66Z'],
  ['lats','M127,92 C138,98 140,120 132,144 L118,150 C114,136 114,116 116,102 C122,100 125,96 127,92Z'],
  ['back','M101,102 L113,102 C112,118 112,130 108,138 L101,142Z'],
  ['lowback','M101,144 L110,142 C114,152 114,164 112,172 L101,176Z'],
  ['triceps','M147,114 C153,122 157,136 156,148 C154,153 148,154 145,150 C142,138 142,124 147,114Z'],
  [null,'M146,156 C152,156 160,168 164,184 C166,196 164,204 162,208 C155,200 148,184 146,172Z'],
  ['glutes','M101,178 C112,174 130,178 132,194 C132,206 120,214 101,208Z'],
  ['hamstrings','M104,216 C116,214 130,222 130,242 C130,258 124,270 116,272 C108,264 104,246 104,216Z'],
  ['calves','M110,284 C122,282 130,296 128,320 C126,336 120,346 114,350 C106,336 104,304 110,284Z']
];
// sagoma scura (lato destro): tronco, braccio, gamba
const SIL = 'M100,56 C122,58 148,64 154,84 L158,110 L156,150 L168,206 C172,222 168,234 160,230 L152,206 L148,150 L146,118 L134,134 L130,170 L134,196 C136,230 132,256 126,268 L128,300 L126,350 L132,372 L118,376 L108,370 L108,300 L104,262 L100,190Z';

function cls(id,main,sec){ return main.indexOf(id)>=0 ? 'p' : sec.indexOf(id)>=0 ? 's' : 'n'; }
function half(list,main,sec){
  return list.map(([id,d])=>'<path class="'+(id?cls(id,main,sec):'n')+'" d="'+d+'"/>').join('');
}
function fig(view,main,sec){
  const list = view==='b' ? BACK : FRONT, h = half(list,main,sec);
  return '<g class="mb-sil"><path d="'+SIL+'"/><path d="'+SIL+'" transform="translate(200,0) scale(-1,1)"/><ellipse cx="100" cy="28" rx="15" ry="19"/><rect x="92" y="44" width="16" height="16" rx="5"/></g>'+
    '<g>'+h+'</g><g transform="translate(200,0) scale(-1,1)">'+h+'</g>';
}
function lists(name){
  const k = window.moveKey && window.moveKey(name), m = k && MUS[k]; return m ? {k, main:m.m, sec:m.s} : null;
}
window.muscleBlock = function(name){
  const o = lists(name); if(!o) return '';
  const nm = a => a.map(x=>NAMES[x]).join(', ');
  return '<div class="mvbox"><b>Muscoli che lavorano</b>'+
    '<div class="mbfigs"><figure><svg class="mbfig" viewBox="28 4 144 376" role="img" aria-label="Muscoli, vista davanti">'+fig('f',o.main,o.sec)+'</svg><figcaption>Davanti</figcaption></figure>'+
    '<figure><svg class="mbfig" viewBox="28 4 144 376" role="img" aria-label="Muscoli, vista dietro">'+fig('b',o.main,o.sec)+'</svg><figcaption>Dietro</figcaption></figure></div>'+
    '<p class="small" style="margin:6px 0 0"><span class="mbdot p"></span><b>Principali:</b> '+nm(o.main)+'</p>'+
    (o.sec.length?'<p class="small" style="margin:4px 0 0"><span class="mbdot s"></span><b>Di supporto:</b> '+nm(o.sec)+'</p>':'')+'</div>';
};
// cerchietto piccolo accanto al nome, come nelle app di allenamento
const CROP = {chest:['f',100,98,100],abs:['f',100,128,92],shoulders:['f',136,86,76],biceps:['f',150,134,68],triceps:['b',150,134,68],lats:['b',100,110,112],back:['b',100,98,100],lowback:['b',100,150,96],glutes:['b',100,190,100],quads:['f',100,232,104],hamstrings:['b',100,238,104],calves:['b',100,318,104]};
window.muscleBadge = function(name){
  const o = lists(name); if(!o) return '';
  const p = o.main[0], c = (o.k==='reardelt') ? ['b',136,86,76] : CROP[p] || ['f',100,100,100], s = c[3];
  return '<span class="mbadge" aria-hidden="true"><svg viewBox="'+(c[1]-s/2)+' '+(c[2]-s/2)+' '+s+' '+s+'">'+fig(c[0],o.main,o.sec)+'</svg></span>';
};

window.muscleList = function(name){ const o = lists(name); return o ? o.main.concat(o.sec) : []; };
// mappa del recupero: ogni muscolo colorato in base alla percentuale (rec = {muscolo: 0-100})
window.muscleMap = function(rec, col){
  function one(view){
    const list = view==='b' ? BACK : FRONT;
    const h = list.map(([id,d])=>'<path '+(id&&rec[id]!=null?'style="fill:'+col(rec[id])+'"':'class="n"')+' d="'+d+'"/>').join('');
    return '<g class="mb-sil"><path d="'+SIL+'"/><path d="'+SIL+'" transform="translate(200,0) scale(-1,1)"/><ellipse cx="100" cy="28" rx="15" ry="19"/><rect x="92" y="44" width="16" height="16" rx="5"/></g><g>'+h+'</g><g transform="translate(200,0) scale(-1,1)">'+h+'</g>';
  }
  return '<div class="mbfigs"><figure><svg class="mbfig" viewBox="28 4 144 376">'+one('f')+'</svg><figcaption>Davanti</figcaption></figure><figure><svg class="mbfig" viewBox="28 4 144 376">'+one('b')+'</svg><figcaption>Dietro</figcaption></figure></div>';
};
})();
