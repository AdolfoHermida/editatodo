/* Demos de Edita Todo: se carga solo al acercarse a ellas (2026-12-18) */
    (function () {   // el guion avanza palabra a palabra y sube solo, como el teleprompter de la app
      const caja = document.getElementById('prompter-txt'); if (!caja) return;
      const ws = caja.textContent.trim().split(/\s+/);
      caja.innerHTML = ws.map(w => '<span>' + w + '</span>').join(' ');
      const sp = [].slice.call(caja.children); let i = 0;
      function paso() {
        if (!PROMPTER.parado) {
          sp.forEach((x, k) => x.className = k < i ? 'ya' : k === i ? 'ahora' : '');
          const lh = sp[0].offsetHeight || 14, top = sp[i].offsetTop - sp[0].offsetTop;
          caja.style.transform = 'translateY(' + (-Math.max(0, top - lh)) + 'px)';
          i = (i + 1) % sp.length; if (i === 0) setTimeout(() => { caja.style.transform = 'translateY(0)'; }, PROMPTER.vel);
        }
        setTimeout(paso, i === 0 ? 1400 : PROMPTER.vel * (/[.,]$/.test(ws[(i + ws.length - 1) % ws.length]) ? 2.2 : 1));
      }
      paso();
    })();
    (function () {   // clipper: la línea recorre la ponencia y cada momento sale al pasar por él
      const sc = document.querySelector('.et-scan'); if (!sc) return;
      const cab = sc.querySelector('.cab'), ms = [].slice.call(sc.querySelectorAll('.et-scan-bar b')), n = sc.querySelector('.et-scan-n');
      const clips = [].slice.call(document.querySelectorAll('.et-clip-in')), t0 = performance.now();
      setInterval(function () {
        const x = ((performance.now() - t0) / 1000 % 7) / 6 * 100;   // 6 s recorriendo y 1 s quieto al final
        cab.style.left = Math.min(100, x) + '%';
        let k = 0; ms.forEach(function (m) { const on = parseFloat(m.style.left) <= x; m.classList.toggle('si', on); if (on) k++; });
        n.textContent = k + (k === 1 ? ' momento' : ' momentos');
        clips.forEach(function (c, i) { c.classList.toggle('si', k >= [1, 4, 7][i]); });
      }, 60);
    })();
    (function () {   // miniaturas: escribe el título y va eligiendo una portada tras otra
      const t = document.querySelector('.et-mini-tit');
      if (t) { const txt = t.dataset.t; let n = 0; (function esc() { n = n > txt.length + 18 ? 0 : n + 1; t.innerHTML = txt.slice(0, Math.min(n, txt.length)) + '<span class="et-px-caret"></span>'; setTimeout(esc, n === 0 ? 600 : 70); })(); }
      setInterval(function () {
        document.querySelectorAll('.et-minis:not([hidden])').forEach(function (g) {
          const v = [].slice.call(g.children), k = v.findIndex(x => x.classList.contains('on'));
          v.forEach(x => x.classList.remove('on')); v[(k + 1) % v.length].classList.add('on');
        });
      }, 1600);
    })();



document.querySelectorAll('.et-minitabs').forEach(function(tabs){
  var caja=tabs.parentNode;
  function ver(t){
    tabs.querySelectorAll('[data-minis]').forEach(function(b){b.classList.toggle('on',b.dataset.minis===t)});
    caja.querySelectorAll('[data-grupo]').forEach(function(g){g.hidden=g.dataset.grupo!==t});
  }
  tabs.addEventListener('click',function(e){var b=e.target.closest('[data-minis]'); if(b) ver(b.dataset.minis)});
  tabs.addEventListener('keydown',function(e){var b=e.target.closest('[data-minis]'); if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault(); ver(b.dataset.minis)}});
});


document.querySelectorAll('.et-anim').forEach(function(c){
  var vs=[].slice.call(c.querySelectorAll('.et-anim-v')), ch=[].slice.call(c.querySelectorAll('.et-anim-chip'));
  var nom=c.parentNode.querySelector('.et-anim-nombre'), barra=c.querySelector('.et-anim-barra i'), i=0, visto=false;
  function ir(k){
    vs[i].pause(); vs[i].classList.remove('on'); ch[i].classList.remove('on');
    i=(k+vs.length)%vs.length; var v=vs[i];
    v.classList.add('on'); ch[i].classList.add('on'); if(nom) nom.textContent=v.dataset.nombre;
    if(window.__etCargaVideo)__etCargaVideo(v); v.currentTime=0; if(visto){var p=v.play(); if(p&&p.catch) p.catch(function(){});}
  }
  vs.forEach(function(v){
    v.addEventListener('ended',function(){ if(v===vs[i]) ir(i+1); });
    v.addEventListener('timeupdate',function(){ if(v===vs[i]&&v.duration) barra.style.width=(100*v.currentTime/v.duration)+'%'; });
  });
  ch.forEach(function(b){ b.addEventListener('click',function(){ visto=true; ir(+b.dataset.i); }); });
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){ es.forEach(function(e){
      if(e.isIntersecting){ visto=true; if(window.__etCargaVideo)__etCargaVideo(vs[i]); var p=vs[i].play(); if(p&&p.catch) p.catch(function(){}); } else vs[i].pause();
    }); },{threshold:.3}).observe(c);
  } else { visto=true; if(window.__etCargaVideo)__etCargaVideo(vs[0]); vs[0].play(); }
});


