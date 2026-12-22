// ---------- สังคม: เมือง อาชีพ อาคาร ความรู้ ผู้นำ การเลื่อนยุค ----------
// เมือง v: era = ยุคของเมือง, sites = อาคารพิเศษ, เก็บทรัพยากรตามคีย์ใน RES
// ประเทศ k: era = ยุคที่ค้นพบแล้ว, rp = งานวิจัย 0..100, roles = ตำแหน่ง -> id คน, cap = เมืองหลวง
const MAXFOLK=900;let folkN=0;                  // เพดานคนที่เกิดเองทั้งโลก กันเครื่องมือถือช้า (ผู้เล่นยังเสกเกินได้ถึงเพดานสิ่งมีชีวิต)
const inside=new Map;                            // จำนวนคนในอาคารแต่ละช่อง นับใหม่ทุกครั้งใน count()
const towns=k=>{const L=[];for(const v of V.values())if(v.k==k.id)L.push(v);return L};
const eraOf=u=>V.get(u.v)?.era??u.er??0;
const hallI=v=>v.y*W+v.x;
const isHall=i=>{const v=own[i]&&V.get(own[i]);return!!v&&hallI(v)==i};
const canEnter=i=>isB(obj[i])||isHall(i);
const capOf=i=>isB(obj[i])?BUILD[obj[i]].cap:12;
const stock=(k,r)=>{let s=0;for(const v of V.values())if(v.k==k.id)s+=v[r]||0;return s};
const missing=(k,c)=>Object.keys(c).filter(r=>stock(k,r)<c[r]);
// จ่ายจากเมืองที่ระบุก่อน ขาดเหลือดึงจากเมืองอื่นในประเทศเดียวกัน
function pay(k,c,first){if(missing(k,c).length)return false;const L=towns(k).sort((a,b)=>(b==first)-(a==first));for(const r in c){let n=c[r];for(const v of L){const q=Math.min(n,v[r]||0);v[r]=(v[r]||0)-q;n-=q;if(n<=0)break}}return true}

// ---------- เข้าออกอาคาร ----------
function enter(u,i,w){if(!canEnter(i)||fire[i]||(inside.get(i)||0)>=capOf(i))return false;u.in=i;u.w=w;u.j='';u.e=null;inside.set(i,(inside.get(i)||0)+1);return true}
function leave(u){const i=u.in;inside.set(i,Math.max(0,(inside.get(i)||1)-1));u.in=0;u.w=10+ri(30);u.x=i%W+.3+R()*.4;u.y=(i/W|0)+.98;if(!ok(u.x,u.y))u.y=(i/W|0)+.5;u.rx=u.x;u.ry=u.y;u.tx=-1}
const folkIn=i=>units.filter(u=>u.in==i&&u.hp>0);
function indoor(u){const i=u.in,v=V.get(u.v),o=obj[i];
 if(!v||!canEnter(i)){leave(u);hurt(u,10);return}                       // อาคารพังทั้งที่คนยังอยู่ข้างใน
 if(fire[i]||u.p=='guard'&&(tick+u.id)%12==0&&foe(u,6)){leave(u);return}
 if((tick+u.id)%30==0){const cap=ERACAP[v.era];
  if(o==SCHOOL&&u.age<ADULT+6)u.kn=Math.min(cap,u.kn+cap*.05*(1+.35*Math.min(3,v.pc?.teach||0))*(1-u.kn/cap));
  else if(u.p=='sci'||u.p=='teach')u.kn=Math.min(cap,u.kn+.5);
  if(u.hp<u.m)u.hp=Math.min(u.m,u.hp+3)}
 if(--u.w>0)return;
 const k=K.get(v.k),out=EROUT[v.era];
 if(o==WORK&&u.p=='craft'){const f=v.era<1?'stone':v.era<2?'cu':'fe',c=v.era>3?'co':'wood';if((v[f]||0)>=1&&(v[c]||0)>=1){v[f]--;v[c]--;v.gd=(v.gd||0)+out*(boss(k,'craft')?1.2:1)}}
 else if(o==MARKET||o==PORT||o==AIR)v.au=(v.au||0)+.6*out*(boss(k,'trade')?1.2:1);
 else if(o==BARR&&u.p=='guard'&&u.lv<6&&R()<.12){u.lv++;u.m+=6}
 leave(u)}
