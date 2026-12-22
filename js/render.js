// ---------- กล้อง ----------
// cam.z เก็บเป็นหน่วยเดิมของเซฟ v:1 = พิกเซลจอต่อ 1/8 ช่อง ไม่เกี่ยวกับความละเอียดของภาพ
const ZU=8,cv=$('map'),cx=cv.getContext('2d',{alpha:false});
let cam={x:W/2,y:H/2,z:4},dpr=1,CW=1,CH=1,follow=null,sel=null,curs=null;
const tilePx=()=>cam.z*ZU;                       // พิกเซล CSS ต่อช่อง
const toW=(x,y)=>[(x-CW/2)/tilePx()+cam.x,(y-CH/2)/tilePx()+cam.y];
function clampCam(){const lo=Math.min(CW/W,CH/H)*.8,hi=Math.min(128,128/dpr*(dpr<1?dpr:1));
 cam.z=clamp(cam.z,lo/ZU,hi/ZU);cam.x=keepIn(cam.x,W,CW/2/tilePx());cam.y=keepIn(cam.y,H,CH/2/tilePx())}
// โลกเล็กกว่าจอให้อยู่กลาง ใหญ่กว่าจอให้เลื่อนเลยขอบได้บ้าง ขอบโลกจึงไม่ถูกแผงบัง (h = ครึ่งจอเป็นช่อง)
function keepIn(v,n,h){if(h*2>=n)return n/2;const m=Math.min(h*.7,n-h*2);return clamp(v,h-m,n-h+m)}

// ---------- ระดับคุณภาพ ----------
// ภาพละเอียดสุดคือ 32 พิกเซลต่อช่องทุกระดับ ต่างกันที่ความละเอียดจอและเอฟเฟกต์ li = ดัชนีใน LODS, chunkMB/unitMB = เพดานหน่วยความจำของแคชแต่ละชนิด
const LODS=[128,64,32,16,8],OVER=4;
const QUAL={eco:{n:'ประหยัด',dpr:1.25,li:2,chunkMB:16,unitMB:10,build:3,fx:.4},normal:{n:'ปกติ',dpr:2,li:2,chunkMB:32,unitMB:20,build:5,fx:1},high:{n:'สูง',dpr:3,li:2,chunkMB:40,unitMB:24,build:8,fx:1.5}};
let ql='normal',Q=QUAL.normal;
function size(){CW=innerWidth;CH=innerHeight;dpr=Math.min(Q.dpr,devicePixelRatio||1);const w=Math.round(CW*dpr),h=Math.round(CH*dpr);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}clampCam()}
function setQuality(k){ql=k;Q=QUAL[k];size();trimChunks(0)}

