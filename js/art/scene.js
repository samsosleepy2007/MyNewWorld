// ---------- จัดวางวัตถุลงฉาก ----------
const peakish=t=>t==MOUNT||t==SNOW;
let farmAge=null;                                // ระยะการโตของนาที่วาดอยู่ (0..2) ใช้ตรวจว่าต้องวาดใหม่เมื่อไร
const farmStage=i=>((tick/60+hash(i,61)*12)/4|0)%3;
// ของตั้งพื้นที่มีความสูงในช่อง i: คืน [ชื่อภาพ, x, y] พิกัดเป็นช่อง หรือ null
function tallOf(i){const o=obj[i],t=tile[i],x=i%W,y=i/W|0,h=hash(i,11),k=x+y*2+(hash(i,12)*2|0)&3;
 if(o==TREE||o==PINE){const X=x+.5+(h-.5)*.34,Y=y+.86+(hash(i,13)-.5)*.22;return[o==TREE?'t'+k:(t==SNOW?'ps':'p')+k,X,Y]}
 if(o==HOUSE){const v=V.get(own[i]);const k=hash(i,14)*3|0,e=v?v.era:0;return[`H${e}${v?v.r:0}${k}`,x+.5,y+.94]}
 if(isB(o)){const v=V.get(own[i]);return[`B${o}_${Math.max(BUILD[o].e,v?v.era:0)}${v?v.r:0}`,x+.5,y+.96]}
 if(o==PEN){const v=V.get(own[i]);if(!v)return null;if(v.pens.includes(i))return['ba'+(v.era<2?0:v.era<5?1:2),x+.6,y+.98];return x>1&&v.pens.includes(i-2)?['hy',x+.45,y+.8]:null}
 if(o==RUIN)return['ru'+(hash(i,14)*3|0),x+.5,y+.92];
 if(t==MOUNT||t==SNOW){let n=0,m=0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)if(a||b){const q=tAt(x+a,y+b);if(peakish(q))n++;if(q==MOUNT)m++}
  if(t==SNOW)return m>2&&n>5?['mw'+k,x+.5+(h-.5)*.2,y+.86]:null;
  if(n>7&&h>.72)return null;return[(n>6&&h<.4?'mb':n>3?'mm':'ms')+k,x+.5+(hash(i,15)-.5)*.6,y+.84+(hash(i,16)-.5)*.34]}
 if(t==HILL&&h<.2&&tAt(x-1,y)>=GRASS&&tAt(x+1,y)>=GRASS&&tAt(x,y+1)>=GRASS)return['hb'+k,x+.5+(hash(i,15)-.5)*.5,y+.74+(hash(i,16)-.5)*.3];
 return null}
const DECOR={[SAND]:[['shell',3,.1],['pebble',2,.1],['rock',3,.03]],[GRASS]:[['flower',4,.13],['tuft',2,.2],['bush',2,.05],['rock',3,.03]],[HILL]:[['tuft',3,.14],['rock',3,.14],['pebble',2,.12]],[SNOW]:[['drift',2,.24],['rock',3,.04]],[BURNT]:[['stump',3,.26],['pebble',2,.08]],[WATER]:[['weed',1,.05]],[MOUNT]:[['rock',3,.2]]};
function decorOf(i){const L=DECOR[tile[i]];if(!L||obj[i]>PINE||tallOf(i)&&!obj[i])return null;let h=hash(i,21);for(const [n,c,p] of L){if(h<p)return n+(hash(i,22)*c|0);h-=p}return null}
// แร่ในช่อง: วาดหน้าภูเขาและต้นไม้เสมอเพื่อให้มองเห็น บ่อน้ำมันในประเทศที่ขุดเป็นแล้วกลายเป็นแท่นขุด
function oreOf(i){const t=ore[i];if(!t||isB(obj[i])||obj[i]==FARM||obj[i]==PEN)return null;const x=i%W,y=i/W|0;return[t==6&&(V.get(own[i])?.era??0)>=4?'pump':`or${t}_${hash(i,41)*3|0}`,x+.5,y+(tile[i]>=MOUNT?1.02:.96)]}
function paintObjects(c,p,li,ox,oy,x0,y0,x1,y1){const a=Math.max(0,x0-2),b=Math.min(W-1,x1+1),d=Math.max(0,y0-1),e=Math.min(H-1,y1+2),T=[];
 for(let y=d;y<=e;y++)for(let x=a;x<=b;x++){const i=y*W+x;
  if(obj[i]==FARM){const s=farmStage(i);if(farmAge)farmAge[i]=s;spr(c,SP[`fa${s}_${hash(i,23)*2|0}`],li,(x-ox)*p,(y-oy)*p);continue}
  if(obj[i]==PEN){const m=(y&&obj[i-W]==PEN?0:1)|(x<W-1&&obj[i+1]==PEN?0:2)|(y<H-1&&obj[i+W]==PEN?0:4)|(x&&obj[i-1]==PEN?0:8);spr(c,SP[`pn${(V.get(own[i])?.era??0)>4?1:0}${m.toString(16)}${hash(i,23)*2|0}`],li,(x-ox)*p,(y-oy)*p)}
  const n=li<4&&x>=x0-1&&x<=x1&&decorOf(i);if(n)spr(c,SP[n],li,(x+.2+hash(i,24)*.6-ox)*p,(y+.25+hash(i,25)*.6-oy)*p);
  const q=tallOf(i),m=oreOf(i);if(q)T.push(q);if(m)T.push(m)}
 for(const [n,X,Y] of T){const s=SP[n+'_s'];if(s)spr(c,s,li,(X-ox)*p,(Y-oy)*p)}
 T.sort((m,n)=>m[2]-n[2]);for(const [n,X,Y] of T)spr(c,SP[n],li,(X-ox)*p,(Y-oy)*p)}
// นาโตตามเวลาในเกม: ไล่ตรวจทีละส่วน แล้วสั่งวาดใหม่เฉพาะช่องที่ถึงระยะถัดไป
let farmScan=0;function tickFarms(){if(!farmAge)farmAge=new Uint8Array(N);for(let q=0;q<1200;q++){farmScan=(farmScan+1)%N;if(obj[farmScan]==FARM&&farmAge[farmScan]!=farmStage(farmScan)){farmAge[farmScan]=farmStage(farmScan);mark(farmScan)}}}