const boss=(k,r)=>!!k?.roles?.[r];

// ---------- ชีวิตชาวบ้าน ----------
// ทางเดินจากเมืองไปช่อง i ไล่ย้อนแผนที่ระยะทางของเมือง ใช้เมื่อเดินตรงแล้วติด
function route(v,i){const f=field(v);let a=-1,q=60000;for(const j of [i,i-1,i+1,i-W,i+W])if(j>=0&&j<N&&f[j]<q){q=f[j];a=j}if(a<0||q>60)return null;const P=[a];while(f[a]>0){let b=a;for(const j of [a-1,a+1,a-W,a+W])if(j>=0&&j<N&&f[j]<f[b])b=j;if(b==a)return null;P.push(a=b)}return P}
// คืน 1 = ถึงแล้ว, 0 = กำลังไป, -1 = ไปไม่ได้
function walkTo(u,v,i,s,r=.7){const x=i%W+.5,y=(i/W|0)+.5;if(Math.hypot(x-u.x,y-u.y)<r)return 1;
 if(u.path){const p=u.path[u.path.length-1];if(p===undefined){u.path=null;return Math.hypot(x-u.x,y-u.y)<1.6?1:-1}const q=go(u,p%W+.5,(p/W|0)+.5,s);if(q<0){u.path=null;return -1}if(q)u.path.pop();return 0}
 if(go(u,x,y,s)>=0)return 0;if(u.pt)return Math.hypot(x-u.x,y-u.y)<1.6?1:-1;u.pt=1;const P=route(v,i);if(!P)return -1;let b=P.length-1,q=1e9;for(let n=0;n<P.length;n++){const d=(P[n]%W+.5-u.x)**2+((P[n]/W|0)+.5-u.y)**2;if(d<q){q=d;b=n}}u.path=P.slice(0,b+1);return 0}
function job(u,j,i){u.j=j;u.gx=i%W;u.gy=i/W|0;u.w=0;u.pt=0;u.path=null;u.jt=tick}
const drop=u=>{u.j='';u.path=null};
const siteOf=(v,o)=>{const L=v.sites.filter(i=>obj[i]==o&&(inside.get(i)||0)<BUILD[o].cap);return L.length?pick(L):-1};
const HARD={wood:70,mine:80,farm:50,herd:75,fish:95};
function folk(u,spd){const v=V.get(u.v);if(!v){u.v=0;u.j='';settle(u,spd);return}const k=K.get(v.k);
 if(u.j=='army'){const t=V.get(u.g);if(!t||t.k==v.k||!k.war[t.k]){u.j='';return}const r=travel(u,t,spd);if(r<0)u.j='';else if(Math.hypot(u.x-t.x,u.y-t.y)<5){t.siege=(t.siege||0)+1;t.by=v.k;roam(u,spd,2);if(R()<.004){const p=seek(t.x,t.y,5,i=>isB(obj[i]));p&&ignite(idx(...p))}}return}
 if(u.j=='settle'){if(go(u,u.gx+.5,u.gy+.5,spd)){const near=[...V.values()].some(o=>Math.hypot(o.x-u.x,o.y-u.y)<12&&o.id!=u.v),vv=[...V.values()].find(o=>o.k==v.k&&o.id!=v.id&&Math.hypot(o.x-u.x,o.y-u.y)<8);if(vv)u.v=vv.id;else if(!near&&tile[idx(u.x,u.y)]==GRASS)found(u,v.k);u.j=''}return}
 if(u.j=='scout'){const t=V.get(u.g);if(!t||t.k==v.k||k.met?.[t.k]||tick-u.jt>4200){u.j='';return}const r=travel(u,t,spd*1.15);if(r<0)u.j='';else if(Math.hypot(u.x-t.x,u.y-t.y)<5){meet(k,K.get(t.k),`โดย${u.nm}นักสำรวจ`);u.j=''}return}
 if((tick+u.id)%40==0&&K.size>1&&own[idx(u.x,u.y)]!=v.id)crossing(u,k);
 if(u.j=='hunt'||u.j=='tame'){chase(u,v,k,spd);return}
 if(u.j=='back'){const r=Math.hypot(v.x-u.x,v.y-u.y)<6?go(u,v.x+.5,v.y+1,spd):travel(u,v,spd);if(r){if(r>0)v[u.res]=(v[u.res]||0)+u.amt;u.j='';u.w=20}return}
 if(u.j=='in'){const i=idx(u.gx,u.gy);if(!canEnter(i)||tick-u.jt>900){drop(u);return}const r=walkTo(u,v,i,spd);if(r<0)drop(u);else if(r)enter(u,i,u.amt)||drop(u);return}
 if(u.j){if(u.w>0){const i=idx(u.gx,u.gy);if(--u.w%16==0)puff(u.gx+.5,u.gy+.3,u.j=='wood'?'#b98a54':u.j=='mine'?'#c9c5cc':u.j=='fish'?'#cdecea':'#f0d264',2);if(!u.w)harvest(u,v,k,i);return}
  if(tick-u.jt>900){drop(u);return}const r=walkTo(u,v,idx(u.gx,u.gy),spd,1.3);if(r<0)drop(u);else if(r){u.w=HARD[u.j];u.path=null}return}
 if(u.w>0){u.w--;roamHome(u,v,spd,5);return}
 u.w=20+ri(48-witOf(k)*26|0);
 if(u.age<ADULT){if(u.age>=SCHOOLAGE&&R()<.8){const i=siteOf(v,SCHOOL);if(i>=0){job(u,'in',i);u.amt=100+ri(80);return}}if(R()<.15&&v.houses.length){job(u,'in',pick(v.houses));u.amt=40+ri(60)}return}
 idle(u,v,k)}
