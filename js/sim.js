// ---------- ระบบจำลองโลก ----------
// พิกัดทุกค่าในไฟล์นี้เป็น "หน่วยช่อง" ไม่มีขนาดภาพเข้ามาเกี่ยว
// ไฟล์นี้เรียกออกไปหาฝั่งภาพ/เสียงผ่านฟังก์ชันเหล่านี้เท่านั้น: mark, worldChanged, snd, onNews, vfx
const W=192,H=128,N=W*H,R=Math.random,ri=n=>R()*n|0,pick=a=>a[ri(a.length)];
// ---------- ค่าคงที่ ----------
const DEEP=0,WATER=1,SAND=2,GRASS=3,HILL=4,MOUNT=5,SNOW=6,LAVA=7,BURNT=8;
const TREE=1,PINE=2,HOUSE=3,FARM=4,RUIN=5;
const walk=[0,0,1,1,1,0,1,0,1];
const RACES=[
 {n:'มนุษย์',skin:'#f0b98d',hair:'#5a3521',hp:50,dmg:6,life:75,wall:'#d9b98a',roof:'#b8452f',a:['อยุ','ศรี','นคร','พิม','วัง','ชัย','ธน','ลพ'],b:['ธานี','บุรี','เวียง','นคร','ทอง','พล'],p:['แสน','คำ','บุญ','ทอง','จันทร์','ชัย','แก้ว','พลอย']},
 {n:'ออร์ค',skin:'#79a548',hair:'#24301c',hp:70,dmg:9,life:55,wall:'#6b4a32',roof:'#3f3027',a:['กรอม','ดุร','มอก','ซูก','กาซ'],b:['ฮาร์','โกร','ทัก','รัค'],p:['กรุก','มอร์','ซาก','ดูก','ราซ','บอล์ก']},
 {n:'เอลฟ์',skin:'#ffdfc0',hair:'#f3d45c',hp:45,dmg:7,life:140,wall:'#e6e0c4',roof:'#3f8f74',a:['เอล','ลิน','ซิล','อารา','เฟ'],b:['ดอร์','เวน','เรียล','มิธ'],p:['ลีอา','เอริน','ฟาเอล','ซิลวา','ธารา','นิม']},
 {n:'คนแคระ',skin:'#e0a276',hair:'#c9601f',hp:65,dmg:7,life:110,wall:'#99959b',roof:'#5a6278',a:['คาซ','ดัน','โบร','ธอร์','กิม'],b:['มอร์','กริม','ดูร์','ฮัล'],p:['บอริน','ดวาล','โธริ','กิมลา','บรอก','ดูรา']}];
const BEAST={4:{n:'แกะ',hp:15,dmg:0,life:16},5:{n:'หมาป่า',hp:35,dmg:7,life:22},6:{n:'ซอมบี้',hp:45,dmg:7,life:60},7:{n:'มังกร',hp:900,dmg:45,life:900}};
const KC=['#e2483d','#3f7be0','#f0b429','#9a54d6','#22a89a','#ef7fb4','#f2f2ea','#7a4a2a','#a8d63a','#ff8a2b','#54c8ee','#353b52'];
const spec=t=>t<4?RACES[t]:BEAST[t];
// ---------- สถานะโลก ----------
let tile,obj,own,fire,units,V,K,tick,nid,ver,log,wname,tors,fx,parts,meteors,bolts,shake=0,flash=0,speed=1,terrDirty=true,flagDirty;
const idx=(x,y)=>(y|0)*W+(x|0),inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H,year=()=>1+(tick/60|0);
const ok=(x,y)=>inb(x,y)&&walk[tile[idx(x,y)]];
function reset(){tile=new Uint8Array(N);obj=new Uint8Array(N);own=new Uint16Array(N);fire=new Uint8Array(N);units=[];V=new Map;K=new Map;tick=0;nid=1;ver=1;log=[];tors=[];parts=[];meteors=[];bolts=[];fx=[]}
function say(s,x,y){log.unshift({yr:year(),s});log.length>80&&log.pop();if(!quiet)onNews(s,x,y)}
let quiet=true;
// ---------- สร้างแผนที่ ----------
function noise(){const g=new Float32Array(65536).map(R),h=(x,y)=>g[(x&255)+(y&255)*256],s=t=>t*t*(3-2*t);
 const v=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=s(x-a),w=s(y-b);return (h(a,b)*(1-u)+h(a+1,b)*u)*(1-w)+(h(a,b+1)*(1-u)+h(a+1,b+1)*u)*w};
 return (x,y)=>v(x,y)*.52+v(x*2.1,y*2.1)*.27+v(x*4.3,y*4.3)*.14+v(x*9,y*9)*.07}
