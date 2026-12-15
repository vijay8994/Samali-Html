(function(){
 // scroll reveal
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
 document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});

 // header state (transparent -> solid) + mega menu with overlay
 var hd=document.querySelector('header.site'),tg=document.getElementById('toggle'),mg=document.getElementById('mega'),ov=document.getElementById('overlay');
 function hstate(){hd.classList.toggle('solid',window.scrollY>10||!mg.hidden)}
 function mega(o){
  mg.hidden=!o;
  tg.setAttribute('aria-expanded',o);
  tg.setAttribute('aria-label',o?'Close services menu':'Open services menu');
  hd.classList.toggle('open',o);
  ov.classList.toggle('show',o);
  document.body.classList.toggle('noscroll',o);
  hstate();
 }
 window.addEventListener('scroll',hstate,{passive:true});hstate();
 tg.onclick=function(e){e.stopPropagation();mega(mg.hidden)};
 mg.addEventListener('click',function(e){e.stopPropagation();if(e.target.closest('a'))mega(false)});
 ov.addEventListener('click',function(){mega(false)});
 document.addEventListener('click',function(){if(!mg.hidden)mega(false)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!mg.hidden){mega(false);tg.focus()}});

 // text size + contrast
 var size=16;
 document.querySelectorAll('.fsz button').forEach(function(b){b.onclick=function(){
  var d=+b.dataset.s;size=d===0?16:Math.min(20,Math.max(13,size+d*2));
  document.documentElement.style.setProperty('--fs',size+'px');
  document.querySelectorAll('.fsz button').forEach(function(x){x.classList.toggle('on',x===b)})}});
 var hc=document.getElementById('hc');
 hc.onclick=function(){var on=document.body.classList.toggle('hc');hc.setAttribute('aria-pressed',on)};
 // dark theme (remembered)
 var dk=document.getElementById('dk');
 function dark(on){document.body.classList.toggle('dark',on);dk.setAttribute('aria-pressed',on);dk.textContent=on?'Light':'Dark';try{localStorage.setItem('samali-theme',on?'dark':'light')}catch(e){}}
 dk.onclick=function(){dark(!document.body.classList.contains('dark'))};
 try{if(localStorage.getItem('samali-theme')==='dark')dark(true)}catch(e){}
 document.getElementById('yr').textContent=new Date().getFullYear();
})();