// ---------- ระบบจำลองโลก ----------
// พิกัดทุกค่าในไฟล์นี้เป็น "หน่วยช่อง" ไม่มีขนาดภาพเข้ามาเกี่ยว
// ไฟล์นี้ดูแลแผนที่ สิ่งมีชีวิตพื้นฐาน และภัยพิบัติ ส่วนสังคมอยู่ใน society.js การทูตใน diplomacy.js พาหนะใน rides.js
// ระบบจำลองเรียกออกไปหาฝั่งภาพ/เสียงผ่านฟังก์ชันเหล่านี้เท่านั้น: mark, worldChanged, snd, onNews, vfx
const W=192,H=128,N=W*H,R=Math.random,ri=n=>R()*n|0,pick=a=>a[ri(a.length)];
// ---------- ค่าคงที่ ----------
const DEEP=0,WATER=1,SAND=2,GRASS=3,HILL=4,MOUNT=5,SNOW=6,LAVA=7,BURNT=8;
const TREE=1,PINE=2,HOUSE=3,FARM=4,RUIN=5,PEN=13; // 6-12 คืออาคารใน eras.js
const walk=[0,0,1,1,1,0,1,0,1];
const RACES=[
 {n:'มนุษย์',skin:'#f0b98d',hair:'#5a3521',hp:50,dmg:6,life:75,wall:'#d9b98a',roof:'#b8452f',a:['อยุ','ศรี','นคร','พิม','วัง','ชัย','ธน','ลพ'],b:['ธานี','บุรี','เวียง','นคร','ทอง','พล'],p:['แสน','คำ','บุญ','ทอง','จันทร์','ชัย','แก้ว','พลอย']},
 {n:'ออร์ค',skin:'#79a548',hair:'#24301c',hp:70,dmg:9,life:55,wall:'#6b4a32',roof:'#3f3027',a:['กรอม','ดุร','มอก','ซูก','กาซ'],b:['ฮาร์','โกร','ทัก','รัค'],p:['กรุก','มอร์','ซาก','ดูก','ราซ','บอล์ก']},
 {n:'เอลฟ์',skin:'#ffdfc0',hair:'#f3d45c',hp:45,dmg:7,life:140,wall:'#e6e0c4',roof:'#3f8f74',a:['เอล','ลิน','ซิล','อารา','เฟ'],b:['ดอร์','เวน','เรียล','มิธ'],p:['ลีอา','เอริน','ฟาเอล','ซิลวา','ธารา','นิม']},
 {n:'คนแคระ',skin:'#e0a276',hair:'#c9601f',hp:65,dmg:7,life:110,wall:'#99959b',roof:'#5a6278',a:['คาซ','ดัน','โบร','ธอร์','กิม'],b:['มอร์','กริม','ดูร์','ฮัล'],p:['บอริน','ดวาล','โธริ','กิมลา','บรอก','ดูรา']}];