function generate(kind,life){reset();const a=noise(),m=noise(),f=kind=='islands'?.055:kind=='pangaea'?.026:.034;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,dx=(x/W-.5)*2,dy=(y/H-.5)*2,e=Math.max(Math.abs(dx),Math.abs(dy)),d=Math.hypot(dx,dy);
  let h=a(x*f,y*f)-Math.max(0,e-.72)*1.5;if(kind=='pangaea')h+=.2-d*.34;if(kind=='flat'){tile[i]=e>.9?WATER:GRASS;continue}if(kind=='ocean')h=0;
  const cold=y<14+a(x*.08,9)*14&&h>.47;
  tile[i]=h<.39?DEEP:h<.46?WATER:h<.49?SAND:h<.64?(cold?SNOW:GRASS):h<.7?HILL:h<.79?MOUNT:SNOW;
  const w=m(x*.07,y*.07);if((tile[i]==GRASS||cold&&tile[i]==SNOW)&&w>.52&&R()<(w-.45)*4)obj[i]=cold||y<36?PINE:TREE}
 const A=['เอเธ','มิรา','โซลา','นารา','เวลา','ออโร'],B=['เรีย','วิน','เทีย','ดิส','นา'];wname='โลก'+pick(A)+pick(B);
 if(life)populate();ver++;worldChanged()}
function populate(){const spots=[];for(let r=0;r<4;r++)for(let n=0;n<2;n++){for(let q=0;q<900;q++){const x=8+ri(W-16),y=8+ri(H-16),far=q<600?26:12;if(tile[idx(x,y)]!=GRASS||spots.some(s=>Math.hypot(s[0]-x,s[1]-y)<far))continue;let g=0;for(let a=-4;a<5;a++)for(let b=-4;b<5;b++)g+=tile[idx(x+a,y+b)]==GRASS;if(g<60)continue;spots.push([x,y]);for(let j=0;j<7;j++)spawn(r,x+R(),y+R(),14+ri(12));break}}
 for(let q=0,c=0;q<4000&&c<60;q++){const x=ri(W),y=ri(H);if(tile[idx(x,y)]==GRASS){spawn(c<48?4:5,x+.5,y+.5,3);c++}}}
