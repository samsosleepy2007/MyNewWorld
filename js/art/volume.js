// ---------- ชุดก่อสร้างแบบมีมิติ: วาดอาคารเป็นก้อน เห็นหน้า ด้านข้าง และหลังคา ----------
// มุมกล้องเดียวทุกหลัง: หน้าตรงเข้าหาผู้เล่น ความลึก D พุ่งไปทางขวาบน (ขวา 2 ขึ้น 1) แดดมาจากซ้ายบน
// ด้านหน้าสว่าง ด้านข้างขวาอยู่ในเงา หลังคาสว่างสุด วัสดุ m = [แถบสี, ระดับ, ลาย] ลายคืนค่าบวกลบระดับ หรือ [แถบสี, ระดับ]
const svar=(n,s)=>hash(n+977,s)-.5;
const TX={
 thatch:(u,v,s)=>svar(u*3+(v/4|0)*131,s)*2.6-(v%4==0?1:0),
 shing:(u,v,s)=>{const r=v/3|0,k=(u+(r&1)*2)/4|0;return v%3==0?-1.4:svar(k+r*57,s)*1.7+(v%3==2?.5:0)},
 slate:(u,v,s)=>{const r=v/2|0,k=(u+(r&1)*2)/5|0;return v%2==0?-.7:svar(k+r*57,s)*1.4},
 tile:(u,v)=>[-1.1,.9,.1][u%3]-(v%5==0?.9:0),
 seam:(u,v)=>u%5==0?1.2:u%5==1?-.7:0,
 hide:(u,v,s)=>svar((u/7|0)+(v/9|0)*31,s)*1.5-(u%7==0&&v%2?1.1:0),
 leaf:(u,v,s)=>svar((u>>1)+(v>>1)*61,s)*2.6-((u+(v/3|0)*2)%5==0&&v%3==0?1:0),
 brick:(u,v,s)=>{const r=v/3|0,a=u+(r&1)*2;return v%3==2||a%5==4?-1.1:svar((a/5|0)+r*57,s)*1.5},
 stone:(u,v,s)=>{const r=v/4|0,a=u+(r&1)*4;return v%4==3||a%7==6?-1.3:svar((a/7|0)+r*57,s)*1.6+(v%4==0?.5:0)},
 mega:(u,v,s)=>{const r=v/7|0,a=u+(r&1)*6;return v%7==6||a%11==10?-1.5:svar((a/11|0)+r*57,s)*1.3+(v%7==0?.7:0)},
 plank:(u,v,s)=>u%4==3?-1.3:svar(u/4|0,s)*1.6,
 log:(u,v,s)=>[.9,.3,-.4,-1.5][v%4]+svar((v/4|0)+(u/9|0)*31,s)*.8,
 mud:(u,v,s)=>{const q=hash(u*7+v*97,s);return q<.05?-1:q>.95?.9:0},
 flat:()=>0,
 clad:(u,v)=>v%5==4?-.8:0};
const tx=(m,u,v,s)=>{const t=TX[m[2]||'flat'](u,v,s);return typeof t=='number'?[m[0],m[1]+t]:t};
// ระนาบสี่เหลี่ยมด้านขนานจากมุม O ไปตามขอบ A และ B, i0/i1 = บีบซ้าย/ขวาที่ปลาย B (0.5 ทั้งคู่ = สามเหลี่ยมหน้าจั่ว)
function plane(d,ox,oy,ax,ay,bx,by,m,l=0,s=1,i0=0,i1=0,f=0){const D=ax*by-ay*bx;if(!D)return;const U=Math.max(Math.abs(ax),Math.abs(ay)),V2=Math.max(Math.abs(bx),Math.abs(by)),X=[ox,ox+ax,ox+bx,ox+ax+bx],Y=[oy,oy+ay,oy+by,oy+ay+by];
 for(let y=Math.floor(Math.min(...Y));y<=Math.max(...Y);y++)for(let x=Math.floor(Math.min(...X));x<=Math.max(...X);x++){const px1=x+.5-ox,py=y+.5-oy,u=(px1*by-py*bx)/D,v=(ax*py-ay*px1)/D;if(v<0||v>=1||u<v*i0-1e-6||u>=1-v*i1+1e-6)continue;const a=Math.max(0,u*U|0),b=v*V2|0,[r,q]=tx(m,a,b,s);d.p(x,y,r,Math.round(q+l+(f?f(u,v):0)))}}
