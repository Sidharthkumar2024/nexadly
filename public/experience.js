(() => {const launcher=document.querySelector('.nx-support-launcher'),panel=document.querySelector('#nx-support');if(!launcher||!panel)return;const close=panel.querySelector('button');function setOpen(open){panel.hidden=!open;launcher.setAttribute('aria-expanded',String(open));if(open)close.focus();else launcher.focus();}launcher.addEventListener('click',()=>setOpen(panel.hidden));close.addEventListener('click',()=>setOpen(false));panel.addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false);});})();
const swatches = document.querySelectorAll('.nx-swatches button');
swatches.forEach(button => button.addEventListener('click', () => {
  if (button.getAttribute('aria-pressed') === 'true') return;
  const image = document.querySelector('#shop-image');
  const { image: source, item, colour } = button.dataset;
  image.src = source;
  image.alt = colour + ' ' + item.toLowerCase();
  document.querySelector('#shop-item').textContent = item;
  document.querySelector('#shop-colour').textContent = colour;
  swatches.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
  if (window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.fromTo(image, {y: 10, opacity: .55}, {y: 0, opacity: 1, duration: .32, overwrite: true});
  }
}));

document.querySelectorAll('.nx-guide').forEach(section => {
  const video=section.querySelector('video');
  const chapters=Array.from(section.querySelectorAll('[data-seek]'));
  chapters.forEach(button=>button.addEventListener('click',()=>{
    const target=Number(button.dataset.seek);
    if(video.readyState>=1) video.currentTime=target;
    else video.addEventListener('loadedmetadata',()=>{video.currentTime=target;},{once:true});
    video.play().catch(()=>video.focus());
  }));
  video.addEventListener('timeupdate',()=>{
    chapters.forEach((button,index)=>button.setAttribute('aria-current',String(index===Math.min(3, Math.floor(video.currentTime/4)))));
  });
});

document.querySelectorAll('.nx-stage').forEach(stage => {
  const slides = [...stage.querySelectorAll('.nx-slide')];
  const pager = stage.querySelector('.nx-pager');
  const buttons = [...pager.querySelectorAll('[data-index]')];
  const toggle = pager.querySelector('[data-play]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let index=0, enabled=!reduced.matches, visible=false, timer, touch;
  const update = () => {
    clearTimeout(timer);
    const active=visible && !document.hidden;
    toggle.textContent=enabled?'Ⅱ':'▶';
    toggle.setAttribute('aria-label',enabled?'Pause slideshow':'Play slideshow');
    const video=slides[index].querySelector('video');
    if(video) {
      if(active && enabled) video.play().catch(()=>{});
      else video.pause();
    }
    if(active && enabled && !slides[index].contains(document.activeElement))
      timer=setTimeout(()=>show(index+1),12000);
  };
  function show(next) {
    const old=slides[index];
    old.querySelector('video')?.pause();
    old.hidden=true;
    index=(next+slides.length)%slides.length;
    const current=slides[index];
    stage.dataset.story=current.dataset.story||'web';
    current.hidden=false;
    const video=current.querySelector('video');
    if(video) video.currentTime=0;
    buttons.forEach((el,i)=>el.setAttribute('aria-current',String(index===i)));
    pager.querySelector('.nx-count').textContent=`0${index+1} / 0${slides.length}`;
    update();
  }
  pager.hidden=false;
  buttons.forEach((el,i)=>el.onclick=()=>show(i));
  pager.querySelector('[data-back]').onclick=()=>show(index-1);
  pager.querySelector('[data-next]').onclick=()=>show(index+1);
  toggle.onclick=()=>{enabled=!enabled;stage.toggleAttribute('data-paused',!enabled);update();};
  stage.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const direction=e.key==='ArrowRight'?1:-1;
    if(!pager.contains(e.target)||buttons.includes(e.target)) buttons[(index+direction+slides.length)%slides.length].focus({preventScroll:true});
    show(index+direction);
  });
  stage.addEventListener('touchstart',e=>{touch=e.touches[0];},{passive:true});
  stage.addEventListener('touchend',e=>{
    if(!touch) return;
    const dx=e.changedTouches[0].clientX-touch.clientX;
    if(Math.abs(dx)>55 && Math.abs(dx)>1.6*Math.abs(e.changedTouches[0].clientY-touch.clientY)) show(index+(dx<0?1:-1));
    touch=null;
  },{passive:true});
  reduced.addEventListener('change',()=>{if(reduced.matches)enabled=false;update();});
  stage.addEventListener('focusin',update);
  stage.addEventListener('focusout',()=>queueMicrotask(update));
  document.addEventListener('visibilitychange',update);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update();},{threshold:0.25}).observe(stage);
});
document.querySelectorAll('.nx-clips video').forEach(clip=>clip.addEventListener('play',()=>{
  document.querySelectorAll('.nx-clips video').forEach(other=>{if(other!==clip)other.pause();});
}));

