'use strict';
// Im Link stehen nur die Nummern der Teile aus dem jeweiligen Katalog.
const data = motivdaten;
const card = document.querySelector('#karte');
const room = document.querySelector('#raum');
const hint = document.querySelector('#tipp');
const quiet = matchMedia('(prefers-reduced-motion: reduce)');
const projects=document.querySelector('#projekte');
const projectLabels={
  de:'Spiele & Apps von MK Forge Games', en:'Games & apps by MK Forge Games',
  es:'Juegos y apps de MK Forge Games', fr:'Jeux et applis de MK Forge Games',
  it:'Giochi e app di MK Forge Games', pt:'Jogos e apps da MK Forge Games',
  nl:'Games en apps van MK Forge Games', pl:'Gry i aplikacje MK Forge Games',
  tr:'MK Forge Games oyunları ve uygulamaları'
};
function linkProjects(lang) {
  const page=['de','en','it','fr','pl'].includes(lang)?lang:'en';
  projects.href='https://stackitvinfo-creator.github.io/'+(page==='de'?'':page+'/')+'#projekte';
  projects.hreflang=page;
  projects.firstElementChild.textContent=projectLabels[lang] || projectLabels.en;
}
let update = () => {}, transaction = 0;
const clamp = (x) => Math.max(-1, Math.min(1, x));
function read(code) {
  if (!/^[A-Za-z0-9_-]{40}$/.test(code)) throw Error('Link');
  const raw = Uint8Array.from(atob(code.replaceAll('-','+').replaceAll('_','/')), c => c.charCodeAt(0));
  const view = new DataView(raw.buffer);
  const a = {m:view.getUint32(5,true),rank:view.getUint32(9,true)};
  if (raw[0] !== 1 || view.getUint32(1,true) !== data.version || !a.m) throw Error('Version');
  function option(k,i) {
    if (i >= data.k[k].length) throw Error('Auswahl');
    return data.k[k][i];
  }
  data.felder.forEach((key,i) => { a[key] = option(key,raw[13+i]); });
  for (const [k,start] of [['abzeichen',24],['fisch',27]]) {
    a[k] = [];
    for(let i=0;i<3;i++) {
      const n = raw[start+i];
      if(n===255) continue;
      if(a[k].length !== i || a[k].includes(data.k[k][n])) throw Error('Reihe');
      a[k].push(option(k,n));
    }
  }
  if(a.motiv !== 'tauchgang' && a.fisch.length) throw Error('Motiv');
  return a;
}
function item(parent,cls,tag='div',text='') {
  const part = document.createElement(tag);
  part.className = cls;
  part.textContent = text;
  parent.append(part);
  return part;
}
const pct = n => (n*100)+'%';
function compose(a) {
  const pending = [], moving = [], walls = [];
  const near = a.motiv !== 'tauchgang';
  const prefix = near ? 's-' : 't-';
  const zone = data.himmel.includes(a.grund) ? 'abend' : 'bucht';
  const text = data.texte[a.sprache];
  const meters = a.m.toString().replace(/\B(?=(\d{3})+(?!\d))/g, text[3]) + ' m';
  document.documentElement.lang = a.sprache;
  linkProjects(a.sprache);
  card.setAttribute('aria-label','Katzenhai · '+text[0]+' '+meters);
  function layer(parent,key,dx=0,dy=0,fx=0,fy=0,turn=0) {
    const rect = data.bilder[key];
    if (!rect) throw Error(key);
    if (!rect.length) return;
    const [x,y,w,h] = rect;
    const hg = parent===card ? 1350 : 1134;
    const im = item(parent,'','img');
    im.alt=''; im.draggable=false;
    im.style.left = pct((x+fx*2)/1080);
    im.style.top = pct((y+fy*2)/hg);
    im.style.width = pct(w/1080);
    im.style.height = pct(h/hg);
    if (dx || dy || turn) moving.push([im,dx*2/w,dy*2/h,turn,key.startsWith('s-lampi-')]);
    const loaded = new Promise((ok,fail) => { im.onload=ok; im.onerror=fail; });
    im.src = 'ebenen/'+key+'.webp';
    pending.push(loaded);
  }
  layer(card,'p-'+a.rahmen);
  const scene=item(card,'fenster');
  layer(scene,prefix+'grund-'+a.grund);
  layer(scene,prefix+'himmel-'+zone,-28,-28);
  if (!near) {
    layer(scene,'licht-'+a.grund,33,22);
    // Die Felsränder bewegen sich in der Tiefe, ohne außen Lücken zu lassen.
    for(let i=0;i<3;i++){
      const left=item(scene,'wand links'), right=item(scene,'wand rechts');
      layer(left,'wand'+i+'-'+a.grund);
      layer(right,'wand'+i+'-'+a.grund);
      walls.push([left,right,i*13-19]);
    }
    a.fisch.forEach((f,i)=>{
      const x=340+[-190,-120,-250][i]+Math.sin(1.3*.8+i)*8;
      const y=420+Math.sin(1.56)*4+[-30,-140,70][i]+Math.sin(1.69+i*2)*5;
      layer(scene,'fisch-'+f,19-i*18,19-i*18,x-270,y-283.5,Math.sin(2.6+i)*.05);
    });
    layer(scene,'t-welle-'+zone);
  } else {
    if (['hai','komet'].includes(a.motiv)) layer(scene,'gast-'+a.motiv,-14,-14);
    if (a.effekt!=='ohne') layer(scene,'effekt-'+a.effekt,8,7);
  }
  const boatX = near?17:13, boatY=near?12:5;
  for (const [group,id] of [['hinten',a.boot],['schwanz',a.katze],['mantel',a.mantel],
         ['angel',a.angel],['pfoten',a.katze],['kopf',a.katze+'-'+a.gesicht],
         ['hut',a.mantel],['vorne',a.boot]]) {
    layer(scene,prefix+group+'-'+id,boatX,boatY);
  }
  const line=item(scene,'schnur');
  const [x0,y0,x1,y1]=data.schnur[prefix];
  const lampX = near?27:33, lampY = near?21:22;
  layer(scene,prefix+'lampi-'+a.laterne,lampX,lampY);
  layer(scene,prefix+'wasser-'+zone);
  if (!near && a.effekt!=='ohne') layer(scene,'effekt-'+a.effekt,10,8);
  layer(scene,prefix+'blitz');
  const gloss=item(scene,'lack');
  layer(card,'d-'+a.rahmen);
  a.abzeichen.forEach((id,i)=>layer(card,'abzeichen-'+id,0,0,384,65+i*74));
  const bottom=item(card,'text');
  const left=item(bottom,'rekord');
  item(left,'','span',text[0]);
  const m = item(left,'','b',meters);
  const right=item(bottom,'spiel');
  item(right,'','b',text[4]);
  const rank = item(right,'','span',a.rank ? text[1].replace('{n}',a.rank) : '');
  function fit() {
    for(const [el,w] of [[m,.39],[left.firstChild,.39],[rank,.30]]) {
      el.style.fontSize='';
      if(el.offsetWidth > room.offsetWidth*w)
        el.style.fontSize = parseFloat(getComputedStyle(el).fontSize)*room.offsetWidth*w/el.offsetWidth+'px';
    }
    room.style.perspective = room.offsetHeight*1.75+'px';
  }
  update = (x,y) => {
    card.style.transform='rotateY('+(x*.415)+'rad) rotateX('+(-y*.305)+'rad) rotateZ(-2deg)';
    const lampTilt=near ? Math.min(x,0) : x;
    for(const [im,u,v,r,edge] of moving) im.style.transform='translate('+pct((edge?lampTilt:x)*u)+','+pct(y*v)+') rotate('+r+'rad)';
    for(const [left,right,z] of walls) {
      left.style.transform='scaleX('+(1+x*z/190)+')';
      right.style.transform='scaleX('+(1-x*z/190)+')';
    }
    const X=x0+boatX*x, Y=y0+boatY*y;
    const dx=x1+lampX*lampTilt-X, dy=y1+lampY*y-Y;
    line.style.left=pct((X-1.15)/540);
    line.style.top=pct(Y/567);
    line.style.height=pct(Math.hypot(dx,dy)/567);
    line.style.transform='rotate('+(-Math.atan2(dx,dy))+'rad)';
    gloss.style.opacity = Math.min(.38,Math.hypot(x,y)*.42);
    gloss.style.backgroundPosition = pct(.76-.68*x-.35*y)+' 50%';
  };
  update(0,0);
  return {pending,fit,tip:text[2]};
}
let px=0, py=0, drag=null, frame=0, resize=()=>{};
function tilt(x,y) {
  px=clamp(x); py=clamp(y);
  update(px,py);
}
function release() {
  drag=null;
  cancelAnimationFrame(frame);
  if (quiet.matches) return tilt(0,0);
  const start=performance.now(), x=px, y=py;
  function relax(t) {
    const v=Math.exp(-Math.max(0,t-start)/97);
    if (v<.005) return tilt(0,0);
    tilt(x*v,y*v);
    frame=requestAnimationFrame(relax);
  }
  frame=requestAnimationFrame(relax);
}
card.onpointerdown = e=>{
  if (drag || !e.isPrimary || e.button!==0) return;
  cancelAnimationFrame(frame);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,s:px,t:py};
  card.setPointerCapture(e.pointerId);
};
card.onpointermove = e=>{
  if (!drag || drag.id!==e.pointerId) return;
  if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6) hint.style.visibility='hidden';
  const scale=room.offsetWidth*.34;
  tilt(drag.s+(e.clientX-drag.x)/scale,drag.t+(e.clientY-drag.y)/scale);
};
card.onpointerup = card.onlostpointercapture = card.onpointercancel = e=>{
  if (drag && drag.id===e.pointerId) release();
};
card.onkeydown=e=>{
  const keys={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.2],ArrowDown:[0,.2],Home:[-px,-py]};
  if(!Object.hasOwn(keys,e.key)) return;
  e.preventDefault();
  cancelAnimationFrame(frame);
  tilt(px+keys[e.key][0],py+keys[e.key][1]);
};
card.onkeyup=e=>{ if(e.key.startsWith('Arrow')) release(); };
window.addEventListener('blur',release);
window.addEventListener('resize',()=>resize());
async function show() {
  const id=++transaction;
  cancelAnimationFrame(frame);
  resize=update=()=>{};
  drag=null; px=py=0;
  card.replaceChildren();
  room.hidden=true;
  document.documentElement.lang='de';
  linkProjects('de');
  hint.style.visibility='';
  hint.textContent='…';
  let code=location.hash.slice(1);
  if(!code && location.protocol==='file:') code=data.beispiel;
  try {
    const {pending,fit,tip}=compose(read(code));
    await Promise.all(pending);
    if (id!==transaction) return;
    room.hidden=false;
    hint.textContent=tip;
    resize=fit; fit();
    await document.fonts.ready;
    if(id===transaction) fit();
  } catch {
    if(id!==transaction) return;
    room.hidden=true;
    hint.textContent=code?'Das Kippfoto konnte nicht geladen werden.':'Öffne den Link unter dem Foto.';
  }
}
window.addEventListener('hashchange',show);
show();