// ลดหรือเพิ่มความสว่างของพิกเซลที่วาดไว้แล้ว ใช้ทำเงาชายคา
function dim(d,x,y,w,h,k=.68){for(let b=Math.max(0,y);b<Math.min(d.h,y+h);b++)for(let a=Math.max(0,x);a<Math.min(d.w,x+w);a++){const c=d.d[b*d.w+a];if(!(c>>>24))continue;d.d[b*d.w+a]=(255<<24|((c>>16&255)*(k+.05)|0)<<16|((c>>8&255)*k|0)<<8|(c&255)*k|0)>>>0}}
// เงาชายคาบนผนังข้าง (เอียงตามความลึก)
const dimS=(d,x,y,D,h,k=.72)=>{for(let q=0;q<D;q++)dim(d,x+q,y-(q>>1),1,h,k)};
// ก้อนอาคาร y = แนวพื้น w = กว้างหน้า h = สูง D = ลึก top = วัสดุดาดฟ้า (ไม่ใส่ = มีหลังคาทับ)
function block(d,x,y,w,h,D,m,s=1,top=0){const e=D>>1;if(top){plane(d,x,y-h,w,0,D,-e,top,1,s+3);d.l(x,y-h,x+D,y-h-e,m[0],m[1]+2)}
 plane(d,x+w,y-h,D,-e,0,h,m,-2,s+1);plane(d,x,y-h,w,0,0,h,m,0,s);d.r(x,y-h,1,h,m[0],m[1]+1);d.r(x+w-1,y-h,1,h,m[0],m[1]-1);dim(d,x,y-2,w,2,.8);dimS(d,x+w,y-2,D,2,.8);if(top){d.r(x,y-h,w,1,m[0],m[1]+2);d.l(x+w,y-h,x+w+D-1,y-h-e+1,m[0],m[1])}}
// ดาดฟ้ามีขอบกันตก
const parapet=(d,x,y,w,D,[r,l],h=3)=>{const e=D>>1;d.l(x,y,x+D,y-e,r,l+1);d.r(x+D,y-e-h,w,h,r,l-1);d.r(x+D,y-e-h,w,1,r,l+2);for(let q=0;q<D;q++)d.r(x+q,y-(q>>1)-h,1,h,r,l-1);d.l(x,y-h,x+D,y-e-h,r,l+2);for(let q=0;q<=D;q++)d.r(x+w+q-1,y-(q>>1)-h,1,h,r,l-2);d.l(x+w,y-h,x+w+D-1,y-h-e+1,r,l+1);d.r(x,y-h,w,h,r,l);d.r(x,y-h,w,1,r,l+2);d.r(x,y,w,1,r,l-2)};
// หลังคาจั่วสันขวาง: เห็นผืนหน้าเต็ม ปลายขวาเป็นหน้าจั่วในเงา y = หัวเสา
function gableS(d,x,y,w,D,rh,m,wall,ov=2,s=1){const e=D/2;plane(d,x+w,y,D,-e,0,-rh,wall,-2,s+2,.5,.5);const bx=D/2,by=-(rh+D/4);
 plane(d,x-ov,y+1,w+ov*2,0,bx,by-1,m,0,s,0,0,(u,v)=>v>.86?.9:v<.12?-.5:.35);
 const X=x+w+ov;for(let q=0;q<=rh+D/4;q++){const f=q/(rh+D/4);d.p(X+bx*f|0,y+1-q,m[0],m[1]-2);d.p((X+bx*f|0)-1,y+1-q,m[0],m[1]+1)}
 d.l(X+bx|0,y+by+1|0,x+w+D+1,Math.round(y-e)+1,m[0],m[1]-2);
 d.r(x-ov+bx|0,y+by|0,w+ov*2,1,m[0],m[1]+2);d.r(x-ov,y+1,w+ov*2,1,m[0],m[1]-2);dim(d,x,y+2,w,2,.62);dimS(d,x+w,y+1,D,2,.7)}
