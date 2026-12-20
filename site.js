const $=id=>document.getElementById(id);
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined&&text!==null)n.textContent=String(text);return n};
const paths={
 arrow:'<path d="M5 19 19 5M8 5h11v11"/>',right:'<path d="M4 12h15m-6-6 6 6-6 6"/>',left:'<path d="M20 12H5m6-6-6 6 6 6"/>',
 phone:'<path d="M6 3 3 6c0 7.5 7.5 15 15 15l3-3-5-4-2 2a14 14 0 0 1-6-6l2-2-4-5Z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
 pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.1" stroke-width="3"/>',
 linkedin:'<path d="M5 9v10M5 5v.1M10 19V9m0 4a4 4 0 0 1 8 0v6" stroke-width="2.5"/>',
 youtube:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 6 3-6 3Z" fill="currentColor" stroke="none"/>',
 shape:'<circle cx="9" cy="9" r="6"/><path d="M10 16h11v5H10Z"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 print:'<path d="M7 8V3h10v5M7 17H3V9h18v8h-4M7 14h10v7H7Z"/>',
 poster:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m8 16 3-4 3 2 3-5M8 7h4"/>'
};
function icon(name){const n=el('span');n.innerHTML='<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+(paths[name]||paths.arrow)+'</svg>';return n.firstElementChild}
function url(value){const v=String(value||'').trim();if(!v)return '';if(v[0]==='#'||/^(https?:|mailto:|tel:)/i.test(v))return v;if(/^www\./i.test(v))return 'https://'+v;return ''}
function imageUrl(value){const v=String(value||'').trim();return /^(data:image\/|https?:\/\/)/i.test(v)||(v.startsWith('assets/')&&!v.includes('..'))?v:''}
function image(src,alt,cls){const u=imageUrl(src);if(!u)return null;const n=el('img',cls);n.src=u;n.alt=alt||'';return n}
function link(label,href,cls='quiet',arrow=true){const u=url(href);if(!label||!u)return null;const a=el('a',cls,label);a.href=u;if(/^https?:/i.test(u)){a.target='_blank';a.rel='noopener noreferrer'}if(arrow)a.append(icon('arrow'));return a}
function append(parent,...nodes){for(const n of nodes)if(n)parent.append(n);return parent}
const fonts={Arial:'Arial,Helvetica,sans-serif',Helvetica:'Helvetica,Arial,sans-serif',Verdana:'Verdana,Geneva,sans-serif',Georgia:'Georgia,serif',System:'system-ui,-apple-system,sans-serif',Courier:'"Courier New",monospace',Custom:'"Portfolio Custom",Arial,sans-serif'};
const settings=portfolio.settings;
const root=document.documentElement;
const color=(v,f)=>/^#[0-9a-f]{6}$/i.test(v||'')?v:f;
const number=(v,min,max,f)=>Number.isFinite(Number(v))&&v!==''&&v!==null?Math.min(max,Math.max(min,Number(v))):f;
root.style.setProperty('--font',fonts[settings.font]||fonts.Arial);
root.style.setProperty('--accent',color(settings.accent,'#f47721'));
root.style.setProperty('--ink',color(settings.ink,'#181818'));
root.style.setProperty('--paper',color(settings.background,'#ffffff'));
root.style.setProperty('--radius',number(settings.radius,0,60,24)+'px');
root.style.setProperty('--body-size',number(settings.bodySize,12,28,16)+'px');
root.style.setProperty('--body-weight',number(settings.bodyWeight,300,900,400));
root.style.setProperty('--heading-weight',number(settings.headingWeight,300,900,400));
root.style.setProperty('--hero-weight',number(settings.heroWeight,300,900,800));
root.style.setProperty('--hero-max',number(settings.heroMax,48,180,112)+'px');root.style.setProperty('--heading-max',number(settings.headingMax,32,140,82)+'px');
if(settings.fontFile&&(/^[a-z]+:/i.test(settings.fontFile)||settings.fontFile.startsWith('assets/'))&&'FontFace' in window){
 try{const face=new FontFace('Portfolio Custom','url('+JSON.stringify(settings.fontFile)+')');face.load().then(f=>document.fonts.add(f)).catch(()=>{})}catch(e){}
}
document.title=settings.name||settings.brandName||'Portfolio';
const brand=$('brand'),logo=image(settings.logo,settings.brandName+' logo');
append(brand,logo||el('span','',settings.brandName||settings.name||'Home'));brand.href='#home';brand.setAttribute('aria-label',(settings.brandName||settings.name)+' home');
const pages=Array.isArray(portfolio.pages)?portfolio.pages:[],home=pages.find(p=>p.id==='home')||pages[0];
function pageHref(p){return p===home?'#home':'#page/'+encodeURIComponent(p.id)}
function sectionHref(p,s){return p===home?'#'+encodeURIComponent(s.id):pageHref(p)+'/'+encodeURIComponent(s.id)}
function buildNav(){
 const nav=$('nav');nav.replaceChildren();
 if(home)for(const s of home.sections||[])if(s.showInNav)append(nav,link(s.navLabel||s.title,sectionHref(home,s),'',false));
 for(const p of pages)if(p!==home&&p.showInNav)append(nav,link(p.navLabel||p.title,pageHref(p),'',false));
 for(const l of portfolio.navLinks||[])append(nav,link(l.label,l.url,'',false));
 const cta=$('header-cta');cta.replaceChildren();const a=link(settings.ctaLabel,settings.ctaUrl,'btn');if(a){cta.setAttribute('href',a.getAttribute('href'));cta.textContent=settings.ctaLabel;cta.append(icon('arrow'));cta.hidden=false;if(a.target){cta.target=a.target;cta.rel=a.rel}else{cta.removeAttribute('target')}}else cta.hidden=true;
}
buildNav();
function heading(s){
 const box=el('div','section-heading'),left=el('div');
 if(s.kicker)append(left,append(el('div','eyebrow'),el('span','dot'),document.createTextNode(s.kicker)));
 const h=el('h2','',s.title||'');if(s.accentDot)h.append(el('span','accent','.'));left.append(h);box.append(left);
 if(s.text)box.append(el('p','',s.text));return box;
}
function sectionStyle(n,s){
 if(s.align==='center')n.classList.add('centered');
 if(fonts[s.font])n.style.fontFamily=fonts[s.font];
 if(s.headingWeight){n.style.setProperty('--heading-weight',number(s.headingWeight,300,900,400));n.style.setProperty('--section-hero-weight',number(s.headingWeight,300,900,800))}
 if(s.titleSize)n.style.setProperty('--section-title-size',number(s.titleSize,24,180,60)+'px');
 if(s.columns)n.style.setProperty('--columns',number(s.columns,1,5,3));
 if(s.type==='about'){
  if(s.bodyWeight)n.style.setProperty('--about-body-weight',number(s.bodyWeight,300,900,400));
  if(s.bodySize)n.style.setProperty('--about-body-size',number(s.bodySize,12,72,24)+'px');
  if(s.imageWidth)n.style.setProperty('--about-image-width',number(s.imageWidth,20,100,100)+'%');
  if(s.aboutLayout==='stacked')n.classList.add('about-stacked');
 }
 if(/^#[0-9a-f]{6}$/i.test(s.background||'')){n.style.backgroundColor=s.background;n.style.borderRadius='var(--radius)';n.style.paddingInline='clamp(16px,3vw,42px)'}
 if(/^#[0-9a-f]{6}$/i.test(s.color||''))n.style.color=s.color;
 if(s.spacing==='compact')n.style.paddingBlock='20px';
 if(s.spacing==='roomy')n.style.paddingBlock='clamp(45px,8vw,120px)';
}
function orbit(){
 const n=el('div');n.innerHTML='<svg class="orbit" viewBox="0 0 500 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="var(--accent)" stroke-width="2"><ellipse cx="250" cy="230" rx="276" ry="114" transform="rotate(-38 250 230)"/><ellipse cx="250" cy="230" rx="285" ry="126" transform="rotate(-38 250 230)"/><ellipse cx="250" cy="230" rx="294" ry="138" transform="rotate(-38 250 230)"/><ellipse cx="250" cy="230" rx="303" ry="150" transform="rotate(-38 250 230)"/></g><circle cx="430" cy="87" r="8" fill="var(--accent)"/></svg>';return n.firstElementChild;
}
function hero(s){
 const box=el('div','hero'),copy=el('div','hero-intro');
 if(s.kicker)append(copy,append(el('div','hero-label'),el('span','dot'),document.createTextNode(s.kicker)));
 const h=el('h1'),lines=String(s.title||'').split('\n');
 lines.forEach((line,i)=>{if(i)h.append(document.createElement('br'));h.append(el('span',i===lines.length-1&&s.underline?'underline':'',line))});copy.append(h);
 if(s.text)copy.append(el('p','hero-copy',s.text));
 const actions=el('div','hero-actions');append(actions,link(s.primaryLabel,s.primaryUrl,'btn primary'),link(s.secondaryLabel,s.secondaryUrl,'quiet'));if(actions.children.length)copy.append(actions);box.append(copy);
 if(s.hideSpotlight)return box;
 const spot=el('div','spotlight');if(!s.hideOrbit)spot.append(orbit());
 const top=el('div','spot-top'),label=el('div','eyebrow'),count=el('span','spot-count');append(label,el('span','dot'),document.createTextNode(s.spotLabel||'Project spotlight'));append(top,label,count);spot.append(top);
 const pic=el('button','spot-image');pic.type='button';pic.setAttribute('aria-label','Open featured project');spot.append(pic);
 const bottom=el('div','spot-bottom'),details=el('div'),title=el('div','spot-title'),category=el('div','spot-caption'),controls=el('div','spot-controls');append(details,title,category);
 const prev=el('button','round'),next=el('button','round');prev.type=next.type='button';prev.setAttribute('aria-label','Previous featured project');next.setAttribute('aria-label','Next featured project');append(prev,icon('left'));append(next,icon('right'));append(controls,prev,next);append(bottom,details,controls);spot.append(bottom);
 let index=Math.max(0,Math.min(portfolio.projects.length-1,number(s.featuredIndex,0,999,2)));
 const fixed=!!imageUrl(s.image);
 function update(){
  const p=fixed?{title:s.imageCaption||'',category:'',image:s.image}:portfolio.projects[index];
  if(!p){spot.hidden=true;return}pic.replaceChildren(image(p.image,p.title)||el('span','empty-art','Project image'));title.textContent=p.title||'';category.textContent=p.category||'';count.textContent=fixed?'':String(index+1).padStart(2,'0')+' / '+String(portfolio.projects.length).padStart(2,'0');controls.hidden=fixed||portfolio.projects.length<2;
 }
 prev.onclick=()=>{index=(index-1+portfolio.projects.length)%portfolio.projects.length;update()};next.onclick=()=>{index=(index+1)%portfolio.projects.length;update()};
 pic.onclick=()=>{if(fixed){const u=url(s.imageUrl);if(u)window.open(u,'_blank','noopener,noreferrer')}else openProject(index)};
 if(fixed&&!url(s.imageUrl)){pic.disabled=true;pic.setAttribute('aria-label',s.imageCaption||'Featured image')}
 update();box.append(spot);return box;
}
function group(p){if(p.filterGroup)return p.filterGroup;const s=(p.category||'').toLowerCase();return /print|editorial|brochure/.test(s)?'Print':/poster|music/.test(s)?'Posters':/sport|promo|campaign/.test(s)?'Campaigns':/brand|identity|logo/.test(s)?'Branding':/social/.test(s)?'Social':'Portfolio'}
function art(p){return append(el('div','project-art'),image(p.image,p.title)||el('div','empty-art','Add an image'))}
let current=0;const dialog=$('project-dialog');
function openProject(i){const n=portfolio.projects.length;if(!n)return;current=(i+n)%n;const p=portfolio.projects[current];$('dialog-index').textContent='Project '+(current+1)+' / '+n;$('dialog-art').replaceChildren(art(p));$('dialog-title').textContent=p.title||'';$('dialog-category').textContent=p.category||'';$('dialog-description').textContent=p.description||'';$('dialog-description').hidden=!p.description;$('dialog-link').replaceChildren();append($('dialog-link'),link(settings.viewProject||'View project',p.url,'btn'));if(!dialog.open)dialog.showModal()}
$('dialog-close').textContent=(settings.close||'Close')+' ×';$('dialog-close').onclick=()=>dialog.close();$('dialog-prev').onclick=()=>openProject(current-1);$('dialog-next').onclick=()=>openProject(current+1);
function projects(s){
 const wrap=el('div'),filters=el('div','filters'),grid=el('div','project-grid');const allLabel=settings.allWork||'All work';let active=allLabel;
 const groups=[allLabel,...new Set(portfolio.projects.map(group))];
 function draw(){filters.replaceChildren();grid.replaceChildren();
  for(const g of groups){const b=el('button','filter'+(g===active?' active':''),g);b.type='button';b.setAttribute('aria-pressed',String(g===active));b.onclick=()=>{active=g;draw()};filters.append(b)}
  portfolio.projects.forEach((p,i)=>{if(active!==allLabel&&group(p)!==active)return;const b=el('button','project-card');b.type='button';const meta=el('div','project-meta'),label=el('div'),arrow=el('span','arrow-circle');append(label,el('h3','',p.title),el('p','',String(i+1).padStart(2,'0')+' / '+(p.category||'')));append(arrow,icon('arrow'));append(meta,label,arrow);append(b,art(p),meta);b.onclick=()=>openProject(i);grid.append(b)});
 }
 draw();if(!s.hideFilters)wrap.append(filters);wrap.append(grid);return wrap;
}
function services(){
 const grid=el('div','services-grid');(portfolio.services||[]).forEach((item,i)=>{const card=el('article','service-card'),pict=el('div','service-icon');append(pict,icon(item.icon||['shape','grid','print','poster'][i%4]));append(card,image(item.image,item.title,'service-image'),item.image?'':pict,el('h3','',item.title));if(item.description)card.append(el('p','',item.description));append(card,link(item.linkLabel||'Learn more',item.url,'quiet'));grid.append(card)});return grid;
}
function clients(s){
 const wrap=el('div'),grid=el('div','clients-grid'),button=el('button','outline client-more');let all=false;
 function draw(){grid.replaceChildren();const list=portfolio.clients||[],limit=number(s.initialCount,1,100,8);for(const c of (all?list:list.slice(0,limit))){const u=url(c.url),card=el(u?'a':'div','client-card');if(u){card.href=u;card.target='_blank';card.rel='noopener noreferrer'}append(card,image(c.logo,c.name)||el('span','',c.name));grid.append(card)}button.hidden=list.length<=limit;button.textContent=all?(settings.hideClients||'Show fewer')+' ↑':(settings.showClients||'Show all clients')+' ↓'}
 button.onclick=()=>{all=!all;draw()};draw();append(wrap,grid,button);return wrap;
}
function contact(){
 const c=portfolio.contact||{},wrap=el('div'),grid=el('div','contact-grid');
 function row(symbol,label,value,href){if(!value)return;const item=el('div','contact-item'),body=el('div');body.append(el('small','',label));if(href){const a=el('a','',value);a.href=href;body.append(a)}else body.append(el('span','',value));append(item,icon(symbol),body);grid.append(item)}
 const phone=[c.countryCode,c.phone].filter(Boolean).join(' ');row('phone',c.phoneLabel||'Call me',phone,phone?'tel:'+phone.replace(/[^+0-9]/g,''):'');row('mail',c.emailLabel||'Email',c.email,c.email?'mailto:'+c.email:'');row('pin',c.addressLabel||'Location',c.address,'');wrap.append(grid);
 const social=el('div','social-row');for(const [key,label] of [['instagram','Instagram'],['linkedin','LinkedIn'],['youtube','YouTube']]){const u=url(c[key]);if(u){const a=el('a','social-icon');a.href=u;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',label);append(a,icon(key));social.append(a)}else if(key==='youtube'){const a=el('span','social-icon');a.setAttribute('aria-label','YouTube link not set');a.setAttribute('aria-disabled','true');a.title='YouTube link not set';append(a,icon(key));social.append(a)}}wrap.append(social);return wrap;
}
function customItems(s,type){
 const grid=el('div',type==='gallery'?'gallery-grid':'custom-links');
 for(const item of s.items||[]){if(type==='links'){append(grid,link(item.title,item.url,'btn'));continue}const card=el('article','gallery-item');append(card,image(item.image,item.title,'gallery-image'),el('h3','',item.title));if(item.description)card.append(el('p','item-copy',item.description));append(card,link(item.linkLabel||'Open link',item.url,'quiet'));grid.append(card)}return grid;
}
function renderSection(s){
 const n=el('section','content-section');n.id=s.id;sectionStyle(n,s);
 if(s.type==='hero'){n.append(hero(s));return n}
 n.classList.add('block');if(['services','clients'].includes(s.type))n.classList.add('band');if(s.type==='contact')n.classList.add('contact-band');
 if(s.type==='about'||s.type==='text'){
  const grid=el('div','about-grid'),head=heading({...s,text:''}),body=el('div'),pic=image(s.image,s.imageAlt||s.title,'about-image');
  if(s.imagePosition==='heading')append(head,pic);
  if(s.imagePosition==='above')append(body,pic);
  if(s.text)body.append(el('p','about-copy',s.text));
  if(!s.imagePosition||s.imagePosition==='below')append(body,pic);
  append(body,link(s.buttonLabel,s.buttonUrl,'btn'));append(grid,head,body);n.append(grid);return n;
 }
 n.append(heading(s));append(n,image(s.image,s.imageAlt||s.title,'section-image'));
 if(s.type==='projects')n.append(projects(s));else if(s.type==='services')n.append(services());else if(s.type==='clients')n.append(clients(s));else if(s.type==='contact')n.append(contact());else if(s.type==='gallery'||s.type==='links')n.append(customItems(s,s.type));
 append(n,link(s.buttonLabel,s.buttonUrl,'btn'));return n;
}
let currentPage=null,observer=null;
function route(){
 let hash=location.hash.slice(1),p=home,anchor='';
 try{hash=decodeURIComponent(hash)}catch(e){}
 if(hash.startsWith('page/')){const parts=hash.split('/');p=pages.find(x=>x.id===parts[1])||home;anchor=parts[2]||''}
 else if(hash&&hash!=='home'){anchor=hash}
 if(!p)return;
 if(p!==currentPage){
  currentPage=p;document.title=p.browserTitle||((p===home?'':p.title+' — ')+(settings.name||settings.brandName||'Portfolio'));document.querySelector('meta[name=description]').content=p.description||'Graphic design portfolio';$('footer-top').setAttribute('href',pageHref(p));const main=$('main');main.replaceChildren();
  for(const s of p.sections||[])main.append(renderSection(s));
  if(observer)observer.disconnect();
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.04});
   main.querySelectorAll('.block:not(:first-child)').forEach(n=>{n.classList.add('reveal-ready');observer.observe(n)});
  }
 }
 $('nav').querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')===(location.hash||'#home'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 requestAnimationFrame(()=>{if(anchor&&$(anchor))$(anchor).scrollIntoView({behavior:'smooth'});else window.scrollTo({top:0,behavior:'auto'})});
}
const menu=$('menu'),nav=$('nav');menu.textContent=settings.menu||'Menu';menu.onclick=()=>{const open=nav.classList.toggle('open');menu.textContent=open?(settings.close||'Close'):(settings.menu||'Menu');menu.setAttribute('aria-expanded',String(open))};
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.textContent=settings.menu||'Menu';menu.setAttribute('aria-expanded','false')}});
$('footer-top').textContent=(settings.backToTop||'Back to top')+' ↑';
$('footer-text').textContent=(settings.footer||'© {year} {name}').replaceAll('{year}',String(new Date().getFullYear())).replaceAll('{name}',settings.name||'');
window.addEventListener('hashchange',route);route();

// GitHub Pages keeps the bundled artwork beside index.html.
function imageUrl(value) {
  const v = String(value || '').trim();
  if (/^assets\/(?:projects-[1-9]-image-|clients-24-logo-|settings-logo-)[\w.-]+$/.test(v)) return v.slice(7);
  return /^(data:image\/|https?:\/\/)/i.test(v) || (v.startsWith('assets/') && !v.includes('..')) ? v : '';
}
