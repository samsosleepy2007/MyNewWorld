// ---------- ธรรมชาติ: สัตว์ป่า สัตว์เลี้ยง และฝน ----------
// สัตว์ทุกตัวอยู่ใน units ชนิด 4 ขึ้นไป (6 ซอมบี้ 7 มังกร) ค่าของแต่ละชนิดอยู่ใน BEAST
// สัตว์เลี้ยงมี hm = เมืองเจ้าของ และ pen = ช่องซ้ายบนของคอก คอกหนึ่งกว้าง 3 สูง 2 ช่อง
const PENW=3,PENH=2,PENCAP=6,WILDCAP=340;
const penCells=i=>{const L=[];for(let y=0;y<PENH;y++)for(let x=0;x<PENW;x++)L.push(i+y*W+x);return L};
const penPop=new Map;                            // จำนวนสัตว์ในคอกแต่ละแห่ง นับใหม่ทุกครั้งใน count()
const isWild=t=>t>3&&t!=6&&t!=7;
const isPrey=t=>isWild(t)&&!BEAST[t].hunt;
// เป็นอันตรายต่อสัตว์ขี้กลัวหรือไม่ shy 2 = กลัวคนด้วย
const scares=(o,s)=>o.t==5||o.t==6||o.t==7||o.t==14||o.t==13&&s.meat<8||s.shy>1&&o.t<4;
function beast(u,spd){const s=BEAST[u.t];if(u.hm){kept(u,spd);return}
 if(u.sc>0){u.sc--;if(go(u,u.tx,u.ty,spd*1.45)){u.sc=0;u.tx=-1}return}
 if(s.shy&&(tick+u.id)%14==0){let b=null,q=1e9;near(u.x,u.y,4.2,(o,d)=>{if(d<q&&!o.in&&scares(o,s)){q=d;b=o}});if(b){const d=Math.sqrt(q)||1,x=u.x+(u.x-b.x)/d*5+R()-.5,y=u.y+(u.y-b.y)/d*5+R()-.5;if(ok(x,y)){u.tx=x;u.ty=y;u.sc=70;return}}}
 // เดินเล็มหญ้า และเดินตามฝูงเป็นบางครั้ง
 if(u.tx<0&&R()<.008){let m=null,n=0;near(u.x,u.y,9,o=>{if(o.t==u.t&&o!=u&&!o.hm&&R()<1/++n)m=o});if(m){const x=m.x+(R()-.5)*3,y=m.y+(R()-.5)*3;if(ok(x,y)){u.tx=x;u.ty=y}}}
 roam(u,spd*.6);
 if(u.t==17&&u.tx>=0&&tile[idx(u.x,u.y)]==SNOW&&tile[idx(u.tx,u.ty)]!=SNOW)u.tx=-1; // เพนกวินไม่ทิ้งหิมะ
 if(s.hunt){if(u.k>1&&R()<.0012){u.k=0;if((wildN[u.t]||0)<s.max)spawn(u.t,u.x,u.y)}}
 else if(u.age>2&&R()<.0014&&(wildN[u.t]||0)<s.max){let n=0;near(u.x,u.y,7,o=>n+=o.t==u.t);if(n<7&&spawn(u.t,u.x,u.y))wildN[u.t]=(wildN[u.t]||0)+1}}
// สัตว์ในคอก: ถ้าอยู่ไกลให้เดินกลับเมืองก่อน อยู่ในคอกแล้วเดินได้เฉพาะในรั้ว
function kept(u,spd){const v=V.get(u.hm),p=u.pen;if(!v||!v.pens.includes(p)){u.hm=u.pen=0;u.tx=-1;return}
 const X=p%W,Y=p/W|0,x=u.x-X,y=u.y-Y;
 if(x>.2&&x<2.8&&y>.35&&y<1.85){u.far=0;if(u.tx<0){if(R()<.014){const a=.35+R()*2.3,b=(a<1.25?1.15:.55)+R()*(a<1.25?.6:1.2);u.tx=X+a;u.ty=Y+b}}else if(go(u,u.tx,u.ty,spd*.5))u.tx=-1;
  if(u.age>1&&R()<.0013&&(penPop.get(p)||0)<PENCAP){const b=spawn(u.t,u.x,u.y);if(b){b.hm=u.hm;b.pen=p;penPop.set(p,(penPop.get(p)||0)+1)}}return}
 u.tx=-1;if((u.far=(u.far||0)+1)>2600){u.hm=u.pen=u.far=0;return}
 const d=Math.hypot(x-1.5,y-1.2);if(d<8&&go(u,X+1.9,Y+1.4,spd)>=0)return;if(travel(u,v,spd)<0)u.far=9999}
