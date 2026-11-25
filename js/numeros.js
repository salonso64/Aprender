/* JUEGO: LOS NÚMEROS (0 al 20) */
(()=>{
const {shuffle,range}=Dylan;
const words=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];

// Pantalla de aprendizaje
Dylan.addScreen('learn-numbers',`
 <div class="panel"><button class="btn secondary" data-back>← Temas de Inglés</button><h2 style="margin-top:14px">🔢 Los números del 0 al 20</h2><p class="muted">Antes de empezar, vamos a conocer los números en inglés. Lee cada uno en voz alta.</p>
  <div class="numgrid">${words.map((w,i)=>`<div class="numcard"><b>${i}</b><span>${w}</span></div>`).join('')}</div></div>
 ${Dylan.routePanel('Hay cinco retos. Cada vez que completes uno, tu moto avanzará por el circuito.','🏍️ ¡EMPEZAR LA AVENTURA!')}`);

// Reto 1: leer la palabra y marcar el número
function reto1(){
 const nums=shuffle(range(21)).slice(0,5);
 Dylan.drawRows(nums.map(n=>({label:words[n],correct:String(n),opts:shuffle([n,...shuffle(range(21).filter(i=>i!==n)).slice(0,3)]).map(String)})),
  '🔢 Lee la palabra y marca el número',4,reto1);
}
// Reto 2: elegir el nombre correcto
function reto2(){
 const nums=shuffle([11,12,13,14,15]);
 Dylan.drawRows(nums.map(n=>({label:n,correct:words[n],opts:shuffle([n,...shuffle(range(21).filter(i=>i!==n)).slice(0,2)]).map(i=>words[i])})),
  '📝 Elige la palabra correcta',3,reto2);
}
// Reto 3: unir con cables
function reto3(){
 const nums=shuffle(range(21)).slice(0,10);
 Dylan.cables(nums.map(n=>({key:String(n),left:n,right:words[n]})),false,reto3);
}
// Reto 4: completar letras
function reto4(){
 Dylan.spelling(shuffle(range(20).map(i=>i+1)).slice(0,5).map(n=>({label:n,text:words[n]})),reto4);
}

// Reto 5: sopa de letras (buscar 3 números, arrastrando o tocando la primera y la última letra) y escribirlos
function reto5(){
 // 3 números del 1 al 20 sin que el nombre de uno esté dentro del de otro (seven / seventeen, six / sixteen...)
 const dentro=(a,b)=>words[a].includes(words[b])||words[b].includes(words[a]);
 let nums;
 for(let t=0;t<200;t++){
  nums=shuffle(range(21).slice(1)).slice(0,3);
  if(!dentro(nums[0],nums[1])&&!dentro(nums[0],nums[2])&&!dentro(nums[1],nums[2]))break;
 }
 const W=nums.map(n=>words[n]),SIZE=10,dirs=[[0,1],[1,0],[1,1]],rnd=n=>Math.floor(Math.random()*n);
 // colocar las palabras: →, ↓ y ↘ (se pueden cruzar si comparten letra)
 let g=null;
 for(let at=0;at<100&&!g;at++){
  const m=Array.from({length:SIZE},()=>Array(SIZE).fill('')),todas=[...W].sort((a,b)=>b.length-a.length).every(w=>{
   for(let t=0;t<300;t++){
    const [dr,dc]=dirs[rnd(3)],r0=rnd(SIZE-dr*(w.length-1)),c0=rnd(SIZE-dc*(w.length-1));
    let ok=true;for(let i=0;i<w.length;i++){const c=m[r0+dr*i][c0+dc*i];if(c&&c!==w[i]){ok=false;break;}}
    if(ok){for(let i=0;i<w.length;i++)m[r0+dr*i][c0+dc*i]=w[i];return true;}
   }
   return false;});
  if(todas)g=m;
 }
 const abc='abcdefghijklmnopqrstuvwxyz';
 g.forEach(row=>row.forEach((c,i)=>{if(!c)row[i]=abc[rnd(26)];}));

 const ex=Dylan.$('exercise');
 ex.innerHTML=`<div class="exercise-title">🔎 ¡Encuentra los números!</div>
  <p class="instruction">Busca en la sopa de letras el nombre en inglés de cada número. Arrastra desde la <b>primera</b> letra hasta la <b>última</b>, o toca la primera y luego la última.</p>
  <div class="ws-top">${nums.map((n,k)=>`<div class="ws-num" data-k="${k}">${n}</div>`).join('')}</div>
  <div class="ws-grid" id="wsGrid" style="grid-template-columns:repeat(${SIZE},minmax(0,1fr))">${g.map((row,r)=>row.map((c,cc)=>`<div class="ws-cell" data-r="${r}" data-c="${cc}">${c}</div>`).join('')).join('')}</div>
  <div class="typehead">AHORA ESCRÍBELOS EN INGLÉS</div>
  <div class="ws-write">${nums.map((n,k)=>`<div class="ws-row"><span class="ws-small" data-k="${k}">${n}</span><input class="ws-in" data-k="${k}" disabled placeholder="Primero búscalo en la sopa…" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Número ${n} en inglés"></div>`).join('')}</div>
  <button class="btn" id="wsOk" style="width:100%;margin-top:12px">✅ Validar</button>`;
 const grid=Dylan.$('wsGrid'),cells=[...grid.querySelectorAll('.ws-cell')],ins=[...ex.querySelectorAll('.ws-in')],tops=[...ex.querySelectorAll('.ws-num')],smalls=[...ex.querySelectorAll('.ws-small')];
 const cellAt=(r,c)=>cells[r*SIZE+c];
 const found=[false,false,false];
 let over=false;

 // línea recta entre dos casillas (horizontal, vertical o diagonal)
 const line=(a,b)=>{
  const r1=+a.dataset.r,c1=+a.dataset.c,dr=+b.dataset.r-r1,dc=+b.dataset.c-c1;
  if(dr!==0&&dc!==0&&Math.abs(dr)!==Math.abs(dc))return null;
  const n=Math.max(Math.abs(dr),Math.abs(dc)),sr=Math.sign(dr),sc=Math.sign(dc);
  return Array.from({length:n+1},(_,i)=>cellAt(r1+sr*i,c1+sc*i));
 };
 const clearSel=()=>cells.forEach(c=>c.classList.remove('sel'));
 const preview=(a,b)=>{clearSel();(line(a,b)||[a]).forEach(c=>c.classList.add('sel'));};
 const cellFrom=e=>{
  const el=(document.elementFromPoint&&document.elementFromPoint(e.clientX,e.clientY))||e.target;
  return el&&el.closest?el.closest('.ws-cell'):null;
 };
 function terminar(a,b){
  const cs=line(a,b);clearSel();
  if(!cs||cs.length<2)return;
  const txt=cs.map(c=>c.textContent).join('').toLowerCase(),rev=[...txt].reverse().join('');
  const k=W.findIndex((w,i)=>!found[i]&&(w===txt||w===rev));
  if(k<0)return;
  found[k]=true;
  cs.forEach(c=>c.classList.add('f'+k));
  tops[k].classList.add('done','f'+k);smalls[k].classList.add('f'+k);
  ins[k].disabled=false;ins[k].placeholder='Escribe '+nums[k]+' en inglés…';
  if(found.every(Boolean)){Dylan.msg('¡Las has encontrado todas! 🎉 Ahora escribe cada número en inglés.','good');ins[0].focus();}
  else Dylan.msg(`¡Muy bien! Has encontrado el ${nums[k]}. 🔍 Escríbelo abajo y sigue buscando.`,'good');
 }
 // arrastrar (ratón o dedo) o tocar primera y última letra
 let start=null,moved=false,anchor=null;
 grid.addEventListener('pointerdown',e=>{
  const c=cellFrom(e);if(!c||over)return;
  if(anchor){const a=anchor;anchor=null;start=null;terminar(a,c);return;}
  start=c;moved=false;preview(c,c);
 });
 grid.addEventListener('pointermove',e=>{
  if(!start)return;const c=cellFrom(e);if(!c)return;
  if(c!==start)moved=true;
  preview(start,c);
 });
 grid.addEventListener('pointerup',e=>{
  if(!start)return;const c=cellFrom(e)||start,a=start;start=null;
  if(moved||c!==a)terminar(a,c);
  else{anchor=a;preview(a,a);}            // un toque suelto: queda marcada la primera letra
 });
 grid.addEventListener('pointercancel',()=>{start=null;anchor=null;clearSel();});

 // escribir los números
 ins.forEach((el,k)=>{
  el.addEventListener('input',()=>el.classList.remove('ok','bad'));
  el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const nx=ins.slice(k+1).find(i=>!i.disabled);if(nx)nx.focus();else validar();}});
 });
 function validar(){
  if(over)return;
  if(!found.every(Boolean)){Dylan.msg('Primero encuentra los tres números en la sopa de letras. 🔎','try');return;}
  if(ins.some(i=>!i.value.trim())){Dylan.msg('Escribe los tres números en inglés. ✏️','try');return;}
  const wrong=[];
  ins.forEach((el,k)=>{
   if(el.value.trim().toLowerCase()===W[k])el.classList.add('ok');
   else{el.classList.add('bad');wrong.push(`${nums[k]} se escribe «${W[k]}»`);}
  });
  over=true;ins.forEach(i=>i.disabled=true);Dylan.$('wsOk').disabled=true;
  if(!wrong.length){Dylan.completeStage();return;}
  Dylan.msg(`¡Casi, Dylan! 🤔 ${wrong.join(' · ')}.<br>Empezamos de nuevo con números nuevos.<br><button class="btn" id="wsAgain" style="margin-top:10px">🔄 Entendido, ¡otra vez!</button>`,'try');
  Dylan.$('wsAgain').onclick=reto5;
 }
 Dylan.$('wsOk').onclick=validar;
}

Dylan.registerGame({
 id:'numbers',name:'Números',
 labels:['Lee la palabra y marca el número','Elegir el nombre correcto','Unir números y palabras','Completa las letras','Sopa de letras de números'],
 stages:[
  {title:'¡Selecciona el número correcto!',desc:'Lee la palabra en inglés y pulsa el número correcto. Si fallas, se resetea.',run:reto1},
  {title:'¿Cómo se escribe?',desc:'Elige la palabra correcta en cada fila.',run:reto2},
  {title:'¡Conecta con cables!',desc:'Une cada número con su nombre: haz clic o arrastra el cable.',run:reto3},
  {title:'Completa las palabras',desc:'Escribe las letras que faltan. Tienes 5 vidas.',run:reto4},
  {title:'¡Sopa de letras de números!',desc:'Mira los tres números de arriba y búscalos en la sopa de letras. Después escríbelos en inglés. Si fallas al escribirlos, empiezas de nuevo con números nuevos.',run:reto5}
 ]
});
})();
