/* JUEGO: LAS HORAS EN INGLÉS */
(()=>{
const {shuffle}=Dylan;

/* ---------- Relojes SVG ---------- */
// Reloj de los retos (con números 1-12 y marcas de minutos)
function createClockSvg(h,m){
 const degM=m*6,degH=(h%12)*30+m*0.5;
 let ticks='',nums='';
 for(let i=0;i<60;i++){
  const a=i*6*Math.PI/180,big=i%5===0,r1=big?84:88;
  ticks+=`<line x1="${100+r1*Math.sin(a)}" y1="${100-r1*Math.cos(a)}" x2="${100+93*Math.sin(a)}" y2="${100-93*Math.cos(a)}" stroke="${big?'#20332e':'#9aa9a0'}" stroke-width="${big?2.5:1}"/>`;
 }
 for(let i=1;i<=12;i++){
  const a=i*30*Math.PI/180;
  nums+=`<text x="${100+68*Math.sin(a)}" y="${100-68*Math.cos(a)+8}" font-size="24" font-weight="900" fill="#20332e" text-anchor="middle">${i}</text>`;
 }
 return `<svg class="clock" viewBox="0 0 200 200"><circle cx="100" cy="100" r="97" fill="#fff"/>${ticks}${nums}
  <g transform="rotate(${degH} 100 100)"><line x1="100" y1="100" x2="100" y2="55" stroke="#20332e" stroke-width="8" stroke-linecap="round"/></g>
  <g transform="rotate(${degM} 100 100)"><line x1="100" y1="100" x2="100" y2="30" stroke="#c84d4d" stroke-width="5" stroke-linecap="round"/></g>
  <circle cx="100" cy="100" r="7" fill="#246b50"/></svg>`;
}
// Reloj de la guía (las 4:00, con las mitades To / Past)
function guideClockSvg(){
 let t='',n='';
 for(let i=0;i<60;i++){const a=i*6*Math.PI/180,big=i%5===0,r1=big?80:85;
  t+=`<line x1="${100+r1*Math.sin(a)}" y1="${100-r1*Math.cos(a)}" x2="${100+89*Math.sin(a)}" y2="${100-89*Math.cos(a)}" stroke="#20332e" stroke-width="${big?3:1}"/>`;}
 for(let i=1;i<=12;i++){const a=i*30*Math.PI/180,q=i%3===0;
  n+=`<text x="${100+66*Math.sin(a)}" y="${100-66*Math.cos(a)+(q?9:7)}" font-size="${q?26:19}" font-weight="900" fill="#20332e" text-anchor="middle">${i}</text>`;}
 return `<svg class="gclock" viewBox="0 0 200 200"><circle cx="100" cy="100" r="99" fill="#35b24a"/><circle cx="100" cy="100" r="91" fill="#d9ddd3"/>
  <path d="M100 11 A89 89 0 0 0 100 189 Z" fill="#fff9d6"/><path d="M100 11 A89 89 0 0 1 100 189 Z" fill="#ffe3a0"/>${t}${n}
  <text x="64" y="106" font-size="20" font-weight="900" fill="#35b24a" text-anchor="middle">To</text>
  <text x="138" y="106" font-size="20" font-weight="900" fill="#35b24a" text-anchor="middle">Past</text>
  <g transform="rotate(120 100 100)"><line x1="100" y1="100" x2="100" y2="55" stroke="#20332e" stroke-width="7" stroke-linecap="round"/></g>
  <line x1="100" y1="100" x2="100" y2="24" stroke="#35b24a" stroke-width="5" stroke-linecap="round"/>
  <circle cx="100" cy="100" r="7" fill="#35b24a"/></svg>`;
}

/* ---------- Pantalla de aprendizaje con la guía ---------- */
const card=(en,es)=>`<div class="tc"><b>${en}</b><span class="es">(${es})</span></div>`;
const L=[["It's five <em>to</em> five","Son las cinco menos cinco"],["It's ten <em>to</em> five","Son las cinco menos diez"],["It's a quarter <em>to</em> five","Son las cinco menos cuarto"],["It's twenty <em>to</em> five","Son las cinco menos veinte"],["It's twenty-five <em>to</em> five","Son las cinco menos veinticinco"]];
const R=[["It's five <em>past</em> four","Son las cuatro y cinco"],["It's ten <em>past</em> four","Son las cuatro y diez"],["It's a quarter <em>past</em> four","Son las cuatro y cuarto"],["It's twenty <em>past</em> four","Son las cuatro y veinte"],["It's twenty-five <em>past</em> four","Son las cuatro y veinticinco"]];

Dylan.addScreen('learn-hours',`
 <div class="panel">
  <button class="btn secondary" data-back>← Temas de Inglés</button>
  <h2 style="margin-top:14px">⏰ ¿Qué hora es? (What time is it?)</h2>
  <p class="muted">Observa la guía antes de empezar. Aquí son <b>las 4 en punto</b>: la aguja negra corta marca la hora y la aguja verde larga marca los minutos.</p>
  <div class="tg">
   <div class="tg-col">${L.map(x=>card(x[0],x[1])).join('')}</div>
   <div class="tg-mid">${card("It is four o'clock","Son las cuatro en punto")}${guideClockSvg()}${card("It's half <em>past</em> four","Son las cuatro y media")}</div>
   <div class="tg-col">${R.map(x=>card(x[0],x[1])).join('')}</div>
  </div>
  <p class="muted"><b>o'clock</b> = en punto · <b>past</b> = y (lado derecho del reloj, decimos la hora actual) · <b>to</b> = menos (lado izquierdo, decimos la hora siguiente)</p>
 </div>
 ${Dylan.routePanel('Hay cinco retos de las horas. ¡Supera todos para ganar el trofeo!','🏍️ ¡EMPEZAR LA AVENTURA DE LAS HORAS!')}`);

/* ---------- Datos ---------- */
const hourPhrases=[
 {h:12,m:0,text:"twelve o'clock",type:"o'clock"},{h:3,m:0,text:"three o'clock",type:"o'clock"},
 {h:6,m:0,text:"six o'clock",type:"o'clock"},{h:9,m:0,text:"nine o'clock",type:"o'clock"},
 {h:4,m:15,text:"quarter past four",type:"past"},{h:2,m:15,text:"quarter past two",type:"past"},
 {h:10,m:30,text:"half past ten",type:"past"},{h:5,m:30,text:"half past five",type:"past"},
 {h:9,m:45,text:"quarter to ten",type:"to"},{h:1,m:45,text:"quarter to two",type:"to"},
 {h:4,m:5,text:"five past four",type:"past"},{h:5,m:55,text:"five to six",type:"to"}];

/* ---------- Retos ---------- */
function reto1(){
 Dylan.drawRows(shuffle(hourPhrases).slice(0,5).map(p=>({label:createClockSvg(p.h,p.m),correct:p.type,opts:shuffle(["o'clock",'past','to'])})),
  "🕒 ¿To, Past u O'clock?",3,reto1,true);
}
function reto2(){
 const base=[{h:4,m:0,t:"o'clock"},{h:3,m:15,t:'quarter past'},{h:10,m:30,t:'half past'},{h:9,m:45,t:'quarter to'}];
 Dylan.drawRows(shuffle(base).map(p=>({label:createClockSvg(p.h,p.m),correct:p.t,opts:shuffle(base.map(x=>x.t))})),
  '⏱️ Relojes y expresiones clave',2,reto2,true);
}
function reto3(){
 Dylan.cables(shuffle(hourPhrases).slice(0,5).map(p=>({key:p.text,left:createClockSvg(p.h,p.m),right:p.text})),true,reto3);
}
function reto4(){
 Dylan.spelling(shuffle(hourPhrases).slice(0,4).map(p=>({label:createClockSvg(p.h,p.m),text:p.text})),reto4);
}

/* ---------- Reto 5: el comecocos de las horas ---------- */
const HW=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
const HES=['','la una','las dos','las tres','las cuatro','las cinco','las seis','las siete','las ocho','las nueve','las diez','las once','las doce'];
const rnd=n=>Math.floor(Math.random()*n);
// reloj grande para el laberinto (números más grandes y sin marcas de minutos, para leerlo bien aunque sea pequeño)
function pmClockSvg(h,m){
 let nums='';
 for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;nums+=`<text x="${100+70*Math.sin(a)}" y="${100-70*Math.cos(a)+11}" font-size="34" font-weight="900" fill="#20332e" text-anchor="middle">${i}</text>`;}
 return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="100" r="95" fill="#fff" stroke="#246b50" stroke-width="9"/>${nums}
  <g transform="rotate(${(h%12)*30+m*0.5} 100 100)"><line x1="100" y1="100" x2="100" y2="56" stroke="#20332e" stroke-width="12" stroke-linecap="round"/></g>
  <g transform="rotate(${m*6} 100 100)"><line x1="100" y1="100" x2="100" y2="30" stroke="#c84d4d" stroke-width="7" stroke-linecap="round"/></g>
  <circle cx="100" cy="100" r="9" fill="#246b50"/></svg>`;
}
// Las cuatro horas de cada partida: en punto, y cuarto, y media y menos cuarto (con horas distintas)
function makeClocks(){
 const hrs=shuffle([1,2,3,4,5,6,7,8,9,10,11,12]).slice(0,4);
 const es=(hh,tail)=>(hh===1?'Es ':'Son ')+HES[hh]+tail+'.';
 const defs=[
  ["o'clock",0,h=>`It's ${HW[h]} o'clock`,h=>es(h,' en punto')],
  ['quarter past',15,h=>`It's a quarter past ${HW[h]}`,h=>es(h,' y cuarto')],
  ['half past',30,h=>`It's half past ${HW[h]}`,h=>es(h,' y media')],
  ['quarter to',45,h=>`It's a quarter to ${HW[h%12+1]}`,h=>es(h%12+1,' menos cuarto')]
 ];
 return defs.map(([type,m,en,sp],i)=>({type,h:hrs[i],m,text:en(hrs[i]),es:sp(hrs[i])}));
}

