/* ===== Aman Bajpai Official — main script ===== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const root=document.documentElement;root.dataset.fs=store.get('ab-fs')||'md';if(store.get('ab-rm')==='1')root.dataset.rm='1';

/* Menu */
const menuToggle=$('#menuToggle'),mainNav=$('#mainNav');
function closeMenu(){mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}
menuToggle.addEventListener('click',()=>{const o=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(o));});
$$('a',mainNav).forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const yr=$('#year');if(yr)yr.textContent=new Date().getFullYear();

/* Highlight the menu item of the section being viewed */
const spyLinks=$$('a[href^="#"]',mainNav),spyMap=new Map(spyLinks.map(a=>[a.getAttribute('href').slice(1),a]));
const spy=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){spyLinks.forEach(a=>a.classList.remove('active'));const a=spyMap.get(e.target.id);if(a)a.classList.add('active');}});},{rootMargin:'-35% 0px -60% 0px'});
spyMap.forEach((a,id)=>{const el=document.getElementById(id);if(el)spy.observe(el);});

/* Ticker: duplicate items for a seamless loop */
const tt=$('#tickerTrack');if(tt){const c=[...tt.children].map(n=>n.cloneNode(true));c.forEach(n=>tt.appendChild(n));}

/* Language */
const EN={};$$('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(!(k in EN))EN[k]=el.innerHTML;});
$$('[data-i18n-ph]').forEach(el=>{EN[el.dataset.i18nPh]=el.getAttribute('placeholder');});
const LANGS={en:EN,hi:TR.hi,sa:TR.sa};
const AL={en:'Read more ↗',hi:TR.hi['al.more'],sa:TR.sa['al.more']};
let lang=store.get('ab-lang');if(!LANGS[lang])lang='en';
function t(k){return (LANGS[lang]&&LANGS[lang][k])||EN[k]||''}
function applyLang(l){
  lang=LANGS[l]?l:'en';store.set('ab-lang',lang);
  root.setAttribute('lang',lang==='sa'?'sa':lang);root.dataset.lang=lang;
  $$('[data-i18n]').forEach(el=>{const v=(LANGS[lang]||{})[el.dataset.i18n];el.innerHTML=v!=null?v:(EN[el.dataset.i18n]||el.innerHTML);});
  $$('[data-i18n-ph]').forEach(el=>el.setAttribute('placeholder',t(el.dataset.i18nPh)));
  $('#langSelect').value=lang;renderArticles();updateSoundLabels();
}
$('#langSelect').addEventListener('change',e=>applyLang(e.target.value));

/* Theme: classic (default), winter (snow), dark (royal) */
const themeSelect=$('#themeSelect'),metaTheme=$('meta[name="theme-color"]');
const THEME_COLORS={classic:'#f6efe0',winter:'#070b16',dark:'#08090c',emerald:'#08100c',violet:'#0d0a14',rose:'#140a0f',christmas:'#07160f',newyear:'#090b1c'};
function applyTheme(th){if(!THEME_COLORS[th])th='classic';root.setAttribute('data-theme',th);store.set('ab-theme',th);themeSelect.value=th;if(metaTheme)metaTheme.setAttribute('content',THEME_COLORS[th]);festive(th);snow.toggle((th==='winter'||th==='christmas'||th==='newyear')&&store.get('ab-snow')!=='off');}
themeSelect.addEventListener('change',e=>{store.set('ab-theme-user','1');applyTheme(e.target.value);});
function festive(th){let b=$('.festive');if(!b){b=document.createElement('div');b.className='festive';$('.header').after(b);}b.textContent=th==='christmas'?'🎄 Merry Christmas! 🎅':th==='newyear'?'🎆 Happy New Year 2027! ✨':'';}
/* Season: 20-26 Dec Christmas, 27 Dec - 7 Jan New Year (only if the visitor has not picked a theme) */
function seasonTheme(){const d=new Date(),m=d.getMonth(),n=d.getDate();if(m===11&&n>=20&&n<=26)return'christmas';if((m===11&&n>=27)||(m===0&&n<=7))return'newyear';return null;}
function startTheme(){const saved=store.get('ab-theme'),picked=store.get('ab-theme-user')==='1'||(saved&&saved!=='classic'),s=!picked&&seasonTheme();if(s){applyTheme(s);try{localStorage.removeItem('ab-theme')}catch(e){}}else applyTheme(saved||'classic');}

/* Articles */
const grid=$('#articleGrid'),search=$('#articleSearch'),filter=$('#categoryFilter'),noResults=$('#noResults');
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function renderArticles(){
  if(!grid)return;const lim=+grid.dataset.limit||ARTICLES.length;
  grid.innerHTML=ARTICLES.slice(0,lim).map(a=>{const ext=/^https?:/.test(a.href);
    return `<article class="article-card" data-category="${a.cat}"><div class="article-art ${a.art}"><span>${a.label}</span></div><div class="article-info"><small>${esc(a.tag[lang]||a.tag.en)}</small><h3>${esc(a.t[lang]||a.t.en)}</h3><p>${esc(a.d[lang]||a.d.en)}</p><a href="${a.href}"${ext?' target="_blank" rel="noopener"':''}>${AL[lang]||AL.en}</a></div></article>`;}).join('');
  filterArticles();
}
function filterArticles(){if(!search)return;const term=search.value.trim().toLowerCase(),cat=filter.value;let n=0;$$('.article-card',grid).forEach(c=>{const show=c.textContent.toLowerCase().includes(term)&&(cat==='all'||c.dataset.category===cat);c.classList.toggle('hidden',!show);if(show)n++;});noResults.hidden=n!==0;}
if(search){search.addEventListener('input',filterArticles);filter.addEventListener('change',filterArticles);}

/* Ads: play when visible, one sound at a time */
const ads=$$('.ad-frame video');
const adIO=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){const p=v.play();if(p&&p.catch)p.catch(()=>{});}else v.pause();}),{threshold:.35});
ads.forEach(v=>adIO.observe(v));
function updateSoundLabels(){$$('.ad-sound').forEach(b=>{const v=document.getElementById(b.dataset.for);const on=!v.muted;b.querySelector('use').setAttribute('href',on?'#i-sound':'#i-mute');b.setAttribute('aria-label',on?'Mute':'Sound on');});}
$$('.ad-sound').forEach(b=>b.addEventListener('click',()=>{const v=document.getElementById(b.dataset.for);const turnOn=v.muted;ads.forEach(x=>x.muted=true);v.muted=!turnOn;if(turnOn){v.volume=1;v.play().catch(()=>{});}updateSoundLabels();}));

