(() => {const launcher=document.querySelector('.nx-support-launcher'),panel=document.querySelector('#nx-support');if(!launcher||!panel)return;const close=panel.querySelector('button');function setOpen(open){panel.hidden=!open;launcher.setAttribute('aria-expanded',String(open));if(open)close.focus();else launcher.focus();}launcher.addEventListener('click',()=>setOpen(panel.hidden));close.addEventListener('click',()=>setOpen(false));panel.addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false);});})();
(() => {
 const scene=document.querySelector('.nx-exp-scene');
 if(!window.gsap||!scene)return;
 const button=document.createElement('button');button.type='button';button.textContent='Pause motion';button.setAttribute('aria-pressed','false');scene.append(button);
 let paused=false,visible=false;let timeline;
 const media=gsap.matchMedia();
 media.add('(prefers-reduced-motion: no-preference)',()=>{
  timeline=gsap.timeline({repeat:-1,yoyo:true,paused:true}).to('[data-float]',{y:-8,stagger:.15,duration:2.2,ease:'sine.inOut'});
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update();},{threshold:.15});observer.observe(scene);
  function update(){if(visible&&!document.hidden&&!paused)timeline.play();else timeline.pause();}
  document.addEventListener('visibilitychange',update);button.onclick=()=>{paused=!paused;button.textContent=paused?'Play motion':'Pause motion';button.setAttribute('aria-pressed',String(paused));update();};
  return ()=>{observer.disconnect();document.removeEventListener('visibilitychange',update);timeline.kill();};
 });
})();