// สัตว์: hunt = ชนิดที่ล่า, tame = เลี้ยงได้, meat = อาหารที่ได้, shy = ขี้กลัว (2 = กลัวคน), on = พื้นที่อยู่, wood = ต้องใกล้ป่า, gr = ตัวต่อฝูง, h0 = จำนวนฝูงตอนสร้างโลก, max = เพดานทั้งโลก
const BEAST={4:{n:'แกะ',hp:15,dmg:0,life:16,meat:8,tame:1,on:[GRASS,HILL],gr:4,h0:9,max:60},
 5:{n:'หมาป่า',hp:35,dmg:7,life:22,hunt:[4,8,9,10,11,12,16,17],sp:.07,on:[GRASS,SNOW],wood:1,gr:3,h0:4,max:22},
 6:{n:'ซอมบี้',hp:45,dmg:7,life:60,sp:.035},7:{n:'มังกร',hp:900,dmg:45,life:900,sp:.11},
 8:{n:'วัว',hp:40,dmg:0,life:20,meat:16,tame:1,sp:.045,on:[GRASS],gr:4,h0:6,max:44},
 9:{n:'หมู',hp:24,dmg:0,life:15,meat:12,tame:1,sp:.05,on:[GRASS],wood:1,gr:3,h0:6,max:40},
 10:{n:'ไก่',hp:6,dmg:0,life:9,meat:4,tame:1,sp:.05,on:[GRASS],gr:5,h0:6,max:46},
 11:{n:'กวาง',hp:26,dmg:0,life:18,meat:13,shy:2,sp:.066,on:[GRASS],wood:1,gr:4,h0:8,max:48},
 12:{n:'กระต่าย',hp:6,dmg:0,life:8,meat:4,shy:2,sp:.064,on:[GRASS,SNOW],gr:4,h0:9,max:50},
 13:{n:'จิ้งจอก',hp:18,dmg:4,life:14,hunt:[10,12],shy:2,sp:.066,on:[GRASS,SNOW],wood:1,gr:2,h0:4,max:16},
 14:{n:'หมี',hp:110,dmg:15,life:28,hunt:[11,9],sp:.052,on:[GRASS,HILL,SNOW],wood:1,gr:1,h0:7,max:14},
 15:{n:'ช้าง',hp:220,dmg:18,life:60,meat:40,sp:.04,on:[GRASS],gr:3,h0:3,max:16},
 16:{n:'ม้า',hp:38,dmg:0,life:24,meat:10,tame:1,shy:1,sp:.075,on:[GRASS],gr:4,h0:5,max:34},
 17:{n:'เพนกวิน',hp:14,dmg:0,life:16,meat:6,sp:.03,on:[SNOW],gr:6,h0:4,max:36}};
