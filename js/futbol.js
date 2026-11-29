/* JUEGO: LA Z Y LA C, CON LEO (Castellano · tema de fútbol)
   Reto 1: elige C o Z para completar la palabra (con dibujo)
   Reto 2: escribe la palabra completa viendo el dibujo y las casillas
   Reto 3: memorama (10 dibujos + 10 palabras con la letra C/Z resaltada)
   Reto 4: ¡GOL! Leo avanza con el balón acertando 10 palabras (5 segundos cada una)
   Misma filosofía de siempre: si fallas, se reinicia (menos el memorama). */
(()=>{
const D=Dylan,{shuffle}=D;
const pick=(arr,n)=>shuffle(arr).slice(0,n);
const rnd=n=>Math.floor(Math.random()*n);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
// sin tildes (y la ñ sigue siendo ñ): en la palabra escrita no se exige la tilde, lo que se practica es la C y la Z
const plain=s=>s.toLowerCase().replace(/ñ/g,'\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0001/g,'ñ');

/* ============================================================
   BANCO DE 50 PALABRAS DEL MUNDO DEL FÚTBOL
   [palabra, dibujo, regla]. La letra en juego es la primera C o Z de la palabra.
   Se ha comprobado que solo una de las dos letras forma una palabra correcta.
   ============================================================ */
const RULES={
 k:'Delante de a, o, u el sonido «k» se escribe con c: campo, copa, cuarto.',
 ce:'Delante de e y de i el sonido «z» se escribe con c: césped, centro, ciudad.',
 ct:'Delante de t se escribe c: victoria.',
 cion:'Las palabras acabadas en -ción se escriben con c: afición, alineación.',
 za:'Delante de a, o, u el sonido «z» suele escribirse con z: zapatilla, zumo, fuerza.',
 fin:'Si la palabra acaba con el sonido «z», se escribe con z: luz, voz, juez.',
 zar:'Los verbos acabados en -zar se escriben con z: empezar.',
 azo:'Las palabras acabadas en -azo se escriben con z: abrazo, pelotazo.',
 anza:'Las palabras acabadas en -anza se escriben con z: esperanza.',
 ez:'Los nombres acabados en -ez se escriben con z: rapidez.',
 eza:'Los nombres acabados en -eza se escriben con z: tristeza, destreza.'
};
const WORDS=[
 // con C
 ['campo','🏟️','k'],['césped','🌱','ce'],['camiseta','👕','k'],['cambio','🔄','k'],['córner','🚩','k'],['carrera','🏁','k'],
 ['cero','0️⃣','ce'],['once','1️⃣1️⃣','ce'],['celebrar','🎉','ce'],['marcador','📊','k'],['afición','📣','cion'],
 ['alineación','📝','cion'],['decisión','📺','ce'],['equipación','🎽','cion'],['cuarto','4️⃣','k'],['ciudad','🏙️','ce'],
 ['centro','🎯','ce'],['cabina','🎙️','k'],['cámara','📹','k'],['cantar','🎤','k'],['cinta','🎗️','ce'],['doce','1️⃣2️⃣','ce'],
 ['victoria','🥇','ct'],['cuenta','🧮','k'],
 // con Z
 ['zapatilla','👟','za'],['zaguero','🛡️','za'],['fuerza','💪','za'],['luz','💡','fin'],['voz','📢','fin'],['paz','🕊️','fin'],
 ['feliz','😄','fin'],['juez','⚖️','fin'],['azul','🔵','za'],['zumo','🧃','za'],['pizarra','📋','za'],['pelotazo','💥','azo'],
 ['lanzamiento','🤾','za'],['empezar','▶️','zar'],['abrazo','🤗','azo'],['esperanza','🙏','anza'],['rapidez','⚡','ez'],
 ['tristeza','😢','eza'],['pereza','😴','eza'],['destreza','🤹','eza'],['esfuerzo','😤','za'],['fortaleza','🏰','eza'],
 ['gozar','😍','zar'],['zapato','👞','za'],['zancadilla','🦵','za'],['pieza','🧩','za']
].map(([w,e,r])=>{const i=w.search(/[cz]/);return {w,e,r,i,L:w[i]};});

/* ============================================================
   PANTALLA DE APRENDIZAJE
   ============================================================ */
D.addScreen('learn-futbol',`
 <div class="panel">
  <button class="btn secondary" data-back>← Temas de Castellano</button>
  <h2 style="margin-top:14px">⚽ La Z y la C, con Leo</h2>
  <p class="muted">¡Hola, Leo! Antes del entrenamiento, repasa los trucos del equipo. Te ayudarán a no fallar ni un pase.</p>
  <div class="es-tips">
   <div class="es-tip"><b>La C</b><br>
    Con <b>e</b> y <b>i</b> suena «z» y se escribe <b>c</b>: <span class="ex">césped, centro, ciudad</span>
    Con <b>a, o, u</b> suena «k» y se escribe <b>c</b>: <span class="ex">campo, copa, cuarto</span>
    Las palabras en <b>-ción</b>: <span class="ex">afición, alineación</span></div>
   <div class="es-tip"><b>La Z</b><br>
    Con <b>a, o, u</b> suena «z» y se escribe <b>z</b>: <span class="ex">zapatilla, zumo, fuerza</span>
    Al <b>final</b> de palabra: <span class="ex">luz, voz, juez, feliz</span>
    Verbos en <b>-zar</b>: <span class="ex">empezar, gozar</span></div>
   <div class="es-tip"><b>Nombres con Z</b><br>
    Acabados en <b>-eza</b>: <span class="ex">tristeza, destreza</span>
    Acabados en <b>-ez</b>: <span class="ex">rapidez</span>
    Acabados en <b>-anza</b> y <b>-azo</b>: <span class="ex">esperanza, pelotazo</span></div>
   <div class="es-tip"><b>¿Qué te espera?</b><br>
    Primero completarás palabras, luego las escribirás enteras, jugarás un memorama y, al final, ¡Leo tendrá que marcar un <b>gol</b>! ⚽🥅</div>
  </div>
 </div>
 ${D.routePanel('¡Entrena con Leo! Supera los 4 retos del partido y, al final, ¡Leo marcará un golazo! ⚽🥅 ¿Preparado, crack?','⚽ ¡EMPEZAR EL ENTRENAMIENTO!')}`,'spanish-topics');

/* ---------- utilidades ---------- */
// palabra con un hueco en la letra C/Z
const conHueco=w=>esc(w.w.slice(0,w.i))+'<span class="gap">_</span>'+esc(w.w.slice(w.i+1));
// palabra con la letra C/Z resaltada
const resaltada=w=>esc(w.w.slice(0,w.i))+`<span class="hl hl-${w.L}">${w.L}</span>`+esc(w.w.slice(w.i+1));

/* ============================================================
   RETO 1: ¿C O Z?  (dibujo + palabra sin la letra)
   ============================================================ */
function reto1(){
 const items=pick(WORDS,5).map(w=>({
  label:`<span class="fb-pic">${w.e}</span><span class="fb-w">${conHueco(w)}</span>`,
  correct:w.L,opts:['c','z'],
  why:`Se escribe «${w.w}». ${RULES[w.r]}`
 }));
 D.drawRows(items,'⚽ ¿Con C o con Z?',2,reto1,false,'fillword fb');
}

/* ============================================================
   RETO 2: ESCRIBE LA PALABRA COMPLETA (dibujo + una casilla por letra)
   ============================================================ */
function reto2(){
 const items=pick(WORDS,5),ex=D.$('exercise');
 ex.innerHTML=`<div class="exercise-title">✏️ Escribe la palabra</div>
  <p class="instruction">Mira el dibujo y escribe la palabra completa en las casillas, una letra en cada una. Fíjate bien en la C y la Z. Cuando termines las cinco, pulsa Validar.</p>
  <div class="wr-list">${items.map((w,k)=>`<div class="wr-row"><div class="wr-pic">${w.e}</div>
   <div class="wr-boxes">${[...w.w].map(()=>'<input class="rd-box wr-box" maxlength="1" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" aria-label="Letra">').join('')}</div></div>`).join('')}</div>
  <button class="btn" id="wrOk" style="width:100%;margin-top:12px">✅ Validar</button>`;
 const rows=[...ex.querySelectorAll('.wr-boxes')].map(r=>[...r.querySelectorAll('.wr-box')]);
 const all=rows.flat();
 all.forEach((b,n)=>{
  b.addEventListener('focus',()=>b.select());
  b.addEventListener('input',()=>{
   b.classList.remove('bad','ok');
   const v=[...b.value.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g,'')];
   if(!v.length){b.value='';return;}
   b.value=v[0];
   v.slice(1).forEach((ch,j)=>{if(all[n+1+j]){all[n+1+j].value=ch;all[n+1+j].classList.remove('bad','ok');}});
   const nx=all[Math.min(n+v.length,all.length-1)];if(nx)nx.focus();
  });
  b.addEventListener('keydown',e=>{
   if(e.key==='Backspace'&&!b.value&&n>0){e.preventDefault();all[n-1].value='';all[n-1].classList.remove('bad','ok');all[n-1].focus();}
   else if(e.key==='ArrowLeft'&&n>0){e.preventDefault();all[n-1].focus();}
   else if(e.key==='ArrowRight'&&n<all.length-1){e.preventDefault();all[n+1].focus();}
   else if(e.key==='Enter'){e.preventDefault();if(n===all.length-1)validar();else{const r=rows.findIndex(x=>x.includes(b));if(rows[r+1])rows[r+1][0].focus();else validar();}}
  });
 });
 all[0].focus();
 let done=false;
 function validar(){
  if(done)return;
  if(all.some(b=>!b.value)){D.msg('Faltan letras: rellena todas las casillas de las cinco palabras. ✏️','try');return;}
  const wrong=[];
  rows.forEach((boxes,k)=>{
   const exp=[...plain(items[k].w)];let okRow=true;
   boxes.forEach((b,i)=>{if(plain(b.value)===exp[i])b.classList.add('ok');else{b.classList.add('bad');okRow=false;}});
   if(!okRow)wrong.push(`${items[k].e} <b>${esc(items[k].w)}</b>`);
  });
  done=true;all.forEach(b=>b.disabled=true);D.$('wrOk').disabled=true;
  if(!wrong.length){D.completeStage();return;}
  D.msg(`¡Casi, Dylan! 🤔 Se escribe: ${wrong.join(' · ')}.<br>Empezamos de nuevo con palabras nuevas.<br><button class="btn" id="wrAgain" style="margin-top:10px">🔄 Entendido, ¡otra vez!</button>`,'try');
  D.$('wrAgain').onclick=reto2;
 }
 D.$('wrOk').onclick=validar;
}

/* ============================================================
   RETO 3: MEMORAMA (10 dibujos + 10 palabras con la C/Z resaltada)
   ============================================================ */
function reto3(){
 const chosen=pick(WORDS,10);
 const cards=shuffle([...chosen.map(w=>({w,t:'pic'})),...chosen.map(w=>({w,t:'word'}))]);
 const ex=D.$('exercise');
 ex.innerHTML=`<div class="exercise-title">🃏 Memorama del fútbol</div>
  <p class="instruction">Da la vuelta a las cartas y une cada <b>dibujo</b> con su <b>palabra</b>. Si son pareja, se quedan a la vista; si no, se vuelven a tapar. ¡Fíjate en la letra de color!</p>
  <div class="mem-info" id="memInfo"></div>
  <div class="mem-grid mem5">${cards.map((c,i)=>`<button class="mcard" data-w="${esc(c.w.w)}" data-t="${c.t}" aria-label="Carta ${i+1}"><div class="inner"><div class="face back">⚽</div><div class="face front">${c.t==='pic'?`<span class="em">${c.w.e}</span>`:`<span class="wd">${resaltada(c.w)}</span>`}</div></div></button>`).join('')}</div>`;
 const btns=[...ex.querySelectorAll('.mcard')];
 let first=null,lock=false,tries=0,found=0;
 const info=()=>{D.$('memInfo').textContent=`Parejas: ${found} de 10 · Intentos: ${tries}`;};
 info();
 btns.forEach(b=>b.onclick=()=>{
  if(lock||b.classList.contains('flip'))return;
  b.classList.add('flip');
  if(!first){first=b;return;}
  tries++;
  const a=first;first=null;
  if(a.dataset.w===b.dataset.w&&a.dataset.t!==b.dataset.t){
   a.classList.add('done');b.classList.add('done');found++;info();
   if(found===10)D.completeStage();
   else D.msg(`¡Pareja encontrada! 🎉 «${a.dataset.w}»`,'good');
  }else{
   lock=true;info();
   D.later(()=>{a.classList.remove('flip');b.classList.remove('flip');lock=false;},1100);
  }
 });
}

/* ============================================================
   RETO 4: ¡GOL! Leo corre con el balón; 10 palabras, 5 segundos cada una
   ============================================================ */
let golInst=0,golStop=null;
function reto4(){
 if(golStop)golStop();
 const id=++golInst,ex=D.$('exercise'),$=D.$,GOAL=10,SEC=5;
 const words=pick(WORDS,GOAL);
 ex.innerHTML=`<div class="exercise-title">⚽ ¡A marcar un gol!</div>
  <p class="instruction">Leo corre con el balón hacia la portería. Mira el dibujo y pulsa la letra que falta: <b>C</b> o <b>Z</b>. Tienes ${SEC} segundos por palabra. Si aciertas ${GOAL}, ¡GOL! Si fallas, empiezas de nuevo.</p>
  <div class="gl-field" id="glField"><div class="gl-goal">🥅</div>
   <div class="gl-leo" id="glLeo"><span class="gl-name">Leo</span><span class="gl-body">🏃</span></div>
   <div class="gl-ball" id="glBall">⚽</div>
   <div class="gl-gol hidden" id="glGol">¡GOOOOL! 🎉</div></div>
  <div class="gl-count" id="glCount"></div>
  <div class="gl-card"><div class="gl-pic" id="glPic"></div><div class="gl-word" id="glWord"></div>
   <div class="bl-time"><div id="glBar"></div></div>
   <div class="gl-btns"><button class="gl-btn gc" data-l="c">C</button><button class="gl-btn gz" data-l="z">Z</button></div></div>`;
 const field=$('glField'),leo=$('glLeo'),ball=$('glBall'),bar=$('glBar');
 const G={phase:'play',idx:0,elapsed:0,duration:SEC,words,cur:null};
 field._gl=G; // (permite revisar el estado desde las pruebas)
 const hidden=()=>$('play').classList.contains('hidden');
 const alive=()=>field.isConnected&&id===golInst;
 const setLeo=n=>{const p=4+n*6.3;leo.style.left=p+'%';ball.style.left=(p+11)+'%';};
 setLeo(0);
 function show(){
  G.cur=words[G.idx];G.elapsed=0;G.phase='play';
  $('glPic').textContent=G.cur.e;
  $('glWord').innerHTML=conHueco(G.cur);
  $('glCount').textContent=`⚽ ${G.idx} de ${GOAL} palabras`;
  bar.style.width='100%';
 }
 function choose(l){
  if(G.phase!=='play')return;
  if(l===G.cur.L){
   G.phase='next';G.idx++;
   $('glWord').innerHTML=`<span class="gl-ok">${resaltada(G.cur)}</span>`;
   setLeo(G.idx);$('glCount').textContent=`⚽ ${G.idx} de ${GOAL} palabras`;
   D.msg(`¡Bien, Dylan! ✅ «${G.cur.w}»`,'good');
   if(G.idx>=GOAL)D.later(chutar,650);else D.later(()=>{if(alive())show();},650);
  }else fallar('wrong',l);
 }
 function chutar(){
  if(!alive())return;
  G.phase='goal';
  D.msg('¡Leo chuta con todas sus fuerzas! 🦵⚽','good');
  ball.classList.add('shoot');
  D.later(()=>{
   if(!alive())return;
   $('glGol').classList.remove('hidden');
   D.msg('¡GOOOOOL! 🥅⚽🎉 ¡Leo ha marcado un golazo!','good');
   D.later(()=>{if(alive())D.completeStage();},2000);
  },900);
 }
 function fallar(reason,l){
  G.phase='over';
  const w=G.cur,por=reason==='time'?'¡Se acabó el tiempo! ⏰':`Elegiste la ${l.toUpperCase()}.`;
  D.msg(`¡Uy, Dylan! 😬 ${por} Se escribe <b>${esc(w.w)}</b> ${w.e}. ${RULES[w.r]}<br>El balón se pierde y empezamos de nuevo desde el principio.<br><button class="btn" id="glAgain" style="margin-top:10px">🔄 Entendido, ¡otra vez!</button>`,'bad');
  $('glWord').innerHTML=`<span class="gl-bad">${resaltada(w)}</span>`;
  $('glAgain').onclick=reto4;
 }
 ex.querySelectorAll('.gl-btn').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();choose(b.dataset.l);}));
 let raf=0,last=performance.now();
 function frame(now){
  if(!alive())return;
  const dt=Math.min(.1,(now-last)/1000);last=now;
  if(G.phase==='play'&&!hidden()){
   G.elapsed+=dt;
   const p=Math.min(1,G.elapsed/G.duration);
   bar.style.width=((1-p)*100)+'%';
   if(p>=1)fallar('time');
  }
  raf=requestAnimationFrame(frame);
 }
 golStop=()=>{cancelAnimationFrame(raf);golStop=null;};
 D.msg('¡Pulsa la letra que falta antes de que se acabe el tiempo! ⏱️','try');
 show();
 raf=requestAnimationFrame(frame);
}

/* ============================================================
   REGISTRO DEL JUEGO
   ============================================================ */
D.registerGame({
 id:'futbol',name:'La Z y la C',hero:'Leo',
 labels:['¿C o Z? Completa la palabra','Escribe la palabra','Memorama del fútbol','¡Gol de Leo!'],
 stages:[
  {title:'¡Calentamos! ¿C o Z?',desc:'Mira el dibujo y elige la letra que falta: C o Z. Si fallas, empiezas de nuevo con palabras nuevas.',run:reto1},
  {title:'¡Escribe la palabra completa!',desc:'Mira el dibujo y escribe la palabra en las casillas. Si fallas alguna, empiezas de nuevo.',run:reto2},
  {title:'¡Memorama del fútbol!',desc:'Une cada dibujo con su palabra. ¡Fíjate en la letra C o Z que está resaltada!',run:reto3},
  {title:'¡A marcar un gol!',desc:'Acierta 10 palabras seguidas, con 5 segundos para cada una, y Leo marcará gol. Si fallas, empiezas de nuevo.',run:()=>reto4()}
 ]
});
})();
