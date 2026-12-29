(function(){
var B=document.body,$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},q=function(s,r){return(r||document).querySelector(s)};
var quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,casa=q('#inicio'),vistas=$('.vista'),actual=casa,riel=q('.riel'),menu=q('.menu'),ham=q('.ham'),barra=q('.barra');
var lim=function(x,a,b){return x<a?a:x>b?b:x},sua=function(t){return t*t*(3-2*t)};

/* el color de cada proyecto pasa por detrás */
var aura=q('.aura'),au=$('i',aura),ax=0,aid='';
function color(id){if(id===aid)return;aid=id;ax=1-ax;au[ax].style.backgroundImage='url('+window.FO[id]+')';au[ax].classList.add('on');au[1-ax].classList.remove('on')}

/* lo que depende del scroll */
var hero=q('.hero'),temas=[],pal=[],partes=[],ligas=[],pend=false;
function pedir(){if(!pend){pend=true;requestAnimationFrame(function(){pend=false;pintar()})}}
function medir(){temas=$('[data-f]',actual);pal=$('.pal',actual);pintar()}
function pintar(){
  var s=scrollY,H=innerHeight,tot=document.documentElement.scrollHeight-H;
  
  var te=temas[0]&&temas[0].dataset.f,y0=H*.6;temas.forEach(function(x){if(x.getBoundingClientRect().top<=y0)te=x.dataset.f});B.classList.toggle('osc',te==='n');
  pal.forEach(function(x){var r=x.getBoundingClientRect(),n=x.children.length,k=lim((H*.88-r.top)/(H*.42+r.height*.5),0,1)*n;[].forEach.call(x.children,function(w,i){w.classList.toggle('on',i<k)})});
}
addEventListener('scroll',pedir,{passive:true});addEventListener('resize',pedir);

/* entradas */
var ver='IntersectionObserver'in window?new IntersectionObserver(function(x){x.forEach(function(i){if(i.isIntersecting){i.target.classList.add('ve');ver.unobserve(i.target)}})},{rootMargin:'0px 0px -7% 0px'}):null;
function mirar(v){$('.re:not(.ve)',v).forEach(function(x){ver?ver.observe(x):x.classList.add('ve')})}
if(ver){var vo=new IntersectionObserver(function(x){x.forEach(function(i){var v=i.target;if(i.isIntersecting&&!quieto){var p=v.play();if(p)p.catch(function(){})}else v.pause()})},{rootMargin:'120px'});$('video[loop]').forEach(function(v){vo.observe(v)});}

/* imágenes de la entrada */
var cu=$('.cu'),nc=0,cual=q('.cual');
if(!quieto)setInterval(function(){if(actual!==casa||scrollY>innerHeight||document.hidden)return;var s=(nc+1)%cu.length,im=q('img',cu[s]);im.loading='eager';if(!im.complete)return;cu.forEach(function(x){x.classList.remove('fue')});cu[nc].classList.remove('on');cu[nc].classList.add('fue');nc=s;cu[nc].classList.add('on');var hoy=cu[nc];setTimeout(function(){cual.href=hoy.dataset.h;cual.firstChild.textContent=hoy.dataset.n},480);q('img',cu[(nc+1)%cu.length]).loading='eager';},3000);

/* galería, cada tarjeta muestra otras piezas del proyecto */
var tac=matchMedia('(hover:none)').matches;
$('.ca[data-s]').forEach(function(c){var im=$('img',c),caja=q('.cim',c),n=0,t=null;
  /* la pieza nueva empuja a la anterior hacia arriba, y al salir la portada vuelve a bajar */
  function pon(k,rev){if(k===n)return;var a=im[k],vuelve=rev&&a.classList.contains('sale');im.forEach(function(x){if(!vuelve||x!==a)x.classList.remove('sale')});caja.classList.toggle('rev',!!rev);if(!vuelve)void a.offsetWidth;
    im[n].classList.remove('on');im[n].classList.add('sale');n=k;a.classList.remove('sale');a.classList.add('on')}
  function sig(){var k=(n+1)%im.length;im[k].loading='eager';if(im[k].complete)pon(k)}
  c.anda=function(){if(quieto||t)return;im.forEach(function(x){x.loading='eager'});t=setInterval(sig,2200);if(!tac)setTimeout(function(){if(t)sig()},140)};
  c.para=function(){clearInterval(t);t=null;pon(0,true)};
  if(tac)return;
  c.addEventListener('mouseenter',function(){c.anda()});
  c.addEventListener('mouseleave',function(){c.para()});
});
if(tac&&ver){var ct=new IntersectionObserver(function(x){x.forEach(function(i){i.isIntersecting?i.target.anda():i.target.para()})},{rootMargin:'-42% 0px -42% 0px'});$('.ca[data-s]').forEach(function(c){ct.observe(c)})}

/* carruseles */
$('.carr').forEach(function(c){var u=q('ul',c),li=$('li',u),b=$('[data-c]',c),t=q('.cmd span',c),k=0,p=false;
  function izq(){return parseFloat(getComputedStyle(u).paddingLeft)||0}
  function va(i){k=lim(i,0,li.length-1);u.scrollTo({left:li[k].offsetLeft-u.offsetLeft-izq(),behavior:quieto?'auto':'smooth'})}
  function ve(){p=false;var x=u.scrollLeft+izq(),d=1e9,fin=u.scrollLeft>=u.scrollWidth-u.clientWidth-4,n=0;li.forEach(function(l,i){var y=Math.abs(l.offsetLeft-u.offsetLeft-x);if(y<d){d=y;n=i}});k=n;t.textContent=(fin?li.length:n+1)+' de '+li.length;b[0].disabled=u.scrollLeft<4;b[1].disabled=fin}
  b.forEach(function(x){x.addEventListener('click',function(){va(k+ +x.dataset.c)})});
  u.addEventListener('scroll',function(){if(!p){p=true;requestAnimationFrame(ve)}},{passive:true});c.ve=ve});

var tab=false;addEventListener('keydown',function(e){tab=e.key==='Tab'},true);addEventListener('pointerdown',function(){tab=false},true);

/* arrastrar con el mouse sin que al soltar se abra la imagen */
function agarra(c,f){var x0=0,ult=0,tu=0,v=0,on=false,mov=false;
  c.addEventListener('dragstart',function(e){e.preventDefault()});
  c.addEventListener('pointerdown',function(e){mov=false;if(e.button||(e.pointerType!=='mouse'&&!f.dedo))return;on=true;x0=ult=e.clientX;tu=e.timeStamp;v=0;f.toma()});
  addEventListener('pointermove',function(e){if(!on)return;if(!mov&&Math.abs(e.clientX-x0)>5){mov=true;c.classList.add('lleva')}if(!mov)return;var d=e.clientX-ult,t=Math.max(1,e.timeStamp-tu);v=v*.6+d/t*.4;ult=e.clientX;tu=e.timeStamp;f.mueve(d,e.clientX-x0)});
  function fin(e){if(!on)return;on=false;c.classList.remove('lleva');if(e.timeStamp-tu>90)v=0;f.suelta(mov?v:0,mov?ult-x0:0)}
  addEventListener('pointerup',fin);addEventListener('pointercancel',fin);
  c.addEventListener('click',function(e){if(mov){e.preventDefault();e.stopImmediatePropagation();mov=false}},true)}

/* ilustraciones, la cinta avanza sola, se detiene con el mouse, el dedo o el foco, y se arrastra con impulso */
$('.cinta').forEach(function(c){if(quieto||!ver)return;var u=q('ul',c),a=null,x=0,vis=false,enc=false,coge=false,vel=0,t=0,r;
  $('li',u).forEach(function(l){var d=l.cloneNode(true);d.setAttribute('aria-hidden','true');q('button',d).tabIndex=-1;q('button',d).dataset.copia=1;u.appendChild(d)});
  function pon(n){var m=u.scrollWidth/2;if(!m)return;x=((n%m)+m)%m;c.scrollLeft=x}
  function paso(n){if(!vis)return;var dt=a?Math.min(n-a,60):0;a=n;
    if(L.hidden&&!coge){if(Math.abs(c.scrollLeft-x)>2)x=c.scrollLeft;if(Math.abs(vel)>.02){pon(x-vel*dt);vel*=Math.pow(.9965,dt)}else{vel=0;if(!enc)pon(x+dt*.075)}}
    r=requestAnimationFrame(paso)}
  function para(){clearTimeout(t);enc=true}function sigue(ms){clearTimeout(t);t=setTimeout(function(){enc=false},ms)}
  agarra(c,{toma:function(){coge=true;vel=0;x=c.scrollLeft},mueve:function(d){pon(x-d*1.35)},suelta:function(v){coge=false;vel=lim(v*1.7,-6,6)}});
  c.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')para()});c.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')sigue(150)});
  c.addEventListener('touchstart',function(){vel=0;para()},{passive:true});c.addEventListener('touchend',function(){sigue(1800)},{passive:true});c.addEventListener('focusin',function(){if(tab)para()});c.addEventListener('focusout',function(){sigue(300)});
  new IntersectionObserver(function(z){vis=z[z.length-1].isIntersecting;cancelAnimationFrame(r);a=null;if(vis){$('img',u).forEach(function(i){i.loading='eager'});r=requestAnimationFrame(paso)}},{rootMargin:'100px'}).observe(c)});