/* Snow (winter theme only) */
const snow=(function(){const c=$('#snow'),x=c.getContext('2d'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;let w,h,f=[],on=false,raf;
function mk(r){return{x:Math.random()*w,y:r?Math.random()*h:-8,r:Math.random()*2.6+.8,v:Math.random()*.9+.4,s:Math.random()*6.28,a:Math.random()*.5+.4}}
function size(){const d=window.devicePixelRatio||1;w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);f=Array.from({length:Math.min(140,Math.round(w*h/14000))},()=>mk(true));}
function tick(){if(!on)return;x.clearRect(0,0,w,h);for(const p of f){p.s+=.012;p.y+=p.v;p.x+=Math.sin(p.s)*.5;if(p.y>h+8){Object.assign(p,mk(false));}x.beginPath();x.fillStyle='rgba(240,249,255,'+p.a+')';x.arc(p.x,p.y,p.r,0,6.283);x.fill();}raf=requestAnimationFrame(tick);}
addEventListener('resize',()=>{if(on)size();});
return{toggle(v){if(v&&!rm){if(!on){on=true;c.style.display='block';size();tick();}}else{on=false;cancelAnimationFrame(raf);x.clearRect(0,0,w||0,h||0);c.style.display='none';}}};})();

startTheme();
applyLang(lang);