// หลังคาจั่วหันหน้า: หน้าจั่วเป็นผนัง ผืนหลังคาขวาพุ่งไปด้านหลัง tr = สีไม้ปิดชาย
function gableF(d,x,y,w,D,rh,m,wall,tr,ov=2,s=1){const e=D>>1,h2=w/2,sl=rh/h2,oy=Math.round(ov*sl);
 plane(d,x+w+ov,y+oy,D+2,-e-1,-(h2+ov),-(rh+oy),m,-.6,s,0,0,(u,v)=>v>.9?.8:0);
 plane(d,x,y,w,0,0,-rh,wall,0,s+1,.5,.5);dim(d,x,y+0,w,1,.9);
 for(const q of [0,1]){d.l(x-ov-1,y+oy+q,x+h2|0,y-rh-1+q,tr[0],tr[1]+2-q*2);d.l(x+w+ov,y+oy+q,x+h2|0,y-rh-1+q,tr[0],tr[1]+(q?-2:0))}
 d.l(x+h2|0,y-rh-2,(x+h2|0)+D,y-rh-2-e,m[0],m[1]+2);dimS(d,x+w,y,D,3,.62)}
// หลังคาปั้นหยา ปลายแหลมกลาง
function hip(d,x,y,w,D,rh,m,ov=2,s=1){const e=D/2,W2=w+ov*2,X=x-ov,ax=W2/2+D/2,ay=-(rh+D/4);
 plane(d,X+W2,y+1,D,-e,ax-W2,ay,m,-1.8,s+1,0,1);plane(d,X,y+1,W2,0,0,ay,m,.3,s,ax/W2,1-ax/W2,(u,v)=>v<.1?-.5:0);
 d.l(X,y+1,X+ax|0,y+1+ay|0,m[0],m[1]+2);d.l(X+W2-1,y+1,X+ax|0,y+1+ay|0,m[0],m[1]+1);d.r(X,y+1,W2,1,m[0],m[1]-2);dim(d,x,y+2,w,2,.62);dimS(d,x+w,y+1,D,2,.7)}
// หลังคาปั้นหยาตัดยอด (มีสันแบน) t = สัดส่วนที่สอบเข้า
function mansard(d,x,y,w,D,rh,m,top,ov=1,s=1){const e=D>>1,k=Math.round(rh*.45),X=x-ov,W2=w+ov*2;plane(d,X+k,y-rh,W2-k*2,0,D,-e,top,0,s+4);plane(d,X+W2,y+1,D,-e,-k,-rh-1,m,-1.8,s+1);plane(d,X,y+1,W2,0,0,-rh-1,m,.3,s,k/W2,k/W2);
 d.r(X+k,y-rh,W2-k*2,1,m[0],m[1]+2);d.l(X+W2-k,y-rh,X+W2-k+D-1,y-rh-e+1,m[0],m[1]+1);d.r(X,y+1,W2,1,m[0],m[1]-2);dim(d,x,y+2,w,2,.62)}
// ทรงกระบอก cy = แนวพื้นกลางฐาน
const EY=.34;
function drum(d,cx,cy,r,h,m,s=1,top=0){for(let x=-r;x<=r;x++){const c=Math.sqrt(1-(x/(r+.4))**2),b=Math.round(c*r*EY),g=1.1-(x/r)*1.3-(Math.abs(x)>r-2?.7:0),u=Math.round(Math.asin(x/(r+.4))*r)+r*2;for(let q=0;q<h;q++){const [a,l]=tx(m,u,q,s);d.p(cx+x,cy+b-h+q,a,Math.round(l+g-(q>h-3?1:0)))}}
 if(top)for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if((x/(r+.4))**2+(y/(r+.4))**2<=1){const Y=cy-h+Math.round(y*EY);d.p(cx+x,Y,top[0],Math.round(top[1]+.8-x/r*.6))}}