// ---------- สิ่งมีชีวิต ----------
function spawn(t,x,y,age=0,v=0){if(units.length>=1400)return;const s=spec(t),u={id:nid++,t,x,y,rx:x,ry:y,hp:s.hp,m:s.hp,age,v,j:'',w:0,tx:-1,ty:-1,c:0,k:0,sick:0,f:1,e:null,nm:t<4?pick(s.p):s.n,lv:1};units.push(u);return u}
const G=8,GW=W/G,GH=H/G;let grid=Array.from({length:GW*GH},()=>[]);
function regrid(){for(const g of grid)g.length=0;for(const u of units){const c=grid[(Math.min(H-1,Math.max(0,u.y))/G|0)*GW+(Math.min(W-1,Math.max(0,u.x))/G|0)];c.push(u)}}
function near(x,y,r,fn){const a=Math.max(0,(x-r)/G|0),b=Math.min(GW-1,(x+r)/G|0),c=Math.max(0,(y-r)/G|0),d=Math.min(GH-1,(y+r)/G|0);for(let j=c;j<=d;j++)for(let i=a;i<=b;i++)for(const u of grid[j*GW+i])if(u.hp>0){const q=(u.x-x)**2+(u.y-y)**2;if(q<=r*r)fn(u,q)}}
const kOf=u=>u.v&&V.get(u.v)?.k||0;
function hostile(a,b){if(a.t==b.t&&a.t>3)return false;if(a.t==4)return false;if(a.t==5)return b.t==4||b.t<4;if(a.t>5)return true;if(b.t>4)return true;if(b.t==4)return false;const p=kOf(a),q=kOf(b);return p&&q&&p!=q&&!!K.get(p)?.war[q]}
function go(u,x,y,s){const dx=x-u.x,dy=y-u.y,d=Math.hypot(dx,dy);if(d<s+.05)return 1;const vx=dx/d*s,vy=dy/d*s;if(Math.abs(dx)>.1)u.f=dx<0?-1:1;
 if(u.t==7||ok(u.x+vx,u.y+vy)){u.x+=vx;u.y+=vy}else if(ok(u.x+vx,u.y)&&Math.abs(vx)>s*.3)u.x+=vx;else if(ok(u.x,u.y+vy)&&Math.abs(vy)>s*.3)u.y+=vy;else return -1;return 0}
