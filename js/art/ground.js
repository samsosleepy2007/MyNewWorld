// ---------- ภาพพื้น ----------
// รอยต่อใช้วิธี dual grid: แต่ละ "เซลล์" วางคร่อมมุมของช่อง 4 ช่อง จึงเห็นเพื่อนบ้านครบ 8 ทิศ
// เส้นแบ่งพื้นวิ่งเป็นโค้งผ่านกลางเซลล์ ไม่มีวันเห็นขอบสี่เหลี่ยมของช่อง
const LEVEL=[0,1,3,5,6,7,8,2,4];                 // ลำดับซ้อนทับของพื้นแต่ละชนิด (ดัชนี = ชนิดพื้น)
const BYLV=[];LEVEL.forEach((l,t)=>BYLV[l]=t);
const NVAR=[4,4,4,6,4,4,4,4,4];                  // จำนวนลายเต็มช่องต่อชนิด
const TEX={};                                    // ค่าความสว่าง+แถบสีของลาย ใช้ชั่วคราวตอนสร้างรอยต่อ

// โปรยลวดลายบนตาราง: ชิ้นที่แตะขอบใช้ seed ร่วม ทุกลายจึงต่อกันสนิท ชิ้นด้านในต่างกันตามลาย
function scatter(seed,va,n,margin,fn){const s=AS/n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){const e=i*s<margin||j*s<margin||(i+1)*s>AS-margin||(j+1)*s>AS-margin,r=mul(seed*977+j*131+i*17+(e?0:va+1)*7001);fn(r,(i+r())*s,(j+r())*s,e)}}
function voro(seed,va,n,margin){const s=AS/n,P=[];scatter(seed,va,n,margin,(r,x,y)=>P.push([x,y,r()]));const f1=new Float32Array(AS*AS),f2=new Float32Array(AS*AS),id=new Float32Array(AS*AS),ex=new Float32Array(AS*AS);
 for(let y=0;y<AS;y++)for(let x=0;x<AS;x++){let a=1e9,b=1e9,q=0,dx=0;const ci=x/s|0,cj=y/s|0;for(let j=cj-2;j<=cj+2;j++)for(let i=ci-2;i<=ci+2;i++){const p=P[((j+n)%n)*n+(i+n)%n],X=p[0]+Math.floor(i/n)*AS-x,Y=p[1]+Math.floor(j/n)*AS-y,d=X*X+Y*Y;if(d<a){b=a;a=d;q=p[2];dx=X+Y}else if(d<b)b=d}
  const k=y*AS+x;f1[k]=Math.sqrt(a);f2[k]=Math.sqrt(b);id[k]=q;ex[k]=dx}return{f1,f2,id,ex}}
function win(x,y){return Math.sin(Math.PI*x/AS)*Math.sin(Math.PI*y/AS)}

