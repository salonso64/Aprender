/* JUEGO: LA Z Y LA C, CON LEO (Castellano · tema de fútbol)
   Reto 1: elige C o Z para completar la palabra (con dibujo)
   Reto 2: cables en tres columnas (dibujo → palabra → letra C o Z)
   Reto 3: memorama de palabras (10 palabras, cada una dos veces, con la letra C/Z resaltada)
   Reto 4: ¡GOL! Leo avanza con el balón acertando 10 palabras (5 segundos cada una)
   Misma filosofía de siempre: si fallas, se reinicia (menos el memorama). */
(()=>{
const D=Dylan,{shuffle}=D;
const pick=(arr,n)=>shuffle(arr).slice(0,n);
const rnd=n=>Math.floor(Math.random()*n);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

/* ============================================================
   BANCO DE PALABRAS DEL MUNDO DEL FÚTBOL (92 validadas con su dibujo; se irá ampliando)
   [palabra, dibujo, regla]. La letra en juego es la primera C o Z de la palabra.
   Se ha comprobado que solo una de las dos letras forma una palabra correcta.
   ============================================================ */
const RULES={
 k:'Delante de a, o, u el sonido «k» se escribe con c: campo, copa, cuarto.',
 ce:'Delante de e y de i el sonido «z» se escribe con c: césped, centro, ciudad.',
 ct:'Delante de t se escribe c: victoria.',
 cr:'Delante de r y de l se escribe c: cronómetro, cruasán, clase.',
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
 ['camiseta','👕','k'],['cambio','🔄','k'],['córner','🚩','k'],['carrera','🏁','k'],
 ['cero','0️⃣','ce'],['once','1️⃣1️⃣','ce'],['celebrar','🎉','ce'],['equipación','🎽','cion'],['cuarto','4️⃣','k'],['ciudad','🏙️','ce'],
 ['centro','🎯','ce'],['cabina','🎙️','k'],['cámara','📹','k'],['cantar','🎤','k'],['cinta','🎗️','ce'],['doce','1️⃣2️⃣','ce'],
 ['victoria','🥇','ct'],
 ['corredor','🏃','k'],['ambulancia','🚑','ce'],['refresco','🥤','k'],['cronómetro','⏱️','cr'],
 ['escudo','🛡️','k'],['baloncesto','🏀','ce'],['natación','🏊','cion'],['escalada','🧗','k'],
 ['confeti','🎊','k'],['campana','🔔','k'],['helicóptero','🚁','k'],['cohete','🚀','k'],
 ['periódico','📰','k'],['celular','📱','ce'],['auriculares','🎧','k'],['castillo','🏰','k'],
 ['trece','1️⃣3️⃣','ce'],['quince','1️⃣5️⃣','ce'],['cien','💯','ce'],['ciervo','🦌','ce'],
 ['cisne','🦢','ce'],['cebra','🦓','ce'],['cangrejo','🦀','k'],['conejo','🐰','k'],
 ['cerdo','🐷','ce'],['caballo','🐴','k'],['casa','🏠','k'],['cama','🛏️','k'],
 ['candado','🔒','k'],['corona','👑','k'],['carrito','🛒','k'],['caramelo','🍬','k'],
 ['cerebro','🧠','ce'],['cielo','☁️','ce'],['melocotón','🍑','k'],['cruasán','🥐','cr'],
 ['cubiertos','🍴','k'],['campeón','🏆','k'],['contrato','📝','k'],['corbata','👔','k'],
 ['cebolla','🧅','ce'],
 // con Z
 ['zapatilla','👟','za'],['fuerza','💪','za'],['luz','💡','fin'],['voz','📢','fin'],['paz','🕊️','fin'],
 ['feliz','😄','fin'],['azul','🔵','za'],['zumo','🧃','za'],['pizarra','📋','za'],['pelotazo','💥','azo'],
 ['abrazo','🤗','azo'],['esperanza','🙏','anza'],['tristeza','😢','eza'],['pereza','😴','eza'],['destreza','🤹','eza'],['zapato','👞','za'],['pieza','🧩','za'],
 ['lápiz','✏️','fin'],['nariz','👃','fin'],['balanza','⚖️','za'],['pez','🐟','fin'],
 ['maíz','🌽','fin'],['manzana','🍎','za'],['zanahoria','🥕','za'],['diez','🔟','fin'],
 ['almuerzo','🍽️','za'],['bostezo','🥱','za'],['limpieza','🧹','eza'],['riqueza','💰','eza'],
 ['veloz','⚡','fin'],['tiza','🖍️','za'],['lazo','🎀','za'],['raíz','🌱','fin'],
 ['nuez','🌰','fin']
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
    Primero completarás palabras, luego unirás con cables dibujos, palabras y letras, jugarás un memorama de palabras y, al final, ¡Leo tendrá que marcar un <b>gol</b>! ⚽🥅</div>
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
   RETO 2: CABLES EN TRES COLUMNAS  (dibujo → palabra → letra C o Z)
   Las palabras salen SIN la C ni la Z (con un hueco): hay que unir el dibujo con su palabra y la palabra con la
   letra que le falta. Se toca dibujo → palabra → letra seguidos (la palabra se queda marcada tras unirla con el
   dibujo), o se arrastra el cable. Si se une mal algo, se explica y se empieza de nuevo.
   ============================================================ */
const CABLE_COLORS=['#e5484d','#2f7de1','#e0a100','#2fb26b','#8e44ad'];
function reto2(){
 const items=pick(WORDS,5).map((w,k)=>({...w,k,color:CABLE_COLORS[k]}));
 const mids=shuffle(items),ex=D.$('exercise');
 ex.innerHTML=`<div class="exercise-title">🔌 ¡Une con cables!</div>
  <p class="instruction">Toca el <b>dibujo</b>, luego su <b>palabra</b> y después la <b>letra</b> (C o Z) que le falta a la palabra. También puedes arrastrar el cable. Si te equivocas, empiezas de nuevo.</p>
  <div class="fc-wrap" id="fcWrap"><svg class="fc-lines" id="fcLines"></svg>
   <div class="fc-col" id="fcL">${items.map(it=>`<button class="fc-item fc-pic" data-k="${it.k}" aria-label="Dibujo ${it.k+1}">${it.e}</button>`).join('')}</div>
   <div class="fc-col" id="fcM">${mids.map(it=>`<button class="fc-item fc-word" data-k="${it.k}">${conHueco(it)}</button>`).join('')}</div>
   <div class="fc-col fc-letters" id="fcR"><button class="fc-item fc-letter c" data-l="c">C</button><button class="fc-item fc-letter z" data-l="z">Z</button></div>
  </div>
  <div class="muted center" id="fcCount" style="margin-top:6px"></div>`;
 const wrap=D.$('fcWrap'),svg=D.$('fcLines');
 const col=el=>el.parentNode.id==='fcL'?0:el.parentNode.id==='fcM'?1:2;
 const links=[];                  // {a:elemento, b:elemento, color}
 let sel=null,locked=false,drag=null,temp=null;
 const total=10;

 const center=(el,side)=>{                // punto de enganche de cada elemento (borde derecho o izquierdo)
  const r=el.getBoundingClientRect(),w=wrap.getBoundingClientRect();
  return {x:(side==='r'?r.right:r.left)-w.left,y:r.top+r.height/2-w.top};
 };
 const line=(x1,y1,x2,y2,color,dash)=>{
  const l=document.createElementNS('http://www.w3.org/2000/svg','line');
  l.setAttribute('x1',x1);l.setAttribute('y1',y1);l.setAttribute('x2',x2);l.setAttribute('y2',y2);
  l.setAttribute('stroke',color);l.setAttribute('stroke-width',5);l.setAttribute('stroke-linecap','round');
  if(dash)l.setAttribute('stroke-dasharray','7 7');
  svg.appendChild(l);
 };
 function draw(){
  svg.innerHTML='';
  links.forEach(({a,b,color})=>{const [l,r]=col(a)<col(b)?[a,b]:[b,a],p=center(l,'r'),q=center(r,'l');line(p.x,p.y,q.x,q.y,color);});
  if(temp)line(temp.x1,temp.y1,temp.x2,temp.y2,'#e4a72e',true);
 }
 const upd=()=>{D.$('fcCount').textContent=`${links.length} de ${total} cables unidos`;};
 const clearSel=()=>{ex.querySelectorAll('.fc-item.selected').forEach(x=>x.classList.remove('selected'));sel=null;};
 const marcar=el=>{clearSel();sel=el;el.classList.add('selected');};
 upd();

 function fallo(texto){
  locked=true;clearSel();
  D.msg(`¡Uy, Dylan! 🤔 ${texto}<br>Empezamos de nuevo con dibujos nuevos.<br><button class="btn" id="fcAgain" style="margin-top:10px">🔄 Entendido, ¡otra vez!</button>`,'try');
  D.$('fcAgain').onclick=reto2;
 }
 function unir(x,y){                       // intenta unir dos elementos de columnas vecinas
  const [a,b]=col(x)<col(y)?[x,y]:[y,x];
  if(col(b)-col(a)!==1){D.msg('Une primero el dibujo con su palabra, y luego la palabra con su letra. 👆','try');clearSel();return;}
  if(links.some(l=>l.a===a&&l.b===b)){clearSel();return;}
  if(col(a)===0){                          // dibujo ↔ palabra
   if(a.dataset.k!==b.dataset.k){const it=items[+a.dataset.k],otra=items[+b.dataset.k];fallo(`Ese dibujo es ${it.e} <b>${esc(it.w)}</b>, no «${esc(otra.w)}».`);return;}
   const color=items[+a.dataset.k].color;
   links.push({a,b,color});
   a.classList.add('linked');b.classList.add('linked-pic');
   a.style.setProperty('--lc',color);b.style.setProperty('--lc',color);
   upd();draw();
   marcar(b);                              // la palabra queda marcada: ahora basta tocar su letra
   D.msg('¡Dibujo y palabra unidos! ✅ Ahora toca la letra que le falta a la palabra (C o Z).','good');
   return;
  }
  // palabra ↔ letra
  const it=items[+a.dataset.k];
  if(it.L!==b.dataset.l){fallo(`«<b>${esc(it.w)}</b>» se escribe con <b>${it.L.toUpperCase()}</b>. ${RULES[it.r]}`);return;}
  links.push({a,b,color:it.color});
  a.classList.add('linked-letter');
  clearSel();upd();draw();
  if(links.length===total){locked=true;D.completeStage();}
  else D.msg(['¡Cable conectado!','¡Muy bien!','¡Pareja perfecta!'][rnd(3)],'good');
 }
 function tocar(el){                        // toque simple: dibujo → palabra → letra
  if(el.classList.contains('linked-letter'))return;           // esa palabra ya está terminada
  if(!sel){marcar(el);return;}
  if(sel===el){clearSel();return;}
  if(col(sel)===col(el)){marcar(el);return;}
  // palabra ya unida a su dibujo + toque en otro dibujo: es empezar otra cadena, no un fallo
  if(col(sel)===1&&col(el)===0&&sel.classList.contains('linked-pic')){marcar(el);return;}
  if(col(sel)===0&&col(el)===1&&sel.classList.contains('linked')){marcar(el);return;}
  const s=sel;unir(s,el);
 }
 // Elemento bajo el dedo (con un pequeño margen, para que no importe no acertar justo)
 const itemEn=e=>{
  const under=(document.elementFromPoint&&document.elementFromPoint(e.clientX,e.clientY))||e.target;
  let t=under&&under.closest?under.closest('.fc-item'):null;
  if(t)return t;
  const M=14;
  return [...ex.querySelectorAll('.fc-item')].find(it=>{const r=it.getBoundingClientRect();return e.clientX>=r.left-M&&e.clientX<=r.right+M&&e.clientY>=r.top-M&&e.clientY<=r.bottom+M;})||null;
 };
 wrap.addEventListener('pointerdown',e=>{
  const el=e.target.closest&&e.target.closest('.fc-item');
  if(!el||locked)return;
  drag={el,x:e.clientX,y:e.clientY,moved:false};
 });
 wrap.addEventListener('pointermove',e=>{
  if(!drag||locked)return;
  if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<14)return;   // un toque con el dedo siempre se mueve un poco
  drag.moved=true;
  const w=wrap.getBoundingClientRect(),r=drag.el.getBoundingClientRect(),c=col(drag.el);
  temp={x1:(c===2?r.left:r.right)-w.left,y1:r.top+r.height/2-w.top,x2:e.clientX-w.left,y2:e.clientY-w.top};
  draw();
 });
 const soltar=e=>{
  if(!drag)return;
  const d=drag;drag=null;temp=null;draw();
  if(locked)return;
  const t=d.moved?itemEn(e):d.el;
  if(!t||t===d.el){tocar(d.el);return;}        // soltar sobre el mismo elemento = un toque
  clearSel();unir(d.el,t);
 };
 wrap.addEventListener('pointerup',soltar);
 wrap.addEventListener('pointercancel',()=>{drag=null;temp=null;draw();});
 window.addEventListener('resize',draw);
 requestAnimationFrame(draw);
}

/* ============================================================
   RETO 3: MEMORAMA DE PALABRAS (10 palabras, cada una dos veces = 20 cartas)
   La letra C o Z de cada palabra sale resaltada (la C en rojo y la Z en azul).
   ============================================================ */
function reto3(){
 const chosen=pick(WORDS,10);
 const cards=shuffle([...chosen,...chosen]);                       // cada palabra aparece dos veces
 const ex=D.$('exercise');
 ex.innerHTML=`<div class="exercise-title">🃏 Memorama del fútbol</div>
  <p class="instruction">Da la vuelta a las cartas y encuentra las <b>parejas de palabras iguales</b>. Si son pareja, se quedan a la vista; si no, se vuelven a tapar. ¡Fíjate en la letra de color!</p>
  <div class="mem-info" id="memInfo"></div>
  <div class="mem-grid mem5">${cards.map((w,i)=>`<button class="mcard" data-w="${esc(w.w)}" aria-label="Carta ${i+1}"><div class="inner"><div class="face back">⚽</div><div class="face front"><span class="wd${w.w.length>8?' long':''}">${resaltada(w)}</span></div></div></button>`).join('')}</div>`;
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
  if(a.dataset.w===b.dataset.w){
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
 labels:['¿C o Z? Elige la letra','Une con cables','Memorama del fútbol','¡Gol de Leo!'],
 stages:[
  {title:'¡Calentamos! ¿C o Z?',desc:'Mira el dibujo y elige la letra que falta: C o Z. Si fallas, empiezas de nuevo con palabras nuevas.',run:reto1},
  {title:'¡Une con cables!',desc:'Une cada dibujo con su palabra y cada palabra con su letra (C o Z). Si te equivocas, empiezas de nuevo.',run:reto2},
  {title:'¡Memorama del fútbol!',desc:'Encuentra las parejas de palabras iguales. ¡Fíjate en la letra C o Z que está resaltada!',run:reto3},
  {title:'¡A marcar un gol!',desc:'Acierta 10 palabras seguidas, con 5 segundos para cada una, y Leo marcará gol. Si fallas, empiezas de nuevo.',run:()=>reto4()}
 ]
});
})();