const banners=[['Hostinger Dream Website Promotion.webp','Hostinger — Web Hosting'],['GitHub Pages_ Build, Share, Grow.webp','GitHub Pages — Build, Share & Grow'],['Google Flow_ Create Stunning Videos.webp','Google Flow — AI Video Creation'],['Microsoft and Photoshop Creative Showcase.webp','Microsoft & Adobe Photoshop'],['02_Stock_Market_Guide_Green.webp','Stock Market Guide'],['04_Alpha_Trader_Premium_Black_Gold.webp','Alpha Trader Aman — Premium'],['03_Web_Development_Purple.webp','Web Development'],['04_Projects_and_Tutorials_Green.webp','Projects & Tutorials'],['03_Trading_Education_Blue.webp','Trading Education'],['01_Alpha_Trader_Aman_Gold_Education.webp','Alpha Trader Aman — Education'],['02_Programming_Tutorials_Gold.webp','Programming Tutorials'],['Aman Bajpai Official Holiday Celebration.webp','Holiday Celebration'],['Aman Bajpai Official_ Dream Big, Achieve More.webp','Aman Bajpai Official — Dream Big'],['Aman Bajpai Programming Banner.webp','Programming — Learn, Code, Build']];
const track=document.getElementById('bannerTrack');if(track){const dots=document.getElementById('bannerDots'),title=document.getElementById('bannerTitle'),count=document.getElementById('bannerCount'),carousel=document.getElementById('bannerCarousel');let active=0,timer; banners.forEach(([file,label],i)=>{const slide=document.createElement('div');slide.className='banner-slide';const img=document.createElement('img');img.src='assets/'+file;img.alt=label+' banner';img.loading=i===0?'eager':'lazy';slide.appendChild(img);track.appendChild(slide);const dot=document.createElement('button');dot.type='button';dot.className='banner-dot'+(i===0?' active':'');dot.setAttribute('aria-label','Show '+label);dot.addEventListener('click',()=>show(i,true));dots.appendChild(dot);});function show(i,reset=false){active=(i+banners.length)%banners.length;track.style.transform=`translateX(-${active*100}%)`;[...dots.children].forEach((d,n)=>d.classList.toggle('active',n===active));title.textContent=banners[active][1];count.textContent=String(active+1).padStart(2,'0')+' / '+String(banners.length).padStart(2,'0');if(reset)start();}function start(){clearInterval(timer);if(store.get('ab-auto')!=='off')timer=setInterval(()=>show(active+1),4500);}document.getElementById('bannerPrev').addEventListener('click',()=>show(active-1,true));document.getElementById('bannerNext').addEventListener('click',()=>show(active+1,true));carousel.addEventListener('mouseenter',()=>clearInterval(timer));carousel.addEventListener('mouseleave',start);carousel.addEventListener('focusin',()=>clearInterval(timer));carousel.addEventListener('focusout',start);show(0);start();}

/* Store filter chips */
$$('.chip').forEach(c=>c.addEventListener('click',()=>{const f=c.dataset.f;$$('.chip').forEach(x=>x.classList.toggle('active',x===c));$$('.store-card').forEach(k=>k.hidden=!(f==='all'||k.dataset.cat===f));$$('.store-sub').forEach(h=>h.hidden=!(f==='all'||h.dataset.g===f));}));

/* More menu */
const nm=$('.nav-more');if(nm){const mb=$('.more-btn',nm);mb.addEventListener('click',e=>{e.stopPropagation();const o=nm.classList.toggle('open');mb.setAttribute('aria-expanded',String(o));});document.addEventListener('click',e=>{if(!nm.contains(e.target))nm.classList.remove('open');});}

/* ===== Home slider, offer, shop, settings ===== */