// ---------- chunk: โลกแบ่งเป็นผืนละ 8x8 ช่อง แคชแบบ LRU ----------
const CS=8,CX=W/CS,CY=H/CS,chunks=new Map;       // key -> {c,ctx,li,cx,cy,all,d:Set,f}
let chunkBytes=0,frameNo=0,over=null,overDirty=new Set,overAll=true;
const kingAt=new Uint32Array(N);                 // อาณาจักรที่ครองช่องนั้น ใช้หาเฉพาะช่องที่เปลี่ยน
const dirtyQ=new Map;                            // ช่องที่เปลี่ยน -> 1 ถ้าเป็นการเปลี่ยนพื้น
function mark(i,g=0){dirtyQ.set(i,Math.max(g,dirtyQ.get(i)||0))}
function worldChanged(){dirtyQ.clear();overDirty.clear();overAll=true;for(const c of chunks.values()){c.all=true;c.row=0;c.d.clear()}terrDirty=true;kingAt.fill(0);TC.fill(undefined);FX=[]}
function dropChunk(k,c){chunkBytes-=c.c.width*c.c.height*4;c.c.width=c.c.height=0;chunks.delete(k)}
function trimChunks(cap){for(const [k,c] of chunks){if(chunkBytes<=cap)break;if(c.f<frameNo-1)dropChunk(k,c)}}
function territory(){terrDirty=false;for(let i=0;i<N;i++){const v=own[i]?V.get(own[i]):0,k=v?v.k:0;if(kingAt[i]!=k){kingAt[i]=k;mark(i)}}}
// กระจายช่องที่เปลี่ยนไปยัง chunk ที่ได้รับผลกระทบ (ภาพสูงยื่นขึ้นบนและรอยต่อล้ำช่องข้าง ๆ)
function spread(){if(!dirtyQ.size)return;for(const i of dirtyQ.keys())tallDirty(i);
 if(dirtyQ.size>2500){for(const c of chunks.values()){c.all=true;c.row=0}overAll=true;dirtyQ.clear();return}
 for(const [i,g] of dirtyQ){const x=i%W,y=i/W|0,r=g?2:1,a=Math.max(0,x-r)/CS|0,b=Math.min(W-1,x+r)/CS|0,c=Math.max(0,y-3)/CS|0,d=Math.min(H-1,y+r)/CS|0;overDirty.add(i*2+g);
  for(let li=0;li<OVER;li++)for(let yy=c;yy<=d;yy++)for(let xx=a;xx<=b;xx++){const q=chunks.get((yy*CX+xx)*4+li);if(q&&(!q.all||q.row)){q.d.add(i*2+g);if(!q.all&&q.d.size>5){q.all=true;q.row=0}}}}
 dirtyQ.clear()}
function patch(ctx,p,li,ox,oy,w,h,set){for(const e of set){const i=e>>1,g=e&1,x=i%W,y=i/W|0,r=g?2:1,x0=Math.max(ox,x-r),x1=Math.min(ox+w,x+r+1),y0=Math.max(oy,y-3),y1=Math.min(oy+h,y+r+1);if(x0<x1&&y0<y1)Art.paint(ctx,p,li,ox,oy,x0,y0,x1,y1)}set.clear()}
// ผืนละเอียดสุดวาดครั้งละ 2 แถว จึงหยุดกลางคันได้เมื่อหมดงบเวลา ช่องที่เปลี่ยนระหว่างนั้นรอใน d แล้วซ่อมทีหลัง
function build(q){const p=LODS[q.li],ox=q.cx*CS,oy=q.cy*CS;if(q.all){if(!q.row)q.d.clear();const n=q.li?CS:2;Art.paint(q.ctx,p,q.li,ox,oy,ox,oy+q.row,ox+CS,oy+q.row+n);q.row+=n;if(q.row>=CS){q.row=0;q.all=false;q.ok=true}}else patch(q.ctx,p,q.li,ox,oy,CS,CS,q.d)}
function newChunk(k,li,x,y){const s=LODS[li]*CS;trimChunks(Q.chunkMB*1048576-s*s*4);const c=mk(s,s),q={c,ctx:c.getContext('2d',{alpha:false}),li,cx:x,cy:y,all:true,row:0,ok:false,d:new Set,f:frameNo};chunkBytes+=s*s*4;chunks.set(k,q);return q}

// ภาพรวมทั้งโลกผืนเดียวที่ 8 พิกเซลต่อช่อง (1536x1024) ใช้ตอนซูมไกลและรองพื้นระหว่างรอ chunk
let overRow=0;
function updateOver(t0){const p=LODS[OVER];if(!over){over=mk(W*p,H*p);over.x=over.getContext('2d',{alpha:false})}
 if(overAll){overAll=false;overRow=0;overDirty.clear();if(!over.done){over.x.fillStyle='#17476b';over.x.fillRect(0,0,W*p,H*p)}}
 if(overRow<CY){do{for(let x=0;x<W;x+=W/4)Art.paint(over.x,p,OVER,0,0,x,overRow*CS,x+W/4,overRow*CS+CS);overRow++}while(overRow<CY&&performance.now()-t0<Q.build);if(overRow==CY)over.done=true;return}
 if(overDirty.size>1200){overAll=true;return}
 let n=0;for(const e of overDirty){overDirty.delete(e);patch(over.x,p,OVER,0,0,W,H,new Set([e]));if(++n%8==0&&performance.now()-t0>1.5)break}}