/* Laberinto de celdas: paredes entre celdas, con algunos caminos extra para poder rodear */
const DIRS={up:[0,-1,'n','s'],right:[1,0,'e','w'],down:[0,1,'s','n'],left:[-1,0,'w','e']};
const OPPOSITE={up:'down',down:'up',left:'right',right:'left'};
const ANGLE={right:0,down:90,left:180,up:270};
function genMaze(N){
 const W=Array.from({length:N},()=>Array.from({length:N},()=>({n:1,e:1,s:1,w:1})));
 const seen=Array.from({length:N},()=>Array(N).fill(false)),st=[[rnd(N),rnd(N)]];
 seen[st[0][1]][st[0][0]]=true;
 while(st.length){
  const [c,r]=st[st.length-1];
  const nb=shuffle(Object.values(DIRS)).filter(([dx,dy])=>{const x=c+dx,y=r+dy;return x>=0&&y>=0&&x<N&&y<N&&!seen[y][x];});
  if(!nb.length){st.pop();continue;}
  const [dx,dy,a,b]=nb[0];
  W[r][c][a]=0;W[r+dy][c+dx][b]=0;seen[r+dy][c+dx]=true;st.push([c+dx,r+dy]);
 }
 for(let k=0,t=0;k<6&&t<300;t++){          // paredes extra abiertas
  const c=rnd(N),r=rnd(N),[dx,dy,a,b]=Object.values(DIRS)[rnd(4)],x=c+dx,y=r+dy;
  if(x<0||y<0||x>=N||y>=N||!W[r][c][a])continue;
  W[r][c][a]=0;W[y][x][b]=0;k++;
 }
 return W;
}
const nbrs=(W,N,k)=>{const r=Math.floor(k/N),c=k%N;return Object.values(DIRS).filter(d=>!W[r][c][d[2]]).map(d=>(r+d[1])*N+c+d[0]);};
function bfs(W,N,from,blocked){
 const dist=new Map([[from,0]]),q=[from];
 while(q.length){const k=q.shift();nbrs(W,N,k).forEach(n=>{if(!dist.has(n)&&!blocked.has(n)){dist.set(n,dist.get(k)+1);q.push(n);}});}
 return dist;
}
// Laberinto + salida + 4 casillas para los relojes. Garantía de juego justo: nunca hay que pasar por un reloj
// equivocado para llegar al buscado (los demás relojes no cortan el camino).
function buildMaze(N){
 let last=null;
 for(let t=0;t<500;t++){
  const W=genMaze(N),start=[0,N-1][rnd(2)]*N+[0,N-1][rnd(2)];   // salida en una esquina
  const dist=bfs(W,N,start,new Set()),cand=[...dist].filter(([k,d])=>d>=3).map(x=>x[0]);
  last={W,start,spots:shuffle(cand).slice(0,4)};
  if(cand.length<4)continue;
  const blocked=new Set(last.spots),libre=bfs(W,N,start,blocked);
  if(libre.size===N*N-4&&last.spots.every(k=>nbrs(W,N,k).some(n=>libre.has(n))))return last;
 }
 return last;
}