function makeTex(t,va){const v=new Float32Array(AS*AS),r=new Uint8Array(AS*AS),s=100+t*10,W8=(x,y)=>((y+AS)&127)*AS+((x+AS)&127);
 const n4=tnoise(s,4),n8=tnoise(s+1,8),n16=tnoise(s+2,16),n32=tnoise(s+3,32),q4=tnoise(s+20+va,5),q8=tnoise(s+40+va,9);
 const base=(ramp,b,a4,a16,a32=0)=>{r.fill(RI[ramp]);for(let y=0,i=0;y<AS;y++)for(let x=0;x<AS;x++,i++){const w=win(x,y);v[i]=b+((n4[i]-.5)*(1-w)+(q4[i]-.5)*w)*a4+((n16[i]-.5)*.5+((n8[i]-.5)*(1-w)+(q8[i]-.5)*w)*.7)*a16+(n32[i]-.5)*a32}};
 const dot=(x,y,val,ramp)=>{const i=W8(Math.round(x),Math.round(y));v[i]=val;if(ramp)r[i]=RI[ramp]};
 const blade=(x,y,len,lean,a,b,ramp)=>{for(let q=0;q<len;q++){const f=q/len,X=x+lean*f*f,val=a+(b-a)*f;dot(X,y-q,val,ramp);if(f<.55)dot(X+1,y-q,val-.1,ramp)}};
 // ก้อนหินเล็กฝังดิน
 const stone=(R,x,y,rx,ry,ramp)=>{for(let b=-ry-1;b<=ry+2;b++)for(let a=-rx-1;a<=rx+2;a++){const e=(a/rx)**2+(b/ry)**2;if(e<=1)dot(x+a,y+b,clamp(.52-(a/rx+b/ry*1.3)*.2+(hash((a+40)*90+b,7)-.5)*.1,.1,.95),ramp);else if(((a-2)/rx)**2+((b-2)/ry)**2<=1){const i=W8(Math.round(x+a),Math.round(y+b));v[i]*=.62}}};
 // เส้นคลื่น: ยอดสว่าง ท้องมืด
 const wave=(R,x,y,w,hi,lo)=>{const h=2+R()*3;for(let a=-w;a<=w;a++){const f=a/w,Y=y+f*f*h+Math.sin(a*.35)*.8,k=1-f*f;if(k<.12)continue;dot(x+a,Y,hi*(.65+.35*k));if(k>.4)dot(x+a,Y+1,hi*.82);if(k>.25){dot(x+a,Y+2+k,lo);dot(x+a,Y+3+k,lo+.04)}}};
 if(t==DEEP){base('deep',.4,.16,.1,.03);scatter(s,va,5,26,(R,x,y,e)=>{if(!e&&R()<.8)wave(R,x,y,8+R()*13,.66,.24)});scatter(s+5,va,8,14,(R,x,y,e)=>{if(!e&&R()<.35)wave(R,x,y,4+R()*4,.55,.3)})}
 if(t==WATER){base('water',.46,.12,.07,.03);const c=voro(s,va,5,30);for(let i=0;i<AS*AS;i++){const e=c.f2[i]-c.f1[i]+(n16[i]-.5)*5;v[i]+=Math.exp(-Math.abs(e)/2.6)*.09}scatter(s+3,va,5,26,(R,x,y,e)=>{if(!e&&R()<.6)wave(R,x,y,6+R()*10,.8,.36)})}
 if(t==SAND){base('sand',.6,.14,.09,.05);for(let y=0,i=0;y<AS;y++)for(let x=0;x<AS;x++,i++){const p=Math.sin(6.2832*(7*y/AS+x/AS+(n4[i]-.5)*1.7+(q4[i]-.5)*win(x,y)*.9)),k=sm(.35,.75,n8[i]*.6+q8[i]*.4);v[i]+=(p>0?p*.07:p*.055)*k+(hash(i,va*3+5)-.5)*.045}
  scatter(s,va,9,14,(R,x,y,e)=>{const k=R();if(e)return;if(k<.2){dot(x,y,.92);dot(x+1,y+1,.3)}else if(k<.32)stone(R,x,y,2+R()*1.5,1.6,'cliff')})}
 if(t==GRASS){base('grass',.44,.2,.16,.06);
  scatter(s,va,17,16,(R,x,y)=>{const b=.3+R()*.12,l=7+R()*8;blade(x,y+l*.4,l,(R()-.5)*8,b,b+.32+R()*.12)});
  scatter(s+1,va,7,18,(R,x,y,e)=>{if(!e&&R()<.55)for(let q=0;q<6;q++)blade(x+(q-2.5)*2.4+R(),y+5+R()*2,9+R()*8-Math.abs(q-2.5)*1.6,(q-2.5)*2.6,.26,.7+R()*.14)});
  scatter(s+2,va,8,8,(R,x,y)=>{if(R()<.16){dot(x,y,.35,'cliff');dot(x+1,y,.5,'cliff');dot(x,y+1,.2,'cliff')}})}
 if(t==HILL){base('hill',.5,.22,.16,.06);for(let y=0,i=0;y<AS;y++)for(let x=0;x<AS;x++,i++){const w=win(x,y),h=(n4[i]*(1-w)+q4[i]*w)*5.5+n16[i]*.35,f=h-Math.floor(h);if(f<.1)v[i]-=.17;else if(f<.2)v[i]+=.1}
  scatter(s,va,7,16,(R,x,y,e)=>{if(!e&&R()<.3)stone(R,x,y,4+R()*6,3+R()*3.5,R()<.6?'cliff':'rock')});
  scatter(s+1,va,11,14,(R,x,y)=>{if(R()<.55){const b=.34+R()*.1;for(let q=0;q<4;q++)blade(x+q*2,y+4,6+R()*7,(q-1.5)*3,b,b+.36,R()<.35?'grass':0)}})}
 if(t==MOUNT){base('rock',.42,.1,.1,.06);const c=voro(s,va,5,30);for(let i=0;i<AS*AS;i++){const e=c.f2[i]-c.f1[i];v[i]+=(c.id[i]-.5)*.2+clamp(c.ex[i]/60,-.16,.16);if(e<2.2+n16[i]*1.6)v[i]=.12+e*.03;else if(e<5&&c.ex[i]>0)v[i]+=.13}
  scatter(s+1,va,9,14,(R,x,y,e)=>{if(!e&&R()<.35)stone(R,x,y,2+R()*3,2+R()*2,'rock')})}
 if(t==SNOW){base('snow',.76,.3,.14,.02);for(let y=0,i=0;y<AS;y++)for(let x=0;x<AS;x++,i++){const p=Math.sin(6.2832*(3*y/AS-2*x/AS+(n4[i]-.5)*2.2+(q4[i]-.5)*win(x,y)*1.4));v[i]+=p>.55?.1*(p-.55)/.45:p<-.5?-.13*(-.5-p)*2:0;if(hash(i,va+40)<.004)v[i]=1}}
 if(t==LAVA){base('ash',.2,.12,.14,.08);const c=voro(s,va,4,40);for(let i=0;i<AS*AS;i++){const e=c.f2[i]-c.f1[i]+(n16[i]-.5)*7+(n8[i]-.5)*12,w=6;v[i]+=(c.id[i]-.5)*.14+clamp(c.ex[i]/90,-.1,.1);if(e<w){r[i]=RI.lava;v[i]=clamp(.9-Math.max(0,e)/w*.62,.2,.92)}else if(e<w+4){r[i]=RI.lava;v[i]=.2-(e-w)*.03}}}
 if(t==BURNT){base('ash',.36,.26,.2,.1);const c=voro(s,va,6,26);for(let i=0;i<AS*AS;i++){const e=c.f2[i]-c.f1[i];if(e<1.6)v[i]-=.15}
  scatter(s+1,va,9,12,(R,x,y,e)=>{const k=R();if(e)return;if(k<.2){for(let q=0;q<7;q++)dot(x+(R()-.5)*7,y+(R()-.5)*5,.4+R()*.45,'lava')}else if(k<.42)for(let q=0;q<10;q++)dot(x+(R()-.5)*12,y+(R()-.5)*6,.7+R()*.2);else if(k<.55)for(let q=0;q<9+R()*8;q++){dot(x+q,y+q*.4*(k<.48?1:-1),.08);dot(x+q,y-1+q*.4*(k<.48?1:-1),.5)}})}
 return{v,r}}
