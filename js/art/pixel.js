// ---------- พิกเซลอาร์ต 32 พิกเซลต่อช่อง ----------
// ภาพในเกมทุกชิ้นเก็บที่ 32 พิกเซลต่อช่อง มีสองทาง
//  1) วาดตรงที่ขนาดจริงด้วย Dot (คน บ้าน อาคาร พาหนะ แร่)
//  2) วาดต้นฉบับ 128 แล้วลดด้วย reduce() ให้เหลือก้อนพิกเซลคม สีเข้าชุดกลาง (พื้น ต้นไม้ ภูเขา สัตว์)
const PS=32,PK=AS/PS;
// ลด 4x4 เหลือ 1 พิกเซล: ภาพขอบคมยังขอบคม ภาพโปร่งแสงเฉลี่ยตามจริง
function reduce(c,line=1){const w=Math.ceil(c.width/PK),h=Math.ceil(c.height/PK),s=rd(c).getImageData(0,0,c.width,c.height).data,W0=c.width,H0=c.height,o=new ImageData(w,h),d=o.data;if(!LUT)buildLUT();
 let soft=false;for(let i=3;i<s.length;i+=4*7)if(s[i]>0&&s[i]<255){soft=true;break}
 for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){let r=0,g=0,b=0,a=0,n=0;for(let q=0;q<PK;q++)for(let p=0;p<PK;p++){const X=x*PK+p,Y=y*PK+q;if(X>=W0||Y>=H0)continue;const j=(Y*W0+X)*4,k=s[j+3];r+=s[j]*k;g+=s[j+1]*k;b+=s[j+2]*k;a+=k;n++}
  if(!a)continue;r/=a;g/=a;b/=a;const al=a/n;
  if(soft){d[i]=r;d[i+1]=g;d[i+2]=b;d[i+3]=al;continue}
  if(al<118)continue;const k=1.16,m=(r+g+b)/3;r=m+(r-m)*1.08;g=m+(g-m)*1.08;b=m+(b-m)*1.08;const l=LUT[(clamp(r,0,255)>>3)<<10|(clamp(g,0,255)>>3)<<5|clamp(b,0,255)>>3]*3;d[i]=RT[l];d[i+1]=RT[l+1];d[i+2]=RT[l+2];d[i+3]=255}
 const q=mk(w,h);rd(q).putImageData(o,0,0);if(!soft&&line)rim(q,.3);return q}
// ขอบมืดหนึ่งพิกเซลด้านใน อ่านรูปทรงออกบนพื้นทุกสี ฝั่งขวาล่างเข้มกว่า
function rim(c,f=.45){const w=c.width,h=c.height,g=rd(c),im=g.getImageData(0,0,w,h),d=im.data,A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]>0;const E=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(A(x,y)){const rb=!A(x+1,y)||!A(x,y+1),lt=!A(x-1,y)||!A(x,y-1);if((rb||lt)&&x&&y&&x<w-1&&y<h-1)E.push([(y*w+x)*4,rb?f:f*.6])}for(const [i,k] of E){d[i]*=1-k;d[i+1]*=1-k;d[i+2]*=1-k*.85}g.putImageData(im,0,0);return c}