/* piezas de agencia, la del centro cambia sola y las de los lados quedan asomadas */
$('.vit').forEach(function(c){var li=$('li',c),bt=$('.vp button',c),nom=q('.vn',c),N=li.length,k=0,prev=[],vis=false,W=0;
  function pos(i){var d=((i-k)%N+N)%N;return d>N/2?d-N:d}
  function pinta(dx){W=li[0].offsetWidth+18;li.forEach(function(l,i){var d=pos(i);l.classList.toggle('salta',prev[i]!=null&&Math.abs(d-prev[i])>N/2);l.style.transform='translate3d('+(d*W+(dx||0))+'px,0,0)';l.classList.toggle('cen',!d);prev[i]=d})}
  function va(n){k=((n%N)+N)%N;pinta();bt.forEach(function(b,i){b.classList.toggle('on',i===k);b.setAttribute('aria-current',i===k)});nom.textContent=q('.zoom',li[k]).getAttribute('aria-label').replace('Ampliar, ','')}
  function est(x){c.classList.toggle('quieta',x||!vis)}
  va(0);addEventListener('resize',function(){pinta()});
  c.addEventListener('animationend',function(e){if(e.animationName==='llena'){if(L.hidden)va(k+1);else setTimeout(function(){va(k+1)},2500)}});
  bt.forEach(function(b,i){b.addEventListener('click',function(){va(i)})});
  agarra(c,{dedo:true,toma:function(){},mueve:function(d,t){pinta(t)},suelta:function(v,t){var s=t+v*260;if(!t){return}va(k+(Math.abs(s)>W*.22?-Math.sign(s)*Math.max(1,Math.min(3,Math.round(Math.abs(s)/W))):0))}});
  c.addEventListener('click',function(e){var l=e.target.closest('li');if(l&&!l.classList.contains('cen')){e.stopPropagation();e.preventDefault();va(li.indexOf(l))}},true);
  c.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')est(true)});c.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')est(false)});
  c.addEventListener('focusin',function(e){if(tab){est(true);var l=e.target.closest('li');if(l)va(li.indexOf(l))}});c.addEventListener('focusout',function(){est(false)});
  est(false);if(ver)new IntersectionObserver(function(z){vis=z[z.length-1].isIntersecting;est(false);if(vis){$('img',c).forEach(function(i){i.loading='eager'});pinta()}},{threshold:.3}).observe(c)});

