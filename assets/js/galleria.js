// Galleria degli affreschi: tocca una foto per vederla grande, frecce o scorrimento per passare alla successiva.
(function(){
  var link=[].slice.call(document.querySelectorAll('a[data-galleria]')); if(!link.length) return;
  var d=document.createElement('dialog'); d.className='lente'; d.setAttribute('aria-label','Foto ingrandita');
  d.innerHTML='<div class="lente-dentro"><img alt=""><p></p></div><button class="chiudi" aria-label="Chiudi">×</button><button class="prec" aria-label="Foto precedente">‹</button><button class="succ" aria-label="Foto successiva">›</button>';
  document.body.appendChild(d);
  var img=d.querySelector('img'), cap=d.querySelector('p'), i=0;
  function mostra(n){i=(n+link.length)%link.length;var a=link[i],t=a.parentNode.querySelector('figcaption');img.src=a.href;img.alt=a.querySelector('img').alt;cap.textContent=t?t.textContent:'';}
  link.forEach(function(a,n){a.addEventListener('click',function(e){if(!d.showModal)return;e.preventDefault();mostra(n);d.showModal();});});
  d.querySelector('.chiudi').onclick=function(){d.close();};
  d.querySelector('.prec').onclick=function(){mostra(i-1);};
  d.querySelector('.succ').onclick=function(){mostra(i+1);};
  d.addEventListener('click',function(e){if(e.target===d||e.target.classList.contains('lente-dentro'))d.close();});
  d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')mostra(i-1);if(e.key==='ArrowRight')mostra(i+1);});
  var x0=null; d.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;},{passive:true});
  d.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)mostra(i+(dx<0?1:-1));x0=null;});
})();
