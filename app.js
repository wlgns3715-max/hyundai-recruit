(()=>{const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#primary-nav');if(menu&&nav){function close(){nav.classList.remove('is-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','메뉴 열기')}menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)close();else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','메뉴 닫기');nav.classList.add('is-open')}});nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('is-open')){close();menu.focus()}})}document.querySelectorAll('video').forEach(v=>{v.addEventListener('play',()=>document.querySelectorAll('video').forEach(o=>{if(o!==v)o.pause()}))})})();

/* User-controlled visual reel: no unexpected sound, and never competes with other videos. */
(()=>{const video=document.querySelector('.hero-reel'),toggle=document.querySelector('.reel-toggle');if(!video||!toggle)return;const update=()=>{const playing=!video.paused;toggle.textContent=playing?'일시정지':'재생';toggle.setAttribute('aria-label',playing?'행사 영상 정지':'행사 영상 재생');toggle.setAttribute('aria-pressed',String(playing))};toggle.addEventListener('click',async()=>{if(!video.paused){video.pause();return}if(!video.getAttribute('src'))video.src=video.dataset.src;try{await video.play()}catch(e){update()}});video.addEventListener('play',update);video.addEventListener('pause',update);video.addEventListener('error',update);if(!matchMedia('(prefers-reduced-motion: reduce)').matches){video.src=video.dataset.src;video.play().catch(update)}})();

/* Section navigation and candidate-directed inquiry. Nothing is transmitted or stored. */
(()=>{const links=[...document.querySelectorAll('.section-nav a')];if('IntersectionObserver'in window&&links.length){const targets=links.map(a=>document.getElementById(a.hash.slice(1))).filter(Boolean);const observed=new Map();const observer=new IntersectionObserver(entries=>{entries.forEach(e=>observed.set(e.target,e.isIntersecting));const current=targets.find(s=>observed.get(s));if(current)links.forEach(a=>a.getAttribute('href')==='#'+current.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))},{rootMargin:'-28% 0px -55% 0px',threshold:0});targets.forEach(t=>observer.observe(t))}
})();

document.querySelectorAll('.broadcast-gallery').forEach(g=>{
 const v=g.querySelector('video'),choices=[...g.querySelectorAll('.broadcast-choice')];
 choices.forEach(b=>b.addEventListener('click',()=>{
  choices.forEach(o=>o.setAttribute('aria-pressed',String(o===b)));
  v.pause();v.src='kdh-'+b.dataset.clip+'.mp4';v.poster='kdh-'+b.dataset.clip+'.jpg';v.muted=true;
  v.setAttribute('aria-label',b.querySelector('span').textContent+' 홈쇼핑 보험방송 사례');v.load();v.play().catch(()=>{});
 }));
});
function expandHash(){const id=decodeURIComponent(location.hash.slice(1));if(!id)return;const t=document.getElementById(id);if(t){let a=t.closest('details');while(a){a.open=true;a=a.parentElement.closest('details')}}}
window.addEventListener('hashchange',expandHash);expandHash();