/* piezas de cada proyecto, llegan por paquetes un poco antes de verse */
var pedido={};window.PZ=function(o){Object.keys(o).forEach(function(k){$('[data-k="'+k+'"]').forEach(function(i){i[i.play?'poster':'src']=o[k];i.removeAttribute('data-k')})})};
function trae(d){if(!d||pedido[d])return;pedido[d]=1;var s=document.createElement('script');s.src='d/'+d+'.js';s.onerror=function(){pedido[d]=0;s.remove()};document.head.appendChild(s)}
var vp=ver?new IntersectionObserver(function(x){x.forEach(function(i){if(i.isIntersecting){trae(i.target.dataset.d);vp.unobserve(i.target)}})},{rootMargin:'1600px 0px'}):null;
$('[data-k]').forEach(function(i){vp?vp.observe(i):trae(i.dataset.d)});

/* series que cambian de golpe, como un GIF */
$('.flip').forEach(function(f,j){var im=$('img',f),n=0,t=null;function sig(){var k=(n+1)%im.length;im[k].loading='eager';if(!im[k].complete)return;im[k].decode().then(function(){im[n].classList.remove('on');n=k;im[n].classList.add('on')}).catch(function(){})}
  if(!ver||quieto)return;new IntersectionObserver(function(x){x.forEach(function(i){clearInterval(t);t=null;if(i.isIntersecting){im.forEach(function(x){x.loading='eager'});t=setInterval(sig,f.classList.contains('mi')?2200:[2400,2900,2600][j%3])}})}).observe(f)});