function texCanvas(T){const p=new Pix(AS,AS);for(let y=0,i=0;y<AS;y++)for(let x=0;x<AS;x++,i++)p.set(x,y,RN[T.r[i]],T.v[i]);return p.canvas()}

// ระยะจากเส้นแบ่ง หน่วยเป็นพิกเซล (บวก = ด้านใน) มุม: 1=ซ้ายบน 2=ขวาบน 4=ซ้ายล่าง 8=ขวาล่าง
const DX=16,DY=64,DW=AS+DX*2,DH=AS+DY+8;
function fieldOf(m,va,amp=1){const o=new Float32Array(DW*DH),a4=tnoise(900,4),a8=tnoise(901,9),a20=tnoise(902,20),b4=tnoise(910+va,5),b8=tnoise(920+va,11),H=Math.hypot;
 const c=[m&1,m&2,m&4,m&8].map(Boolean),n=c.filter(Boolean).length,P=[[0,0],[1,0],[0,1],[1,1]];
 for(let y=0;y<DH;y++)for(let x=0;x<DW;x++){const xx=x-DX,yy=y-DY,u=clamp(xx/AS,0,1),v=clamp(yy/AS,0,1);let f;
  if(n==4)f=1;else if(!n)f=-1;else if(n==1){const p=P[c.indexOf(true)];f=.5-H(u-p[0],v-p[1])}else if(n==3){const p=P[c.indexOf(false)];f=H(u-p[0],v-p[1])-.5}
  else if(c[0]&&c[1])f=.5-v;else if(c[2]&&c[3])f=v-.5;else if(c[0]&&c[2])f=.5-u;else if(c[1]&&c[3])f=u-.5;else if(c[0])f=Math.max(.5-H(u,v),.5-H(u-1,v-1));else f=Math.max(.5-H(u-1,v),.5-H(u,v-1));
  const i=((yy+256)&127)*AS+((xx+128)&127),w=win(u*AS,v*AS);
  o[y*DW+x]=(f+((a4[i]-.5)*.2+(a8[i]-.5)*.1+(a20[i]-.5)*.035+w*((b4[i]-.5)*.22+(b8[i]-.5)*.1))*amp)*AS}return o}