// ผืนวาดพิกเซลตรง ๆ: พิกัดเป็นจำนวนเต็ม สีจาก RAMP (หรือแถบสีอาณาจักร) ระดับ 0..7
class Dot{constructor(w,h){this.w=w;this.h=h;this.im=new ImageData(w,h);this.d=new Uint32Array(this.im.data.buffer);this.ox=0;this.oy=0}
 static c(ramp,l){const r=Array.isArray(ramp)?ramp:RAMP[ramp],q=r[l<0?0:l>7?7:l|0];return(255<<24|q[2]<<16|q[1]<<8|q[0])>>>0}
 p(x,y,ramp,l){x=x+this.ox|0;y=y+this.oy|0;if(x<0||y<0||x>=this.w||y>=this.h)return this;this.d[y*this.w+x]=Dot.c(ramp,l);return this}
 // สี่เหลี่ยมทึบ
 r(x,y,w,h,ramp,l){const c=Dot.c(ramp,l);x=x+this.ox|0;y=y+this.oy|0;for(let b=Math.max(0,y);b<Math.min(this.h,y+h);b++)for(let a=Math.max(0,x);a<Math.min(this.w,x+w);a++)this.d[b*this.w+a]=c;return this}
 // กล่องมีแสง: ขอบซ้ายบนสว่าง ขอบขวาล่างมืด
 b(x,y,w,h,ramp,l){this.r(x,y,w,h,ramp,l);this.r(x,y,w,1,ramp,l+1);this.r(x,y,1,h,ramp,l+1);this.r(x+w-1,y,1,h,ramp,l-1);this.r(x,y+h-1,w,1,ramp,l-1);return this}
 l(x,y,X,Y,ramp,l){let dx=Math.abs(X-x),dy=-Math.abs(Y-y),sx=x<X?1:-1,sy=y<Y?1:-1,e=dx+dy;for(let q=0;q<200;q++){this.p(x,y,ramp,l);if(x==X&&y==Y)break;const f=2*e;if(f>=dy){e+=dy;x+=sx}if(f<=dx){e+=dx;y+=sy}}return this}
 // วงรีมีแสง
 o(cx,cy,rx,ry,ramp,l,c=1.4){for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++){const e=(x/(rx+.35))**2+(y/(ry+.35))**2;if(e<=1)this.p(cx+x,cy+y,ramp,Math.round(l-(x/(rx||1)+y/(ry||1))*.5*c))}return this}
 // หลังคาหน้าจั่วมองตรง: แถวบนแคบ แถวล่างกว้าง f(ความคืบหน้า 0..1) คืนครึ่งความกว้าง
 cone(cx,y,h,f,ramp,l,tex){for(let q=0;q<h;q++){const w=Math.round(f(q/(h-1||1)));for(let x=-w;x<=w;x++){const u=x/(w||1),t=tex?tex(x,q):0;this.p(cx+x,y+q,ramp,Math.round(l+.9-u*1.5+t))}}return this}
 // ก้อนอิฐ/หินเรียงสลับ
 brick(x,y,w,h,ramp,l,bw=5,bh=3,seed=1){for(let b=0;b<h;b++)for(let a=0;a<w;a++){const row=b/bh|0,o=(row&1)*(bw>>1),k=(a+o)/bw|0,j=(a+o)%bw==0||b%bh==bh-1;this.p(x+a,y+b,ramp,Math.round(l+(j?-1.4:(hash(row*31+k,seed)-.5)*1.5)+(a<1?1:a>w-3?-1:0)))}return this}
 plank(x,y,w,h,ramp,l,pw=3,seed=1,across=0){for(let b=0;b<h;b++)for(let a=0;a<w;a++){const k=(across?b:a)/pw|0,j=(across?b:a)%pw==pw-1;this.p(x+a,y+b,ramp,Math.round(l+(j?-1.5:(hash(k,seed)-.5)*1.4)+(a<1?1:a>w-3?-1:0)))}return this}
 win(x,y,w=3,h=4,lit=1,fr='wood',fl=1){this.r(x-1,y-1,w+2,h+2,fr,fl);this.r(x,y,w,h,lit==2?'teal':'gold',lit==2?5:6);this.r(x,y+h-1,w,1,lit==2?'teal':'gold',lit==2?3:4);this.p(x,y,lit==2?'teal':'gold',7);return this}
 door(x,y,w,h,ramp='wood',l=2){this.r(x-1,y-1,w+2,h+1,ramp,0);this.b(x,y,w,h,ramp,l+1);this.p(x+w-2,y+(h>>1),'gold',6);return this}
 canvas(line=.4){const c=mk(this.w,this.h);rd(c).putImageData(this.im,0,0);return line?rim(c,line):c}}
