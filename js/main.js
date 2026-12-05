// Общая инициализация интерфейса VIOÉ
document.documentElement.classList.add('js');
const burger=document.querySelector('.nav-toggle'),nav=document.querySelector('#site-nav');
if(burger&&nav){
 const setMenu=open=>{burger.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);};
 burger.addEventListener('click',()=>setMenu(burger.getAttribute('aria-expanded')!=='true'));
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('is-open')){setMenu(false);burger.focus();}});
}
const themeButton=document.querySelector('[data-theme-toggle]');
if(themeButton){
 const applyTheme=dark=>{document.body.classList.toggle('dark',dark);themeButton.setAttribute('aria-pressed',String(dark));themeButton.textContent=dark?'☀ Светлая':'☾ Тема';};
 applyTheme(localStorage.getItem('vioe-theme')==='dark');
 themeButton.addEventListener('click',()=>{const dark=!document.body.classList.contains('dark');localStorage.setItem('vioe-theme',dark?'dark':'light');applyTheme(dark);});
}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=String(new Date().getFullYear()));
document.addEventListener('DOMContentLoaded',()=>{if(window.VioeStore)window.VioeStore.updateBadges();});