const KC=['#e2483d','#3f7be0','#f0b429','#9a54d6','#22a89a','#ef7fb4','#f2f2ea','#7a4a2a','#a8d63a','#ff8a2b','#54c8ee','#d9b98c'];
// ค่าสุ่มคงที่ 0..1 จากเลขสองตัว ใช้กับนิสัยและความเข้าใจผิดของผู้นำ เซฟแล้วโหลดได้ค่าเดิม
const whim=(a,b=0)=>{let h=Math.imul(a+11,374761393)+Math.imul(b+3,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const spec=t=>t<4?RACES[t]:BEAST[t];
// ---------- สถานะโลก ----------
let tile,obj,own,fire,ore,rides,units,V,K,tick,nid,ver,log,wname,tors,fx,parts,meteors,bolts,shake=0,flash=0,speed=1,terrDirty=true,flagDirty;
const idx=(x,y)=>(y|0)*W+(x|0),inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H,year=()=>1+(tick/60|0);
const ok=(x,y)=>inb(x,y)&&walk[tile[idx(x,y)]];
function reset(){tile=new Uint8Array(N);obj=new Uint8Array(N);own=new Uint16Array(N);fire=new Uint8Array(N);ore=new Uint8Array(N);rides=[];rains=[];inside.clear();penPop.clear();units=[];V=new Map;K=new Map;tick=0;nid=1;ver=1;log=[];tors=[];parts=[];meteors=[];bolts=[];fx=[]}
function say(s,x,y){log.unshift({yr:year(),s});log.length>80&&log.pop();if(!quiet)onNews(s,x,y)}
const note=(s,x,y)=>{const q=quiet;quiet=true;say(s,x,y);quiet=q}; // จดลงพงศาวดารโดยไม่เด้งข้อความ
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
 const A=['เอเธ','มิรา','โซลา','นารา','เวลา','ออโร'],B=['เรีย','วิน','เทีย','ดิส','นา'];const was=wname;do wname='โลก'+pick(A)+pick(B);while(wname==was);
 if(kind!='flat'&&kind!='ocean')seedOre();if(life){populate();for(let q=0;q<3;q++)rains.push(newRain(R()*W))}ver++;worldChanged()}
// โรยแร่เป็นสายสั้น ๆ: แร่โลหะอยู่แถบเนินและภูเขา บางส่วนโผล่กลางทุ่ง น้ำมันอยู่ที่ราบ
function seedOre(){const high=[],low=[];for(let i=0;i<N;i++){const t=tile[i];if(t==HILL||t==MOUNT)high.push(i);else if(t==GRASS||t==SAND||t==SNOW)low.push(i)}if(!low.length)return;
 const area=(high.length+low.length)/9000;for(const [o,n,h] of [[1,34,.6],[2,34,.6],[3,34,.65],[4,30,.7],[5,18,.7],[6,30,0],[7,16,.8]])for(let q=Math.max(3,n*area|0);q--;){let i=pick(high.length>40&&R()<h?high:low);for(let k=3+ri(4);k--;){const t=tile[i];if(t>WATER&&t!=LAVA&&!ore[i]&&obj[i]<HOUSE)ore[i]=o;const j=i+pick([-1,1,-W,W,W+1,-W-1]);if(j>=0&&j<N&&tile[j]>WATER)i=j}}}
// ---------- สิ่งมีชีวิต ----------
function spawn(t,x,y,age=0,v=0){if(units.length>=1400)return;const s=spec(t),u={id:nid++,t,x,y,rx:x,ry:y,hp:s.hp,m:s.hp,age,v,j:'',w:0,tx:-1,ty:-1,c:0,k:0,sick:0,f:1,e:null,nm:t<4?pick(s.p):s.n,lv:1,g:0,gx:0,gy:0,in:0,jt:0,pt:0,path:null,a:'',imm:0};if(t<4){u.sx=nid&1;u.kn=0;u.p='';u.er=0;u.ro=''}units.push(u);return u}
const G=8,GW=W/G,GH=H/G;let grid=Array.from({length:GW*GH},()=>[]);
function regrid(){for(const g of grid)g.length=0;for(const u of units){const c=grid[(Math.min(H-1,Math.max(0,u.y))/G|0)*GW+(Math.min(W-1,Math.max(0,u.x))/G|0)];c.push(u)}}
function near(x,y,r,fn){const a=Math.max(0,(x-r)/G|0),b=Math.min(GW-1,(x+r)/G|0),c=Math.max(0,(y-r)/G|0),d=Math.min(GH-1,(y+r)/G|0);for(let j=c;j<=d;j++)for(let i=a;i<=b;i++)for(const u of grid[j*GW+i])if(u.hp>0){const q=(u.x-x)**2+(u.y-y)**2;if(q<=r*r)fn(u,q)}}
const kOf=u=>u.v&&V.get(u.v)?.k||0;
function hostile(a,b){if(a.t==b.t&&a.t>3)return false;if(a.t==6||a.t==7)return true;if(a.t>3){const h=BEAST[a.t].hunt;return!!h&&(h.includes(b.t)||a.t==5&&b.t<4)}if(b.t>3)return b.t==5||b.t==6||b.t==7||b.t==14;const p=kOf(a),q=kOf(b);return p&&q&&p!=q&&!!K.get(p)?.war[q]}
function go(u,x,y,s){const dx=x-u.x,dy=y-u.y,d=Math.hypot(dx,dy);if(d<s+.05)return 1;const vx=dx/d*s,vy=dy/d*s;if(Math.abs(dx)>.1)u.f=dx<0?-1:1;
 if(u.t==7||ok(u.x+vx,u.y+vy)){u.x+=vx;u.y+=vy}else if(ok(u.x+vx,u.y)&&Math.abs(vx)>s*.3)u.x+=vx;else if(ok(u.x,u.y+vy)&&Math.abs(vy)>s*.3)u.y+=vy;else return -1;return 0}
function roam(u,s,r=6){if(u.tx<0){if(R()<.03){const x=u.x+(R()-.5)*2*r,y=u.y+(R()-.5)*2*r;if(u.t==7?inb(x,y):ok(x,y)){u.tx=x;u.ty=y}}}else if(go(u,u.tx,u.ty,s))u.tx=-1}
// แผนที่ระยะทางของหมู่บ้าน ใช้เดินทางไกล
let bud=0;const queue=new Int32Array(N);
function field(v){if(v.fd&&(v.fv==ver||bud<=0))return v.fd;bud--;v.fv=ver;const f=v.fd||(v.fd=new Uint16Array(N));f.fill(65535);let h=0,t=0,s=idx(v.x,v.y);f[s]=0;queue[t++]=s;while(h<t){const i=queue[h++],x=i%W,d=f[i]+1;const p=j=>{if(f[j]==65535&&walk[tile[j]]){f[j]=d;queue[t++]=j}};x&&p(i-1);x<W-1&&p(i+1);i>=W&&p(i-W);i<N-W&&p(i+W)}return f}
function travel(u,v,s){const f=field(v),i=idx(u.x,u.y);if(f[i]==65535)return -1;if(f[i]<2)return 1;let b=i,x=i%W;for(const j of [x?i-1:i,x<W-1?i+1:i,i-W,i+W])if(j>=0&&j<N&&f[j]<f[b])b=j;const r=go(u,b%W+.5,(b/W|0)+.5,s);return r<0?(u.x=x+.5,u.y=(i/W|0)+.5,0):0}
function hurt(u,d,by){if(u.hp<=0)return;const ar=u.t<4&&u.a&&ARMS[u.a].ar;if(ar)d*=ar;u.hp-=d;puff(u.x,u.y-.4,'#c22f2f',2);if(u.hp<=0&&by){by.k++;if(by.k%3==0){by.lv++;by.m+=8;by.hp=Math.min(by.m,by.hp+20)}if(by.t==6&&u.t<4){const z=spawn(6,u.x,u.y);if(z)z.nm='ซอมบี้'+u.nm}if(by.t<4&&by.v&&isWild(u.t))V.get(by.v).food+=BEAST[u.t].meat||0}}
function foe(u,r){let b=null,q=1e9;near(u.x,u.y,r,(o,d)=>{if(d<q&&o!=u&&!o.in&&hostile(u,o)){q=d;b=o}});return b}
function seek(cx,cy,r,test){for(let q=0;q<26;q++){const x=cx+(R()-.5)*2*r|0,y=cy+(R()-.5)*2*r|0;if(inb(x,y)&&test(idx(x,y)))return[x,y]}}
function live(u){const s=spec(u.t);if((tick+u.id)%60==0){u.age++;if(u.age>s.life*(.85+(u.id%30)/100))u.hp=0;else if(u.hp<u.m)u.hp=Math.min(u.m,u.hp+3);if(u.sick){hurt(u,6);near(u.x,u.y,2.2,o=>{if(!o.sick&&!o.imm&&o.t!=6&&o.t!=7&&R()<.35)o.sick=1});if(R()<.09){u.sick=0;u.imm=1}}}
 if(u.hp<=0)return;if(u.in){indoor(u);return}const ti=idx(u.x,u.y);
 if(u.t!=7){const t=tile[ti];if(!walk[t]){hurt(u,t==LAVA?8:t==MOUNT?0:.6);const p=seek(u.x,u.y,3,i=>walk[tile[i]]);if(p){const d=Math.hypot(p[0]+.5-u.x,p[1]+.5-u.y)||1;u.x+=(p[0]+.5-u.x)/d*.05;u.y+=(p[1]+.5-u.y)/d*.05}return}if(fire[ti])hurt(u,.7)}
 if((tick+u.id)%12==0||u.e&&u.e.hp<=0){u.e=isPrey(u.t)?(s.dmg&&u.e?.hp>0&&R()<.85?u.e:null):u.t<4&&u.age<ADULT?null:foe(u,u.t==7?9:u.t==6?7:u.a?Math.max(5,ARMS[u.a].r+1):5)}
 const A=u.t<4&&u.a?ARMS[u.a]:null,spd=u.t>3?s.sp||.055:u.age<ADULT?.045:.055*(A?.sp||1),rg=u.t==7?4:A?A.r:u.t==2&&eraOf(u)<3?3.2:1.1;
 if(u.e){const e=u.e,d=Math.hypot(e.x-u.x,e.y-u.y);if(d>rg){if(go(u,e.x,e.y,spd*1.15)<0)u.e=null}else if(u.c<=0){u.c=16;u.f=e.x<u.x?-1:1;if(u.t==7){breathe(u,e)}else{if(rg>2)fx.push({x:u.x,y:u.y-.5,X:e.x,Y:e.y-.4,l:6,s:A?.s||'arrow'});const dm=s.dmg*(A?A.d:1)*(.7+R()*.6)+u.lv;hurt(e,dm,u);if(A?.a){puff(e.x,e.y-.2,'#ffb02e',5,.16);near(e.x,e.y,A.a,o=>o!=e&&hostile(u,o)&&hurt(o,dm*.5,u))}if(!e.e&&(e.t>3?BEAST[e.t].dmg:e.age>=ADULT))e.e=u}}u.c--;return}
 u.c--;
 if(u.t==7){roam(u,spd,26);if(R()<.004&&obj[ti])ignite(ti);return}
 if(u.t>3){if(u.t==6)roam(u,spd*.6);else beast(u,spd);return}
 folk(u,spd)}
// ---------- พลังและภัยพิบัติ ----------
function setT(i,t){if(tile[i]==t)return;tile[i]=t;ver++;if(t<=WATER||t==LAVA)ore[i]=0;if(t<=WATER||t==LAVA||t==MOUNT){obj[i]=0;fire[i]=0;if(own[i]){own[i]=0;terrDirty=true}}else if((obj[i]==FARM||obj[i]==PEN)&&t!=GRASS)obj[i]=0;mark(i,1)}
function setO(i,o){if(obj[i]!=o){obj[i]=o;mark(i)}}
function ignite(i){if(tile[i]>WATER&&tile[i]!=LAVA&&tile[i]!=MOUNT&&!fire[i])fire[i]=isB(obj[i])?22:obj[i]?14:5}
function disk(cx,cy,r,fn){cx|=0;cy|=0;for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if(inb(x,y)&&(x-cx)**2+(y-cy)**2<=r*r+.8)fn(y*W+x,Math.hypot(x-cx,y-cy))}
function puff(x,y,c,n,p=.06){if(parts.length>600||quiet)return;while(n--)parts.push({x,y,vx:(R()-.5)*p*2,vy:-R()*p,l:14+ri(18),c})}
function boom(x,y,r,d){vfx('boom',x,y,r);disk(x,y,r,(i,q)=>{if(obj[i])setO(i,0);if(tile[i]>WATER&&q<r*.35)setT(i,R()<.3?LAVA:BURNT);else if(tile[i]>WATER&&tile[i]!=MOUNT||tile[i]==MOUNT&&q<r*.6)setT(i,BURNT);if(q>r*.6)R()<.35&&ignite(i)});regrid();near(x,y,r+1.5,u=>hurt(u,d*(1-Math.hypot(u.x-x,u.y-y)/(r+3))));puff(x,y,'#ffb02e',40,.35);puff(x,y,'#5b524d',30,.25);shake=calm?0:Math.min(14,r*1.6);snd(r>6?1.4:.7,120)}
function bolt(x,y){bolts.push({x,y,l:9,s:Array.from({length:7},()=>(R()-.5)*2)});disk(x,y,1,i=>ignite(i));regrid();near(x,y,1.8,u=>hurt(u,60));if(!calm)flash=.35;snd(.35,900)}
function quake(x,y){vfx('quake',x,y,8);shake=calm?0:16;snd(1.6,70);let a=R()*6.28,px=x,py=y;for(let s=0;s<36;s++){a+=(R()-.5)*.9;px+=Math.cos(a);py+=Math.sin(a);if(!inb(px,py))break;const i=idx(px,py);if(tile[i]>WATER)setT(i,R()<.18?LAVA:R()<.4?WATER:HILL)}disk(x,y,14,i=>{if(isB(obj[i])&&R()<.6)setO(i,RUIN);if((obj[i]==TREE)&&R()<.2)setO(i,0)});near(x,y,14,u=>hurt(u,ri(30)))}
function breathe(u,e){for(let q=0;q<7;q++){const a=q/6,x=u.x+(e.x-u.x)*a,y=u.y+(e.y-u.y)*a;puff(x,y,pick(['#ff6a1f','#ffd23e']),4,.12);if(inb(x,y)&&q>2)ignite(idx(x,y))}near(e.x,e.y,1.6,o=>o!=u&&hurt(o,45,u))}
function env(){// ไฟ ลาวา ป่า
 for(let i=tick%4;i<N;i+=4){if(fire[i]){const x=i%W;if(R()<.35)puff(x+R(),(i/W|0)+.2,pick(['#ff6a1f','#ffd23e','#57504c']),1);for(const j of [x?i-1:i,x<W-1?i+1:i,i-W,i+W])if(j>=0&&j<N&&!fire[j]&&(obj[j]&&obj[j]!=RUIN?R()<.05:tile[j]==GRASS&&R()<.006))ignite(j);if(!--fire[i]){if(obj[i])setO(i,isB(obj[i])?RUIN:0);if(tile[i]==GRASS)setT(i,BURNT)}}
  else if(tile[i]==LAVA){const x=i%W;if(R()<.004){setT(i,HILL);continue}for(const j of [x?i-1:i,x<W-1?i+1:i,i-W,i+W])if(j>=0&&j<N){if(tile[j]<=WATER&&R()<.05){setT(i,HILL);break}ignite(j)}}}
 for(let q=0;q<14;q++){const i=ri(N);if(tile[i]==BURNT&&!fire[i]&&R()<.5)setT(i,GRASS);else if(obj[i]==RUIN&&R()<.2)setO(i,0);else if(tile[i]==GRASS&&!obj[i]&&!ore[i]&&!own[i]&&R()<.12){const j=i+pick([-1,1,-W,W]);if(obj[j]==TREE||obj[j]==PINE)setO(i,obj[j])}else if(tile[i]==GRASS&&!obj[i]&&!ore[i]&&own[i]&&R()<.05){const j=i+pick([-1,1,-W,W]);if(obj[j]==TREE)setO(i,TREE)}}}
function step(){tick++;bud=2;sbud=1;if(tick&1)regrid();for(const u of units)if(u.hp>0)live(u);if(tick%10==0){let d=0;for(const u of units)if(u.hp<=0)d++;if(d)units=units.filter(u=>u.hp>0)}
 env();weather();rideStep();
 if(tick%30==0){count();for(const v of [...V.values()])if(V.has(v.id)&&K.has(v.k))townTick(v)}
 if(tick%60==0){yearly();wildYear()}
 for(const t of tors){t.l--;t.a+=(R()-.5)*.4;t.x+=Math.cos(t.a)*.09;t.y+=Math.sin(t.a)*.09;if(!inb(t.x,t.y)){t.l=0;continue}disk(t.x,t.y,2,i=>{if(obj[i]&&R()<.25)setO(i,0);fire[i]=0});near(t.x,t.y,2.6,u=>{u.x=Math.max(1,Math.min(W-2,u.x+(R()-.5)*1.2));u.y=Math.max(1,Math.min(H-2,u.y+(R()-.5)*1.2));hurt(u,1.4)});puff(t.x,t.y,'#cfd6d8',2,.2)}tors=tors.filter(t=>t.l>0);
 for(const m of meteors)if(--m.l<=0)boom(m.x,m.y,m.r,m.d);meteors=meteors.filter(m=>m.l>0)}