// เส้นหมึกปิดรอบตัวหนึ่งพิกเซลด้านนอก สีเข้มของวัสดุที่อยู่ติดกัน ตัวละครจึงอ่านออกบนพื้นทุกสี เว้นร่องแคบระหว่างขาไว้
function ink(c,f=.26){const w=c.width,h=c.height,g=rd(c),im=g.getImageData(0,0,w,h),d=im.data,E=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(d[i+3])continue;if(x&&x<w-1&&d[i-1]>200&&d[i+7]>200)continue;let r=0,G=0,b=0,n=0;for(const [a,q] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+q;if(X<0||Y<0||X>=w||Y>=h)continue;const j=(Y*w+X)*4;if(d[j+3]>200){r+=d[j];G+=d[j+1];b+=d[j+2];n++}}if(n)E.push([i,r/n*f+10,G/n*f+7,b/n*f+12])}for(const [i,r,G,b] of E){d[i]=r;d[i+1]=G;d[i+2]=b;d[i+3]=255}g.putImageData(im,0,0);return c}
// แสงบนอาคารคิดจากตำแหน่ง: บนซ้ายรับแดดอุ่น ขวาอยู่ในเงาเย็น โคนมืดตรงที่แตะดิน เป็นขั้นชัดไม่ไล่เฉด ay = แนวพื้น
function lit(c,ay){const w=c.width,h=c.height,g=rd(c),im=g.getImageData(0,0,w,h),d=im.data;let a=w,b=0,t=h;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]){if(x<a)a=x;if(x>b)b=x;if(y<t)t=y}
 const T=Math.max(1,ay-t),L=Math.max(1,b-a);for(let y=t;y<h;y++)for(let x=a;x<=b;x++){const i=(y*w+x)*4;if(!d[i+3])continue;const u=(x-a)/L,v=(y-t)/T,e=ay-y;let k=1+Math.round((.34-u*.42-v*.3)*8)/8*.5;if(e<3&&e>=0)k*=[.72,.8,.9][e];const s=k<1;d[i]=Math.min(255,d[i]*(s?k:k*1.01));d[i+1]=Math.min(255,d[i+1]*k);d[i+2]=Math.min(255,d[i+2]*(s?k+(1-k)*.35:k*.97))}g.putImageData(im,0,0);return c}
// ชั้นแสงของอาคาร: เก็บเฉพาะหน้าต่างที่ติดไฟ เตา และแผงเรือง วาดทับตอนกลางคืน ยุคหินมีแค่ไฟ
const EMIT=[['gold',5],['gold',6],['gold',7],['lava',4],['lava',5],['lava',6],['lava',7],['teal',7]];
function lampsOf(c,fireOnly){const w=c.width,h=c.height,S=new Set((fireOnly?EMIT.slice(3,7):EMIT).map(([r,l])=>RAMP[r][l].join())),im=rd(c).getImageData(0,0,w,h),d=im.data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i+3]){if(S.has(d[i]+','+d[i+1]+','+d[i+2]))n++;else d[i+3]=0}if(n<2)return null;const o=mk(w,h);rd(o).putImageData(im,0,0);return o}
// เงาของภาพพิกเซล
const shade32=(c,ax,ay,k=.42,sq=.3,al=.42)=>{const w=c.width,h=c.height,W2=Math.ceil((w+h*k)/4)*4,H2=Math.ceil((h*sq+8)/4)*4,o=mk(W2,H2),g=rd(o),y0=Math.round(ay*sq+2);g.setTransform(1,0,-k,sq,k*ay,y0-ay*sq);g.imageSmoothingEnabled=false;g.drawImage(c,0,0);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#0c1420';g.fillRect(0,0,W2,H2);const q=mk(W2,H2),e=rd(q);e.globalAlpha=al;e.drawImage(o,0,0);o.width=0;return{c:q,ax,ay:y0}};
// เก็บภาพขนาดจริงเข้า atlas พร้อมเงา
const putS=(name,c,ax,ay,shadow=1)=>{const l=/^[HBC]\d/.test(name)&&lampsOf(c,name[0]!='B'&&name[1]=='0');if(/^[HBC]\d/.test(name))lit(c,ay);if(l)put32(name+'_l',l,ax,ay);if(shadow){const s=shade32(c,ax,ay);put32(name+'_s',s.c,s.ax,s.ay)}put32(name,c,ax,ay)};
