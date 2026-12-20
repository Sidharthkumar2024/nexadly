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