// เลือกงานถัดไปของผู้ใหญ่ตามอาชีพและความขาดแคลนของเมือง
function idle(u,v,k){const go=(o,w)=>{const i=siteOf(v,o);if(i<0)return false;job(u,'in',i);u.amt=w+ri(w);return true},hungry=v.food<v.pop*(1+witOf(k)*1.4);
 if(!hungry&&R()<.13&&v.houses.length){job(u,'in',pick(v.houses));u.amt=50+ri(70);return}
 if((u.id==k.roles.chief||u.id==k.roles.vice)&&R()<.5){job(u,'in',hallI(v));u.amt=80+ri(80);return}
 let p=u.p||'farm';if(hungry&&'wood mine craft trade'.includes(p))p='farm';
 if(p=='guard'){if(R()<.45&&go(BARR,60))return;u.w=60+ri(60);return}
 if(p=='teach'&&go(SCHOOL,90)||p=='sci'&&(go(LAB,110)||go(SCHOOL,90))||p=='craft'&&go(WORK,80)||p=='trade'&&go(pick([MARKET,MARKET,PORT,AIR]),70))return;
 if(p=='herd'){if(herding(u,v,k))return;p='farm'}
 if(p=='fish'){const L=banks(v);if(L.length){job(u,'fish',pick(L));return}p='farm'}
 if(p=='wood'&&v.wood>120+40*v.era)p=R()<.5?'farm':'mine';
 if(p=='mine'){const i=vein(v,k);if(i>=0){job(u,'mine',i);return}const q=v.stone<150&&seek(v.x,v.y,14,i=>tile[i]==HILL||tile[i]==MOUNT);if(q){job(u,'mine',idx(...q));return}p=R()<.5?'farm':'wood'}
 if(p=='wood'){const q=seek(v.x,v.y,13,i=>obj[i]==TREE||obj[i]==PINE);if(q){job(u,'wood',idx(...q));return}}
 if(v.food>v.pop*6&&R()<.6)return;
 if(v.farms.length&&R()<.88)job(u,'farm',pick(v.farms));else{const q=seek(v.x,v.y,8,i=>tile[i]==GRASS&&!obj[i]);q&&job(u,'farm',idx(...q))}}
function harvest(u,v,k,i){const m=EROUT[v.era];
 if(u.j=='wood'){if(obj[i]!=TREE&&obj[i]!=PINE){drop(u);return}if(R()<(v.era?.35:.5))setO(i,0);u.res='wood';u.amt=7*m*(boss(k,'wood')?1.15:1)}
 else if(u.j=='mine'){const o=ORES[ore[i]];u.res=o?o.k:'stone';u.amt=(o?5:3)*m*(boss(k,'mine')?1.15:1);if(o&&R()<.004){ore[i]=0;mark(i);v.ot=0}}
 else if(u.j=='herd'){u.res='food';u.amt=husband(u,v,k,m)}
 else if(u.j=='fish'){u.res='food';u.amt=8.5*(.8+m*.2)*(boss(k,'fish')?1.15:1)}
 else{u.res='food';u.amt=(obj[i]==FARM?9*(.8+m*.2)*(raining(u.x,u.y)?1.35:1):4)*(boss(k,'farm')?1.15:1)}
 u.kn=Math.min(ERACAP[v.era]*.5,Math.max(u.kn,u.kn+.04));u.path=null;u.j='back'}