// กรวยฐานวงรี cv = โค้ง (1 ตรง, >1 แอ่น)
function spire(d,cx,cy,r,h,m,s=1,cv=1){for(let q=0;q<h;q++){const f=((q+1)/h)**cv,w=r*f;for(let x=-Math.round(w);x<=Math.round(w);x++){const u=Math.round(Math.asin(clamp(x/(w+.5),-1,1))*r)+r*2,[a,l]=tx(m,u,q,s);d.p(cx+x,cy-h+q,a,Math.round(l+1-x/(w+.6)*1.6))}}
 for(let x=-r;x<=r;x++){const b=Math.round(Math.sqrt(1-(x/(r+.4))**2)*r*EY);for(let q=0;q<=b;q++){const u=Math.round(Math.asin(x/(r+.4))*r)+r*2,[a,l]=tx(m,u,h+q,s);d.p(cx+x,cy+q,a,Math.round(l+.6-x/r*1.6-(q>=b-1?1.6:0)))}dim(d,cx+x,cy+b+1,1,2,.62)}}
// โดมฐานวงรี
function domeR(d,cx,cy,r,h,m,s=1){for(let q=0;q<h;q++){const w=Math.sqrt(1-(1-(q+1)/h)**2)*r;for(let x=-Math.round(w);x<=Math.round(w);x++){const u=Math.round(Math.asin(clamp(x/(w+.5),-1,1))*r)+r*2,[a,l]=tx(m,u,q,s);d.p(cx+x,cy-h+q,a,Math.round(l+1.5-x/(w+.6)*1.6-q/h*1))}}
 for(let x=-r;x<=r;x++){const b=Math.round(Math.sqrt(1-(x/(r+.4))**2)*r*EY);for(let q=0;q<=b;q++){const u=Math.round(Math.asin(x/(r+.4))*r)+r*2,[a,l]=tx(m,u,h+q,s);d.p(cx+x,cy+q,a,Math.round(l-.1-x/r*1.6-(q>=b-1?1:0)))}}
 d.p(cx-(r*.4|0),cy-h+(h*.3|0),m[0],7);d.p(cx-(r*.4|0)+1,cy-h+(h*.3|0),m[0],7)}