/* menú del celular */
function cierraMenu(ya){if(menu.hidden)return;menu.classList.remove('ab');ham.setAttribute('aria-expanded','false');ham.setAttribute('aria-label','Abrir menú');B.style.overflow='';if(ya||quieto)menu.hidden=true;else setTimeout(function(){menu.hidden=true},550)}
ham.addEventListener('click',function(){if(ham.getAttribute('aria-expanded')==='true')return cierraMenu();menu.hidden=false;void menu.offsetWidth;menu.classList.add('ab');ham.setAttribute('aria-expanded','true');ham.setAttribute('aria-label','Cerrar menú');B.style.overflow='hidden'});

/* páginas */
if('scrollRestoration'in history)history.scrollRestoration='manual';
var guard={},vuelve='proyectos',forzar=null,clic=false,corre=0;
function vista(h){var v=document.getElementById(h.slice(1));return v&&v.classList.contains('vista')?v:casa}
function poner(v,y){
  vistas.forEach(function(x){x.hidden=x!==v});actual=v;document.title=(v.dataset.t?v.dataset.t+', ':'')+'LEMUS, diseñador de marca';
  var pr=v.classList.contains('proy');B.classList.toggle('enpro',pr);var pt=$('[data-b]',v);barra.hidden=!pt.length;if(pt.length)q('.pri,.por',v).appendChild(barra);q('.cie').hidden=!pr;if(pr)color(v.id);
  $('.lados a,.menu a').forEach(function(a){var o=a.hash==='#'+v.id||pr&&a.hash==='#proyectos';a.classList.toggle('on',o);o&&!pr?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  q('.cie').hash=vuelve;
  if(pt.length){q('span',barra).innerHTML='';ligas=$('[data-b]',v).map(function(x){var a=document.createElement('a');a.href='#'+v.id;a.textContent=x.dataset.b;a.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();scrollTo({top:x.getBoundingClientRect().top+scrollY-innerHeight*.12,behavior:quieto?'auto':'smooth'})});q('span',barra).appendChild(a);return a})}else ligas=[];
  scrollTo(0,y||0);medir();mirar(v);$('.carr',v).forEach(function(c){c.ve()});
}
function imagen(v,id){var c=v.classList.contains('proy')?(v.id===id?q('.por .poi',v):q('.sig .poi',v)):$('.ca[data-s]',v).filter(function(c){return c.dataset.s===id}).map(function(c){return q('.cim',c)})[0];return c}
function enPantalla(x){if(!x)return false;var r=x.getBoundingClientRect();return r.bottom>40&&r.top<innerHeight-40}
function ir(h){
  var v=vista(h),de=actual,y=forzar!=null?forzar:clic?0:guard[v.id]||0;clic=false;forzar=null;
  if(v===de){scrollTo({top:y,behavior:quieto?'auto':'smooth'});cierraMenu();return}
  if(!de.classList.contains('proy'))vuelve=de.id;
  var id=v.classList.contains('proy')?v.id:de.classList.contains('proy')?de.id:'',a=id&&imagen(de,id),b,yo=++corre;
  if(quieto||!document.startViewTransition){cierraMenu(true);poner(v,y);return}
  if(de.classList.contains('proy')&&v.classList.contains('proy')&&de.id===id)a=null;
  if(!enPantalla(a))a=null;
  if(a)a.style.viewTransitionName='pieza';document.documentElement.classList.toggle('pasa',!a);
  var t=document.startViewTransition(function(){
    if(a)a.style.viewTransitionName='';cierraMenu(true);poner(v,y);
    b=a&&imagen(v,id);if(!enPantalla(b))b=null;
    var im=b&&q('img',b);if(b){b.style.viewTransitionName='pieza';var ca=b.closest('.re');if(ca){ca.style.transition='none';ca.classList.add('ve')}}
    if(im){im.loading='eager';return Promise.race([im.decode().catch(function(){}),new Promise(function(r){setTimeout(r,500)})])}
  });
  var fin=function(){if(b){b.style.viewTransitionName='';var ca=b.closest('.re');if(ca)ca.style.transition=''}if(yo===corre)medir()};t.finished.then(fin,fin);t.ready.catch(function(){});
}
addEventListener('scroll',function(){guard[actual.id]=scrollY},{passive:true});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var h=a.getAttribute('href');
  if(a.classList.contains('cie'))forzar=guard[vuelve]||0;else clic=true;
  if(h===(location.hash||'#inicio')){e.preventDefault();ir(h)}});