// Home: the points take the shape of the product you point at. Until then they go through the list.
document.querySelectorAll('[data-launcher]').forEach(async box=>{
  const rows=[...box.querySelectorAll('li')],still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cloud,timer,shown=false,held=false;
  const choose=row=>{rows.forEach(r=>r.toggleAttribute('data-on',r===row));cloud?.show(row.dataset.slug,getComputedStyle(row).getPropertyValue('--vivid').trim());};
  const next=()=>{clearInterval(timer);if(!still&&shown&&!held)timer=setInterval(()=>{if(!document.hidden)choose(rows[(rows.findIndex(r=>r.hasAttribute('data-on'))+1)%rows.length]);},3600);};
  const hold=row=>{held=true;clearInterval(timer);if(!row.hasAttribute('data-on'))choose(row);};
  rows.forEach(row=>{row.addEventListener('pointerenter',()=>hold(row));row.addEventListener('focusin',()=>hold(row));});
  box.addEventListener('pointerleave',()=>{held=false;next();});
  box.addEventListener('focusout',()=>{held=false;next();});
  new IntersectionObserver(([e])=>{shown=e.isIntersecting;next();}).observe(box);
  const canvas=box.querySelector('canvas');
  try{const {shape}=await import('/shape.js');cloud=shape(canvas,{still});choose(rows.find(r=>r.hasAttribute('data-on')));}catch{canvas.parentElement.hidden=true;}
});
// Home: a line of dots shows where you are on the page.
{
  const parts=[...document.querySelectorAll('[data-stop]')];
  if(parts.length){
    const rail=document.createElement('nav');rail.className='stops';rail.setAttribute('aria-label','On this page');
    parts.forEach((part,i)=>{part.id||='part-'+i;const a=document.createElement('a');a.href='#'+part.id;a.innerHTML='<span></span>';a.firstChild.textContent=part.dataset.stop;rail.append(a);});
    document.body.append(rail);const links=[...rail.children];
    const mark=()=>{const at=parts.findLastIndex(p=>p.getBoundingClientRect().top<innerHeight*.5);links.forEach((a,i)=>{a.toggleAttribute('data-past',i<=at);if(i===at)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});rail.toggleAttribute('data-bright',false);};
    let wait;addEventListener('scroll',()=>{wait||=requestAnimationFrame(()=>{wait=0;mark();});},{passive:true});mark();
  }
}
// Home: choose a narrated film.
document.querySelectorAll('[data-films]').forEach(box=>{
  const video=box.querySelector('video'),link=box.querySelector('[data-film-link]');
  box.querySelectorAll('[data-film]').forEach(button=>button.addEventListener('click',()=>{
    const {film,name,title,link:href}=button.dataset;
    box.querySelectorAll('[data-film]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    box.querySelector('[data-film-name]').textContent=name;box.querySelector('[data-film-title]').textContent=title;
    link.href=href;link.textContent='Open '+name;
    video.poster=`/media/films/${film}.jpg`;video.setAttribute('aria-label',name+': '+title);
    const old=video.querySelector('track'),track=old.cloneNode();track.src=`/media/films/${film}.vtt`;old.replaceWith(track);
    video.src=`/media/films/${film}.mp4`;video.play().catch(()=>{});
  }));
});

// Short clips play only while they are on screen.
{
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  const watch=new IntersectionObserver(es=>es.forEach(({target,isIntersecting})=>{if(isIntersecting&&!calm.matches)target.play().catch(()=>{});else target.pause();}),{threshold:.35});
  document.querySelectorAll('video[data-loop]').forEach(v=>watch.observe(v));
  // Items below the first screen rise into place once. Without JavaScript they are simply visible.
  if(!calm.matches){
    const seen=new IntersectionObserver(es=>es.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.add('in');seen.unobserve(target);}}),{rootMargin:'0px 0px 12% 0px'});
    document.querySelectorAll('.section h2,.closing-cta h2,.cx-list li,.wx-col li,.ex-chat p,.ex-list li,.ix li,.rx article,.qx details,.pg-card,.ft-products li,.nx-editorial-card,.nx-service-row,.px-feature-card,.lg-section li').forEach(el=>{
      if(el.getBoundingClientRect().top<innerHeight)return;
      el.classList.add('js-reveal');el.style.setProperty('--d',[...el.parentElement.children].indexOf(el)%6*70*(el.closest('.ex-chat')?4:1)+'ms');seen.observe(el);
    });
  }
}