const CLIFFH={[HILL]:24,[MOUNT]:38,[SNOW]:9};
function overlay(t,m,F,T){const p=new Pix(AS,AS),hf=tnoise(930,42),n8=tnoise(931,8),n16=tnoise(932,18),nv=tnoise(933,26),D=(x,y)=>F[(y+DY)*DW+x+DX],Hc=CLIFFH[t]||0;
 const shade=(x,y,a)=>{const i=(y*AS+x)*4;p.a[i]=12;p.a[i+1]=18;p.a[i+2]=30;p.a[i+3]=a*255};
 for(let y=0,i=0;y<AS;y++)for(let x=0;x<AS;x++,i++){let d=D(x,y);const h=hf[i]-.5,v=T.v[i],ra=RN[T.r[i]],b=BAYER[(y&3)*4+(x&3)];
  if(t==WATER){const a=sm(-34,28,d+(n8[i]-.5)*16),q=Math.round(a*7+b*.9)/7;if(q>0)p.set(x,y,ra,v,q*255);continue}
  if(t==LAVA){if(d>0)p.set(x,y,d<8?'lava':ra,d<8?.62+(1-d/8)*.36:v);else if(d>-10+h*6)p.set(x,y,d>-3?'lava':'ash',d>-3?.3:.1+(d+10)*.012+n16[i]*.1);continue}
  const L=clamp((D(x+3,y+3)-D(x-3,y-3))/7,-1,1);     // >0 = ขอบหันหาแสง
  if(t==SAND){if(d>0)p.set(x,y,ra,v+(d<7?(1-d/7)*(.05+L*.08):0));else if(d>-18){const a=(1+d/18);p.set(x,y,'sand',.2+a*.16+n16[i]*.06,Math.round(a*4+b*.8)/4*175)}continue}
  if(t==BURNT){const e=d+h*20+(n16[i]-.5)*10;if(e>0)p.set(x,y,ra,v-(e<4?.1:0));else if(e>-9&&n16[i]+b*.5>.52)p.set(x,y,'ash',.3,150);continue}
  if(t==GRASS){const e=d+h*13;if(e>0){p.set(x,y,'grass'==ra?ra:'grass',v+(e<9?(1-e/9)*(L>0?.2*L:.14*L):0));continue}
   const u=D(x,y-6)+h*8;if(u>0){p.set(x,y,'cliff',.34+(n16[i]-.5)*.2-(D(x,y-3)>0?.12:0));continue}
   if(D(x-4,y-11)>0||D(x-7,y-6)>0)shade(x,y,.26);continue}
  // เนินเขา ภูเขา หิมะ: มีความสูง ด้านใต้เห็นหน้าผา
  if(d>0){let q=v;if(d<6)q+=(1-d/6)*(L>0?.26*L:.1*L);if(t==SNOW&&d<16)q=Math.max(q,.78)-(L<0?(1-d/16)*-L*.16:0);p.set(x,y,ra,q);continue}
  let k=0;for(let q=2;q<=Hc;q+=2)if(D(x,y-q)>0){k=q;break}
  if(k){const f=k/Hc,ns=(n16[i]-.5);if(t==SNOW)p.set(x,y,'snow',.42-f*.22+ns*.08);
   else{const st=((k*.16+n8[i]*3.2)%1+1)%1,cr=nv[((y>>2)&127)*AS+x],sx=clamp((D(x+4,y)-D(x-4,y))/8,-1,1);let q=(t==MOUNT?.46:.5)-f*.2+(st<.22?-.14:st<.42?.09:0)+ns*.14+sx*.16;if(cr<.16)q-=.17;else if(cr>.86)q+=.08;if(k<=2)q=.16;p.set(x,y,t==MOUNT?'rock':'cliff',clamp(q,.04,.9))}continue}
  const Z=Hc+2;let s=0;for(const [a,c] of [[4,Z>>1],[7,Z],[10,Z+5],[13,Z+9]])if(D(x-a,y-c)>0){s=1;break}if(s)shade(x,y,t==SNOW?.2:.32)}
 return p.canvas()}