$$('.hs').forEach(h=>{const tr=$('.hs-track',h),sl=$$('.hs-slide',h),dots=$('.hs-dots',h);let i=0,t;
sl.forEach((_,n)=>{const d=document.createElement('button');d.type='button';d.className='hs-dot';d.setAttribute('aria-label','Banner '+(n+1));d.onclick=()=>go(n,1);dots.appendChild(d);});
function go(n,u){i=(n+sl.length)%sl.length;tr.style.transform='translateX(-'+i*100+'%)';[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i));if(u)run();}
function run(){clearInterval(t);if(store.get('ab-auto')!=='off'&&root.dataset.rm!=='1'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)t=setInterval(()=>go(i+1),5000);}
$('.hs-prev',h).onclick=()=>go(i-1,1);$('.hs-next',h).onclick=()=>go(i+1,1);h.addEventListener('mouseenter',()=>clearInterval(t));h.addEventListener('mouseleave',run);
let x0=null;h.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});h.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)go(i+(dx<0?1:-1),1);x0=null;});go(0);run();});
const OFFER_END=new Date('2027-01-01T00:00:00+05:30').getTime();
function tickOffer(){const ms=OFFER_END-Date.now(),live=ms>0;$$('.offer-live').forEach(e=>e.hidden=!live);$$('.offer-over').forEach(e=>e.hidden=live);if(!live)return;const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4),s=Math.floor(ms%6e4/1e3);$$('.cd').forEach(c=>c.innerHTML=[[d,'Days'],[h,'Hours'],[m,'Min'],[s,'Sec']].map(a=>'<span><b>'+String(a[0]).padStart(2,'0')+'</b><small>'+a[1]+'</small></span>').join(''));}
tickOffer();setInterval(tickOffer,1000);
const sg=$('#shopGrid');if(sg){let cat='all';const si=$('#shopSearch'),cn=$('#shopCount');function sf(){const q=si.value.trim().toLowerCase();let n=0;$$('.shop-card',sg).forEach(c=>{const ok=(cat==='all'||c.dataset.cat===cat)&&c.textContent.toLowerCase().includes(q);c.hidden=!ok;if(ok)n++;});cn.textContent=n+' items';}
$$('.pf[data-c]').forEach(b=>b.onclick=()=>{cat=b.dataset.c;$$('.pf[data-c]').forEach(x=>x.classList.toggle('active',x===b));sf();});si.oninput=sf;sf();}
if($('#settingsPage')){const on=k=>k==='ab-rm'?store.get(k)==='1':store.get(k)!=='off';
function mark(){$$('[data-theme-set]').forEach(b=>b.classList.toggle('on',b.dataset.themeSet===root.dataset.theme));$$('[data-lang-set]').forEach(b=>b.classList.toggle('on',b.dataset.langSet===lang));$$('[data-fs-set]').forEach(b=>b.classList.toggle('on',b.dataset.fsSet===(root.dataset.fs||'md')));$$('[data-toggle]').forEach(b=>{const v=on(b.dataset.toggle);b.classList.toggle('on',v);b.setAttribute('aria-pressed',v);});}
$$('[data-theme-set]').forEach(b=>b.onclick=()=>{store.set('ab-theme-user','1');applyTheme(b.dataset.themeSet);mark();});$$('[data-lang-set]').forEach(b=>b.onclick=()=>{applyLang(b.dataset.langSet);mark();});
$$('[data-fs-set]').forEach(b=>b.onclick=()=>{store.set('ab-fs',b.dataset.fsSet);root.dataset.fs=b.dataset.fsSet;mark();});
$$('[data-toggle]').forEach(b=>b.onclick=()=>{const k=b.dataset.toggle,v=on(k);if(k==='ab-rm'){store.set(k,v?'0':'1');if(v)delete root.dataset.rm;else root.dataset.rm='1';}else store.set(k,v?'off':'on');if(k==='ab-snow')applyTheme(root.dataset.theme);mark();});
$('#resetSet').onclick=()=>{['ab-theme','ab-theme-user','ab-lang','ab-fs','ab-snow','ab-auto','ab-rm'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});location.reload();};mark();}

/* Floating AI button */
if(!/ai\.html$/.test(location.pathname)){const a=document.createElement('a');a.href='ai.html';a.className='ai-fab';a.textContent='✨ AI';a.setAttribute('aria-label','AI Mode kholein');document.body.appendChild(a);}

/* PWA */
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
