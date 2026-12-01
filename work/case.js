/* Shared case study behaviour: theme, language, reveal, progress.
   A page defines window.AR = {key: 'Arabic text'} before loading this file,
   and can listen for the 'lang' and 'brand' events on window. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const AR=window.AR||{},EN={};
$$('[data-t]').forEach(el=>{EN[el.dataset.t]=el.innerHTML});
const BR={olive:['Olive','زيتوني'],blue:['Blue','أزرق'],ember:['Red','أحمر']};
window.CASE={lang:'en',brand:'olive',RM,say};

const toast=$('#toast');let tt;
function say(m){if(!toast)return;toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),2400)}

function split(el){el.innerHTML=el.innerHTML.replace(/(<[^>]+>)|([^\s<]+)/g,(m,t,w)=>t?t:`<span class="w"><span>${w}</span></span>`);$$('.w>span',el).forEach((s,i)=>s.style.setProperty('--i',i))}
$$('.split').forEach(split);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
function watch(){$$('.split:not(.in),.rv:not(.in)').forEach(el=>io.observe(el))}
watch();requestAnimationFrame(()=>{const h=$('h1.split');if(h)h.classList.add('in')});

function setBrand(b,ann){
  if(!BR[b])b='olive';CASE.brand=b;root.dataset.brand=b;store.set('hh-theme2',b);
  $$('#sw button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.b===b));
  if(ann)say((CASE.lang==='ar'?'السمة: ':'Theme: ')+BR[b][CASE.lang==='ar'?1:0]);
  dispatchEvent(new Event('brand'));
}
$$('#sw button').forEach(x=>x.addEventListener('click',()=>setBrand(x.dataset.b,true)));
setBrand(store.get('hh-theme2')||'olive',false);

function swap(){
  const D=CASE.lang==='ar'?AR:EN;
  $$('[data-t]').forEach(el=>{const v=D[el.dataset.t];if(v!==undefined)el.innerHTML=v});
  root.lang=CASE.lang;root.dir=CASE.lang==='ar'?'rtl':'ltr';
  $$('.split').forEach(el=>{el.classList.remove('in');split(el)});
  $$('#dir span').forEach((s,i)=>s.classList.toggle('on',(i===1)===(CASE.lang==='ar')));
  dispatchEvent(new Event('lang'));
  requestAnimationFrame(()=>requestAnimationFrame(()=>{$$('.split').forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)el.classList.add('in')});watch()}));
}
const wipe=$('#wipe');
function setLang(l,anim){
  if(l===CASE.lang)return;CASE.lang=l;store.set('hh-lang',l);
  if(!anim||RM||!wipe||!wipe.animate){swap();return}
  const from=l==='ar'?'right':'left',to=l==='ar'?'left':'right';
  wipe.style.transformOrigin=from;
  wipe.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:340,easing:'cubic-bezier(.7,0,.3,1)',fill:'forwards'}).onfinish=()=>{
    swap();wipe.style.transformOrigin=to;
    wipe.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{duration:380,easing:'cubic-bezier(.7,0,.3,1)',fill:'forwards'});
  };
}
const dirB=$('#dir');if(dirB)dirB.addEventListener('click',()=>setLang(CASE.lang==='ar'?'en':'ar',true));
if(store.get('hh-lang')==='ar')setLang('ar',false);

addEventListener('scroll',()=>{const h=document.documentElement.scrollHeight-innerHeight;root.style.setProperty('--sp',h>0?(scrollY/h).toFixed(4):0)},{passive:true});
}