function roam(u,s,r=6){if(u.tx<0){if(R()<.03){const x=u.x+(R()-.5)*2*r,y=u.y+(R()-.5)*2*r;if(u.t==7?inb(x,y):ok(x,y)){u.tx=x;u.ty=y}}}else if(go(u,u.tx,u.ty,s))u.tx=-1}
// แผนที่ระยะทางของหมู่บ้าน ใช้เดินทางไกล
let bud=0;const queue=new Int32Array(N);
function field(v){if(v.fd&&(v.fv==ver||bud<=0))return v.fd;bud--;v.fv=ver;const f=v.fd||(v.fd=new Uint16Array(N));f.fill(65535);let h=0,t=0,s=idx(v.x,v.y);f[s]=0;queue[t++]=s;while(h<t){const i=queue[h++],x=i%W,d=f[i]+1;const p=j=>{if(f[j]==65535&&walk[tile[j]]){f[j]=d;queue[t++]=j}};x&&p(i-1);x<W-1&&p(i+1);i>=W&&p(i-W);i<N-W&&p(i+W)}return f}
function travel(u,v,s){const f=field(v),i=idx(u.x,u.y);if(f[i]==65535)return -1;if(f[i]<2)return 1;let b=i,x=i%W;for(const j of [x?i-1:i,x<W-1?i+1:i,i-W,i+W])if(j>=0&&j<N&&f[j]<f[b])b=j;const r=go(u,b%W+.5,(b/W|0)+.5,s);return r<0?(u.x=x+.5,u.y=(i/W|0)+.5,0):0}
function hurt(u,d,by){if(u.hp<=0)return;u.hp-=d;puff(u.x,u.y-.4,'#c22f2f',2);if(u.hp<=0&&by){by.k++;if(by.k%3==0){by.lv++;by.m+=8;by.hp=Math.min(by.m,by.hp+20)}if(by.t==6&&u.t<4){const z=spawn(6,u.x,u.y);if(z)z.nm='ซอมบี้'+u.nm}if(by.t<4&&by.v&&u.t==4)V.get(by.v).food+=8}}
function foe(u,r){let b=null,q=1e9;near(u.x,u.y,r,(o,d)=>{if(d<q&&o!=u&&hostile(u,o)){q=d;b=o}});return b}
function seek(cx,cy,r,test){for(let q=0;q<26;q++){const x=cx+(R()-.5)*2*r|0,y=cy+(R()-.5)*2*r|0;if(inb(x,y)&&test(idx(x,y)))return[x,y]}}
function live(u){const s=spec(u.t);if((tick+u.id)%60==0){u.age++;if(u.age>s.life*(.85+(u.id%30)/100))u.hp=0;else if(u.hp<u.m)u.hp=Math.min(u.m,u.hp+3);if(u.sick){hurt(u,6);near(u.x,u.y,2.2,o=>{if(!o.sick&&!o.imm&&o.t!=6&&o.t!=7&&R()<.35)o.sick=1});if(R()<.09){u.sick=0;u.imm=1}}}
 if(u.hp<=0)return;const ti=idx(u.x,u.y);
 if(u.t!=7){const t=tile[ti];if(!walk[t]){hurt(u,t==LAVA?8:t==MOUNT?0:.6);const p=seek(u.x,u.y,3,i=>walk[tile[i]]);if(p){const d=Math.hypot(p[0]+.5-u.x,p[1]+.5-u.y)||1;u.x+=(p[0]+.5-u.x)/d*.05;u.y+=(p[1]+.5-u.y)/d*.05}return}if(fire[ti])hurt(u,.7)}
 if((tick+u.id)%12==0||u.e&&u.e.hp<=0){u.e=u.t==4||u.t<4&&u.age<8?null:foe(u,u.t==7?9:u.t==6?7:5)}
 const spd=u.t==7?.11:u.t==5?.07:u.t==6?.035:u.age<8&&u.t<4?.045:.055;
 if(u.e){const e=u.e,d=Math.hypot(e.x-u.x,e.y-u.y);if(d>(u.t==7?4:u.t==2?3.2:1.1)){if(go(u,e.x,e.y,spd*1.15)<0)u.e=null}else if(u.c<=0){u.c=16;u.f=e.x<u.x?-1:1;if(u.t==7){breathe(u,e)}else{if(u.t==2)fx.push({x:u.x,y:u.y-.5,X:e.x,Y:e.y-.4,l:6,c:'#fff3c0'});hurt(e,s.dmg*(.7+R()*.6)+u.lv,u);if(!e.e&&e.t!=4&&e.age>=8)e.e=u}}u.c--;return}
 u.c--;
 if(u.t==7){roam(u,spd,26);if(R()<.004&&obj[ti])ignite(ti);return}
 if(u.t>3){roam(u,spd*.6);if(u.t==4&&u.age>2&&R()<.0009){let n=0;near(u.x,u.y,7,o=>n+=o.t==4);if(n<7)spawn(4,u.x,u.y)}if(u.t==5&&u.k>1&&R()<.0012){u.k=0;spawn(5,u.x,u.y)}return}
 // ชาวบ้าน
 const v=V.get(u.v);if(!v){u.v=0;settle(u,spd);return}
 if(u.age<8){roamHome(u,v,spd,4);return}
 if(u.j=='army'){const t=V.get(u.g);if(!t||t.k==v.k||!K.get(v.k).war[t.k]){u.j='';return}const r=travel(u,t,spd);if(r<0)u.j='';else if(Math.hypot(u.x-t.x,u.y-t.y)<5){t.siege=(t.siege||0)+1;t.by=v.k;roam(u,spd,2);if(R()<.004){const p=seek(t.x,t.y,5,i=>obj[i]==HOUSE);p&&ignite(idx(...p))}}return}
 if(u.j=='settle'){if(go(u,u.gx+.5,u.gy+.5,spd)){const near=[...V.values()].some(o=>Math.hypot(o.x-u.x,o.y-u.y)<12&&o.id!=u.v),vv=[...V.values()].find(o=>o.k==v.k&&o.id!=v.id&&Math.hypot(o.x-u.x,o.y-u.y)<8);if(vv)u.v=vv.id;else if(!near&&tile[idx(u.x,u.y)]==GRASS)found(u,v.k);u.j=''}return}
 if(u.j=='back'){const r=Math.hypot(v.x-u.x,v.y-u.y)<6?go(u,v.x+.5,v.y+1,spd):travel(u,v,spd);if(r){if(r>0)v[u.res]+=u.amt;u.j='';u.w=20}return}
 if(u.j){if(u.w>0){if(--u.w%16==0)puff(u.gx+.5,u.gy+.3,u.j=='wood'?'#b98a54':u.j=='stone'?'#c9c5cc':'#f0d264',2);if(!u.w){const i=idx(u.gx,u.gy);if(u.j=='wood'){if(obj[i]==TREE||obj[i]==PINE){setO(i,0);u.res='wood';u.amt=4}else{u.j='';return}}else if(u.j=='stone'){u.res='stone';u.amt=3}else{u.res='food';u.amt=obj[i]==FARM?9:4}u.j='back'}return}
  const d=Math.hypot(u.gx+.5-u.x,u.gy+.5-u.y);if(d<1.3)u.w=u.j=='farm'?50:70;else if(go(u,u.gx+.5,u.gy+.5,spd)<0)u.j='';return}
 if(u.w>0){u.w--;roamHome(u,v,spd,5);return}
 u.w=30+ri(50);const n=v.pop||1,want=v.food<n*2.5?'farm':v.wood<14?'wood':v.stone<12&&R()<.4?'stone':R()<.5?'farm':'wood';
 const p=want=='farm'?(v.farms?.length&&R()<.85?(i=>[i%W,i/W|0])(pick(v.farms)):seek(v.x,v.y,8,i=>tile[i]==GRASS&&!obj[i])):want=='wood'?seek(v.x,v.y,13,i=>obj[i]==TREE||obj[i]==PINE):seek(v.x,v.y,14,i=>tile[i]==HILL||tile[i]==MOUNT);
 if(p){u.j=want;u.gx=p[0];u.gy=p[1];u.w=0}}