// จำนวนสัตว์ป่าแต่ละชนิดทั้งโลก นับปีละครั้ง
let wildN={};
const tallyWild=()=>{wildN={};let n=0;for(const u of units)if(u.hp>0&&isWild(u.t)){n++;if(!u.hm)wildN[u.t]=(wildN[u.t]||0)+1}return n};
const homeOf=(s,i)=>s.on.includes(tile[i])&&!own[i]&&!(s.wood&&obj[i]!=TREE&&obj[i]!=PINE&&![i-1,i+1,i-W,i+W].some(j=>obj[j]==TREE||obj[j]==PINE));
function herdAt(t,tries=60){const s=BEAST[t];for(let q=0;q<tries;q++){const x=1+ri(W-2),y=1+ri(H-2);if(!homeOf(s,idx(x,y)))continue;for(let n=0;n<s.gr;n++){const a=x+.5+(R()-.5)*2.4,b=y+.5+(R()-.5)*2.4;if(ok(a,b)){const u=spawn(t,a,b,2+ri(s.life/3|0));if(u)wildN[t]=(wildN[t]||0)+1}}return true}return false}
// โลกใหม่มีแต่สัตว์ เผ่าพันธุ์ต้องให้ผู้เล่นเสกเอง แต่ละชนิดอยู่ตามภูมิประเทศของมัน
function populate(){wildN={};for(const t in BEAST)if(isWild(+t))for(let q=0;q<BEAST[t].h0;q++)herdAt(+t,300)}
// ปีละครั้ง: ชนิดที่ใกล้หมดมีฝูงใหม่อพยพเข้ามา ครั้งละไม่เกินสี่ฝูง
function wildYear(){let n=tallyWild(),m=0;const L=Object.keys(BEAST).map(Number).filter(t=>isWild(t)&&(wildN[t]||0)<BEAST[t].gr*Math.max(2,BEAST[t].h0*.6));while(L.length&&m<4&&n<WILDCAP){const t=L.splice(ri(L.length),1)[0];if(herdAt(t))m++}}

// ---------- ฝน ----------
// กลุ่มเมฆฝนลอยไปทางขวาตามลม ดับไฟ ฟื้นดินไหม้ และทำให้นาที่โดนฝนได้ผลมากขึ้น
let rains=[];const WIND=.022;
const raining=(x,y)=>rains.some(c=>(x-c.x)**2+(y-c.y)**2<c.r*c.r*.8);
const newRain=x=>({x,y:8+R()*(H-16),r:8+R()*6,a:0,l:1300+ri(1400),s:ri(1e6)});
function weather(){for(const c of rains){c.x+=WIND;c.a++;c.l--}
 if(tick%10)return;if(rains.length<5&&R()<.03)rains.push(newRain(R()*W*.9));rains=rains.filter(c=>c.l>0&&c.x-c.r<W);
 for(const c of rains){if(c.a<60)continue;disk(c.x,c.y,c.r|0,i=>{if(fire[i])fire[i]=fire[i]>7?fire[i]-7:0;else if(tile[i]==BURNT&&R()<.02)setT(i,GRASS)})}}