// สายแร่ที่เมืองเอื้อมถึง ค้นใหม่ทุก 15 ปีหรือเมื่อผู้เล่นเสกแร่
let oreVer=0;
function vein(v,k){if(!v.ores||v.ov!=oreVer||tick>v.ot){v.ov=oreVer;v.ot=tick+900;const f=field(v),L=[];for(let y=Math.max(1,v.y-24);y<Math.min(H-1,v.y+25);y++)for(let x=Math.max(1,v.x-24);x<Math.min(W-1,v.x+25);x++){const i=y*W+x;if(ore[i]&&Math.min(f[i],f[i-1],f[i+1],f[i-W],f[i+W])<46)L.push(i)}v.ores=L}
 const L=v.ores.filter(i=>ore[i]&&ORES[ore[i]].e<=v.era);if(!L.length)return -1;const w=L.filter(i=>ORES[ore[i]].k==k.need);if(w.length&&R()<.6)return pick(w);
 const low=[...new Set(L.map(i=>ORES[ore[i]].k))].sort((a,b)=>(v[a]||0)-(v[b]||0)).slice(0,3),r=pick(low);return pick(L.filter(i=>ORES[ore[i]].k==r))}

function roamHome(u,v,s,r){if(Math.hypot(u.x-v.x,u.y-v.y)>r+5){if(travel(u,v,s)<0){u.v=0}u.tx=-1}else roam(u,s*.7,r)}
// คนไร้เมือง: เข้าร่วมเมืองของเผ่าเดียวกันที่อยู่ยุคเดียวกัน ไม่มีก็ตั้งเมืองใหม่ อยู่นานเข้าก็ยอมเข้าเมืองต่างยุค
function settle(u,s){if((tick+u.id)%40==0){let b=null,q=20;for(const v of V.values())if(v.r==u.t&&(v.era==(u.er||0)||R()<.05)){const d=Math.hypot(v.x-u.x,v.y-u.y);if(d<q&&field(v)[idx(u.x,u.y)]<60){q=d;b=v}}if(b){u.v=b.id;return}if(u.age>=ADULT&&[GRASS,SNOW,SAND].includes(tile[idx(u.x,u.y)])&&![...V.values()].some(v=>Math.hypot(v.x-u.x,v.y-u.y)<9)){found(u);return}}roam(u,s)}

// ---------- ตั้งเมือง ล่มสลาย นับคน ----------
const newK=(r,n,c,x)=>({id:nid++,r,n,c,rel:{},war:{},ally:{},met:{},deal:{},desk:[],cab:[],born:year(),king:'',era:0,rp:0,roles:{},cap:0,need:'',...x});
const freeColor=()=>{const used=[...K.values()].map(o=>o.c),L=KC.filter(c=>!used.includes(c));return pick(L.length?L:KC)};
function found(u,k){const r=RACES[u.t];let kd=K.get(k);const nm=pick(r.a)+pick(r.b),fresh=!kd;if(fresh){kd=newK(u.t,nm,freeColor(),{king:u.nm,era:u.er||0});K.set(kd.id,kd)}
 const e=fresh?kd.era:Math.max(0,kd.era-1),v={id:nid++,k:kd.id,r:u.t,x:u.x|0,y:u.y|0,n:nm,food:26+e*14,wood:12+e*10,stone:e*14,houses:[],farms:[],sites:[],pens:[],pop:1,t0:tick,era:e};
 if(fresh)Object.assign(v,{cu:e>0?20:0,fe:e>1?e*12:0,co:e>2?e*8:0,au:e*4,oi:e>4?40:0,ur:e>5?20:0,gd:e*3});
 V.set(v.id,v);const i=hallI(v);setO(i,0);ore[i]=0;u.v=v.id;if(fresh){kd.cap=v.id;say(`ก่อตั้ง${ERAS[e].state}${nm} (${r.n} ${ERAS[e].n})`,u.x,u.y)}claim(v,v.x,v.y,4);return v}