function roamHome(u,v,s,r){if(Math.hypot(u.x-v.x,u.y-v.y)>r+5){if(travel(u,v,s)<0){u.v=0}u.tx=-1}else roam(u,s*.7,r)}
function settle(u,s){if((tick+u.id)%40==0){let b=null,q=20;for(const v of V.values())if(v.r==u.t){const d=Math.hypot(v.x-u.x,v.y-u.y);if(d<q&&field(v)[idx(u.x,u.y)]<60){q=d;b=v}}if(b){u.v=b.id;return}if(u.age>=8&&[GRASS,SNOW,SAND].includes(tile[idx(u.x,u.y)])&&![...V.values()].some(v=>Math.hypot(v.x-u.x,v.y-u.y)<9)){found(u);return}}roam(u,s)}
// ---------- หมู่บ้านและอาณาจักร ----------
function found(u,k){const r=RACES[u.t];let kd=K.get(k);const nm=pick(r.a)+pick(r.b);if(!kd){const used=[...K.values()].map(o=>o.c),free=KC.filter(c=>!used.includes(c));kd={id:nid++,r:u.t,n:nm,c:pick(free.length?free:KC),rel:{},war:{},born:year(),king:u.nm};K.set(kd.id,kd);say('ก่อตั้งอาณาจักร'+nm+' ('+r.n+')',u.x,u.y)}
 const v={id:nid++,k:kd.id,r:u.t,x:u.x|0,y:u.y|0,n:nm,food:26,wood:12,stone:0,houses:[],farms:[],pop:1,t0:tick};V.set(v.id,v);setO(idx(v.x,v.y),0);u.v=v.id;claim(v,v.x,v.y,4);return v}
