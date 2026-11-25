/* JUEGO: TABLAS DE MULTIPLICAR (Matemáticas)
   Reto 1: elige una tabla (1 a 10) y resuelve 5 multiplicaciones
   Reto 2: cables con 10 multiplicaciones (una por tabla) y sus 10 resultados
   Reto 3: globos que suben en 10 segundos: toca el del resultado correcto y consigue 5 globos
   Misma filosofía de siempre: si fallas, se reinicia. */
(()=>{
const D=Dylan,{shuffle}=D;
const pick=(arr,n)=>shuffle(arr).slice(0,n);
const rnd=n=>Math.floor(Math.random()*n);
const NUMS=[1,2,3,4,5,6,7,8,9,10];
const TRUCOS={
 1:'Cualquier número × 1 es el mismo número.',
 2:'El doble: 2 × 7 = 7 + 7.',
 3:'El doble y uno más: 3 × 4 = 4 + 4 + 4.',
 4:'El doble del doble: 4 × 6 = 6 → 12 → 24.',
 5:'Acaba siempre en 0 o en 5.',
 9:'Las cifras del resultado suman 9: 9 × 7 = 63 (6 + 3).',
 10:'Añade un cero al número: 10 × 8 = 80.'
};

/* ============================================================
   PANTALLA DE APRENDIZAJE (con un visor de tablas)
   ============================================================ */
D.addScreen('learn-tablas',`
 <div class="panel">
  <button class="btn secondary" data-back>← Temas de Matemáticas</button>
  <h2 style="margin-top:14px">✖️ Las tablas de multiplicar</h2>
  <p class="muted">Pulsa un número para ver su tabla y estudiarla antes de empezar. ¡Lee cada una en voz alta!</p>
  <div class="mt-tabs" id="mtLearnTabs">${NUMS.map(n=>`<button class="mt-tab" data-n="${n}">${n}</button>`).join('')}</div>
  <div class="mt-lines" id="mtLearnTable"></div>
  <div class="es-tips">
   <div class="es-tip"><b>Trucos para recordar</b><br>
    <b>×2</b> es el doble · <b>×4</b> es el doble del doble<br>
    <b>×5</b> acaba en 0 o en 5 · <b>×10</b> añade un cero</div>
   <div class="es-tip"><b>El truco del 9</b><br>
    Las cifras del resultado siempre suman 9:<span class="ex">9 × 7 = 63 → 6 + 3 = 9</span></div>
  </div>
 </div>
 ${D.routePanel('Hay tres retos. Primero practica una tabla, luego une las multiplicaciones con su resultado y, al final, ¡atrapa 5 globos para que la moto vuele! 🎈','🏍️ ¡EMPEZAR LA AVENTURA DE LAS TABLAS!')}`,'math-topics');

(()=>{
 const tabs=[...document.querySelectorAll('#mtLearnTabs .mt-tab')],box=document.getElementById('mtLearnTable');
 const show=n=>{
  tabs.forEach(t=>t.classList.toggle('on',+t.dataset.n===n));
  box.innerHTML=`<div class="mt-title" style="grid-column:1/-1">Tabla del ${n}${TRUCOS[n]?`<div class="muted" style="font-weight:700;font-size:14px">💡 ${TRUCOS[n]}</div>`:''}</div>`+
   NUMS.map(k=>`<div class="mt-line"><span>${n} × ${k}</span><b>${n*k}</b></div>`).join('');
 };
 tabs.forEach(t=>t.onclick=()=>show(+t.dataset.n));
 show(2);
})();

/* ============================================================
   RETO 1: ELIGE UNA TABLA Y PRACTÍCALA
   ============================================================ */
function reto1(){
 const ex=D.$('exercise');
 ex.innerHTML=`<div class="exercise-title">✖️ ¿Qué tabla quieres practicar?</div>
  <p class="instruction">Pulsa una tabla, escribe el resultado de las 5 multiplicaciones y pulsa Validar. Si te equivocas, empiezas de nuevo con la misma tabla. ¡Puedes cambiar de tabla cuando quieras!</p>
  <div class="mt-tabs" id="mtTabs">${NUMS.map(n=>`<button class="mt-tab" data-n="${n}">${n}</button>`).join('')}</div>
  <div id="mtBody"></div>`;
 const body=D.$('mtBody'),tabs=[...ex.querySelectorAll('.mt-tab')];
 function draw(n){
  tabs.forEach(t=>t.classList.toggle('on',+t.dataset.n===n));
  const ks=pick(NUMS,5);
  body.innerHTML=`<div class="mt-title">Tabla del ${n}</div>
   <div class="mt-rows">${ks.map(k=>`<div class="mt-row"><span class="mt-op">${n} × ${k} =</span><input class="mt-in" inputmode="numeric" maxlength="3" autocomplete="off" aria-label="${n} por ${k}"></div>`).join('')}</div>
   <button class="btn" id="mtOk" style="width:100%;margin-top:12px">✅ Validar</button>`;
  const ins=[...body.querySelectorAll('.mt-in')];
  let done=false;
  ins.forEach((el,i)=>{
   el.addEventListener('input',()=>{el.value=el.value.replace(/\D/g,'');el.classList.remove('ok','bad');});
   el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(ins[i+1])ins[i+1].focus();else validar();}});
  });
  ins[0].focus();
  D.$('mtOk').onclick=validar;
  D.msg(`Tabla del ${n}: ¡a por ella! 💪`,'good');
  function validar(){
   if(done)return;
   if(ins.some(i=>!i.value)){D.msg('Escribe el resultado de las cinco multiplicaciones. ✏️','try');return;}
   const wrong=[];
   ins.forEach((el,i)=>{
    if(+el.value===n*ks[i])el.classList.add('ok');
    else{el.classList.add('bad');wrong.push(`${n} × ${ks[i]} = ${n*ks[i]}`);}
   });
   done=true;ins.forEach(i=>i.disabled=true);D.$('mtOk').disabled=true;
   if(!wrong.length){D.completeStage();return;}
   D.msg(`¡Casi, Dylan! 🤔 Repasa: <b>${wrong.join(' · ')}</b>.<br>Empezamos de nuevo con la tabla del ${n}.<br><button class="btn" id="mtAgain" style="margin-top:10px">🔄 Entendido, ¡otra vez!</button>`,'try');
   D.$('mtAgain').onclick=()=>draw(n);
  }
 }
 tabs.forEach(t=>t.onclick=()=>draw(+t.dataset.n));
 D.msg('Elige una tabla para empezar. 👆','try');
}