// ---- ช่องเปิดและของประกอบ ----
const lamp=n=>hash(n,8)<.6;
// หน้าต่างบนหน้าตึก: กรอบ ขอบบนมืด วงกบล่างยื่น
const wn=(d,x,y,w,h,fr=['wood',2],on=1)=>{d.r(x-1,y-1,w+2,h+2,fr[0],fr[1]);const g=on?'gold':'deep',l=on?6:3;d.r(x,y,w,h,g,l);d.r(x,y,w,1,g,on?5:1);d.p(x,y+h-1,g,on?7:5);if(w>4)d.r(x+(w>>1),y,1,h,fr[0],fr[1]);d.r(x-1,y+h,w+2,1,fr[0],fr[1]+3)};
// หน้าต่างบนด้านข้าง q = ระยะจากมุม
const ws=(d,x,y,q,h=4,fr=['wood',1],on=1)=>{for(let a=-1;a<4;a++){const Y=y-((q+a)>>1);d.r(x+q+a,Y-1,1,h+2,fr[0],fr[1]);if(a>=0&&a<3)d.r(x+q+a,Y,1,h,on?'gold':'deep',on?5:2)}};
const aw=(d,x,y,w,h,fr=['rock',6],on=1)=>{const g=on?'gold':'deep';d.r(x-1,y,w+2,h+1,fr[0],fr[1]);d.r(x,y-1,w,1,fr[0],fr[1]);d.r(x,y+1,w,h-1,g,on?6:3);d.r(x+1,y,w-2,1,g,on?5:2);d.r(x,y+h-1,w,1,g,on?5:4)};
const dr=(d,x,y,w,h,m=['wood',3],fr=['wood',1])=>{d.r(x-1,y-h-1,w+2,h+1,fr[0],fr[1]);d.r(x,y-h,w,h,m[0],m[1]);for(let q=0;q<w;q+=2)d.r(x+q,y-h,1,h,m[0],m[1]+1);d.r(x,y-h,w,1,m[0],m[1]-1);d.p(x+w-2,y-(h>>1),'gold',6);d.r(x-2,y,w+4,1,'rock',6);d.r(x-2,y+1,w+4,1,'rock',4)};
const ad=(d,x,y,w,h,m=['wood',3],fr=['rock',6])=>{d.r(x-2,y-h+1,w+4,h-1,fr[0],fr[1]);d.r(x-1,y-h,w+2,1,fr[0],fr[1]+1);d.r(x,y-h-1,w,1,fr[0],fr[1]+1);d.r(x,y-h+1,w,h-1,m[0],m[1]);d.r(x+1,y-h,w-2,1,m[0],m[1]-1);for(let q=1;q<w;q+=3)d.r(x+q,y-h+1,1,h-1,m[0],m[1]-1);d.p(x+w-2,y-(h>>1),'gold',6);d.r(x-3,y,w+6,1,'rock',6);d.r(x-3,y+1,w+6,1,'rock',4)};
const chim=(d,x,y,h,m=['red',3,'brick'],w=4)=>{block(d,x,y,w,h,3,m,x);d.r(x-1,y-h-1,w+1,2,m[0],m[1]+2);d.r(x+w,y-h-2,3,2,m[0],m[1]);d.r(x+1,y-h-1,w-1,1,'ash',0)};
const bushD=(d,x,y,r=3,fl=0,ramp='leaf')=>{d.o(x,y-r,r,r,ramp,4);d.o(x-1,y-r-1,Math.max(1,r-1),Math.max(1,r-2),ramp,5);if(fl)for(let q=0;q<3;q++)d.p(x-r+1+q*2,y-r-(q&1)*2,fl,6)};
const barrel=(d,x,y)=>{d.b(x,y-6,5,6,'wood',4);d.r(x,y-5,5,1,'iron',4);d.r(x,y-2,5,1,'iron',3);d.r(x+1,y-7,3,1,'wood',2)};
const cratE=(d,x,y,s=5)=>{block(d,x,y,s,s,3,['wood',4],x,['wood',5]);d.l(x+1,y-2,x+s-2,y-s+1,'wood',2)};
const pileW=(d,x,y,n=3)=>{for(let r=0;r<n;r++)for(let q=0;q<n-r;q++){d.o(x+q*4+r*2,y-2-r*3,2,1,'wood',4);d.p(x+q*4+r*2,y-2-r*3,'honey',6)}};
const fence=(d,x,y,n,ramp='wood')=>{for(let q=0;q<n;q++){d.r(x+q*4,y-5,2,5,ramp,4);d.p(x+q*4,y-6,ramp,6)}d.r(x,y-4,n*4-2,1,ramp,5);d.r(x,y-2,n*4-2,1,ramp,3)};
const lantern=(d,x,y,h=10,ramp='wood')=>{d.r(x,y-h,1,h,ramp,2);d.r(x-1,y-h-3,3,3,'gold',6);d.r(x-1,y-h-4,3,1,ramp,3)};
const flagS=(d,x,y,h,c='red',dir=1)=>{d.r(x,y-h,1,h,'wood',3);d.p(x,y-h-1,'gold',6);for(let q=0;q<6;q++)d.r(x+(dir>0?1+q:-1-q),y-h+(q>>1)*(q>3?1:0),1,5-(q>>1),c,q==0?3:5-(q&1))};
const spikes=(d,x,y,w,g=5,h=4)=>{for(let q=0;q<w;q+=g){d.r(x+q,y-h+2,2,h-2,'bone',5);d.p(x+q,y-h+1,'bone',6);d.p(x+q,y-h,'bone',7)}};
const vines=(d,x,y,h,s=1)=>{for(let q=0;q<h;q++){d.p(x+Math.round(Math.sin(q*.9+s)*1),y+q,'leaf',3+(q&1));if(q%3==0){d.p(x+1+(hash(q,s)*2|0),y+q,'leaf',5);d.p(x-1,y+q+1,'leaf',4)}}};
const stairs=(d,cx,y,w,n=3,ramp='rock',l=5)=>{for(let q=0;q<n;q++){d.r(cx-(w>>1)-q*2,y+q*2-n*2+2,w+q*4,1,ramp,l+2);d.r(cx-(w>>1)-q*2,y+q*2-n*2+3,w+q*4,1,ramp,l-1)}};
// แถวหน้าต่างกระจก n บาน m ชั้น คืนตึกที่ไฟติดไม่เท่ากัน
const glassF=(d,x,y,n,m,gx,gy,w,h,s,fr)=>{for(let j=0;j<m;j++)for(let i=0;i<n;i++){const on=hash(s+i*7+j*13,71)<.34,X=x+i*gx,Y=y+j*gy;if(fr)d.r(X-1,Y-1,w+2,h+2,fr[0],fr[1]);d.r(X,Y,w,h,on?'gold':'water',on?6:2);d.r(X,Y,w,1,on?'gold':'water',on?7:5);if(!on&&h>3)d.p(X,Y+1,'water',5)}};
const glassS=(d,x,y,D,m,gy,h,s,g=4)=>{for(let j=0;j<m;j++)for(let q=1;q<D-2;q+=g){const on=hash(s+q*7+j*13,73)<.3;for(let a=0;a<g-1;a++)d.r(x+q+a,y+j*gy-((q+a)>>1),1,h,on?'gold':'water',on?5:1)}};
// เสาเรียง มีหัวเสาและฐาน
const pill=(d,x,y,n,g,h,m=['bone',6],w=3)=>{for(let i=0;i<n;i++){const X=x+i*g;d.r(X,y-h,w,h,m[0],m[1]);d.r(X,y-h,1,h,m[0],m[1]+1);d.r(X+w-1,y-h,1,h,m[0],m[1]-2);d.r(X-1,y-h,w+2,2,m[0],m[1]+1);d.r(X-1,y-h+2,w+2,1,m[0],m[1]-2);d.r(X-1,y-2,w+2,2,m[0],m[1]);d.r(X-1,y,w+2,1,m[0],m[1]-3)}};
// หน้าบันสามเหลี่ยมมีขอบ
const pedi=(d,x,y,w,h,m,s=1)=>{plane(d,x,y,w,0,0,-h,m,-1,s,.5,.5);d.l(x-1,y,x+(w>>1),y-h-1,m[0],m[1]+2);d.l(x+w,y,x+(w>>1),y-h-1,m[0],m[1]);d.r(x-2,y,w+4,2,m[0],m[1]+1);d.r(x-2,y+2,w+4,1,m[0],m[1]-3)};
// ใบเสมา
const crenel=(d,x,y,w,D,m)=>{for(let q=0;q<D;q+=5){const Y=y-(q>>1);d.r(x+w+q,Y-4,3,4,m[0],m[1]-2);d.r(x+w+q,Y-4,3,1,m[0],m[1])}for(let q=0;q<w;q+=6){d.r(x+q,y-4,4,4,m[0],m[1]);d.r(x+q,y-4,4,1,m[0],m[1]+2);d.p(x+q+3,y-3,m[0],m[1]-1)}};
const dormer=(d,x,y,m,wall,fr)=>{d.r(x,y-5,5,5,wall[0],wall[1]);d.r(x+1,y-4,3,4,'gold',6);d.r(x+1,y-4,3,1,'gold',5);d.r(x+5,y-5,2,4,wall[0],wall[1]-2);for(let q=0;q<4;q++)d.r(x-1+q,y-6-q,8-q*2+(q?1:0),1,m[0],m[1]+(q==3?2:q==0?-1:1))};