function claim(v,cx,cy,r){for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if(inb(x,y)&&(x-cx)**2+(y-cy)**2<=r*r+1){const i=y*W+x;if(!own[i]&&tile[i]>WATER)own[i]=v.id}terrDirty=true}
function fall(v){for(let i=0;i<N;i++)if(own[i]==v.id){own[i]=0;if(obj[i]==HOUSE)setO(i,RUIN);if(obj[i]==FARM)setO(i,0)}V.delete(v.id);terrDirty=true;const k=K.get(v.k);if(k&&![...V.values()].some(o=>o.k==v.k))endK(k,v)}
function endK(k,v){K.delete(k.id);for(const o of K.values()){delete o.war[k.id];delete o.rel[k.id]}say('อาณาจักร'+k.n+'ล่มสลาย',v.x,v.y)}
function count(){for(const v of V.values()){v.pop=0;v.adult=0}for(const u of units){const v=V.get(u.v);if(v&&u.hp>0){v.pop++;if(u.age>=8)v.adult++}}}
function townTick(v){if(!v.pop){fall(v);return}if(!walk[tile[idx(v.x,v.y)]]){fall(v);return}
 v.houses=v.houses.filter(i=>obj[i]==HOUSE&&own[i]==v.id);v.farms=v.farms.filter(i=>obj[i]==FARM&&own[i]==v.id);
 v.food-=v.pop*.14;if(v.food<0){v.food=0;if(R()<.3){const u=units.find(u=>u.v==v.id&&u.hp>0);u&&hurt(u,12)}}
 const cap=6+v.houses.length*4;
 if(v.pop<cap&&v.food>v.pop*1.2&&v.adult>1&&R()<.55){v.food-=4;spawn(v.r,v.x+.5+R(),v.y+1,0,v.id)}
 const spot=()=>{const r=3+Math.sqrt(v.houses.length+v.farms.length)*1.1;return seek(v.x,v.y,r+1,i=>(own[i]==v.id)&&!obj[i]&&!fire[i]&&[GRASS,SAND,SNOW,BURNT].includes(tile[i])&&Math.abs(i%W-v.x)+Math.abs((i/W|0)-v.y)>2)};
 if(v.farms.length<v.pop*.45){const p=spot();if(p){const i=idx(...p);setO(i,FARM);v.farms.push(i)}}
 if(v.wood>=10&&v.pop>cap-5&&v.houses.length<30){const p=spot();if(p){const i=idx(...p);v.wood-=10;setO(i,HOUSE);v.houses.push(i);claim(v,p[0],p[1],4)}}
 if(v.pop>=20&&v.adult>9&&V.size<44&&R()<.07){const f=field(v),s=seek(v.x,v.y,30,i=>tile[i]==GRASS&&!own[i]&&f[i]<70&&f[i]>13);if(s&&![...V.values()].some(o=>Math.hypot(o.x-s[0],o.y-s[1])<13)){let n=0;for(const u of units)if(u.v==v.id&&u.age>=8&&!u.e&&n<4){n++;u.j='settle';u.gx=s[0];u.gy=s[1]}}}
 // การยึดเมือง
 if(v.siege>25){let d=0;near(v.x,v.y,6,o=>{if(o.v==v.id&&o.age>=8)d++});if(d<2&&K.has(v.by)){const old=K.get(v.k),nw=K.get(v.by);v.k=v.by;say(nw.n+'ยึดเมือง'+v.n+'จาก'+old.n,v.x,v.y);terrDirty=true;if(![...V.values()].some(o=>o.k==old.id))endK(old,v)}}v.siege=0;
 const k=K.get(v.k),en=Object.keys(k.war);if(en.length&&v.adult>5&&R()<.3){const f=field(v);let b=null,q=200;for(const o of V.values())if(k.war[o.k]){const d=f[idx(o.x,o.y)];if(d<q){q=d;b=o}}if(b){let n=v.adult*.55|0;for(const u of units)if(n>0&&u.v==v.id&&u.age>=8){if(u.j!='army'){u.j='army';u.g=b.id}n--}}}}