// ฟองคลื่นริมฝั่ง m = มุมที่เป็นแผ่นดิน, fr = 0..3 จังหวะคลื่น, -1 = เส้นนิ่งติดฝั่ง
function foam(m,F,fr){const p=new Pix(AS,AS),n8=tnoise(940,7),n20=tnoise(941,22);for(let y=0,i=0;y<AS;y++)for(let x=0;x<AS;x++,i++){const d=F[(y+DY)*DW+x+DX],a=n8[i],b=n20[i];
  if(fr<0){if(d<2&&d>-7-a*5&&b>.3)p.set(x,y,'water',.84+b*.15,235);continue}
  const c=-(13+[0,4,8,5][fr])-(a-.5)*13,e=Math.abs(d-c),w=1.6+b*2.4-[0,.4,1,.8][fr];if(d<-4&&e<w&&b+a>.62)p.set(x,y,'water',.94,[215,195,150,175][fr]);
  else if(d<-4&&d>c&&b>.74&&a>.4)p.set(x,y,'water',.8,120)}return p.canvas()}
// ประกายคลื่นขยับกลางน้ำ และแสงลาวาไหล
function waterAnim(fr,va){const c=mk(AS,AS),g=c.getContext('2d'),R=mul(700+va);for(let q=0;q<4;q++){const x=18+R()*92,y=14+q*29+R()*10,w=(9+R()*12)*[.5,1,.8,.3][fr],o=[-4,0,4,8][fr],a=[.35,.75,.5,.2][fr];g.strokeStyle=`rgba(205,236,234,${a})`;g.lineWidth=2;g.beginPath();g.moveTo(x-w+o,y+3);g.quadraticCurveTo(x+o,y-3,x+w+o,y+3);g.stroke()}
 if(va==1){const x=64,y=50,s=[2,7,11,5][fr];g.fillStyle=`rgba(255,250,224,${[.5,1,.9,.5][fr]})`;g.fillRect(x-1,y-s,2,s*2);g.fillRect(x-s,y-1,s*2,2);g.fillRect(x-2,y-2,4,4)}return c}
