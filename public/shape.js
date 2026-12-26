// Home opening: a cloud of points that takes the shape of each product.
// Every shape is drawn here on a small canvas and sampled, so there is nothing to download.
const N=2600,W=200;
const draw={
 'nexa-flow':x=>{x.beginPath();x.roundRect(22,34,156,108,30);x.fill();x.beginPath();x.moveTo(52,130);x.lineTo(48,176);x.lineTo(98,138);x.fill();x.globalCompositeOperation='destination-out';for(const c of [66,100,134]){x.beginPath();x.arc(c,88,10,0,7);x.fill();}},
 adgrowly:x=>{x.beginPath();x.arc(100,78,56,0,7);x.fill();x.beginPath();x.moveTo(50,102);x.lineTo(100,184);x.lineTo(150,102);x.fill();x.globalCompositeOperation='destination-out';x.beginPath();x.arc(100,78,24,0,7);x.fill();},
 'chair-manage':x=>{x.beginPath();x.roundRect(28,38,144,136,18);x.fill();x.fillRect(58,20,12,34);x.fillRect(130,20,12,34);x.globalCompositeOperation='destination-out';x.fillRect(28,68,144,7);for(const r of [0,1])for(const c of [0,1,2]){x.beginPath();x.roundRect(48+c*38,90+r*38,26,24,5);x.fill();}},
 callvani:x=>{[34,74,120,160,112,66,30].forEach((h,i)=>{x.beginPath();x.roundRect(19+i*24,100-h/2,15,h,7);x.fill();});},
 swiftupi:x=>{const q=(a,b)=>{x.fillRect(a,b,50,50);x.clearRect(a+10,b+10,30,30);x.fillRect(a+17,b+17,16,16);};q(28,28);q(122,28);q(28,122);[[90,28],[90,52],[100,76],[28,90],[52,100],[90,100],[122,90],[146,100],[160,90],[122,122],[146,122],[100,136],[134,146],[158,146],[90,160],[122,160],[160,160]].forEach(([a,b])=>x.fillRect(a,b,13,13));},
 'khata-likho':x=>{x.beginPath();x.roundRect(40,22,124,156,12);x.fill();x.globalCompositeOperation='destination-out';x.fillRect(60,22,6,156);[52,80,108,136].forEach((y,i)=>x.fillRect(80,y,i%2?46:66,7));},
 'lipi-now':x=>{x.fillRect(58,22,84,46);x.beginPath();x.roundRect(24,72,152,68,14);x.fill();x.fillRect(58,120,84,58);x.globalCompositeOperation='destination-out';x.fillRect(58,112,84,6);x.fillRect(70,136,60,6);x.fillRect(70,154,42,6);x.fillRect(148,86,12,8);},
};
const cache={};
function points(slug){
  if(cache[slug])return cache[slug];
  const c=document.createElement('canvas');c.width=c.height=W;const x=c.getContext('2d',{willReadFrequently:true});draw[slug](x);
  const a=x.getImageData(0,0,W,W).data,on=[];for(let i=3;i<a.length;i+=4)if(a[i]>128)on.push(i>>2);
  const p=new Float32Array(N*3);
  for(let i=0;i<N;i++){const k=on[Math.random()*on.length|0];p[i*3]=(k%W+Math.random())/W*2-1;p[i*3+1]=((k/W|0)+Math.random())/W*2-1;p[i*3+2]=(i%3-1)*.13;}
  return cache[slug]=p;
}
export function shape(canvas,{still}){
  const x=canvas.getContext('2d'),now=new Float32Array(N*3),speed=new Float32Array(N);
  for(let i=0;i<N;i++){const a=Math.random()*6.283,b=Math.acos(2*Math.random()-1);now[i*3]=1.3*Math.sin(b)*Math.cos(a);now[i*3+1]=1.3*Math.sin(b)*Math.sin(a);now[i*3+2]=1.3*Math.cos(b);speed[i]=.035+Math.random()*.05;}
  let goal=points('nexa-flow'),colour='#c5fa4d',w=0,h=0,frame=0,visible=false,aim=0,turn=0,burst=0;
  const size=()=>{const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);w=canvas.width=r.width*d;h=canvas.height=r.height*d;};
  const paint=t=>{
    x.clearRect(0,0,w,h);const angle=still?.35:Math.sin(t/2600)*.5+turn,co=Math.cos(angle),si=Math.sin(angle),scale=Math.min(w,h)*.4,dot=Math.max(1.6,scale/115);
    turn+=(aim-turn)*.06;burst*=.94;
    x.fillStyle=colour;
    for(let i=0;i<N;i++){const k=i*3,s=still?1:speed[i];
      for(let j=0;j<3;j++)now[k+j]+=(goal[k+j]-now[k+j])*s;
      const wave=still?0:Math.sin(t/900+now[k]*3+now[k+1]*2)*.02+burst*(speed[i]-.06)*9;
      const px=now[k]*co-(now[k+2]+wave)*si,pz=now[k]*si+(now[k+2]+wave)*co,f=2.6/(2.6+pz),q=dot*f*(i%7?1:1.7);
      x.globalAlpha=Math.max(.16,Math.min(1,.78-pz*.75));x.fillRect(w/2+px*scale*f,h/2+(now[k+1]+wave*.5)*scale*f,q,q);}
    x.globalAlpha=1;
  };
  const loop=t=>{frame=0;paint(t);if(visible&&!document.hidden&&!still)frame=requestAnimationFrame(loop);};
  const wake=()=>{if(!frame)frame=requestAnimationFrame(loop);};
  new ResizeObserver(()=>{size();wake();}).observe(canvas);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)wake();}).observe(canvas);
  document.addEventListener('visibilitychange',wake);
  if(!still)addEventListener('pointermove',e=>{aim=(e.clientX/innerWidth-.5)*.9;},{passive:true});
  return {show(slug,tint){goal=points(slug);colour=tint;burst=1;wake();}};
}