let liNow=0,ppt=32;
function pickLod(x0,y0,x1,y1){let li=3;while(li>Q.li&&LODS[li]<ppt*.8)li--;
 // ถ้า chunk ที่มองเห็นรวมกันเกินเพดาน ให้ถอยไปใช้ภาพเล็กลงหนึ่งขั้น
 const n=((x1/CS|0)-(x0/CS|0)+1)*((y1/CS|0)-(y0/CS|0)+1);while(li<3&&n*(LODS[li]*CS)**2*4>Q.chunkMB*1048576)li++;return li}
function drawChunks(X0,Y0,x0,y0,x1,y1){const li=liNow=pickLod(x0,y0,x1,y1),need=[],t0=performance.now();
 const a=x0/CS|0,b=x1/CS|0,c=y0/CS|0,d=y1/CS|0,vis=[];
 for(let y=c;y<=d;y++)for(let x=a;x<=b;x++){const k=(y*CX+x)*4+li;let q=chunks.get(k);if(q){chunks.delete(k);chunks.set(k,q);q.f=frameNo}
  if(!q||q.all||q.d.size)need.push([Math.hypot((x+.5)*CS-cam.x,(y+.5)*CS-cam.y)+(q&&q.ok?1e3:0),k,x,y]);vis.push([k,x,y])}
 need.sort((p,q)=>p[0]-q[0]);let n=0;
 for(const [,k,x,y] of need){if(n&&performance.now()-t0>Q.build)break;const q=chunks.get(k)||newChunk(k,li,x,y);do build(q);while(q.all&&performance.now()-t0<Q.build);n++}
 const S=CS*ppt;cx.imageSmoothingEnabled=ppt<PS;    // ขยายแล้วให้เห็นเม็ดพิกเซลคม
 for(const [k,x,y] of vis){const X=Math.round(X0+x*S),Y=Math.round(Y0+y*S),w=Math.round(X0+(x+1)*S)-X,h=Math.round(Y0+(y+1)*S)-Y;let q=chunks.get(k);
  if(!q||!q.ok){q=null;for(const l of [li+1,li-1,li+2])if(l>=0&&l<OVER){const z=chunks.get((y*CX+x)*4+l);if(z&&z.ok){q=z;break}}}
  if(q)cx.drawImage(q.c,X,Y,w,h);else{const p=LODS[OVER]*CS;cx.drawImage(over,x*p,y*p,p,p,X,Y,w,h)}}}

function render(now){frameNo++;const t0=performance.now();tickFarms();if(terrDirty)territory();spread();updateOver(t0);
 if(follow){if(follow.hp>0){cam.x+=(follow.x-cam.x)*.1;cam.y+=(follow.y-cam.y)*.1}else follow=null}clampCam();
 ppt=tilePx()*dpr;const sx=(R()-.5)*shake*dpr,sy=(R()-.5)*shake*dpr;shake*=.9;
 const X0=Math.round(cv.width/2-cam.x*ppt+sx),Y0=Math.round(cv.height/2-cam.y*ppt+sy);
 cx.setTransform(1,0,0,1,0,0);const [a,b]=toW(0,0),[c,d]=toW(CW,CH),x0=clamp(a,0,W-1),y0=clamp(b,0,H-1),x1=clamp(c,0,W-1),y1=clamp(d,0,H-1);
 if(X0>0||Y0>0||X0+W*ppt<cv.width||Y0+H*ppt<cv.height)px(cx,'#0f3350',0,0,cv.width,cv.height);
 if(ppt<=LODS[OVER]*1.35){cx.imageSmoothingEnabled=true;cx.drawImage(over,X0,Y0,Math.round(W*ppt),Math.round(H*ppt));liNow=OVER}else drawChunks(X0,Y0,x0,y0,x1,y1);
 drawLive(now,X0,Y0,a,b,c,d)}
