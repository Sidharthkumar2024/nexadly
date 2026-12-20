"""Generate the silent, illustrated, vertical product stories. Requires Pillow and imageio-ffmpeg."""
from pathlib import Path
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFont
import imageio_ffmpeg as ff
import math, subprocess, concurrent.futures
OUT=Path(__file__).resolve().parents[1]/'public/media/shorts'
OUT.mkdir(exist_ok=True, parents=True)
STORIES=[
 ('nexa-flow','Nexadly WhatsApp','Where is','my order?','#06473d','#a0ffca','TEAM INBOX',['Mira','Where is order #1842?','Shopify  /  #1842','Out for delivery','Team reply','It should arrive by 6 pm.'],'Nexadly · Team inbox'),
 ('callvani','CallVani','When can','we talk?','#1c2762','#b5ceff','TEST CALL',['Site visit','Call in progress','Customer preference','Friday after 3 pm','Follow-up note','Offer a 4 pm visit'],'CallVani · Call notes'),
 ('chair-manage','ChairManage','A trim','at four?','#3d2350','#f7c7fe','APPOINTMENTS',['Riya • Haircut','Choose a time','Friday 09','4:00 pm with Priya','Appointment','Booked for 4:00 pm'],'ChairManage · Calendar'),
 ('lipi-now','Lipi Now','Skip the','print queue.','#0d3572','#a9e4ff','PRINT COUNTER',['Project.pdf','12 pages selected','Print options','A4  /  Colour  /  1 copy','Next step','Review the shop quote'],'Lipi Now · Print order'),
 ('adgrowly','Adgrowly','A review','just came in.','#672517','#ffd794','LOCAL REVIEWS',['Market Street','The team was lovely!','Review inbox','One reply to prepare','Draft response','Thanks for visiting us!'],'Adgrowly · Reviews'),
 ('swiftupi','SwiftUPI','Which order','was paid?','#23315d','#98f9ed','COLLECTIONS',['Order #391','INR 1,250.00','Payment request','Share the UPI link','Match the reference','Order #391  /  Paid'],'SwiftUPI · Order status')
]
@lru_cache(None)
def font(sz,bold):
 name=['Arial','Arial Bold','Georgia Italic'][bold]
 f=Path('/System/Library/Fonts/Supplemental/'+name+'.ttf')
 return ImageFont.truetype(str(f) if f.exists() else ['DejaVuSans.ttf','DejaVuSans-Bold.ttf','DejaVuSerif-Italic.ttf'][bold],sz)
def ease(t):
 return 1-(1-min(1,max(0,t)))**3
def render(story):
 slug,name,head,italic,ink,pop,kicker,items,foot=story
 proc=subprocess.Popen([ff.get_ffmpeg_exe(),'-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','720x1280','-r','24','-i','-','-an','-pix_fmt','yuv420p','-c:v','libx264','-threads','2','-preset','fast','-crf','17','-movflags','+faststart',str(OUT/(slug+'.mp4'))],stdin=subprocess.PIPE)
 for n in range(288):
  t=n/24
  im=Image.new('RGB',(720,1280),ink);d=ImageDraw.Draw(im)
  def label(x,y,s,size,color='white',weight=0,limit=604,anchor='lm'):
   while font(size,weight).getlength(s)>limit:size-=1
   d.text((x,y),s,fill=color,font=font(size,weight),anchor=anchor)
  def box(x,y,w,h,c,r=22):d.rounded_rectangle((x,y,x+w,y+h),r,fill=c)
  def ball(x,y,r,c):d.ellipse((x-r,y-r,x+r,y+r),fill=c)
  for j in range(11):
   cx=375+82*math.sin(.52*t+.13*j);cy=760+42*math.cos(.52*t+.1*j);r=338+j*23
   d.ellipse((cx-r,cy-r,cx+r,cy+r),outline=tuple(round(int(ink[k:k+2],16)*.88+int(pop[k:k+2],16)*.12) for k in (1,3,5)),width=2)
  ball(65,80,10,pop);label(92,80,'NEXADLY',25,'white',1);label(663,80,'SAMPLE  /  0'+str(STORIES.index(story)+1),20,pop,1,250,'rm')
  label(46,193,head,86,'white',1);label(46,289,italic,92,pop,2)
  y=402+int(5*math.sin(t*1.5))+int(70*(1-ease(t*2.5)))
  box(46,y,628,628,'#f9fbff',36)
  label(83,y+57,kicker,22,ink,1);label(635,y+57,'DEMO',21,ink,1,200,'rm')
  d.line((82,y+104,638,y+104),fill='#dae1e7',width=2)
  for k in range(3):
   tt=t-[.25,3.4,6.8][k]
   if tt<0:continue
   a=ease(tt*1.25);x=80+int((1-a)*(640 if k==1 else -680));z=y+136+150*k
   box(x,z,560,124,[pop,'#e9edf4',ink][k])
   col='white' if k==2 else ink
   label(x+25,z+35,items[k*2],22,col,1,420)
   line=items[k*2+1]
   label(x+25,z+82,line[:int(len(line)*ease((tt-.24)/1.55))],32,col,1,505)
   if k==2 and tt>1.35:
    ball(x+511,z+33,19,pop)
    d.line([(x+502,z+33),(x+509,z+40),(x+521,z+26)],fill=ink,width=4)
  if slug=='callvani':
   for j in range(13):
    h=abs(18*math.sin(t*5+j*.67)*math.cos(j*.32))+2
    box(477+j*12,y+194-h,6,h*2,ink,3)
  elif slug=='adgrowly':
   for j in range(5):
    px=489+j*28;py=y+168
    d.polygon([(px+math.sin(k*math.pi/5)*(12 if k%2==0 else 5),py-math.cos(k*math.pi/5)*(12 if k%2==0 else 5)) for k in range(10)],fill=ink)
  elif slug=='nexa-flow':
   for j in range(3):ball(558+j*19,y+171+6*math.sin(t*6+j),5,ink)
  elif slug=='chair-manage':
   for j in range(7):box(472+j*21,y+163,16,16,ink if j==int(t*2)%7 else 'white',5)
  elif slug=='lipi-now':
   for j in range(3):box(550+j*9,y+154+j*6,34,42,['#648eb6',ink,'white'][j],5)
  else:
   for j in range(4):box(528+j*17,y+193-j*8,10,10+j*8,ink,4)
  label(360,1104,name,48,'white',1,615,'mm')
  label(360,1161,foot.split(' · ')[1]+'   /   nexadly.com',26,pop,0,610,'mm')
  for k in range(3):
   x=51+209*k;box(x,1218,195,6,'#ffffff' if t>=4*(k+1) else '#8899a9',3)
   if t>=4*k:box(x,1218,max(2,int(195*min(1,(t-4*k)/4))),6,pop,3)
  if n==223:im.save(OUT/(slug+'.jpg'),quality=90)
  proc.stdin.write(im.tobytes())
 proc.stdin.close()
 assert proc.wait()==0
 print(slug,flush=True)
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(3) as pool:list(pool.map(render,STORIES))
