/* Solo Misión y Visión abre una página secundaria. El resto del menú es visual. */
document.querySelectorAll('a').forEach(a => a.addEventListener('click', e => {
  const href = a.getAttribute('href') || '';
  if (href !== 'mision-vision.html' && href !== 'index.html') e.preventDefault();
}));

// Dropdowns tipo bootnavbar: clic y cierre al hacer clic fuera.
document.querySelectorAll('.has-drop > a').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault();
  const li=a.parentElement;
  document.querySelectorAll('.has-drop.open').forEach(x=>{if(x!==li)x.classList.remove('open')});
  li.classList.toggle('open');
}));
document.addEventListener('click',e=>{if(!e.target.closest('.has-drop'))document.querySelectorAll('.has-drop.open').forEach(x=>x.classList.remove('open'))});

// Menús fijos al desplazarse, siguiendo la lógica de la página original.
const whiteNav=document.getElementById('main_navbar2'), blueNav=document.getElementById('main_navbar');
let blueNavStart=0;
function stickMenus(){
  const gobBarHeight=document.getElementById('barraGobmx').offsetHeight;
  whiteNav.classList.toggle('menu-fixed',window.scrollY>=gobBarHeight);
  blueNav.classList.toggle('menu-fixed',window.scrollY>=blueNavStart);
}
function refreshMenuPositions(){
  whiteNav.classList.remove('menu-fixed');
  blueNav.classList.remove('menu-fixed');
  blueNavStart=blueNav.getBoundingClientRect().top + window.scrollY;
  stickMenus();
}
window.addEventListener('scroll',stickMenus,{passive:true});
window.addEventListener('load',refreshMenuPositions);
window.addEventListener('resize',refreshMenuPositions);
refreshMenuPositions();

// Slider principal: movimiento suave automático.
let hero=0; const heroTrack=document.getElementById('heroTrack'), dots=[...document.querySelectorAll('.hero-dot')];
function setHero(n){
  const total=dots.length;
  hero=(n+total)%total;
  heroTrack.style.transform=`translateX(-${hero*(100/total)}%)`;
  dots.forEach((d,i)=>{
    const active=i===hero;
    d.classList.toggle('active',active);
    d.setAttribute('aria-current',active?'true':'false');
  });
}
dots.forEach(d=>d.addEventListener('click',()=>setHero(Number(d.dataset.slide))));
setInterval(()=>setHero(hero+1),5500);

// Carrusel Comunicación.
const newsTrack=document.getElementById('newsTrack'); let newsIndex=0;
function newsVisible(){return innerWidth<=700?1:innerWidth<=1200?3:4}
function newsMax(){return Math.max(0,newsTrack.children.length-newsVisible())}
function moveNews(n){newsIndex=Math.max(0,Math.min(newsMax(),n));newsTrack.style.transform=`translateX(-${newsIndex*(100/newsVisible())}%)`}
document.getElementById('newsPrev').onclick=()=>moveNews(newsIndex-1); document.getElementById('newsNext').onclick=()=>moveNews(newsIndex+1);
setInterval(()=>moveNews(newsIndex>=newsMax()?0:newsIndex+1),4500); addEventListener('resize',()=>moveNews(newsIndex));

// Carrusel de anexos.
const annexTrack=document.getElementById('annexTrack'); let annexIndex=0;
function annexVisible(){return 4}
function annexMax(){return Math.max(0,annexTrack.children.length-annexVisible())}
function moveAnnex(n){
  annexIndex=Math.max(0,Math.min(annexMax(),n));
  const itemWidth=100/annexTrack.children.length;
  annexTrack.style.transform=`translateX(-${annexIndex*itemWidth}%)`;
}
document.getElementById('annexPrev').onclick=()=>moveAnnex(annexIndex-1); document.getElementById('annexNext').onclick=()=>moveAnnex(annexIndex+1);
addEventListener('resize',()=>moveAnnex(annexIndex));

// Accesibilidad: contraste, tamaño de texto y guía.
let fontScale=1;
function applyFont(){document.documentElement.style.fontSize=(16*fontScale)+'px'}
document.querySelectorAll('.font-plus').forEach(b=>b.onclick=()=>{fontScale=Math.min(1.25,fontScale+.05);applyFont()});
document.querySelectorAll('.font-minus').forEach(b=>b.onclick=()=>{fontScale=Math.max(.85,fontScale-.05);applyFont()});
document.querySelectorAll('.font-reset').forEach(b=>b.onclick=()=>{fontScale=1;applyFont()});
function contrast(){document.body.classList.toggle('high-contrast')}
document.getElementById('contrastMini').onclick=contrast;document.getElementById('contrastPanel').onclick=contrast;
document.getElementById('accessFloat').onclick=()=>document.getElementById('accessPanel').classList.toggle('open');
document.getElementById('readLine').onclick=()=>document.body.classList.toggle('reading-guide');

// Contador visual local, solo para conservar el elemento de la portada.
const visits=document.getElementById('visits'); visits.textContent=(Math.floor(localStorage.getItem('tecVisits')||'12458')+1).toString().padStart(6,'0'); localStorage.setItem('tecVisits',visits.textContent);