// Line figures load when they come near the screen.
{
  const spots=document.querySelectorAll('[data-figure]');
  if(spots.length){
    const near=new IntersectionObserver(es=>es.forEach(({target,isIntersecting})=>{
      if(!isIntersecting)return;near.unobserve(target);
      import('/vendor/hairline.js').then(lib=>lib[target.dataset.figure](target,{play:!matchMedia('(prefers-reduced-motion: reduce)').matches})).catch(()=>target.remove());
    }),{rootMargin:'300px'});
    spots.forEach(s=>near.observe(s));
  }
}

// Opening: NEXADLY in points. A light scroll goes through the word and into the page.
if(document.documentElement.classList.contains('has-intro')){
  const box=document.querySelector('.intro'),hold=document.querySelector('.hx-hold'),hero=hold.firstElementChild,button=box.querySelector('button'),root=document.documentElement;let art,done=false;
  hero.style.top=hold.offsetTop+'px';scrollTo(0,0);
  const length=()=>hold.offsetHeight-hero.offsetHeight;
  const move=()=>{const p=Math.min(1,scrollY/length()),out=Math.max(0,(p-.35)/.55);art?.through(p);box.style.setProperty('--out',Math.min(1,out));if((p>=1)!==done){done=p>=1;box.style.visibility=done?'hidden':'';root.classList.toggle('intro-open',done);art?.rest(!done);}};
  const open=()=>scrollTo({top:length()+1,behavior:'smooth'});
  addEventListener('scroll',move,{passive:true});button.addEventListener('click',open);
  // Reaching past the button with the keyboard opens the page at once.
  document.addEventListener('focusin',e=>{if(!done&&!box.contains(e.target))scrollTo({top:length()+1,behavior:'instant'});});
  import('/word.js').then(m=>m.word(box.querySelector('canvas'),{lines:w=>w<700?['Next-Gen Advertising.','Smart Software.','Real Growth.']:['Next-Gen Advertising. Smart Software. Real Growth.']})).then(a=>{art=a;move();}).catch(()=>{root.classList.remove('has-intro');});
}
document.querySelectorAll('.ft-word').forEach(box=>new IntersectionObserver((es,seen)=>{if(!es.some(e=>e.isIntersecting))return;seen.disconnect();import('/word.js').then(m=>m.word(box.firstElementChild,{still:matchMedia('(prefers-reduced-motion: reduce)').matches,fill:1})).catch(()=>box.remove());},{rootMargin:'0px 0px -80px'}).observe(box));

