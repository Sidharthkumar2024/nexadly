// NEXADLY drawn in points. Used by the opening screen and the footer. The word is sampled from the site font.
const inks=['#3b36d9','#5a3fe0','#8a45e0','#c24bc8','#ef5a9d'];
export async function word(canvas,{still=false,text='NEXADLY',fill=.94,lines=null}={}){
  await Promise.race([document.fonts.load("800 100px 'Schibsted Grotesk'",text),new Promise(r=>setTimeout(r,900))]).catch(()=>{});
  const x=canvas.getContext('2d');let w=0,h=0,n=0,now,goal,z,ink,big,frame=0,visible=false,through=0,start=0,fine=1,label=null,mx=-1e4,my=-1e4,dot=2;
  const size=()=>{
    const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width||!r.height)return;
    w=canvas.width=Math.round(r.width*d);h=canvas.height=Math.round(r.height*d);
    const c=document.createElement('canvas'),W=c.width=1400;c.height=360;const y=c.getContext('2d',{willReadFrequently:true}),font=s=>`800 ${s}px 'Schibsted Grotesk',Arial,sans-serif`;
    y.font=font(200);const s=200*W*.98/y.measureText(text).width;y.font=font(s);y.textAlign='center';y.textBaseline='alphabetic';const m=y.measureText(text),top=m.actualBoundingBoxAscent;y.fillText(text,W/2,top+4);
    const H=Math.ceil(top+8),a=y.getImageData(0,0,W,H).data,on=[];for(let i=3;i<a.length;i+=4)if(a[i]>128)on.push(i>>2);
    const k=Math.min(w*fill/W,h*.9/H),old=n,main=Math.round(Math.min(9000,Math.max(3200,r.width*6.4)));dot=Math.max(1.5*d,k*W/620);
    // The line below the word: small letters need an even grid of finer points to stay readable.
    const tag=[],rows=lines?lines(r.width):[];let lift=0,cell=1;
    if(rows.length){const c2=document.createElement('canvas');c2.width=w;const g=c2.getContext('2d',{willReadFrequently:true});g.font=font(100);
      const px=Math.min(...rows.map(t=>100*w*(r.width<700?.88:.8)/g.measureText(t).width),46*d),lead=px*1.25;c2.height=Math.ceil(lead*rows.length+px*.4);
      g.font=`700 ${px}px 'Schibsted Grotesk',Arial,sans-serif`;g.textAlign='center';rows.forEach((t,i)=>g.fillText(t,w/2,px+i*lead));label={rows,px,lead,font:g.font};
      cell=Math.max(1.1*d,px/26);const b=g.getImageData(0,0,w,c2.height).data,gap=H*k/2+px*.75;lift=(px*.75+c2.height)/2;label.y=gap-lift+px;
      for(let v=0;v<c2.height;v+=cell)for(let u=0;u<w;u+=cell)if(b[((v|0)*w+(u|0))*4+3]>120)tag.push(u-w/2,v+gap);}
    n=main+tag.length/2;big=main;fine=cell*.98;
    goal=new Float32Array(n*2);z=new Float32Array(n);ink=new Uint8Array(n);
    for(let i=0;i<main;i++){const q=on[(i+Math.random())/main*on.length|0],gx=q%W;goal[i*2]=(gx-W/2+Math.random())*k;goal[i*2+1]=((q/W|0)-H/2+Math.random())*k-lift;z[i]=Math.random();ink[i]=Math.min(inks.length-1,(gx/W+Math.random()*.16)*inks.length*.92|0);}
    for(let i=main,j=0;i<n;i++,j+=2){goal[i*2]=tag[j];goal[i*2+1]=tag[j+1]-lift;z[i]=Math.random();ink[i]=Math.min(inks.length-1,Math.max(0,((tag[j]+w/2)/w+(Math.random()-.5)*.1)*inks.length|0));}
    if(old!==n||still){now=new Float32Array(n*2);for(let i=0;i<n;i++){if(still){now[i*2]=goal[i*2];now[i*2+1]=goal[i*2+1];}else{now[i*2]=(Math.random()-.5)*w*1.3;now[i*2+1]=(Math.random()-.5)*Math.max(h,w*.4)*1.3;}}start=0;}
  };
  const paint=t=>{
    if(!n)return;start||=t;x.clearRect(0,0,w,h);const age=(t-start)/1000,reach=w*.045,zoom=through*through,clear=label?Math.max(0,Math.min(1,(age-2.3)/.7))*Math.max(0,1-through/.05):0;
    for(let c=0;c<inks.length;c++){x.fillStyle=inks[c];for(let i=0;i<n;i++){if(ink[i]!==c)continue;const k=i*2;
      const s=still?1:age<z[i]*.45+(i<big?0:.5)?0:.055+z[i]*.05;let gx=goal[k],gy=goal[k+1];
      if(!still){if(i<big)gy+=Math.sin(t/900+gx/w*9+z[i]*2)*h*.004;const dx=gx+w/2-mx,dy=gy+h/2-my,q=Math.hypot(dx,dy);if(q<reach&&q>0){gx+=dx/q*(reach-q)*.8;gy+=dy/q*(reach-q)*.8;}}
      now[k]+=(gx-now[k])*s;now[k+1]+=(gy-now[k+1])*s;
      // Going through the word: near points pass the viewer first.
      const f=1+zoom*(5+z[i]*16),q=(i<big?dot*(.7+z[i]*.6):fine)*(1+zoom*3),px=w/2+now[k]*f,py=h/2+now[k+1]*f;
      if(px<-q||py<-q||px>w||py>h)continue;x.globalAlpha=i<big?.62+z[i]*.38:1-clear;x.fillRect(px,py,q,q);}}
    if(clear){const g=x.createLinearGradient(w*.1,0,w*.9,0);['#3b36d9','#7a35d6','#b0309f','#d6317f'].forEach((c,i)=>g.addColorStop(i/3,c));x.globalAlpha=clear;x.fillStyle=g;x.font=label.font;x.textAlign='center';label.rows.forEach((t,i)=>x.fillText(t,w/2,h/2+label.y+i*label.lead));}
    x.globalAlpha=1;
  };
  const loop=t=>{frame=0;paint(t);if(visible&&!document.hidden&&!still)frame=requestAnimationFrame(loop);};
  const wake=()=>{if(!frame)frame=requestAnimationFrame(loop);};
  new ResizeObserver(()=>{size();wake();}).observe(canvas);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)wake();}).observe(canvas);
  document.addEventListener('visibilitychange',wake);
  if(!still)addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect(),d=w/r.width;mx=(e.clientX-r.left)*d;my=(e.clientY-r.top)*d;},{passive:true});
  return {through(p){through=p;wake();},rest(on){visible=on;if(on)wake();}};
}