addEventListener('hashchange',function(){ir(location.hash||'#inicio')});

/* ampliar */
var L=q('.lupa'),lc=q('.lcu'),lis=[],n=0,de=null;
function pieza(){var m=lis[n].firstElementChild.cloneNode(true);m.removeAttribute('loading');m.className=m.getAttribute('height')/m.getAttribute('width')>1.35?'larga':'';lc.innerHTML='';lc.appendChild(m);if(m.dataset.k)trae(m.dataset.d);lc.scrollTop=0;if(m.play){m.muted=true;m.play().catch(function(){})}}
function cerrar(){L.hidden=true;lc.innerHTML='';B.style.overflow='';if(de)de.focus({preventScroll:true})}
document.addEventListener('click',function(e){var z=e.target.closest('.zoom');if(z){if(z.dataset.copia){var hs=$('.zoom',z.closest('ul'));z=hs[hs.indexOf(z)-hs.length/2]}lis=$('.zoom:not([data-copia])',z.closest('.vista'));n=lis.indexOf(z);de=z;L.hidden=false;B.style.overflow='hidden';pieza();q('[data-a="0"]').focus();return}
  var b=e.target.closest('.lbar button');if(b){var a=+b.dataset.a;if(!a)cerrar();else{n=(n+a+lis.length)%lis.length;pieza()}}});
addEventListener('keydown',function(e){if(e.key==='Escape'&&!menu.hidden)cierraMenu();if(L.hidden)return;
  if(e.key==='Escape')cerrar();if(e.key==='ArrowRight'){n=(n+1)%lis.length;pieza()}if(e.key==='ArrowLeft'){n=(n-1+lis.length)%lis.length;pieza()}
  if(e.key==='Tab'){var bs=$('button',L),i=bs.indexOf(document.activeElement);e.preventDefault();bs[(i+(e.shiftKey?-1:1)+bs.length)%bs.length].focus()}});

poner(vista(location.hash||'#inicio'),0);
if(document.fonts)document.fonts.ready.then(medir);addEventListener('load',medir);
})();