function claim(v,cx,cy,r){for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if(inb(x,y)&&(x-cx)**2+(y-cy)**2<=r*r+1){const i=y*W+x;if(!own[i]&&tile[i]>WATER)own[i]=v.id}terrDirty=true}
function fall(v){for(let i=0;i<N;i++)if(own[i]==v.id){own[i]=0;if(isB(obj[i]))setO(i,RUIN);if(obj[i]==FARM||obj[i]==PEN)setO(i,0)}V.delete(v.id);terrDirty=true;const k=K.get(v.k);if(!k)return;const L=towns(k);if(!L.length)endK(k,v);else if(k.cap==v.id)capital(k,L)}
function capital(k,L=towns(k)){const v=L.slice().sort((a,b)=>b.pop-a.pop)[0];k.cap=v.id;say(`${k.n}ย้ายเมืองหลวงไป${v.n}`,v.x,v.y)}
function endK(k,v){K.delete(k.id);for(const o of K.values()){delete o.war[k.id];delete o.rel[k.id];delete o.ally[k.id];if(o.met)delete o.met[k.id];if(o.deal)delete o.deal[k.id]}say(ERAS[k.era].state+k.n+'ล่มสลาย',v.x,v.y)}
// นับประชากร เพศ เด็ก ความรู้ และอาชีพของทุกเมืองในรอบเดียว
function count(){for(const v of V.values()){v.pop=v.adult=v.men=v.women=v.kids=v.kn=0;v.pc={};v.stock=0}inside.clear();penPop.clear();folkN=0;for(const u of units){if(u.hp<=0)continue;if(u.t>3){if(u.hm&&V.has(u.hm)){V.get(u.hm).stock++;penPop.set(u.pen,(penPop.get(u.pen)||0)+1)}continue}folkN++;if(u.in)inside.set(u.in,(inside.get(u.in)||0)+1);const v=V.get(u.v);if(!v)continue;v.pop++;v.kn+=u.kn;u.er=v.era;if(u.age>=ADULT){v.adult++;u.sx?v.women++:v.men++;if(u.p)v.pc[u.p]=(v.pc[u.p]||0)+1}else v.kids++}}

