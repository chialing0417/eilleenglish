(()=>{
const root=document.documentElement;
const setLang=l=>{root.dataset.lang=l;root.lang=l==='zh'?'zh-Hant':'en';document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.set===l)));try{localStorage.setItem('ec-lang',l)}catch(e){}};
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.set)));
try{const s=localStorage.getItem('ec-lang');if(s==='en'||s==='zh')setLang(s)}catch(e){}
const nav=document.querySelector('nav'),mb=document.getElementById('menu-btn');
if(nav&&mb){mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',String(o))});
document.querySelectorAll('#nav-links a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded','false')}));}
const cm=document.getElementById('copy-mail');
if(cm)cm.addEventListener('click',async()=>{const z=cm.querySelector('.zh'),e=cm.querySelector('.en');try{await navigator.clipboard.writeText(cm.dataset.copy);z.textContent='已複製';e.textContent='Copied'}catch(err){z.textContent='請手動複製';e.textContent='Copy it manually'}setTimeout(()=>{z.textContent='複製 Email';e.textContent='Copy email'},2200)});
{const dd=document.querySelector('.dd'),db=dd&&dd.querySelector('.dd-btn');if(db){db.addEventListener('click',e=>{e.stopPropagation();const o=dd.classList.toggle('open');db.setAttribute('aria-expanded',String(o))});document.addEventListener('click',e=>{if(!dd.contains(e.target)){dd.classList.remove('open');db.setAttribute('aria-expanded','false')}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){dd.classList.remove('open');db.setAttribute('aria-expanded','false')}})}}
})();