/* «Edita reels»: la tier list se va llenando mientras habla (video de su toma, 8/12) */
document.querySelectorAll('.et-reelvivo').forEach(function(t){
  var v=t.querySelector('video'), filas=[].slice.call(t.querySelectorAll('.et-tier p')), sub=t.querySelector('.et-subt');
  var guion=[[0,'canales para <b>conseguir clientes</b>'],[0.7,'el <b>número uno</b> es LinkedIn'],[1.9,'después, los <b>referidos</b>'],[3.1,'el <b>cold email</b> aún funciona'],[4.3,'los <b>ads</b>, si tienes oferta'],[5.5,'y las <b>ferias</b>, a la cola']];
  var ult=-1;
  function pinta(){
    var x=v.currentTime||0, k=0;
    for(var i=0;i<guion.length;i++) if(x>=guion[i][0]) k=i;
    if(k!==ult){ ult=k; sub.innerHTML=guion[k][1]; sub.classList.remove('pop'); void sub.offsetWidth; sub.classList.add('pop');
      filas.forEach(function(f,j){ f.classList.toggle('ver', j<k); }); }
  }
  v.addEventListener('timeupdate',pinta); v.addEventListener('seeked',pinta);
  pinta();
});


/* «Súper sencilla de utilizar»: demo que se hace sola (8/12) */
(function(){
  const D=document.getElementById('et-demo'); if(!D) return;
  const dv=D.querySelector('.et-dm-v'), ov=document.querySelector('.et-reel-v:not(.et-dm-v)'); if(dv&&ov&&!dv.dataset.src){dv.dataset.src=ov.dataset.src||ov.src;}
  const E=n=>D.querySelector('.et-esc[data-e="'+n+'"]'), K=k=>D.querySelector('[data-k="'+k+'"]');
  const cur=D.querySelector('.et-dm-cur'), paso=D.querySelector('.et-dm-paso');
  const dorm=ms=>new Promise(r=>setTimeout(r,ms));
  let vivo=false, corriendo=false;
  new IntersectionObserver(es=>{vivo=es[0].isIntersecting; if(vivo&&!corriendo) bucle();},{threshold:.25}).observe(D);
  function esc(n){D.querySelectorAll('.et-esc').forEach(e=>e.classList.toggle('on',e.dataset.e==String(n)));}
  function dice(n,t){paso.classList.remove('ver'); void paso.offsetWidth; paso.querySelector('.n').textContent=n; paso.querySelector('.t').textContent=t; paso.classList.add('ver');}
  function ir(el,ms){ if(!el) return dorm(ms); const a=D.getBoundingClientRect(), b=el.getBoundingClientRect();
    cur.style.transitionDuration=ms+'ms'; cur.style.transform='translate('+(b.left-a.left+b.width/2)+'px,'+(b.top-a.top+b.height/2)+'px)'; return dorm(ms+80);}
  async function clic(el){ cur.classList.remove('clic'); void cur.offsetWidth; cur.classList.add('clic'); if(el){el.classList.add('et-dm-pul'); setTimeout(()=>el.classList.remove('et-dm-pul'),350);} await dorm(380);}
  function reset(){
    D.querySelector('.et-dm-zona').classList.remove('lleno'); D.querySelector('.et-dm-fich').classList.remove('vuela');
    D.querySelectorAll('.et-dm-p').forEach(p=>p.classList.remove('hecho','ahora')); D.querySelector('.et-dm-bar i').style.width='0';
    D.querySelector('.et-dm-tel').classList.remove('nitido');
    const c2=D.querySelector('.et-dm-c2'), c3=D.querySelector('.et-dm-c3'); c2.style.width='33%'; c3.style.left='70%'; c3.style.width='30%';
    D.classList.remove('subs2'); D.querySelector('.et-dm-toast').className='et-dm-toast';
    cur.style.transitionDuration='0ms'; const r=D.getBoundingClientRect(); cur.style.transform='translate('+r.width*.62+'px,'+r.height*.78+'px)';
  }
  async function bucle(){
    corriendo=true;
    while(vivo){
      reset(); esc(1); dice(1,'Le das a «Crear proyecto»'); await dorm(900);
      await ir(K('crear'),1000); await clic(K('crear'));
      esc(2); dice(2,'Sueltas tu grabación…'); await dorm(500);
      D.querySelector('.et-dm-fich').classList.add('vuela'); await dorm(900); D.querySelector('.et-dm-zona').classList.add('lleno'); await dorm(500);
      dice(2,'…y le das a «Editar con Claude»'); await ir(K('editar'),900); await clic(K('editar'));
      esc(3); dice(3,'editatodo lo monta solo');
      const ps=[...D.querySelectorAll('.et-dm-p')], bar=D.querySelector('.et-dm-bar i'); D.querySelector('.et-dm-tel').classList.add('nitido');
      for(let i=0;i<ps.length;i++){ ps[i].classList.add('ahora'); bar.style.width=((i+1)/ps.length*100)+'%'; await dorm(750); ps[i].classList.remove('ahora'); ps[i].classList.add('hecho'); }
      await dorm(400);
      esc(4); dice(4,'Te lo da montado, en un editor normal'); await dorm(1600);
      dice(4,'Ajustas un corte…'); const b=K('borde'); await ir(b,900); cur.classList.add('agarra');
      const c2=D.querySelector('.et-dm-c2'), c3=D.querySelector('.et-dm-c3');
      c2.style.width='25%'; c3.style.left='62%'; c3.style.width='38%'; await ir(b,700); cur.classList.remove('agarra'); await dorm(400);
      dice(4,'…o el estilo de los subtítulos'); await ir(K('subs'),800); await clic(K('subs')); D.classList.add('subs2'); await dorm(1100);
      dice(5,'Y lo exportas'); await ir(K('exportar'),900); await clic(K('exportar'));
      const t=D.querySelector('.et-dm-toast'); t.classList.add('ver'); await dorm(1700); t.classList.add('ok'); await dorm(2300);
    }
    corriendo=false;
  }
})();