// ---------- รอบเมือง ทุก 30 tick ----------
const FLAT=[GRASS,SAND,SNOW,BURNT];
function townTick(v){if(!v.pop||!walk[tile[hallI(v)]]){fall(v);return}const k=K.get(v.k),e=v.era;
 v.houses=v.houses.filter(i=>obj[i]==HOUSE&&own[i]==v.id);v.farms=v.farms.filter(i=>obj[i]==FARM&&own[i]==v.id);v.sites=v.sites.filter(i=>obj[i]>=SCHOOL&&isB(obj[i])&&own[i]==v.id);
 v.pens=v.pens.filter(i=>{const L=penCells(i);if(L.every(j=>obj[j]==PEN&&own[j]==v.id))return true;for(const j of L)if(obj[j]==PEN)setO(j,0);return false});
 const want1=agenda(v,k),wit=witOf(k);spoil(v,k);
 v.food-=v.pop*.14*(v.food<v.pop*1.5?1-.3*wit:1); // รัฐที่บริหารเก่งรู้จักปันส่วนเมื่ออาหารใกล้หมด
if(v.food<0){v.food=0;if(R()<.3){const u=units.find(u=>u.v==v.id&&u.hp>0);u&&hurt(u,12)}}
 const cap=7+v.houses.length*EHOUSE[e];
 if(v.pop<cap&&folkN<MAXFOLK&&v.food>v.pop*1.1&&v.men&&v.women&&R()<.62){v.food-=4;const b=spawn(v.r,v.x+.5+R(),v.y+1,0,v.id);if(b)b.kn=Math.min(8,v.kn/v.pop*.15)}
 const free=i=>own[i]==v.id&&!obj[i]&&!ore[i]&&!fire[i]&&FLAT.includes(tile[i])&&Math.abs(i%W-v.x)+Math.abs((i/W|0)-v.y)>2;
 const spot=(big)=>{const r=3+Math.sqrt(v.houses.length+v.farms.length+v.sites.length*2)*1.1;return seek(v.x,v.y,r+1,i=>free(i)&&(!big||(Math.abs(i%W-v.x)>3||(i/W|0)<v.y-4||(i/W|0)>v.y+2)&&!isB(obj[i-1])&&!isB(obj[i+1])&&!isB(obj[i+W])&&!isB(obj[i-W])))};
 if(v.farms.length<v.pop*(.4-e*.032)){const p=spot();if(p){const i=idx(...p);setO(i,FARM);v.farms.push(i)}}
 if(v.pop>cap-5&&v.houses.length<30+e*3){const p=spot();if(p&&pay(k,bCost(HOUSE,e),v)){const i=idx(...p);setO(i,HOUSE);v.houses.push(i);claim(v,p[0],p[1],4)}}
 // อาคารพิเศษ: สร้างทีละหลัง รัฐฉลาดสร้างสิ่งที่ขาดจริงก่อน รัฐเขลาสร้างตามใจ
 const ORDER={[SCHOOL]:'know',[PEN]:'food',[WORK]:'wood',[BARR]:'guard',[LAB]:'know',[PORT]:'trade',[MARKET]:'trade',[AIR]:'trade'},BASE1={[SCHOOL]:.42,[PEN]:.36,[WORK]:.4,[BARR]:.2,[LAB]:.18,[PORT]:.12,[MARKET]:.1,[AIR]:0};
 for(const o of Object.keys(ORDER).map(Number).sort((a,b)=>want1[ORDER[b]]*.6+BASE1[b]-want1[ORDER[a]]*.6-BASE1[a])){
  if(o==PEN){if(v.pop<8||v.pens.length>=1+(v.pop>26)+(v.pop>64))continue;if((v.wood||0)<14)break;const p=penSpot(v,free);if(!p)continue;v.wood-=14;const i=idx(...p);for(const j of penCells(i))setO(j,PEN);v.pens.push(i);claim(v,p[0]+1,p[1],3);break}
  const b=BUILD[o],n=v.sites.filter(i=>obj[i]==o).length,want=e<b.e||v.pop<b.pop?0:o==SCHOOL||o==WORK?1+(v.pop>=b.pop+30)+(v.pop>=b.pop+75&&e>3):1;if(n>=want)continue;
  if(![SCHOOL,WORK,LAB].includes(o)&&!(o==BARR&&Object.keys(k.war).length)&&thrift(k,bCost(o,e)))continue;
  if(missing(k,bCost(o,e)).length)break;const p=o==PORT?shore(v,free):spot(1);if(!p)continue;pay(k,bCost(o,e),v);const i=idx(...p);setO(i,o);v.sites.push(i);claim(v,p[0],p[1],3);break}
 professions(v,k);
 if(v.pop>=22&&v.adult>10&&V.size<44&&R()<.07){const f=field(v),s=seek(v.x,v.y,30,i=>tile[i]==GRASS&&!own[i]&&f[i]<70&&f[i]>13);if(s&&![...V.values()].some(o=>Math.hypot(o.x-s[0],o.y-s[1])<13)){const L=units.filter(u=>u.v==v.id&&u.age>=ADULT&&u.age<45&&!u.e&&!u.in&&u.j!='army'&&u.id!=k.roles.chief),pr=[...L.filter(u=>u.sx).slice(0,2),...L.filter(u=>!u.sx).slice(0,2)];if(pr.length==4)for(const u of pr){u.j='settle';u.path=null;u.gx=s[0];u.gy=s[1]}}}
 siegeTick(v);muster(v,k)}
// ท่าเรือต้องอยู่ริมน้ำที่กว้างพอให้เรือแล่น
function shore(v,free){if(v.ns==ver)return null;const L=[];for(let y=Math.max(1,v.y-9);y<Math.min(H-1,v.y+10);y++)for(let x=Math.max(1,v.x-9);x<Math.min(W-1,v.x+10);x++){const i=y*W+x;if((own[i]==v.id||!own[i]&&walk[tile[i]])&&!obj[i]&&!ore[i]&&FLAT.includes(tile[i])&&[i-1,i+1,i-W,i+W].some(j=>tile[j]<=WATER&&sea(j)))L.push(i)}
 if(!L.length){v.ns=ver;return null}const i=L.sort((a,b)=>Math.hypot(a%W-v.x,(a/W|0)-v.y)-Math.hypot(b%W-v.x,(b/W|0)-v.y))[0];own[i]=v.id;return[i%W,i/W|0]}