function war(a,b){if(a==b||a.war[b.id])return;a.war[b.id]=b.war[a.id]=year();const v=[...V.values()].find(o=>o.k==b.id);say(a.n+'ประกาศสงครามกับ'+b.n,v?.x,v?.y)}
function peace(a,b){if(!a.war[b.id])return;delete a.war[b.id];delete b.war[a.id];a.rel[b.id]=b.rel[a.id]=20;say(a.n+'ทำสัญญาสันติภาพกับ'+b.n)}
function kDist(a,b){let q=999;for(const p of V.values())if(p.k==a.id)for(const r of V.values())if(r.k==b.id)q=Math.min(q,Math.hypot(p.x-r.x,p.y-r.y));return q}
function politics(){const L=[...K.values()];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(a.war[b.id]){if(year()-a.war[b.id]>25&&R()<.12)peace(a,b);continue}if(kDist(a,b)>55)continue;let r=(a.rel[b.id]||0)+(R()*9-4.7)+(a.r==b.r?.8:-.5)-(a.r==1||b.r==1?.8:0);r=Math.max(-100,Math.min(100,r));a.rel[b.id]=b.rel[a.id]=r;if(r<-55&&R()<.2)war(a,b)}
 for(const k of L){const vs=[...V.values()].filter(v=>v.k==k.id);if(vs.length>4&&R()<.015){const v=vs[vs.length-1],free=KC.filter(c=>!L.some(o=>o.c==c)),n={id:nid++,r:v.r,n:v.n,c:pick(free.length?free:KC),rel:{},war:{},born:year(),king:pick(RACES[v.r].p)};K.set(n.id,n);v.k=n.id;for(const o of vs)if(o!=v&&o!=vs[0]&&Math.hypot(o.x-v.x,o.y-v.y)<30)o.k=n.id;for(const o of V.values())if(o.k==n.id){o.food+=60;for(const u of units)if(u.v==o.id&&u.j=='army')u.j=''}terrDirty=true;say(v.n+'ก่อกบฏแยกจาก'+k.n,v.x,v.y);war(k,n)}}}
// ---------- พลังและภัยพิบัติ ----------
function setT(i,t){if(tile[i]==t)return;tile[i]=t;ver++;if(t<=WATER||t==LAVA||t==MOUNT){obj[i]=0;fire[i]=0;if(own[i]){own[i]=0;terrDirty=true}}else if(obj[i]==FARM&&t!=GRASS)obj[i]=0;mark(i,1)}
function setO(i,o){if(obj[i]!=o){obj[i]=o;mark(i)}}
function ignite(i){if(tile[i]>WATER&&tile[i]!=LAVA&&tile[i]!=MOUNT&&!fire[i])fire[i]=obj[i]==HOUSE?22:obj[i]?14:5}
function disk(cx,cy,r,fn){cx|=0;cy|=0;for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if(inb(x,y)&&(x-cx)**2+(y-cy)**2<=r*r+.8)fn(y*W+x,Math.hypot(x-cx,y-cy))}
function puff(x,y,c,n,p=.06){if(parts.length>600||quiet)return;while(n--)parts.push({x,y,vx:(R()-.5)*p*2,vy:-R()*p,l:14+ri(18),c})}
function boom(x,y,r,d){vfx('boom',x,y,r);disk(x,y,r,(i,q)=>{if(obj[i])setO(i,0);if(tile[i]>WATER&&q<r*.35)setT(i,R()<.3?LAVA:BURNT);else if(tile[i]>WATER&&tile[i]!=MOUNT||tile[i]==MOUNT&&q<r*.6)setT(i,BURNT);if(q>r*.6)R()<.35&&ignite(i)});regrid();near(x,y,r+1.5,u=>hurt(u,d*(1-Math.hypot(u.x-x,u.y-y)/(r+3))));puff(x,y,'#ffb02e',40,.35);puff(x,y,'#5b524d',30,.25);shake=calm?0:Math.min(14,r*1.6);snd(r>6?1.4:.7,120)}
function bolt(x,y){bolts.push({x,y,l:9,s:Array.from({length:7},()=>(R()-.5)*2)});disk(x,y,1,i=>ignite(i));regrid();near(x,y,1.8,u=>hurt(u,60));if(!calm)flash=.35;snd(.35,900)}
function quake(x,y){vfx('quake',x,y,8);shake=calm?0:16;snd(1.6,70);let a=R()*6.28,px=x,py=y;for(let s=0;s<36;s++){a+=(R()-.5)*.9;px+=Math.cos(a);py+=Math.sin(a);if(!inb(px,py))break;const i=idx(px,py);if(tile[i]>WATER)setT(i,R()<.18?LAVA:R()<.4?WATER:HILL)}disk(x,y,14,i=>{if(obj[i]==HOUSE&&R()<.6)setO(i,RUIN);if((obj[i]==TREE)&&R()<.2)setO(i,0)});near(x,y,14,u=>hurt(u,ri(30)))}
function breathe(u,e){for(let q=0;q<7;q++){const a=q/6,x=u.x+(e.x-u.x)*a,y=u.y+(e.y-u.y)*a;puff(x,y,pick(['#ff6a1f','#ffd23e']),4,.12);if(inb(x,y)&&q>2)ignite(idx(x,y))}near(e.x,e.y,1.6,o=>o!=u&&hurt(o,45,u))}
function env(){// ไฟ ลาวา ป่า
 for(let i=tick%4;i<N;i+=4){if(fire[i]){const x=i%W;if(R()<.35)puff(x+R(),(i/W|0)+.2,pick(['#ff6a1f','#ffd23e','#57504c']),1);for(const j of [x?i-1:i,x<W-1?i+1:i,i-W,i+W])if(j>=0&&j<N&&!fire[j]&&(obj[j]&&obj[j]!=RUIN?R()<.05:tile[j]==GRASS&&R()<.006))ignite(j);if(!--fire[i]){if(obj[i])setO(i,obj[i]==HOUSE?RUIN:0);if(tile[i]==GRASS)setT(i,BURNT)}}
  else if(tile[i]==LAVA){const x=i%W;if(R()<.004){setT(i,HILL);continue}for(const j of [x?i-1:i,x<W-1?i+1:i,i-W,i+W])if(j>=0&&j<N){if(tile[j]<=WATER&&R()<.05){setT(i,HILL);break}ignite(j)}}}
 for(let q=0;q<14;q++){const i=ri(N);if(tile[i]==BURNT&&!fire[i]&&R()<.5)setT(i,GRASS);else if(obj[i]==RUIN&&R()<.2)setO(i,0);else if(tile[i]==GRASS&&!obj[i]&&!own[i]&&R()<.12){const j=i+pick([-1,1,-W,W]);if(obj[j]==TREE||obj[j]==PINE)setO(i,obj[j])}else if(tile[i]==GRASS&&!obj[i]&&own[i]&&R()<.05){const j=i+pick([-1,1,-W,W]);if(obj[j]==TREE)setO(i,TREE)}}}