function lavaAnim(fr,T){const p=new Pix(AS,AS),n=tnoise(950,6);for(let y=0,i=0;y<AS;y++)for(let x=0;x<AS;x++,i++)if(T.r[i]==RI.lava&&T.v[i]>.3){const f=((n[i]*2+fr/4)%1),k=Math.sin(f*6.2832);if(k>0)p.set(x,y,'lava',clamp(T.v[i]+k*.18,0,1),k*230)}return p.canvas()}

function*groundTasks(){
 for(let t=0;t<9;t++){TEX[t]=[];for(let v=0;v<NVAR[t];v++){const T=makeTex(t,v);if(v<2)TEX[t].push(T);put('g'+t+'_'+v,texCanvas(T));yield}}
 for(let f=0;f<4;f++){put('la'+f,lavaAnim(f,TEX[LAVA][0]));for(let v=0;v<2;v++)put(`wa${v}_${f}`,waterAnim(f,v));yield}
 for(let m=1;m<15;m++)for(let v=0;v<2;v++){const F=fieldOf(m,v);yield;for(let t=1;t<9;t++){put(`o${t}_${m}_${v}`,overlay(t,m,F,TEX[t][v]));if(t%3==0)yield}
  if(!v)for(let f=-1;f<4;f++)put(`f${m}_${f}`,foam(m,F,f));else bordTile(m,fieldOf(m,1,.3));yield}
 for(const k in TEX)delete TEX[k]}

// ---------- เส้นอาณาเขต: หน้ากากสีขาว ย้อมเป็นสีอาณาจักรเมื่อต้องใช้ ----------
const BORD={},TINT=new Map;
function bordTile(m,F){const p=new ImageData(AS,AS);for(let y=0,i=0;y<AS;y++)for(let x=0;x<AS;x++,i++){const d=F[(y+DY)*DW+x+DX];if(d<=1)continue;const a=d<7?.92:d<9?.55:d<34?.3-(d-9)/25*.17:.13,j=i*4;p.data[j]=p.data[j+1]=p.data[j+2]=d<3?200:255;p.data[j+3]=a*255}const c=mk(AS,AS);c.getContext('2d').putImageData(p,0,0);put('b'+m,c)}
function tintSheet(color,li){const k=color+li;let s=TINT.get(k);if(s){TINT.delete(k);TINT.set(k,s);return s}const z=AS>>li;s=mk(z*4,z*4);const g=s.getContext('2d');for(let m=1;m<15;m++){const b=SP['b'+m],q=1<<li;g.drawImage(pages[b.p][li],b.x/q,b.y/q,z,z,(m&3)*z,(m>>2)*z,z,z)}if(li>2)for(let q=0;q<(li>3?3:1);q++)g.drawImage(s,0,0);g.globalAlpha=[.13,.13,.13,.2,.38][li];g.fillStyle='#fff';g.fillRect(3*z,3*z,z,z);g.globalAlpha=1;g.globalCompositeOperation='source-atop';g.globalAlpha=.9;g.fillStyle=color;g.fillRect(0,0,z*4,z*4);TINT.set(k,s);
 let sum=0;for(const q of TINT.values())sum+=q.width*q.height*4;for(const [kk,q] of TINT){if(sum<=6e6||kk==k)break;sum-=q.width*q.height*4;q.width=q.height=0;TINT.delete(kk)}return s}
const tintBytes=()=>{let s=0;for(const q of TINT.values())s+=q.width*q.height*4;return s};

