/* Núcleo Edita Todo (2026-12-18): contador, CTA, checkout, eventos y velocidad. Pixel intacto en el HTML. */

    // 1. Contador regresivo hasta el 15 de enero de 2027 a las 23:59:59
    function refreshCountdowns() {
      const target = new Date('2027-01-15T23:59:59').getTime();
      const now = new Date().getTime();
      const diff = Math.max(0, target - now);

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      const pad = (v) => String(v).padStart(2, '0');

      const topBar = document.getElementById('top-bar-timer');
      if (topBar) topBar.textContent = `${pad(d)}d : ${pad(h)}h : ${pad(m)}m : ${pad(s)}s`;

      const elD = document.getElementById('cd-days');
      const elH = document.getElementById('cd-hours');
      const elM = document.getElementById('cd-mins');
      const elS = document.getElementById('cd-secs');
      if (elD) elD.textContent = pad(d);
      if (elH) elH.textContent = pad(h);
      if (elM) elM.textContent = pad(m);
      if (elS) elS.textContent = pad(s);
    }
    setInterval(refreshCountdowns, 1000);
    refreshCountdowns();

    // 2. Toggles "Antes / Después" de las 4 Demos en Zig-Zag
    function toggleFormatDemo(key, state) {
      const rawEl = document.getElementById(`view-${key}-raw`);
      const editedEl = document.getElementById(`view-${key}-edited`);
      const rawBtn = document.getElementById(`btn-${key}-raw`);
      const editedBtn = document.getElementById(`btn-${key}-edited`);

      if (state === 'raw') {
        rawEl.classList.remove('hidden');
        rawEl.classList.add('flex');
        editedEl.classList.add('hidden');
        editedEl.classList.remove('flex');
        rawBtn.className = 'px-3.5 py-1.5 rounded-lg text-xs font-bold bg-gold-vivid text-navy-950 transition';
        editedBtn.className = 'px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-400 transition';
      } else {
        editedEl.classList.remove('hidden');
        editedEl.classList.add('flex');
        rawEl.classList.add('hidden');
        rawEl.classList.remove('flex');
        editedBtn.className = 'px-3.5 py-1.5 rounded-lg text-xs font-bold bg-gold-vivid text-navy-950 transition';
        rawBtn.className = 'px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-400 transition';
      }
    }

    // 3. Mini demo del teleprompter (Bonus 1): sigue tu voz, se para cuando paras
    var PROMPTER = { vel: 300, parado: false };
    function setPrompterState(mode) {
      const estado = document.getElementById('prompter-ppm');
      PROMPTER.parado = mode === 'pause';
      PROMPTER.vel = mode === 'fast' ? 150 : 300;
      estado.textContent = mode === 'pause' ? 'Parado: te espera' : mode === 'fast' ? 'Siguiendo tu voz · más rápido' : 'Siguiendo tu voz';
      const voz = document.getElementById('prompter-voz'); if (voz) voz.classList.toggle('quieta', PROMPTER.parado);
    }
    // 4. Acordeón de Preguntas Frecuentes
    function toggleFaqItem(btn) {
      const row = btn.closest('.faq-row');
      const isOpen = row.classList.contains('open');
      document.querySelectorAll('.faq-row').forEach((r) => r.classList.remove('open'));
      if (!isOpen) row.classList.add('open');
    }

    // 5. Sincronización en tiempo real del Complemento Opcional (+17 €) entre Landing y Checkout
    function syncConsultoriaBump(isChecked) {
      const landingCheck = document.getElementById('landing-bump-check');
      const modalCheck = document.getElementById('modal-bump-check');
      const landingLabel = document.getElementById('landing-bump-label');
      const modalLabel = document.getElementById('modal-bump-label');
      const landingPill = document.getElementById('landing-bump-pill');
      const modalPill = document.getElementById('modal-bump-pill');

      if (landingCheck) landingCheck.checked = isChecked;
      if (modalCheck) modalCheck.checked = isChecked;

      if (isChecked) {
        landingLabel.classList.add('order-bump-selected');
        modalLabel.classList.add('order-bump-selected');
        landingPill.textContent = '✓ Añadido (+17 €)';
        landingPill.className = 'inline-flex items-center px-3.5 py-2 rounded-xl bg-mint-vivid text-navy-950 text-xs font-black shrink-0 w-fit';
        modalPill.textContent = '✓ Añadida';
        modalPill.className = 'text-xs font-black px-2.5 py-1 rounded-lg bg-mint-vivid text-navy-950 shrink-0';
      } else {
        landingLabel.classList.remove('order-bump-selected');
        modalLabel.classList.remove('order-bump-selected');
        landingPill.textContent = 'Añadir +17 €';
        landingPill.className = 'inline-flex items-center px-3.5 py-2 rounded-xl bg-navy-800 border border-white/15 text-xs font-extrabold text-gold-soft shrink-0 w-fit';
        modalPill.textContent = '+17 €';
        modalPill.className = 'text-xs font-extrabold px-2.5 py-1 rounded-lg bg-navy-950 border border-white/10 text-gold-soft shrink-0';
      }

      // Actualizar dinámicamente el Botón de Compra 4
      const btn4 = document.getElementById('cta-button-4');
      const note4 = document.getElementById('cta-button-4-note');
      if (btn4 && note4) {
        if (isChecked) {
          btn4.textContent = 'Continuar al acceso lifetime + el embudo de Instagram por 44 €';
          note4.textContent = '✓ embudo de Instagram estratégica añadida a tu acceso (27 € + 17 €, pago único).';
        } else {
          btn4.textContent = 'Continuar al acceso lifetime por 27 €';
          note4.textContent = 'También podrás añadir o desmarcar el embudo de Instagram en la ventana de pago.';
        }
      }

      // Actualizar resumen del Modal de Checkout
      const bumpLine = document.getElementById('modal-bump-line');
      const totalAmount = document.getElementById('modal-total-amount');
      const payButton = document.getElementById('modal-pay-button');

      if (isChecked) {
        bumpLine.classList.remove('hidden');
        bumpLine.classList.add('flex');
        totalAmount.textContent = '44 €';
        payButton.textContent = 'Completar acceso + embudo de Instagram · 44 €';
      } else {
        bumpLine.classList.add('hidden');
        bumpLine.classList.remove('flex');
        totalAmount.textContent = '27 €';
        payButton.textContent = 'Completar acceso ahora · 27 €';
      }
    }

    // 6. Apertura y cierre del Modal de Checkout

  function openCheckoutModal(forceBump) {
    const checkoutUrl = new URL('https://elcirculointimo.com/editatodo-checkout');

    // 1. Mantener UTMs, fbclid o gclid desde la landing hacia el checkout
    const currentParams = new URLSearchParams(window.location.search);
    currentParams.forEach(function (value, key) {
      checkoutUrl.searchParams.set(key, value);
    });

    // 2. Detectar si el checkbox de la embudo de Instagram (+17 €) está marcado en la landing
    // Si tu checkbox tiene un ID específico, ponlo primero en el selector
    const bumpCheckbox = document.querySelector(
      '#bump-checkbox, #consultoria-checkbox, #upsell-checkbox, main input[type="checkbox"]:checked, section input[type="checkbox"]:checked'
    );

    const isBumpSelected =
      forceBump === true || Boolean(bumpCheckbox && bumpCheckbox.checked);

    if (isBumpSelected) {
      checkoutUrl.searchParams.set('bump', '1');
    } else {
      checkoutUrl.searchParams.delete('bump');
    }

    window.location.href = checkoutUrl.toString();
  }

  // Por si algún botón de la landing es un enlace directo en vez de usar openCheckoutModal()
  document.addEventListener('click', function (e) {
    const directLink = e.target.closest('a[href*="editatodo-checkout"]');
    if (directLink) {
      e.preventDefault();
      openCheckoutModal();
    }
  });

  

