// ---------- ชุดเครื่องมือวาดภาพด้วยโค้ด ----------
// พิกัดวาดของต้นฉบับคือ 128 หน่วยต่อช่อง แต่ภาพที่ใช้จริงคือ 32 พิกเซลต่อช่อง (ดู pixel.js) กรอบเมนูยังวาดละเอียดเต็ม
// กติกาแสงทั้งเกม: แสงมาจากซ้ายบน เงาตกขวาล่าง
const AS=128,BASE=2;                            // BASE = ดัชนี LOD ของขนาดจริง (LODS[2] = 32)

// ชุดสีกลางของเกม แต่ละแถบไล่จากมืดไปสว่าง 8 ขั้น ทุกภาพหยิบสีจากที่นี่
const RAMP={
 deep:'0b2740 103450 154263 1b5174 236286 317799 4f95b0 86bccb',
 water:'1a5479 216589 2a7899 368ba9 489db7 66b3c3 94cdd2 cdecea',
 sand:'7c5c37 9b7748 b89159 cfab6c dfc081 ead095 f3e0b0 fcf2d6',
 grass:'21401f 2c5524 3a6b2b 4b8232 5f993a 78b049 97c65e bfdd80',
 hill:'36321f 4c472b 645d3a 7c734a 948a5a ada26e c5ba89 ddd5ae',
 rock:'211e27 322f39 45414c 5a5661 726d78 8d8892 aca7af d0ccd2',
 cliff:'2a2019 3f3027 584536 725b47 8c7259 a68b6e c0a688 d9c4a7',
 snow:'5f7f9f 7b9ab6 98b4cb b4cbdc cddde8 e1ebf1 f1f6f9 ffffff',
 lava:'360c08 74190a b1310c e25318 fd7a20 ffa432 ffd156 fff2a6',
 ash:'14100f 211b19 302724 41362f 54473e 6a5b50 837366 a29284',
 wood:'26160f 3b2417 543421 6f472c 8b5c3a a6764d c0966a dcba90',
 leaf:'142a16 1d3d1c 295323 386b2b 4b8534 659f41 88ba55 b4d678',
 pine:'0f2624 163733 1f4a42 2a5f52 397664 508f79 74ab93 a5cbb6',
 gold:'4a2c0e 6e4413 966218 bd8320 dfa62e f3c54b fbdf7e fff4be',
 red:'3a0f12 5c1719 82221f a83328 c74a35 df6b4a f0946d fbc3a0',
 teal:'0d2f2f 144545 1c5e5a 277a71 3a9687 5bb09d 8bcab6 c0e4d5',
 cloth:'2d2622 453a34 5f5148 7b6b5e 988776 b4a490 d0c2ae ebe1d1',
 bone:'4d4336 6b5e4a 8c7d63 ab9b7d c7b898 ddd1b4 eee6d0 fbf7ea',
 iron:'1b2026 2b333c 3e4954 55626e 70808c 90a0aa b6c2c9 e0e8ec',
 skinA:'5a2f20 7f4830 a66546 c68560 dda27a eebb95 f8d3b3 ffe8d2',
 skinO:'22330f 324a17 456320 5b7d2c 74973c 90b052 b0c873 d2dfa0',
 skinE:'7a4a34 a06a4c c48d69 deac85 eec6a1 f8dabb fdead3 fff7ea',
 skinD:'5a2a18 80402a a55d3f c57c59 da9a75 eab492 f5cdb2 fde5d2',
 skinZ:'1f2f26 2e4437 415c4a 57755f 6f8f77 8ca890 adc1ad d2dcce',
 hide:'2c1b12 482e1d 68442b 88603f a57c55 c09a70 d8b890 ebd5b4',
 honey:'3f2a1a 5f4227 836039 a78150 c4a06a dabb87 ebd4a6 f8eac8',
 stone:'1c1916 2e2a26 45403a 5a544c 6b655c 857d72 a39a8c c4baa9',
 moss:'1f2a14 33451d 485f28 5f7d35 779547 8fae4a b0c870 d0e09a',
 dragon:'2b060c 4a0b13 6e121b 951d25 bb2f30 d84b41 ee7560 fbab90'};
for(const k in RAMP)RAMP[k]=RAMP[k].split(' ').map(h=>[0,2,4].map(i=>parseInt(h.substr(i,2),16)));
const RN=Object.keys(RAMP),RI=Object.fromEntries(RN.map((k,i)=>[k,i])),RT=new Uint8Array(RN.length*24);
RN.forEach((k,i)=>RAMP[k].forEach((c,j)=>RT.set(c,(i*8+j)*3)));
const css=(k,l,a=1)=>{const c=RAMP[k][clamp(Math.round(l),0,7)];return a==1?`rgb(${c})`:`rgba(${c},${a})`};
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16-.5);

