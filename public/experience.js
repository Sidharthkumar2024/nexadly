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