let pmStop=null,pmInst=0;
function reto5(){
 if(pmStop)pmStop();
 const id=++pmInst,N=5,ex=Dylan.$('exercise');
 const clocks=makeClocks(),{W,start,spots}=buildMaze(N);
 const items=clocks.map((c,k)=>({...c,k,row:Math.floor(spots[k]/N),col:spots[k]%N,eaten:false}));
 const sr=Math.floor(start/N),sc=start%N;
 const taken=new Set(spots.concat(start));
 const dots=[];for(let k=0;k<N*N;k++)if(!taken.has(k))dots.push({row:Math.floor(k/N),col:k%N,gone:false});
 const pos=(r,c)=>`left:${(c+.5)/N*100}%;top:${(r+.5)/N*100}%`;
 const cellsHtml=W.map((row,r)=>row.map((w,c)=>`<div class="pm-cell${w.n?' wn':''}${w.w?' ww':''}${r===N-1&&w.s?' ws':''}${c===N-1&&w.e?' we':''}${r===sr&&c===sc?' st':''}"></div>`).join('')).join('');
 ex.innerHTML=`<div class="exercise-title">🕹️ ¡El comecocos de las horas!</div>
  <p class="instruction">Mueve al comecocos con las flechas del teclado, deslizando el dedo por el laberinto o con los botones. Cómete el reloj que marque la hora pedida. ¡Si te comes otro, pierdes una vida!</p>
  <div class="pm-top"><div class="pm-lives" id="pmLives"></div>
   <div class="pm-target"><div class="pm-lbl">BUSCA EL RELOJ QUE MARCA:</div><div class="pm-text" id="pmText"></div><div class="pm-es hidden" id="pmEs"></div></div>
   <div class="pm-prog" id="pmProg"></div></div>
  <div class="pm-maze" id="pmMaze" style="--n:${N}">${cellsHtml}
   ${dots.map((d,i)=>`<div class="pm-dot" data-i="${i}" style="${pos(d.row,d.col)}"></div>`).join('')}
   ${items.map(it=>`<div class="pm-clock" data-k="${it.k}" style="${pos(it.row,it.col)}">${pmClockSvg(it.h,it.m)}</div>`).join('')}
   <div class="pm-pac idle" id="pmPac"><i></i><i></i></div></div>
  <div class="pm-pad"><button class="u" data-d="up" aria-label="Arriba">▲</button><button class="l" data-d="left" aria-label="Izquierda">◀</button><button class="d" data-d="down" aria-label="Abajo">▼</button><button class="r" data-d="right" aria-label="Derecha">▶</button></div>
  <label class="es-toggle" style="justify-content:center"><input type="checkbox" id="pmHelp"> 🇪🇸 Ver la hora también en castellano</label>`;

 const $=Dylan.$,maze=$('pmMaze'),pac=$('pmPac'),clockEls=[...maze.querySelectorAll('.pm-clock')],dotEls=[...maze.querySelectorAll('.pm-dot')];
 const S={r:sr,c:sc,nr:sr,nc:sc,t:0,moving:false,dirName:null,want:null,face:0,speed:3.2,frozen:false,lives:3,eaten:0,target:0,items,W,N,dots};
 maze._pm=S; // (permite revisar el estado desde las pruebas)
 const open=(r,c,name)=>!W[r][c][DIRS[name][2]];
 const pickTarget=()=>{const left=items.filter(i=>!i.eaten);return left[rnd(left.length)].k;};
 function updateTop(){
  $('pmLives').textContent='❤️'.repeat(S.lives)+'🖤'.repeat(3-S.lives);
  $('pmText').textContent=items[S.target].text;
  $('pmEs').textContent=items[S.target].es;
  $('pmProg').textContent=`⏰ ${S.eaten}/4`;
 }
 function resetRun(){                           // vuelta a empezar con los mismos relojes
  items.forEach(i=>i.eaten=false);dots.forEach(d=>d.gone=false);
  clockEls.forEach(e=>e.classList.remove('gone','wrong'));dotEls.forEach(e=>e.classList.remove('gone'));
  Object.assign(S,{r:sr,c:sc,nr:sr,nc:sc,t:0,moving:false,dirName:null,want:null,face:0,frozen:false,eaten:0});
  S.target=pickTarget();updateTop();
  Dylan.msg('¡Vamos! Busca el reloj que se pide arriba. 🏍️','try');
 }
 function fail(it){
  S.frozen=true;S.lives--;clockEls[it.k].classList.add('wrong');updateTop();
  const want=items[S.target].text;
  if(S.lives>0){
   Dylan.msg(`¡Ay! 🥺 Ese reloj marca <b>${it.text}</b> y buscabas <b>${want}</b>. Pierdes una vida: te quedan ${S.lives}. Volvemos a empezar.`,'try');
   Dylan.later(()=>{if(id===pmInst)resetRun();},2800);
  }else{
   Dylan.msg(`¡Ay! 🥺 Ese reloj marca <b>${it.text}</b> y buscabas <b>${want}</b>. Te has quedado sin vidas 💔 Volvemos al principio del reto con relojes nuevos.`,'bad');
   Dylan.later(()=>{if(id===pmInst)reto5();},3400);
  }
 }
 function eat(r,c){
  const it=items.find(i=>!i.eaten&&i.row===r&&i.col===c);
  if(it){
   if(it.k!==S.target){fail(it);return;}
   it.eaten=true;S.eaten++;clockEls[it.k].classList.add('gone');
   if(S.eaten===items.length){S.frozen=true;updateTop();Dylan.completeStage();return;}
   S.target=pickTarget();updateTop();S.dirName=null;S.want=null;   // se detiene para que elijas el siguiente camino
   Dylan.msg(`¡Muy bien! 🎉 «${it.text}». Ahora busca otro reloj.`,'good');
   return;
  }
  const d=dots.findIndex(x=>!x.gone&&x.row===r&&x.col===c);
  if(d>=0){dots[d].gone=true;dotEls[d].classList.add('gone');}
 }
 function setWant(name){
  S.want=name;
  if(S.moving&&S.dirName&&OPPOSITE[S.dirName]===name){          // dar media vuelta en mitad del camino
   [S.r,S.c,S.nr,S.nc]=[S.nr,S.nc,S.r,S.c];S.t=1-S.t;S.dirName=name;S.face=ANGLE[name];S.want=null;
  }
 }
 function pickDir(){
  let n=null;
  if(S.want&&open(S.r,S.c,S.want)){n=S.want;S.want=null;}
  else if(S.dirName&&open(S.r,S.c,S.dirName))n=S.dirName;
  if(!n){S.dirName=null;return;}
  S.dirName=n;S.face=ANGLE[n];S.nr=S.r+DIRS[n][1];S.nc=S.c+DIRS[n][0];S.moving=true;S.t=0;
 }
 function step(dt){
  let budget=dt*S.speed;
  while(budget>0&&!S.frozen){
   if(!S.moving){pickDir();if(!S.moving)break;}
   const need=1-S.t;
   if(budget<need){S.t+=budget;budget=0;}
   else{budget-=need;S.r=S.nr;S.c=S.nc;S.t=0;S.moving=false;eat(S.r,S.c);}
  }
 }
 function render(){
  const x=S.c+(S.moving?(S.nc-S.c)*S.t:0)+.5,y=S.r+(S.moving?(S.nr-S.r)*S.t:0)+.5;
  pac.style.left=(x/N*100)+'%';pac.style.top=(y/N*100)+'%';
  pac.style.transform=`translate(-50%,-50%) rotate(${S.face}deg)`;
  pac.classList.toggle('idle',!S.moving);
 }
 const hidden=()=>Dylan.$('play').classList.contains('hidden');
 let raf=0,last=performance.now();
 function frame(now){
  if(!maze.isConnected||id!==pmInst){if(id===pmInst&&pmStop)pmStop();return;}
  const dt=Math.min(.05,(now-last)/1000);last=now;
  if(!hidden())step(dt);
  render();
  raf=requestAnimationFrame(frame);
 }
 // teclado, botones y deslizar el dedo
 const KEYS={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right',W:'up',S:'down',A:'left',D:'right'};
 const onKey=e=>{
  const n=KEYS[e.key];
  if(!n||hidden()||!maze.isConnected)return;
  if(e.target&&(e.target.tagName==='TEXTAREA'||e.target.type==='text'))return;
  e.preventDefault();setWant(n);
 };
 document.addEventListener('keydown',onKey);
 pmStop=()=>{document.removeEventListener('keydown',onKey);cancelAnimationFrame(raf);pmStop=null;};
 ex.querySelectorAll('.pm-pad button').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();setWant(b.dataset.d);}));
 let sw=null;
 maze.addEventListener('pointerdown',e=>{sw={x:e.clientX,y:e.clientY};});
 maze.addEventListener('pointerup',e=>{
  if(!sw)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y;sw=null;
  if(Math.max(Math.abs(dx),Math.abs(dy))<18)return;
  setWant(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'));
 });
 maze.addEventListener('pointercancel',()=>{sw=null;});
 const help=$('pmHelp');help.onchange=()=>{$('pmEs').classList.toggle('hidden',!help.checked);help.blur();};

 S.target=pickTarget();updateTop();render();
 Dylan.msg('Pulsa una flecha (o desliza el dedo) para empezar a mover el comecocos. 🕹️','try');
 raf=requestAnimationFrame(frame);
}

Dylan.registerGame({
 id:'hours',name:'Horas',
 labels:["Reloj y clasificar To / Past / O'clock",'Relojes y expresiones clave','Unir relojes con cables','Completar letras con vidas','El comecocos de las horas'],
 stages:[
  {title:"Reloj grande: To, Past u O'clock",desc:"Observa el reloj e indica si usa to, past u o'clock. Si fallas, se resetea.",run:reto1},
  {title:'Relojes y frases clave',desc:'Mira el reloj y elige su expresión correcta en inglés.',run:reto2},
  {title:'¡Conecta los relojes con cables!',desc:'Une cada reloj con su frase: haz clic o arrastra.',run:reto3},
  {title:'Completar letras de las horas',desc:'Mira el reloj y escribe las letras que faltan. Tienes 5 vidas.',run:reto4},
  {title:'🕹️ ¡El comecocos de las horas!',desc:'Mueve al comecocos por el laberinto y cómete el reloj que marque la hora que se pide arriba. Tienes 3 vidas: si te comes un reloj equivocado, pierdes una y empiezas de nuevo.',run:reto5}
 ]
});
})();