// ---------- งานของคนเลี้ยงสัตว์ พราน และชาวประมง ----------
const findBeast=(v,r,test)=>{let b=null,q=1e9;const f=field(v);near(v.x+.5,v.y+.5,r,(o,d)=>{if(d<q&&isWild(o.t)&&!o.hm&&test(o)&&f[idx(o.x,o.y)]<60&&R()<.75){q=d;b=o}});return b};
// ริมน้ำที่เดินถึง ใช้ตกปลา ค้นใหม่เมื่อแผนที่เปลี่ยนและผ่านไปอย่างน้อย 5 ปี
function banks(v){if(!v.bk||v.bv!=ver&&tick>v.bt){v.bv=ver;v.bt=tick+300;const f=field(v);v.bk=[];for(let y=Math.max(1,v.y-15);y<Math.min(H-1,v.y+16);y++)for(let x=Math.max(1,v.x-15);x<Math.min(W-1,v.x+16);x++){const i=y*W+x;if(f[i]<32&&!isB(obj[i])&&obj[i]!=PEN&&[i-1,i+1,i-W,i+W].some(j=>tile[j]<=WATER))v.bk.push(i)}}return v.bk}
// คืน true เมื่อเลือกงานได้
function herding(u,v,k){const room=v.pens.find(i=>(penPop.get(i)||0)<4);
 if(room!==undefined&&R()<.6){const a=findBeast(v,24,o=>BEAST[o.t].tame&&o.age>1);if(a){job(u,'tame',idx(a.x,a.y));u.q=a;u.amt=room;return true}
  if((penPop.get(room)||0)<2&&v.food>v.pop*1.5+14){v.food-=10;const t=pick([4,4,8,9,10]);for(let q=0;q<2;q++){const b=spawn(t,room%W+1.8,(room/W|0)+1.4,2);if(b){b.hm=v.id;b.pen=room}}penPop.set(room,(penPop.get(room)||0)+2);return false}}
 const L=v.pens.filter(i=>penPop.get(i));if(L.length&&R()<(v.era?.9:.6)){job(u,'herd',pick(L)+W+1);return true}
 const a=(v.era<3||v.food<v.pop*2)&&findBeast(v,22,o=>isPrey(o.t)&&o.t!=15);if(a){job(u,'hunt',idx(a.x,a.y));u.q=a;return true}return false}
function chase(u,v,k,spd){const a=u.q;if(!a||a.hp<=0||a.hm||tick-u.jt>900||Math.hypot(a.x-v.x,a.y-v.y)>34){u.q=null;drop(u);return}const d=Math.hypot(a.x-u.x,a.y-u.y),hunt=u.j=='hunt';
 if(d>(hunt?3:1)){if(go(u,a.x,a.y,spd*1.2)<0){u.q=null;drop(u)}return}
 if(!hunt){if(!v.pens.includes(u.amt)||(penPop.get(u.amt)||0)>=PENCAP){u.q=null;drop(u);return}a.hm=v.id;a.pen=u.amt;a.sc=0;penPop.set(a.pen,(penPop.get(a.pen)||0)+1);u.q=null;u.res='food';u.amt=0;u.j='back';return}
 if(u.c>0)return;u.c=16;u.f=a.x<u.x?-1:1;fx.push({x:u.x,y:u.y-.5,X:a.x,Y:a.y-.3,l:6,s:'arrow'});hurt(a,7+R()*6);if(a.hp<=0){u.q=null;u.res='food';u.amt=BEAST[a.t].meat*(1+v.era*.1)*(boss(k,'herd')?1.15:1);u.j='back'}}
// ผลผลิตหนึ่งเที่ยวจากคอก: ยิ่งมีสัตว์มากยิ่งได้มาก คอกเต็มจึงเชือดบางตัว ขนและนมกลายเป็นสินค้า
function husband(u,v,k,m){const p=v.pens.find(i=>i+W+1==idx(u.gx,u.gy)),n=p===undefined?0:penPop.get(p)||0;let g=(3+n*1.4)*(.8+m*.2);if(v.era>0&&n)v.gd=(v.gd||0)+n*.04*m;
 if(n>=PENCAP-1&&R()<.3){const a=units.find(o=>o.pen==p&&o.hm==v.id&&o.hp>0&&o.age>2);if(a){a.hp=0;penPop.set(p,n-1);g+=BEAST[a.t].meat*1.3}}return g*(boss(k,'herd')?1.15:1)}
function penSpot(v,free){const r=6+Math.sqrt(v.houses.length+v.farms.length+v.sites.length*2)*1.15;for(let q=0;q<5;q++){const s=seek(v.x,v.y,r,i=>free(i)&&free(i+2)&&free(i+W+1));if(s&&s[0]<W-4&&s[1]<H-3&&penCells(idx(...s)).every(free))return s}}
