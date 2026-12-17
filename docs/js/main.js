import {projects,skills} from './data.js';
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>Array.from(root.querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset=(p,index)=>'assets/'+p.id+'-'+index+'.webp';
const projectCard=p=>'<article class="project" id="'+esc(p.id)+'"><div class="project-art" style="--project-glow:'+esc(p.glow)+'">'+p.previews.map(index=>'<button class="phone-preview" data-project="'+p.id+'" data-index="'+(index-1)+'" aria-label="View '+esc(p.title+' '+p.screens[index-1])+'"><img src="'+asset(p,index)+'" alt="'+esc(p.screens[index-1])+'" loading="lazy" width="432" height="960"></button>').join('')+'</div><div class="project-content"><p class="project-category">'+esc(p.category)+'</p><h3 class="project-title">'+esc(p.title)+'</h3><p class="project-description">'+esc(p.description)+'</p><ul class="project-features">'+p.features.map(f=>'<li>'+esc(f)+'</li>').join('')+'</ul><div class="tags">'+p.tags.map(t=>'<span class="tag">'+esc(t)+'</span>').join('')+'</div><div class="project-actions"><a class="button primary" href="'+esc(p.url)+'" target="_blank" rel="noopener noreferrer"><span class="play-triangle" aria-hidden="true"></span> Google Play</a><button class="button secondary" data-project="'+p.id+'" data-index="0">View all '+p.screens.length+' screens</button></div></div></article>';
$('#projects-list').innerHTML=projects.map(projectCard).join('');
$('#skills-list').innerHTML=skills.map(([glyph,title,desc])=>'<article class="skill-card"><span class="glyph" aria-hidden="true">'+esc(glyph)+'</span><h3>'+esc(title)+'</h3><p>'+esc(desc)+'</p></article>').join('');
const dialog=$('#gallery');let active=null,idx=0,lastFocus=null;
function updateGallery(){
 if(!active)return;
 const img=$('#gallery-image');img.src=asset(active,idx+1);img.alt=active.title+' — '+active.screens[idx];
 $('#gallery-caption').textContent=(idx+1)+' / '+active.screens.length+' · '+active.screens[idx];
 $$('#gallery-thumbnails button').forEach((b,i)=>b.setAttribute('aria-current',String(i===idx)));
}
function showGallery(id,index){active=projects.find(p=>p.id===id);if(!active)return;idx=index;lastFocus=document.activeElement;
 $('#gallery-title').textContent=active.title;
 $('#gallery-thumbnails').innerHTML=active.screens.map((label,i)=>'<button aria-label="'+esc(label)+'" data-thumb="'+i+'"><img src="'+asset(active,i+1)+'" alt=""></button>').join('');
 updateGallery();dialog.showModal();$('#gallery-close').focus();
}
function step(n){if(!active)return;idx=(idx+n+active.screens.length)%active.screens.length;updateGallery()}
document.addEventListener('click',e=>{const target=e.target.closest('[data-project]');if(target)showGallery(target.dataset.project,Number(target.dataset.index));const thumb=e.target.closest('[data-thumb]');if(thumb){idx=Number(thumb.dataset.thumb);updateGallery()}});
$('#gallery-close').addEventListener('click',()=>dialog.close());$('.gallery-prev').addEventListener('click',()=>step(-1));$('.gallery-next').addEventListener('click',()=>step(1));
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
dialog.addEventListener('close',()=>{lastFocus?.focus();active=null});
const menu=$('.menu-toggle'),nav=$('#navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
$$('#navigation a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const navLinks=$$('#navigation a');
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){navLinks.forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id))}},{rootMargin:'-18% 0px -56% 0px'});for(const link of navLinks){const sec=$(link.hash);if(sec)observer.observe(sec)}
 const revealObserver=new IntersectionObserver(entries=>{for(const item of entries)if(item.isIntersecting){item.target.classList.add('reveal');revealObserver.unobserve(item.target)}},{threshold:.10});$$('.project,.skill-card,.experience-card,.about-copy,.contact-panel').forEach(el=>revealObserver.observe(el))
}
$('#contact-form').addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);const name=data.get('name'),email=data.get('email'),message=data.get('message');const subject=encodeURIComponent('Portfolio enquiry from '+name);const body=encodeURIComponent('Hello Nikhil,\n\n'+message+'\n\nFrom '+name+' ('+email+')');$('#form-status').textContent='Your message is prepared. Send it from your email app.';location.href='mailto:nikhilsaho01671@gmail.com?subject='+subject+'&body='+body});
$('#year').textContent=new Date().getFullYear();