function step(){tick++;bud=2;regrid();for(const u of units)if(u.hp>0)live(u);if(tick%10==0){let d=0;for(const u of units)if(u.hp<=0)d++;if(d)units=units.filter(u=>u.hp>0)}
 env();
 if(tick%30==0){count();for(const v of [...V.values()])if(V.has(v.id)&&K.has(v.k))townTick(v)}
 if(tick%60==0){politics();if(K.size&&units.filter(u=>u.t==4).length<14){const x=ri(W),y=ri(H),i=y*W+x;if(tile[i]==GRASS&&!own[i])for(let q=0;q<3;q++)spawn(4,x+.5,y+.5,3)}}
 for(const t of tors){t.l--;t.a+=(R()-.5)*.4;t.x+=Math.cos(t.a)*.09;t.y+=Math.sin(t.a)*.09;if(!inb(t.x,t.y)){t.l=0;continue}disk(t.x,t.y,2,i=>{if(obj[i]&&R()<.25)setO(i,0);fire[i]=0});near(t.x,t.y,2.6,u=>{u.x=Math.max(1,Math.min(W-2,u.x+(R()-.5)*1.2));u.y=Math.max(1,Math.min(H-2,u.y+(R()-.5)*1.2));hurt(u,1.4)});puff(t.x,t.y,'#cfd6d8',2,.2)}tors=tors.filter(t=>t.l>0);
 for(const m of meteors)if(--m.l<=0)boom(m.x,m.y,m.r,m.d);meteors=meteors.filter(m=>m.l>0)}