// แจกอาชีพ: คนใหม่ได้งานที่ขาดที่สุด และย้ายคนได้ปีละไม่กี่คนเมื่อสัดส่วนเพี้ยน
function quota(v,k){const n=v.adult,has=o=>v.sites.some(i=>obj[i]==o),war=Object.keys(k.war).length;const q={guard:n*(has(BARR)?war?.34:.16:war?.26:.07),teach:has(SCHOOL)?Math.max(1,n*.06):0,craft:has(WORK)?n*(.09+v.era*.02):0,trade:has(MARKET)||has(PORT)?Math.max(1,n*.07):0,mine:n*.18,wood:n*(v.era>3?.09:.2)};
 // น้ำหนักตามวาระของเมือง: เรื่องที่เห็นว่าจำเป็นได้คนเพิ่ม เรื่องที่รอได้ลดคนลง
 const A=agenda(v,k),m=p=>.55+A[p]*1.1;q.guard*=m('guard');q.teach=q.teach&&Math.max(1,q.teach*m('know'));q.craft*=m('trade');q.trade=q.trade&&Math.max(1,q.trade*m('trade'));q.mine*=m('ore');q.wood*=m('wood');
 const rest=Math.max(n*(.12+A.food*.3),n-Object.values(q).reduce((a,b)=>a+b,0)-(v.pc.sci||0)),rich=v.food>v.pop*4?.45:0,eat=rest*(1-rich),fi=banks(v).length>3?.22:0,he=v.pens.length?Math.min(.36,.14+v.pens.length*.09):v.era<2?.16:.08;
 q.fish=eat*fi;q.herd=eat*he;q.farm=eat*(1-fi-he);if(n>=6){q.herd=Math.max(1,q.herd);if(fi)q.fish=Math.max(1,q.fish)}q.mine+=rest*rich*.7;if(has(WORK))q.craft+=rest*rich*.3;else q.wood+=rest*rich*.3;return q}
function professions(v,k){const q=quota(v,k),have={...v.pc},gap=p=>q[p]-(have[p]||0),worst=()=>Object.keys(q).sort((a,b)=>gap(b)-gap(a))[0];let moved=0;const turn=1+(witOf(k)*3|0); // รัฐฉลาดย้ายคนไปงานที่ขาดได้เร็วกว่า
 for(const u of units){if(u.v!=v.id||u.t>3||u.age<ADULT||u.hp<=0)continue;
  if(!u.p||moved<turn&&u.p!='sci'&&u.j!='army'&&gap(u.p)<-1.5&&gap(worst())>1&&R()<.3){if(u.p){moved++;have[u.p]--;u.a=''}u.p=worst();have[u.p]=(have[u.p]||0)+1}
  if(u.p=='guard'){if(!u.a||u.ae!=v.era)equip(u,v,k)}else if(u.a&&u.j!='army')u.a=''}v.pc=have}
// อาวุธตามยุค พาหนะต้องจ่ายทรัพยากร
function equip(u,v,k){u.ae=v.era;const L=EARMS[v.era];let r=R(),a=L[L.length-1][0];const spare=k.rp<55||Object.keys(k.war).length;for(const [n,p] of L){if(p<1&&r<p){if(!ARMS[n].c||spare&&pay(k,ARMS[n].c,v))a=n;break}r-=p<1?p:0}u.a=a}

// ---------- ผู้นำ ----------
const merit=u=>{const a=u.age/RACES[u.t].life;return u.kn*.7+u.lv*6+(a<.6?a*30:18-(a-.6)*90)};
function govern(k,mem){const L=mem.filter(u=>u.age>=ADULT),by=new Map(L.map(u=>[u.id,u])),e=k.era,old=k.roles,ro={},used=new Set;
 const best=(f=()=>1)=>{let b=null;for(const u of L)if(!used.has(u.id)&&f(u)&&(!b||merit(u)>merit(b)))b=u;return b},set=(r,u)=>{if(u){ro[r]=u.id;used.add(u.id)}};
 const chief=by.get(old.chief);if(chief)set('chief',chief);else{const h=by.get(old.vice)||best();set('chief',h);if(h){k.king=h.nm;if(old.chief)note(`${h.nm}ขึ้นเป็น${ERAS[e].chief}แห่ง${k.n}`,h.x,h.y)}}
 if(old.vice!=ro.chief)set('vice',by.get(old.vice));
 for(const r of ROLES.slice(2)){const u=by.get(old[r]);if(u&&u.p==r&&!used.has(u.id))set(r,u)}
 if(!ro.vice)set('vice',best(u=>u.p!='guard')||best());for(const r of ROLES.slice(2))if(!ro[r])set(r,best(u=>u.p==r));
 for(const u of mem)u.ro='';for(const r in ro)by.get(ro[r]).ro=r;k.roles=ro}