const mul=s=>{let a=s*2654435761>>>0;const f=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};f();return f};
const sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
// noise แบบต่อขอบได้ คืนตาราง 128x128 ค่า 0..1
const NC=new Map;
function tnoise(seed,cells){const key=seed*1000+cells;if(NC.has(key))return NC.get(key);const r=mul(seed*31+cells),g=Float32Array.from({length:cells*cells},r),o=new Float32Array(AS*AS),k=cells/AS;
 for(let y=0;y<AS;y++){const v=y*k,b=v|0,fv=v-b,wv=fv*fv*(3-2*fv),b1=(b+1)%cells;for(let x=0;x<AS;x++){const u=x*k,a=u|0,fu=u-a,wu=fu*fu*(3-2*fu),a1=(a+1)%cells;
  o[y*AS+x]=(g[b*cells+a]*(1-wu)+g[b*cells+a1]*wu)*(1-wv)+(g[b1*cells+a]*(1-wu)+g[b1*cells+a1]*wu)*wv}}NC.set(key,o);return o}
// noise อิสระไม่จำกัดขนาด ใช้กับสไปรต์
function vn(seed){const h=(x,y)=>hash(x*7919+y*104729,seed);return(x,y)=>{const a=Math.floor(x),b=Math.floor(y);let u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);return(h(a,b)*(1-u)+h(a+1,b)*u)*(1-v)+(h(a,b+1)*(1-u)+h(a+1,b+1)*u)*v}}

// ---------- atlas: เก็บที่ 32 พิกเซลต่อช่อง หน้าละ 512x256 แล้วย่อเป็น 16 และ 8 ----------
// ฟิลด์ใน SP (x y w h ax ay) ยังเป็นหน่วย 128 ต่อช่อง ตำแหน่งบนหน้าจึงเป็นค่าหารด้วย 4
const PW=2048,PH=1024,SP={},pages=[];
const rd=c=>c.getContext('2d',{willReadFrequently:true}); // แคนวาสที่ต้องอ่านพิกเซลกลับ ให้อยู่ฝั่ง CPU ตั้งแต่แรก
// ตัดขอบโปร่งใสทิ้งก่อนเก็บ
function crop(c){const w=c.width,h=c.height,d=new Uint32Array(rd(c).getImageData(0,0,w,h).data.buffer);let x0=w,x1=0,y0=h,y1=0;for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++)if(d[i]>>>24){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}if(x1<x0)return[c,0,0];const o=mk(Math.ceil((x1+1-x0)/4)*4,Math.ceil((y1+1-y0)/4)*4);rd(o).drawImage(c,-x0,-y0);c.width=0;return[o,x0,y0]}
// รับภาพต้นฉบับ 128 ต่อช่อง
function put(name,c,ax=0,ay=0){const o=reduce(c);c.width=c.height=0;return put32(name,o,ax/PK,ay/PK)}
// รับภาพขนาดจริง 32 ต่อช่อง จุดยึดเป็นพิกเซลจริง
function put32(name,c,ax=0,ay=0){let ox=0,oy=0;if(ax){[c,ox,oy]=crop(c);ax-=ox;ay-=oy}const w=Math.ceil(c.width/4)*4,h=Math.ceil(c.height/4)*4,pw=PW/PK,ph=PH/PK,n=w>>2;let P=-1,X=0,Y=1e9;
 // วางแบบ skyline: หาจุดที่ต่ำสุดที่ใส่ได้ในแต่ละหน้า
 for(let p=0;p<pages.length&&P<0;p++){const k=pages[p].sky;for(let x=0;x+n<=128;x++){let y=0;for(let q=0;q<n;q++)if(k[x+q]>y)y=k[x+q];if(y+h<=ph&&y<Y){P=p;X=x;Y=y}}}
 if(P<0){const q=[];q[BASE]=mk(pw,ph);q.g=q[BASE].getContext('2d');q.sky=new Int16Array(128);P=pages.push(q)-1;X=Y=0}
 pages[P].sky.fill(Y+h,X,X+n);pages[P].g.drawImage(c,X<<2,Y);const s=SP[name]={p:P,x:X*16,y:Y*PK,w:w*PK,h:h*PK,ax:ax*PK,ay:ay*PK,ox:ox*PK,oy:oy*PK};c.width=c.height=0;return s}