// Company numbers: count up and play the small pictures each time they come into view.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const count=x=>{const n=Number(x.dataset.count),run=x.run=(x.run||0)+1,t0=performance.now();(function step(t){if(x.run!==run)return;const k=Math.min(1,Math.max(0,(t-t0)/1500));x.textContent=Math.round(n*(1-(1-k)**3))+(x.hasAttribute('data-plus')?'+':'');if(k<1)requestAnimationFrame(step);})(t0);};
  document.querySelectorAll('[data-facts]').forEach(box=>{box.classList.add('cf-ready');new IntersectionObserver(([e])=>{const on=e.isIntersecting;if(on&&!box.classList.contains('cf-play')){box.classList.add('cf-play');box.querySelectorAll('[data-count]').forEach(count);}else if(!on)box.classList.remove('cf-play');},{threshold:.12}).observe(box);});
}

// Tabs: click, or use the arrow keys.
function tabs(list,after){
  const all=[...list.querySelectorAll('[role=tab]')];
  const show=(tab,focus)=>{all.forEach(t=>{const on=t===tab;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on;});
    if(focus)tab.focus({preventScroll:true});list.scrollTo({left:tab.offsetLeft-list.clientWidth/2+tab.offsetWidth/2,behavior:'smooth'});after?.(all.indexOf(tab));};
  all.forEach((tab,i)=>{tab.addEventListener('click',()=>show(tab));tab.addEventListener('keydown',e=>{const to={ArrowRight:i+1,ArrowDown:i+1,ArrowLeft:i-1,ArrowUp:i-1,Home:0,End:all.length-1}[e.key];if(to===undefined)return;e.preventDefault();show(all[(to+all.length)%all.length],true);});});
  return {all,show};
}
document.querySelectorAll('[data-tabs]').forEach(box=>{
  const {all,show}=tabs(box.querySelector('[role=tablist]'));
  const open=()=>{const t=all.find(t=>'#'+t.getAttribute('aria-controls')===location.hash);if(t)show(t);};open();addEventListener('hashchange',open);
});
document.querySelectorAll('[data-project]').forEach(box=>{
  let at=0;const back=box.querySelector('[data-move="-1"]'),next=box.querySelector('[data-move="1"]'),end=box.querySelector('[data-end]');
  const {all,show}=tabs(box.querySelector('[role=tablist]'),i=>{at=i;box.style.setProperty('--at',i/3);all.forEach((t,k)=>t.toggleAttribute('data-done',k<i));back.disabled=!i;next.hidden=i===3;end.hidden=i!==3;});
  [back,next].forEach(b=>b.addEventListener('click',()=>show(all[at+Number(b.dataset.move)])));
  box.querySelectorAll('[data-kind]').forEach(b=>b.addEventListener('click',()=>{box.querySelectorAll('[data-kind]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));box.querySelectorAll('[data-for]').forEach(c=>{c.hidden=c.dataset.for!==b.dataset.kind;});}));
});

// Header: a soft highlight follows the pointer, and menus open when a mouse rests on them.
{
  const nav=document.querySelector('#main-nav'),glide=document.createElement('i');glide.className='nav-glide';nav.prepend(glide);
  const mouse=matchMedia('(hover: hover) and (min-width: 1001px)');
  const items=[...nav.children].filter(e=>e!==glide);
  items.forEach(el=>el.addEventListener('pointerenter',()=>{const t=el.matches('.nav-dropdown')?el.firstElementChild:el;glide.style.cssText=`left:${t.offsetLeft-12}px;width:${t.offsetWidth+24}px;opacity:1`;}));
  nav.addEventListener('pointerleave',()=>{glide.style.opacity=0;});
  document.querySelectorAll('.nav-dropdown').forEach(d=>{
    const button=d.querySelector('button');let timer,opened=0;const open=()=>button.getAttribute('aria-expanded')==='true';
    d.addEventListener('pointerenter',e=>{clearTimeout(timer);if(e.pointerType==='mouse'&&mouse.matches&&!open())timer=setTimeout(()=>{if(!open()){button.click();opened=Date.now();}},90);});
    d.addEventListener('pointerleave',e=>{clearTimeout(timer);if(e.pointerType==='mouse'&&mouse.matches)timer=setTimeout(()=>{if(open())button.click();},180);});
    // A click straight after the menu opened by itself should not close it.
    button.addEventListener('click',e=>{if(e.isTrusted&&e.detail&&Date.now()-opened<500)e.stopImmediatePropagation();},true);
  });
}