// ---------- ความรู้และการเลื่อนยุค ปีละครั้ง ----------
function research(k,mem){const e=k.era,cap=ERACAP[e];let s=0,n=0,S=0;for(const u of mem){n++;s+=u.kn;if(u.p=='sci')S++}k.kn=s;k.avg=n?s/n:0;k.sci=S;const a=k.avg/cap,L=towns(k),max=1+(n/22|0);
 // นักวิทยาศาสตร์เกิดจากคนความรู้สูง โอกาสมากขึ้นตามความรู้เฉลี่ยของทั้งเผ่า
 if(S<max&&R()<a*a*(.7+n/150)){let b=null;for(const u of mem)if(u.age>=ADULT&&u.p!='sci'&&u.j!='army'&&u.kn>=cap*.55&&(!u.ro||u.ro=='sci')&&(!b||u.kn>b.kn))b=u;if(b){b.p='sci';b.a='';k.sci=++S;if(S==1)say(`${b.nm}เป็น${profName('sci',e)}คนแรกของ${k.n}ในยุคนี้`,b.x,b.y)}}
 if(e>=MAXERA){k.need=L.length&&least(k,{fe:300,oi:120,ur:80,stone:200});return}
 const lab=L.some(v=>v.sites.some(i=>obj[i]==LAB||e<2&&obj[i]==SCHOOL)),helped=Object.keys(k.ally).some(i=>K.get(+i)?.era>e);
 k.gain=S?Math.min(.62,.2*Math.sqrt(S)*(.45+a)*(lab?1.25:.8)*(.82+witOf(k)*.4)*(boss(k,'sci')?1.1:1)*(helped?1.3:1)):0;k.rp=Math.min(100,(k.rp||0)+k.gain);
 const c=ERACOST[e+1],m=missing(k,c);k.need=m.length?least(k,c):'';
 if(k.rp>=100&&S&&a>=.3&&!m.length&&pay(k,c,V.get(k.cap))){k.era++;k.rp=0;const v=V.get(k.cap);upgrade(v,k.era);say(`${k.n}ก้าวเข้าสู่${ERAS[k.era].n}`,v.x,v.y)}}
const least=(k,c)=>Object.keys(c).filter(r=>r!='wood'&&ORES[OREOF[r]].e<=k.era).sort((a,b)=>stock(k,a)/c[a]-stock(k,b)/c[b])[0]||'';
function upgrade(v,e){v.era=e;v.ot=0;for(let i=0;i<N;i++)if(own[i]==v.id&&(obj[i]==FARM||obj[i]==PEN||isB(obj[i])))mark(i);vfx('era',v.x+.5,v.y+.5,5)}
// เมืองลูกจ่ายส่วนหนึ่งเพื่อปรับตามยุคของประเทศ
function modernize(k){for(const v of towns(k))if(v.era<k.era&&v.id!=k.cap&&R()<.2){const c={};for(const r in ERACOST[v.era+1])c[r]=Math.ceil(ERACOST[v.era+1][r]*.12);if(pay(k,c,v))upgrade(v,v.era+1)}}
// งานประจำปีของทุกประเทศ
function yearly(){count();const mem=new Map;for(const k of K.values())mem.set(k.id,[]);for(const u of units)if(u.t<4&&u.hp>0){const k=kOf(u);mem.get(k)?.push(u)}
 for(const k of [...K.values()]){const L=mem.get(k.id);if(!L.length)continue;if(!V.has(k.cap)||V.get(k.cap).k!=k.id){const T=towns(k);if(!T.length)continue;k.cap?capital(k,T):k.cap=T[0].id}govern(k,L);brains(k,L);research(k,L);modernize(k);share(k)}
 politics();trade();rideYear()}
