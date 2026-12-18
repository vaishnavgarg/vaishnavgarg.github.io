const themeButton=document.getElementById('theme-toggle');
function setTheme(theme){document.documentElement.dataset.theme=theme;themeButton.setAttribute('aria-label',theme==='dark'?'Switch to light mode':'Switch to dark mode');themeButton.setAttribute('aria-pressed',String(theme==='dark'));themeButton.querySelector('.theme-label').textContent=theme==='dark'?'Light':'Dark';themeButton.querySelector('.theme-icon').textContent=theme==='dark'?'☀':'☾';}
let savedTheme='light';try{savedTheme=localStorage.getItem('vaishnav-main-design-theme')||'light'}catch{}setTheme(savedTheme==='dark'?'dark':'light');
themeButton.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(next);try{localStorage.setItem('vaishnav-main-design-theme',next)}catch{}});
// A Blob URL lets the embedded CV open in the browser's PDF viewer in a new tab.
const cvLinks=[...document.querySelectorAll('a[data-cv-view]')];
if(cvLinks.length&&cvLinks[0].getAttribute('href').startsWith('data:application/pdf')){
  try{
    const binary=atob(cvLinks[0].getAttribute('href').split(',')[1]);
    const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));
    const cvUrl=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
    cvLinks.forEach(link=>{link.href=cvUrl});
  }catch{}
}
document.querySelectorAll('a[download][href^="data:application/pdf"]').forEach(link=>link.addEventListener('click',event=>{try{const binary=atob(link.getAttribute('href').split(',')[1]);const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));event.preventDefault();const download=document.createElement('a');download.href=url;download.download=link.getAttribute('download')||'CV.pdf';document.body.appendChild(download);download.click();download.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}catch{}}));
const figureDialog=document.getElementById('figure-dialog');
document.querySelectorAll('.figure-enlarge').forEach(button=>button.addEventListener('click',()=>{const figure=button.closest('figure');const source=figure.querySelector('img');const target=figureDialog.querySelector('img');target.src=source.src;target.alt=source.alt;document.getElementById('figure-dialog-title').textContent=button.dataset.figureTitle;figureDialog.querySelector('.figure-dialog-caption').textContent=figure.querySelector('figcaption')?.textContent||'';figureDialog.showModal()}));
figureDialog.querySelector('.figure-close').addEventListener('click',()=>figureDialog.close());
figureDialog.addEventListener('click',event=>{if(event.target!==figureDialog)return;const r=figureDialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)figureDialog.close()});
const sectionLinks=[...document.querySelectorAll('[data-section]')];
const sections=['home','research','teaching','contact'].map(id=>document.getElementById(id));
function markSection(id){if(id==='other-writings')id='research';if(id==='recent-talks'||id==='about')id='home';sectionLinks.forEach(a=>{if(a.dataset.section===id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
function showPage(){const hash=location.hash.slice(1);const section=document.getElementById(hash);if(section)section.scrollIntoView({behavior:'instant',block:'start'});markSection(hash||'home')}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',event=>{const id=a.getAttribute('href').slice(1),section=document.getElementById(id);if(!section)return;event.preventDefault();try{history.replaceState(null,'','#'+id)}catch{location.hash=id};section.scrollIntoView({behavior:'instant',block:'start'});markSection(id)}));
let scrollTick=false;function updateCurrentSection(){scrollTick=false;let active='home';for(const section of sections){if(section.getBoundingClientRect().top<=150)active=section.id}if(innerHeight+scrollY>=document.documentElement.scrollHeight-5)active='contact';markSection(active)}
addEventListener('scroll',()=>{if(!scrollTick){scrollTick=true;requestAnimationFrame(updateCurrentSection)}},{passive:true});
addEventListener('hashchange',showPage);addEventListener('load',showPage);showPage();