(function(){
  var bar=document.getElementById('sticky-cta');
  function onScroll(){
    var cta=document.getElementById(window.innerWidth>=1024?'first-cta':'first-cta-mobile');
    var pastHero=cta?cta.getBoundingClientRect().bottom<0:false;
    var nearEnd=window.innerHeight+window.scrollY>document.body.scrollHeight-700;
    bar.style.transform=(pastHero&&!nearEnd)?'translateY(0)':'translateY(120%)';
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  var ENDPOINT='https://services.leadconnectorhq.com/hooks/F4POr5K3Rc86dwwMsvdF/webhook-trigger/59b05090-a60f-44bb-bc6a-9d6e5362c256';
  function cookie(n){var m=document.cookie.match(new RegExp('(^| )'+n+'=([^;]+)'));return m?decodeURIComponent(m[2]):'';}
function etExternalId(){var id=cookie('et_external_id')||window.__etExternalId||'';if(!/^[A-Za-z0-9._-]{8,128}$/.test(id))id='';if(!id){try{id=localStorage.getItem('et_external_id')||sessionStorage.getItem('et_external_id')||'';}catch(e){}if(!/^[A-Za-z0-9._-]{8,128}$/.test(id))id='';}if(!id){id=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():'et-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12)+Math.random().toString(36).slice(2,12);}window.__etExternalId=id;try{document.cookie='et_external_id='+encodeURIComponent(id)+'; Max-Age=31536000; Path=/; SameSite=Lax; Secure';}catch(e){}try{localStorage.setItem('et_external_id',id);}catch(e){}try{sessionStorage.setItem('et_external_id',id);}catch(e){}return id;}
function etFbc(){var c=cookie('_fbc');if(c)return c;try{c=sessionStorage.getItem('et_fbc')||'';}catch(e){}if(c)return c;try{var id=new URLSearchParams(location.search).get('fbclid');if(id&&/^[A-Za-z0-9_-]+$/.test(id)){c='fb.1.'+Date.now()+'.'+id;try{sessionStorage.setItem('et_fbc',c);}catch(e){}return c;}}catch(e){}return '';}
  var orig=window.openCheckoutModal;
  if(orig){window.openCheckoutModal=function(forceBump){
    if(sessionStorage.getItem('et_atc_sent'))return orig(forceBump);
    sessionStorage.setItem('et_atc_sent','1');
    var eventId='atc-'+Date.now()+'-'+Math.random().toString(36).slice(2,10);
    var params={content_ids:['editatodo-lifetime'],content_type:'product',value:27,currency:'EUR'};
    if(window.fbq)fbq('track','AddToCart',params,{eventID:eventId});
    if(ENDPOINT){var payload=JSON.stringify({event_name:'AddToCart',event_id:eventId,event_time:Math.floor(Date.now()/1000),event_source_url:location.href,action_source:'website',fbp:cookie('_fbp'),fbc:cookie('_fbc'),custom_data:params,email:'eventos-meta@elcirculointimo.com',first_name:'Meta Eventos EditaTodo'});
payload=JSON.stringify(Object.assign(JSON.parse(payload),{external_id:etExternalId(),fbp:cookie('_fbp'),fbc:etFbc(),client_user_agent:navigator.userAgent}));
      if(navigator.sendBeacon)navigator.sendBeacon(ENDPOINT,new Blob([payload],{type:'application/json'}));
      else fetch(ENDPOINT,{method:'POST',body:payload,keepalive:true,headers:{'Content-Type':'application/json'}});}
    return orig(forceBump);
  };}
})();


(function(){
if(window.__etAtcFix)return;window.__etAtcFix=1;
var HOOK='https://services.leadconnectorhq.com/hooks/F4POr5K3Rc86dwwMsvdF/webhook-trigger/59b05090-a60f-44bb-bc6a-9d6e5362c256';
var PUENTE='https://puente.elcirculointimo.com/capi';
function etBeacon(url,payload){try{if(navigator.sendBeacon) navigator.sendBeacon(url,new Blob([payload],{type:'text/plain;charset=UTF-8'}));else fetch(url,{method:'POST',body:payload,keepalive:true,headers:{'Content-Type':'text/plain;charset=UTF-8'}});}catch(e){}}
function cookie(n){var m=document.cookie.match(new RegExp('(?:^|; )'+n+'=([^;]*)'));return m?decodeURIComponent(m[1]):'';}
function etExternalId(){var id=cookie('et_external_id')||window.__etExternalId||'';if(!/^[A-Za-z0-9._-]{8,128}$/.test(id))id='';if(!id){try{id=localStorage.getItem('et_external_id')||sessionStorage.getItem('et_external_id')||'';}catch(e){}if(!/^[A-Za-z0-9._-]{8,128}$/.test(id))id='';}if(!id){id=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():'et-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12)+Math.random().toString(36).slice(2,12);}window.__etExternalId=id;try{document.cookie='et_external_id='+encodeURIComponent(id)+'; Max-Age=31536000; Path=/; SameSite=Lax; Secure';}catch(e){}try{localStorage.setItem('et_external_id',id);}catch(e){}try{sessionStorage.setItem('et_external_id',id);}catch(e){}return id;}
function etFbc(){var c=cookie('_fbc');if(c)return c;try{c=sessionStorage.getItem('et_fbc')||'';}catch(e){}if(c)return c;try{var id=new URLSearchParams(location.search).get('fbclid');if(id&&/^[A-Za-z0-9_-]+$/.test(id)){c='fb.1.'+Date.now()+'.'+id;try{sessionStorage.setItem('et_fbc',c);}catch(e){}return c;}}catch(e){}return '';}
function fire(){
try{if(sessionStorage.getItem('et_atc_sent'))return;sessionStorage.setItem('et_atc_sent','1');}catch(e){}
var eventId='addtocart_'+Date.now()+'_'+Math.random().toString(36).slice(2,12);
var data={value:27,currency:'EUR',content_ids:['editatodo-lifetime'],content_type:'product',num_items:1};
try{if(window.fbq){fbq('init','551788414196570');fbq('trackSingle','551788414196570','AddToCart',data,{eventID:eventId});}}catch(e){}
var payload={email:'eventos-meta@elcirculointimo.com',first_name:'Meta',last_name:'Eventos EditaTodo',event_name:'AddToCart',event_time:Math.floor(Date.now()/1000),event_id:eventId,event_source_url:location.href,action_source:'website',fbp:cookie('_fbp'),fbc:cookie('_fbc'),client_user_agent:navigator.userAgent,custom_data:data};
payload.external_id=etExternalId();payload.fbp=cookie('_fbp');payload.fbc=etFbc();payload.client_user_agent=navigator.userAgent;
etBeacon(PUENTE,JSON.stringify(payload));}
var prev=window.openCheckoutModal;
if(typeof prev==='function'){window.openCheckoutModal=function(){fire();return prev.apply(this,arguments);};}
document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href*="editatodo-checkout"]'):null;if(a)fire();},true);
})();


/* --- Velocidad: vídeos, animaciones y demos solo al acercarse --- */
(function(){
  var BASE=document.currentScript?document.currentScript.src.replace(/[^/]*$/,''):'';
  window.__etCargaVideo=function(v){ if(v&&!v.src&&v.dataset.src){ v.src=v.dataset.src; } };
  function play(v){ __etCargaVideo(v); v.muted=true; v.playsInline=true; if(v.paused){var p=v.play(); if(p&&p.catch)p.catch(function(){});} }
  if(!('IntersectionObserver' in window)){
    document.querySelectorAll('video:not(#mac-vsl-v):not(.et-anim-v)').forEach(play); cargarDemos(); return;
  }
  // VSL: poster primero, reproduce tras el primer pintado si se ve o está cerca
  var vsl=document.getElementById('mac-vsl-v');
  if(vsl){
    var ioV=new IntersectionObserver(function(es){ es.forEach(function(e){
      if(e.isIntersecting){ ioV.disconnect(); requestAnimationFrame(function(){requestAnimationFrame(function(){ if(!vsl.controls) play(vsl); });}); }
    }); },{rootMargin:'250px 0px'});
    ioV.observe(vsl);
  }
  // Vídeos secundarios: data-src, solo al acercarse; pausa al salir
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){
    if(e.isIntersecting) play(e.target); else e.target.pause();
  }); },{rootMargin:'400px 0px',threshold:0});
  document.querySelectorAll('video:not(#mac-vsl-v):not(.et-anim-v)').forEach(function(v){ io.observe(v); });
  // Chips: precargar solo el activo al acercarse; su script manda en el play
  var ioC=new IntersectionObserver(function(es){ es.forEach(function(e){ if(!e.isIntersecting)return;
    __etCargaVideo(e.target.querySelector('.et-anim-v.on')||e.target.querySelector('.et-anim-v')); ioC.unobserve(e.target);
  }); },{rootMargin:'500px 0px'});
  document.querySelectorAll('.et-anim').forEach(function(c){ ioC.observe(c); });
  // Animaciones CSS: en pausa fuera de pantalla
  var ioA=new IntersectionObserver(function(es){ es.forEach(function(e){
    e.target.classList.toggle('et-fuera',!e.isIntersecting);
  }); },{rootMargin:'300px 0px'});
  document.querySelectorAll('article,section:not(#hero-section),footer').forEach(function(el){ el.classList.add('et-fuera'); ioA.observe(el); });
  // JS de demos + fuente Bricolage: solo cuando una demo se acerca
  var demosPedidas=false;
  function cargarDemos(){ if(demosPedidas)return; demosPedidas=true;
    var f=document.createElement('link'); f.rel='stylesheet';
    f.href='https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&display=swap';
    document.head.appendChild(f);
    var s=document.createElement('script'); s.src=BASE+'editatodo-demos.js'; s.defer=true; document.body.appendChild(s);
  }
  window.__etCargarDemos=cargarDemos;
  var ioD=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ cargarDemos(); ioD.disconnect(); } }); },{rootMargin:'700px 0px'});
  document.querySelectorAll('article,#et-demo').forEach(function(el){ ioD.observe(el); });
})();