function halve(c){const w=c.width>>1,h=c.height>>1,o=mk(w,h),g=o.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='low';g.drawImage(c,0,0,w,h);return o}
// วาดภาพจาก atlas ที่ขนาด li ลงตำแหน่งพิกเซล X,Y (จำนวนเต็ม ไม่ย่อขยาย)
function spr(c,s,li,X,Y){const k=1<<li;c.drawImage(pages[s.p][li],s.x/k,s.y/k,s.w/k,s.h/k,Math.round(X-s.ax/k),Math.round(Y-s.ay/k),s.w/k,s.h/k)}
// วาดแบบย่อขยายได้ ใช้กับของที่ขยับสด: s คือพิกเซลจอต่อช่อง
function sprS(c,s,li,X,Y,z){const k=1<<li,f=z/AS;c.drawImage(pages[s.p][li],s.x/k,s.y/k,s.w/k,s.h/k,X-s.ax*f,Y-s.ay*f,s.w*f,s.h*f)}

// ---------- วาดเป็นพิกเซลโดยตรง ----------
class Pix{constructor(w,h){this.w=w;this.h=h;this.d=new ImageData(w,h);this.a=this.d.data}
 set(x,y,ramp,v,al=255){x|=0;y|=0;if(x<0||y<0||x>=this.w||y>=this.h)return;const l=clamp(Math.floor(v*8+BAYER[(y&3)*4+(x&3)]*.7),0,7),q=(RI[ramp]*8+l)*3,i=(y*this.w+x)*4,a=this.a;a[i]=RT[q];a[i+1]=RT[q+1];a[i+2]=RT[q+2];a[i+3]=al}
 // ไล่สีต่อเนื่องไม่มีลายจุด ใช้กับภาพที่จะถูกยืดหรือย่อไม่เท่ากันสองแกน
 smooth(x,y,ramp,v){const f=clamp(v*8-.15,0,7),l=Math.min(6,f|0),t=f-l,q=(RI[ramp]*8+l)*3,i=(y*this.w+x)*4,a=this.a;for(let k=0;k<3;k++)a[i+k]=RT[q+k]*(1-t)+RT[q+3+k]*t;a[i+3]=255}
 canvas(){const c=mk(this.w,this.h);rd(c).putImageData(this.d,0,0);return c}}

// ปรับสไปรต์ที่วาดด้วย path ให้เป็นพิกเซลอาร์ต: ขอบคม สีเข้าชุดกลาง เส้นขอบเข้มฝั่งเงา
let LUT=null;
function buildLUT(){LUT=new Uint8Array(32768);const n=RT.length/3;for(let i=0;i<32768;i++){const r=(i>>10)*8+4,g=(i>>5&31)*8+4,b=(i&31)*8+4;let m=1e9,k=0;for(let j=0;j<n;j++){const dr=RT[j*3]-r,dg=RT[j*3+1]-g,db=RT[j*3+2]-b,rm=(RT[j*3]+r)/2,q=(2+rm/256)*dr*dr+4*dg*dg+(2+(255-rm)/256)*db*db;if(q<m){m=q;k=j}}LUT[i]=k}}
function finish(c,{line=.42,grain=7,keep=null,snap=true}={}){const w=c.width,h=c.height,g=c.getContext('2d',{willReadFrequently:true}),im=g.getImageData(0,0,w,h),d=im.data,al=new Uint8Array(w*h);if(!LUT)buildLUT();
 for(let i=0,p=0;i<w*h;i++,p+=4)al[i]=d[p+3]>118?1:0;
 for(let y=0,i=0,p=0;y<h;y++)for(let x=0;x<w;x++,i++,p+=4){if(!al[i]){d[p+3]=0;continue}d[p+3]=255;
  const n=(BAYER[(y&3)*4+(x&3)]+(hash(i,3)-.5)*.6)*grain;let r=d[p]+n,G=d[p+1]+n,b=d[p+2]+n;
  // เส้นขอบ: ขอบขวาล่างเข้มกว่าซ้ายบน ให้อ่านรูปทรงออกบนพื้นทุกสี
  const R1=x+1>=w||!al[i+1],B1=y+1>=h||!al[i+w],L1=x<1||!al[i-1],T1=y<1||!al[i-w];
  if(line&&(R1||B1||L1||T1)){const f=1-line*(R1||B1?1:.62);r*=f;G*=f;b*=f}
  if(keep){let m=1e9,q=null;for(const k of keep){const e=(k[0]-r)**2+(k[1]-G)**2+(k[2]-b)**2;if(e<m){m=e;q=k}}
   const j=LUT[(clamp(r,0,255)>>3)<<10|(clamp(G,0,255)>>3)<<5|clamp(b,0,255)>>3]*3,e=(RT[j]-r)**2+(RT[j+1]-G)**2+(RT[j+2]-b)**2;if(e<m){d[p]=RT[j];d[p+1]=RT[j+1];d[p+2]=RT[j+2]}else{d[p]=q[0];d[p+1]=q[1];d[p+2]=q[2]}}
  else if(snap){const j=LUT[(clamp(r,0,255)>>3)<<10|(clamp(G,0,255)>>3)<<5|clamp(b,0,255)>>3]*3;d[p]=RT[j];d[p+1]=RT[j+1];d[p+2]=RT[j+2]}
  else{d[p]=r;d[p+1]=G;d[p+2]=b}}
 g.putImageData(im,0,0);return c}

