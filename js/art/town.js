// ---------- เมือง: บ้าน อาคารพิเศษ ศูนย์กลางเมือง และแร่ วาดตรงที่ 32 พิกเซลต่อช่อง ----------
// ชื่อภาพ: H{ยุค}{เผ่า}{แบบ} บ้าน, B{ชนิดอาคาร}_{ยุค}{เผ่า}, C{ยุค}{เผ่า}_{ขนาด} ศูนย์กลางเมือง, or{แร่}_{แบบ}
// ตัวก่อสร้างอยู่ใน volume.js รูปทรงบ้านอยู่ใน homes.js อาคารพิเศษอยู่ใน sites.js ศูนย์กลางเมืองอยู่ใน palaces.js
// วัสดุของแต่ละเผ่า: ผนัง หลังคา ขอบ และผนังอิฐยุคใหม่
// ตารางหน้าต่าง n คอลัมน์ m แถว สุ่มไฟบางบาน
const awn=(d,x,y,w,ramp,l)=>{for(let a=0;a<w;a++){const c=(a>>1)&1;for(let q=0;q<4;q++)d.p(x+a,y+q,c?'bone':ramp,(c?6:l)-(q>2?1:0));if(c)d.p(x+a,y+4,'bone',4);else d.p(x+a,y+4,ramp,l-1)}};
const fireD=(d,x,y,s=1)=>{d.o(x,y-1*s,1*s,2*s,'lava',4);d.p(x,y-2*s-1,'lava',5);d.o(x,y,Math.max(0,s-1),s,'gold',6)};
const tusks=(d,x,y,h,dir)=>{for(let q=0;q<h;q++)d.r(x+Math.round(dir*Math.sin(q/h*1.4)*h*.35),y-q,q>h*.7?1:2,1,'bone',q>h*.7?7:5)};
const palis=(d,x,y,w,h,ramp='wood',l=3)=>{for(let a=0;a<w;a+=3){const k=hash(a,h)*2|0;d.r(x+a,y-h+k,2,h-k,ramp,l+(a&1));d.p(x+a,y-h+k-1,ramp,l+2);d.p(x+a+1,y-h+k,ramp,l-1)}};
// ของเอกลักษณ์ประจำเผ่า ติดบนอาคารทุกยุค

// ---------- แร่ ----------
function ore32(t,k){const d=new Dot(36,32),R=mul(t*17+k*5+3),G=27,lump=(x,y,rx,ry,ramp,l)=>d.o(x,y,rx,ry,ramp,l,1.8);const L=[[11,G-4,6,4],[23,G-5,7,5],[17,G-9,6,5]];if(k)L.reverse();if(k==2)L.push([28,G-2,3,2]);
 if(t==6){const rx=[11,10,12][k];d.o(17,G-4,rx+1,5,'wood',2,.5);d.o(17,G-4,rx,4,'ash',0,.1);d.o(12+k*2,G-5,3,1,'iron',3,.6);d.r(18,G-3,5,1,'deep',4);d.r(20,G-4,3,1,'teal',5);d.p(23,G-3,'red',5);d.r(9,G-6,3,1,'iron',6);for(const [x,y] of [[6,G-1],[28,G-2],[25,G]])d.o(x,y,2,1,'rock',5);if(k!=1){d.o(20-k,G-7,1,1,'ash',1);d.p(20-k,G-9,'ash',1);d.p(19-k,G-8,'iron',6)}return d.canvas(.2)}
 const B=t==4?['ash',2]:t==3?['cliff',4]:['rock',4];for(const q of L)lump(...q,...(t==1?['rock',5]:B));
 const spots=()=>{for(let q=0;q<13;q++){const o=L[R()*3|0],a=R()*6.28,m=.75*Math.sqrt(R()),x=o[0]+Math.cos(a)*o[2]*m|0,y=o[1]+Math.sin(a)*o[3]*m|0;yield_(x,y,q)}};let yield_;
 if(t==1){for(const o of L)d.r(o[0]-2,o[1]-o[3]+1,3,1,'rock',7);d.l(12,G-7,14,G-3,'rock',2);d.l(24,G-9,22,G-5,'rock',2)}
 if(t==2){yield_=(x,y,q)=>{d.r(x,y,2,2,q%3?'lava':'teal',q%3?4:5);d.p(x,y,q%3?'lava':'teal',6)};spots()}
 if(t==3){yield_=(x,y,q)=>{d.r(x,y,3,2,q&1?'red':'iron',q&1?4:5);d.p(x,y,q&1?'red':'iron',q&1?5:7)};spots()}
 if(t==4){yield_=(x,y)=>{d.p(x,y,'iron',5);d.p(x+1,y,'ash',0);d.p(x+1,y+1,'ash',0)};spots()}
 if(t==5){yield_=(x,y)=>{d.r(x,y,2,2,'gold',5);d.p(x,y,'gold',7)};spots()}
 if(t==7)for(const [x,h] of [[9,7],[14,12],[19,15],[24,10],[28,6]])for(let q=0;q<h;q++){const w=q<2?0:1;d.r(x-w,G-h-3+q,w*2+1,1,'moss',6);d.p(x-w,G-h-3+q,'moss',7);d.p(x+w,G-h-3+q,'grass',4)}
 return d.canvas(.5)}
// แท่นขุดน้ำมัน วาดแทนบ่อเมื่ออยู่ในเขตประเทศที่ขุดเป็น
function pump32(){const d=new Dot(44,48),G=44;d.b(6,G-5,32,5,'rock',4);d.l(20,G-5,24,G-24,'iron',4);d.l(29,G-5,25,G-24,'iron',5);d.l(21,G-13,28,G-13,'iron',4);d.l(9,G-28,36,G-22,'lava',4);d.l(9,G-27,36,G-21,'lava',5);d.l(9,G-26,36,G-20,'lava',3);d.b(5,G-31,6,9,'lava',4);d.r(7,G-22,1,18,'iron',6);d.b(32,G-20,6,8,'iron',3);d.r(34,G-12,2,7,'iron',5);d.o(35,G-7,4,3,'iron',4);return d.canvas(.45)}

function*townTasks(){for(let t=1;t<8;t++)for(let k=0;k<3;k++)putS(`or${t}_${k}`,ore32(t,k),18,27);putS('pump',pump32(),22,44);yield;
 for(let e=0;e<7;e++)for(let r=0;r<4;r++){for(let k=0;k<3;k++){putS(`H${e}${r}${k}`,home32(e,r,k),HC[2],HC[3]);yield}
  for(let o=SCHOOL;o<=AIR;o++)if(e>=BUILD[o].e){putS(`B${o}_${e}${r}`,site32(o,e,r),BCELL[2],BCELL[3]);yield}
  for(let l=0;l<3;l++){putS(`C${e}${r}_${l}`,hall32(e,r,l),CCELL[2],CCELL[3]);yield}yield}}