/* ============================================================
   RETO 2: CABLES (una multiplicación por cada tabla, mezcladas)
   ============================================================ */
function reto2(){
 let pairs;
 for(let t=0;t<1000;t++){                               // los 10 resultados deben ser distintos
  pairs=NUMS.map(a=>{const b=NUMS[rnd(10)];return {key:'t'+a,left:`${a} × ${b}`,right:String(a*b)};});
  if(new Set(pairs.map(p=>p.right)).size===10)break;
 }
 const shown=shuffle(pairs);
 D.cables(shown,false,reto2,(l,r)=>{
  const L=pairs.find(p=>p.key===l),R=pairs.find(p=>p.key===r);
  return L&&R?`<b>${L.left} = ${L.right}</b>. El ${R.right} es el resultado de ${R.left}.`:'';
 });
}

/* ============================================================
   RETO 3: LOS GLOBOS DE LAS TABLAS
   Un globo sube en 10 s por cada opción. Acertar = la moto salta y lo coge. 5 globos = la moto sale volando.
   Fallar (o que acabe el tiempo) = explotan todos y se vuelve al principio.
   ============================================================ */
const BL_COLORS=['#e5484d','#2f7de1','#f2b705','#2fb26b'];
// 3 respuestas falsas "parecidas" (errores típicos: pasarse o quedarse corto de una tabla)
function opciones(a,b){
 const ans=a*b;
 const cand=[a*(b+1),a*(b-1),(a+1)*b,(a-1)*b,ans+1,ans-1,ans+2,ans-2,ans+10,ans-10];
 const set=new Set(cand.filter(v=>v>0&&v!==ans));
 while(set.size<3){const v=1+rnd(100);if(v!==ans)set.add(v);}
 return shuffle([ans,...pick([...set],3)]);
}
let balInst=0,balStop=null;
const GOAL=5,DUR=10;   // globos que hay que conseguir y segundos que tarda cada globo en subir
function reto3(skipIntro){
 if(balStop)balStop();
 const id=++balInst,ex=D.$('exercise'),$=D.$;

 // Explicación antes de empezar (solo la primera vez; tras un fallo se vuelve directamente al juego)
 if(skipIntro!==true){
  ex.innerHTML=`<div class="bl-intro">
   <div class="bl-intro-pic">🏍️<span>🎈🎈🎈🎈🎈</span></div>
   <h3>¡Vamos a conseguir que la moto vuele!</h3>
   <p>Para eso necesitas atrapar <b>${GOAL} globos</b>, acertando la multiplicación.</p>
   <ul>
    <li>👀 Verás una multiplicación en el centro.</li>
    <li>🎈 Toca el globo que tenga el resultado correcto antes de que llegue arriba: tienes <b>${DUR} segundos</b>.</li>
    <li>💥 Si te equivocas o se acaba el tiempo, explotan todos los globos y empiezas de nuevo.</li>
   </ul>
   <button class="btn" id="blGo" style="width:100%">🎈 ¡EMPEZAR!</button></div>`;
  $('blGo').onclick=()=>{if(id===balInst)empezar();};
  return;
 }
 empezar();

 function empezar(){
  ex.innerHTML=`<div class="exercise-title">🎈 ¡Los globos de las tablas!</div>
   <div class="bl-hud"><span class="bl-count" id="blCount"></span></div>
   <div class="bl-q" id="blQ"></div>
   <div class="bl-time"><div id="blBar"></div></div>
   <div class="bl-sky" id="blSky"><div class="bl-air" id="blAir"></div><div class="bl-ground"></div>
    <div class="bl-fly" id="blFly"><div class="bl-held" id="blHeld"></div></div>
    <div class="bl-moto" id="blMoto">🏍️</div></div>`;
  const sky=$('blSky'),air=$('blAir'),moto=$('blMoto'),held=$('blHeld'),fly=$('blFly'),bar=$('blBar');
  const B={phase:'play',count:0,goal:GOAL,elapsed:0,duration:DUR,qs:[],q:null,balloons:[]};
  sky._bl=B; // (permite revisar el estado desde las pruebas)
  B.qs=pick(NUMS,GOAL).map(a=>{const b=NUMS[rnd(10)];return {a,b,ans:a*b,opts:opciones(a,b)};});   // tablas distintas
  const hidden=()=>$('play').classList.contains('hidden');
  const alive=()=>sky.isConnected&&id===balInst;

  function position(p){
   const H=air.clientHeight;
   B.balloons.forEach(b=>{b.el.style.transform=`translate(-50%,${(1-p)*Math.max(0,H-b.el.offsetHeight)}px)`;});
   bar.style.width=((1-p)*100)+'%';
  }
  function newRound(){
   B.q=B.qs[B.count];B.elapsed=0;B.phase='play';
   $('blQ').textContent=`${B.q.a} × ${B.q.b} = ?`;
   $('blCount').textContent=`🎈 ${B.count} de ${GOAL}`;
   air.innerHTML='';
   B.balloons=B.q.opts.map((v,i)=>{
    const el=document.createElement('div');
    el.className='bl';el.style.left=(12.5+25*i)+'%';el.style.setProperty('--bc',BL_COLORS[i]);
    el.innerHTML=`<span class="in">${v}</span>`;
    air.appendChild(el);
    el.addEventListener('pointerdown',e=>{e.preventDefault();choose(i);});
    return {el,v,color:BL_COLORS[i]};
   });
   position(0);
  }
  function choose(i){
   if(B.phase!=='play')return;
   const b=B.balloons[i];
   if(b.v===B.q.ans)atrapar(b,i);else explotar('wrong',b);
  }
  function atrapar(b,i){
   B.phase='catching';
   const rs=sky.getBoundingClientRect(),rb=b.el.getBoundingClientRect();
   moto.style.transition='left .35s ease-out, bottom .35s ease-out';
   moto.style.left=(rb.left+rb.width/2-rs.left)+'px';                 // la moto salta hasta el globo
   moto.style.bottom=Math.max(8,rs.bottom-rb.bottom)+'px';
   B.balloons.forEach((o,j)=>{if(j!==i)o.el.classList.add('fade');});
   D.msg(`¡Muy bien! 🎉 ${B.q.a} × ${B.q.b} = ${B.q.ans}`,'good');
   D.later(()=>{
    if(!alive())return;
    b.el.remove();B.count++;
    const sm=document.createElement('div');sm.className='bl-small';sm.style.setProperty('--bc',b.color);sm.textContent=B.q.ans;held.appendChild(sm);
    moto.style.left='50%';moto.style.bottom='8px';                    // vuelve al suelo con el globo
    $('blCount').textContent=`🎈 ${B.count} de ${GOAL}`;
    if(B.count>=GOAL)D.later(volar,700);else D.later(()=>{if(alive())newRound();},950);
   },420);
  }
  function volar(){
   if(!alive())return;
   B.phase='flying';
   D.msg(`¡LO HAS CONSEGUIDO! 🎉 ¡${GOAL} globos y la moto sale volando! 🏍️🎈`,'good');
   // la moto sube con sus globos, a la vez y a la misma velocidad
   // (hay que cambiar la transición de la moto: la del salto solo animaba left/bottom y hacía que desapareciera de golpe)
   moto.style.transition='transform 2.5s ease-in';
   fly.style.transition='transform 2.5s ease-in';
   requestAnimationFrame(()=>{fly.classList.add('up');moto.classList.add('up');});
   D.later(()=>{if(alive())D.completeStage();},2700);
  }
  function explotar(reason,b){
   B.phase='over';
   B.balloons.forEach(o=>{o.el.classList.add('pop');o.el.innerHTML='<span class="boom">💥</span>';});
   held.querySelectorAll('.bl-small').forEach(el=>{el.classList.add('pop');el.textContent='💥';});
   const q=B.q,t=`${q.a} × ${q.b} = ${q.ans}`;
   const por=reason==='time'?'¡Se acabó el tiempo! ⏰':`¡PUM! 💥 Elegiste el ${b.v}.`;
   D.msg(`${por} Recuerda: <b>${t}</b>.<br>Explotan todos los globos y empiezas de nuevo.<br><button class="btn" id="blAgain" style="margin-top:10px">🔄 Entendido, ¡otra vez!</button>`,'bad');
   $('blAgain').onclick=()=>reto3(true);
  }
  let raf=0,last=performance.now();
  function frame(now){
   if(!alive())return;
   const dt=Math.min(.1,(now-last)/1000);last=now;
   if(B.phase==='play'&&!hidden()){
    B.elapsed+=dt;
    const p=Math.min(1,B.elapsed/B.duration);
    position(p);
    if(p>=1)explotar('time');
   }
   raf=requestAnimationFrame(frame);
  }
  balStop=()=>{cancelAnimationFrame(raf);balStop=null;};
  D.msg(`Toca el globo con el resultado de la multiplicación. ¡Tienes ${DUR} segundos! ⏱️`,'try');
  newRound();
  raf=requestAnimationFrame(frame);
 }
}

/* ============================================================
   REGISTRO DEL JUEGO
   ============================================================ */
D.registerGame({
 id:'tablas',name:'Tablas de multiplicar',
 labels:['Practica una tabla','Une con cables','Los globos de las tablas'],
 stages:[
  {title:'¡Practica una tabla!',desc:'Elige una tabla del 1 al 10 y escribe el resultado de 5 multiplicaciones. Si fallas, empiezas de nuevo con la misma tabla.',run:reto1},
  {title:'¡Conecta con cables!',desc:'Une cada multiplicación con su resultado. Hay una de cada tabla, ¡todas mezcladas!',run:reto2},
  {title:'¡Los globos de las tablas!',desc:'Toca el globo con el resultado antes de que llegue arriba (10 segundos). Consigue 5 globos para que la moto vuele. Si fallas, explotan todos.',run:()=>reto3(false)}
 ]
});
})();