// ---------- รูปทรงมีแสงเงา ใช้กับ canvas path ----------
// LX = ทิศแสงแนวนอนในพิกัดท้องถิ่น (-1 = ซ้าย) สลับเมื่อวาดตัวละครหันอีกด้านเพื่อให้แสงบนจอยังมาจากซ้าย
let LX=-1;
const col=(ramp,l)=>{const r=Array.isArray(ramp)?ramp:RAMP[ramp];l=clamp(l,0,7);const a=l|0,f=l-a,p=r[a],q=r[Math.min(7,a+1)];return`rgb(${p[0]+(q[0]-p[0])*f|0},${p[1]+(q[1]-p[1])*f|0},${p[2]+(q[2]-p[2])*f|0})`};
function ball(g,x,y,rx,ry,ramp,l=4,c=2.2){const m=Math.max(rx,ry),q=g.createRadialGradient(x+LX*rx*.4,y-ry*.45,m*.08,x+LX*rx*.05,y-ry*.05,m*1.12);q.addColorStop(0,col(ramp,l+c*.8));q.addColorStop(.42,col(ramp,l+c*.12));q.addColorStop(.75,col(ramp,l-c*.5));q.addColorStop(1,col(ramp,l-c*1.1));g.fillStyle=q;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()}
function shape(g,pts,ramp,l=4,c=1.4,close=true){let a=1e9,b=1e9,e=-1e9,f=-1e9;for(const p of pts){a=Math.min(a,p[0]);e=Math.max(e,p[0]);b=Math.min(b,p[1]);f=Math.max(f,p[1])}
 const q=LX<0?g.createLinearGradient(a,b,e,f):g.createLinearGradient(e,b,a,f);q.addColorStop(0,col(ramp,l+c));q.addColorStop(.5,col(ramp,l));q.addColorStop(1,col(ramp,l-c));g.fillStyle=q;path(g,pts,close);g.fill()}
// จุดที่มี 6 ค่า = เส้นโค้ง bezier, 4 ค่า = quadratic
function path(g,pts,close=true){g.beginPath();pts.forEach((p,i)=>{if(!i)g.moveTo(p[0],p[1]);else if(p.length==4)g.quadraticCurveTo(p[2],p[3],p[0],p[1]);else if(p.length==6)g.bezierCurveTo(p[2],p[3],p[4],p[5],p[0],p[1]);else g.lineTo(p[0],p[1])});close&&g.closePath()}
function limb(g,x1,y1,x2,y2,w1,w2,ramp,l=4,c=1.5){const a=Math.atan2(y2-y1,x2-x1),s=Math.sin(a),k=Math.cos(a),r1=w1/2,r2=w2/2;
 const f=(o,m,h)=>{g.fillStyle=col(ramp,h);g.beginPath();g.arc(x1+o*r1,y1-Math.abs(o)*r1*.5,r1*m,a+Math.PI/2,a-Math.PI/2);g.arc(x2+o*r2,y2-Math.abs(o)*r2*.5,r2*m,a-Math.PI/2,a+Math.PI/2);g.closePath();g.fill()};
 f(0,1,l-c);f(LX*.16,.8,l);f(LX*.34,.42,l+c)}
function line(g,pts,w,color){g.strokeStyle=color;g.lineWidth=w;g.lineCap=g.lineJoin='round';path(g,pts,false);g.stroke()}
const clipTo=(g,pts,fn)=>{g.save();path(g,pts);g.clip();fn(g);g.restore()};

// เงาตกพื้น: เอาซิลลูเอตของภาพมาเอียงไปขวาล่างแล้วแผ่ราบ
function shadowOf(c,ax,ay,k=.42,sq=.3,al=.34){const w=c.width,h=c.height,W2=Math.ceil((w+h*k)/16)*16,H2=Math.ceil((h*sq+28)/16)*16,o=mk(W2,H2),g=rd(o),y0=Math.round(ay*sq+8);
 g.setTransform(1,0,-k,sq,k*ay,y0-ay*sq);g.drawImage(c,0,0);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#0c1420';g.fillRect(0,0,W2,H2);
 const q=mk(W2,H2),e=rd(q);e.globalAlpha=al;e.drawImage(o,0,0);o.width=0;return{c:q,ax:ax,ay:y0}}