// โทนสีกว้าง ๆ คร่อมหลายช่อง กันไม่ให้ตาจับลายซ้ำได้ (ผืนละ 32x32 ช่อง ต่อขอบได้)
let TONE=null;
function makeTone(){const p=new ImageData(AS,AS),a=tnoise(960,5),b=tnoise(961,11),c=tnoise(962,24);for(let i=0;i<AS*AS;i++){const v=(a[i]-.5)*.9+(b[i]-.5)*.6+(c[i]-.5)*.3;const k=v>0?[255,248,220]:[10,16,40];p.data.set([...k,Math.min(150,Math.abs(v)*(v>0?190:300))],i*4)}TONE=mk(AS+2,AS+2);const g=TONE.getContext('2d'),q=mk(AS,AS);q.getContext('2d').putImageData(p,0,0);for(const x of [-1,0,1])for(const y of [-1,0,1])g.drawImage(q,1+x*AS,1+y*AS)}

const tAt=(x,y)=>tile[clamp(y,0,H-1)*W+clamp(x,0,W-1)];
function paintGround(c,p,li,ox,oy,x0,y0,x1,y1){
 for(let y=y0-1;y<y1;y++)for(let x=x0-1;x<x1;x++){const a=tAt(x,y),b=tAt(x+1,y),d=tAt(x,y+1),e=tAt(x+1,y+1),A=LEVEL[a],B=LEVEL[b],D=LEVEL[d],E=LEVEL[e],lo=Math.min(A,B,D,E),X=(x+.5-ox)*p,Y=(y+.5-oy)*p,ce=(y+1)*(W+1)+x+1,t=BYLV[lo];
  spr(c,SP[`g${t}_${hash(ce,1)*NVAR[t]|0}`],li,X,Y);
  if(A==B&&B==D&&D==E)continue;const hi=Math.max(A,B,D,E),va=hash(ce,2)*2|0;
  for(let l=lo+1;l<=hi;l++){if(A!=l&&B!=l&&D!=l&&E!=l)continue;const m=(A>=l)|(B>=l)<<1|(D>=l)<<2|(E>=l)<<3;
   if(lo<2&&l>1){const w=(A>1)|(B>1)<<1|(D>1)<<2|(E>1)<<3;if(m==w&&w<15)spr(c,SP[`f${w}_-1`],li,X,Y)}
   spr(c,SP[`o${BYLV[l]}_${m}_${va}`],li,X,Y)}}
 // โทนกว้าง
 c.imageSmoothingEnabled=true;c.globalCompositeOperation='soft-light';const f=AS/32;for(let y=Math.floor(y0/32)*32;y<y1;y+=32)for(let x=Math.floor(x0/32)*32;x<x1;x+=32){const a=Math.max(x0,x),b=Math.min(x1,x+32),d=Math.max(y0,y),e=Math.min(y1,y+32);c.drawImage(TONE,1+(a-x)*f,1+(d-y)*f,(b-a)*f,(e-d)*f,(a-ox)*p,(d-oy)*p,(b-a)*p,(e-d)*p)}c.globalCompositeOperation='source-over'}
function paintBorders(c,p,li,ox,oy,x0,y0,x1,y1){const kAt=(x,y)=>x<0||y<0||x>=W||y>=H?0:kingAt[y*W+x];
 for(let y=y0-1;y<y1;y++)for(let x=x0-1;x<x1;x++){const a=kAt(x,y),b=kAt(x+1,y),d=kAt(x,y+1),e=kAt(x+1,y+1);if(!(a|b|d|e))continue;
  const s=[a];if(b!=a)s.push(b);if(!s.includes(d))s.push(d);if(!s.includes(e))s.push(e);for(const k of s){if(!k)continue;const C=K.get(k)?.c;if(!C)continue;const m=(a==k)|(b==k)<<1|(d==k)<<2|(e==k)<<3;c.drawImage(tintSheet(C,li),(m&3)*p,(m>>2)*p,p,p,(x+.5-ox)*p,(y+.5-oy)*p,p,p)}}}
