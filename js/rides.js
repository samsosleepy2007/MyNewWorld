// ---------- เรือและเครื่องบิน ----------
// พาหนะไม่ใช่สิ่งมีชีวิต เก็บแยกใน rides: {id,k,v,x,y,f,st,g,w,hp}  k = boat เรือประมง/สินค้า, ship เรือรบ, plane โดยสาร, jet รบ
const RIDE={boat:{n:['','เรือพาย','เรือใบ','เรือสำเภา','เรือกลไฟ','เรือสินค้า','เรือไร้คนขับ'],s:.05,hp:60},ship:{n:['','','เรือรบไม้','เรือใบปืนใหญ่','เรือเกราะเหล็ก','เรือพิฆาต','เรือรบพลังงาน'],s:.06,hp:320},plane:{n:['','','','','','เครื่องบินโดยสาร','ยานขนส่ง'],s:.16,hp:120},jet:{n:['','','','','','เครื่องบินรบ','โดรนโจมตี'],s:.26,hp:150}};
const rideName=r=>RIDE[r.k].n[V.get(r.v)?.era??5]||RIDE[r.k].n[5]||'เรือ';
// น้ำผืนใหญ่พอไหม (นับไม่เกิน 40 ช่อง)
function sea(i){const seen=new Set([i]),q=[i];for(let h=0;h<q.length&&q.length<40;h++){const a=q[h],x=a%W;for(const j of [x?a-1:a,x<W-1?a+1:a,a-W,a+W])if(j>=0&&j<N&&!seen.has(j)&&tile[j]<=WATER){seen.add(j);q.push(j)}}return q.length>=40}
const dockOf=v=>{const p=v.sites.find(i=>obj[i]==PORT);if(p===undefined)return -1;return[p-1,p+1,p-W,p+W].find(j=>j>=0&&j<N&&tile[j]<=WATER)??-1};
const padOf=v=>v.sites.find(i=>obj[i]==AIR)??-1;
// ระยะทางน้ำไปยังท่าของเมือง ใช้ร่วมกันทุกลำ
let sbud=0;function seaField(v){if(v.sf&&(v.sv==ver||sbud<=0))return v.sf;const s=dockOf(v);if(s<0)return null;sbud--;v.sv=ver;const f=v.sf||(v.sf=new Uint16Array(N));f.fill(65535);let h=0,t=0;f[s]=0;queue[t++]=s;while(h<t){const i=queue[h++],x=i%W,d=f[i]+1;for(const j of [x?i-1:i,x<W-1?i+1:i,i-W,i+W])if(j>=0&&j<N&&f[j]==65535&&tile[j]<=WATER){f[j]=d;queue[t++]=j}}return f}
const wet=(x,y)=>inb(x,y)&&tile[idx(x,y)]<=WATER;
function sail(r,v,s){const f=seaField(v),i=idx(r.x,r.y);if(!f||f[i]==65535)return -1;if(f[i]<2)return 1;let b=i;const x=i%W;for(const j of [x?i-1:i,x<W-1?i+1:i,i-W,i+W])if(j>=0&&j<N&&f[j]<f[b])b=j;const X=b%W+.5,Y=(b/W|0)+.5,d=Math.hypot(X-r.x,Y-r.y)||1;if(Math.abs(X-r.x)>.2)r.f=X<r.x?-1:1;r.x+=(X-r.x)/d*Math.min(s,d);r.y+=(Y-r.y)/d*Math.min(s,d);return 0}
function drift(r,s){if(r.tx===undefined||r.tx<0){const a=R()*6.28,d=2+R()*5,x=r.x+Math.cos(a)*d,y=r.y+Math.sin(a)*d;if(wet(x,y)){r.tx=x;r.ty=y}return}const d=Math.hypot(r.tx-r.x,r.ty-r.y);if(d<s*2){r.tx=-1;return}const x=r.x+(r.tx-r.x)/d*s,y=r.y+(r.ty-r.y)/d*s;if(!wet(x,y)){r.tx=-1;return}if(Math.abs(r.tx-r.x)>.2)r.f=r.tx<r.x?-1:1;r.x=x;r.y=y}
function fly2(r,x,y,s){const d=Math.hypot(x-r.x,y-r.y);if(d<s*1.5)return 1;if(Math.abs(x-r.x)>.3)r.f=x<r.x?-1:1;r.x+=(x-r.x)/d*s;r.y+=(y-r.y)/d*s;return 0}
// ระเบิดขนาดเล็กจากเครื่องบินและเรือรบ ไม่ทำลายพื้นดิน
function blast(x,y,r,d,k){vfx('boom',x,y,r*.6);puff(x,y,'#ffb02e',10,.2);snd(.3,300);near(x,y,r,u=>{if(kOf(u)!=k)hurt(u,d)});disk(x,y,1,i=>{if(isB(obj[i])&&K.get(k)?.war[V.get(own[i])?.k]&&R()<.4)ignite(i)})}
const enemies=k=>[...V.values()].filter(o=>k.war[o.k]);
function sink(r,s){r.hp=0;puff(r.x,r.y,'#5b524d',16,.2);puff(r.x,r.y,'#ff6a1f',10,.2);if(s)say(s,r.x,r.y)}
function rideStep(){for(const r of rides){if(r.hp<=0)continue;const v=V.get(r.v),k=v&&K.get(v.k),S=RIDE[r.k].s;if(!v||!k){r.hp=0;continue}
  if(r.k=='boat'||r.k=='ship'){if(!wet(r.x,r.y)){sink(r);continue}   // น้ำใต้เรือถูกถม
   if(r.k=='boat'){if(r.st=='trade'){const o=V.get(r.g),q=o&&!k.war[o.k]?sail(r,o,S):-1;if(q){if(q>0&&!k.met?.[o.k]&&o.k!=v.k)meet(k,K.get(o.k),'ทางเรือ');else if(q>0){v.au=(v.au||0)+4*EROUT[v.era];o.au=(o.au||0)+2;const n=k.need;if(n&&(o[n]||0)>30&&o.k!=v.k){o[n]-=6;v[n]=(v[n]||0)+6}}r.st='home'}}
     else if(r.st=='home'){if(sail(r,v,S)){v.food+=r.w?6*EROUT[v.era]:0;r.st='fish';r.w=0}}
     else{drift(r,S*.7);if(++r.w>420){const L=[...V.values()].filter(o=>o.id!=v.id&&!k.war[o.k]&&o.sites.some(i=>obj[i]==PORT));const o=L.length&&R()<.5&&pick(L);r.tx=-1;if(o){r.st='trade';r.g=o.id;r.w=0}else r.st='home'}}}
   else{const E=enemies(k).filter(o=>dockOf(o)>=0);if(E.length&&(!r.g||!E.some(o=>o.id==r.g)))r.g=pick(E).id;const t=E.length&&V.get(r.g);if(t){const q=Math.hypot(t.x-r.x,t.y-r.y)<5.5?1:sail(r,t,S);if(q<0)drift(r,S*.6)}else if(Math.hypot(r.x-v.x,r.y-v.y)>14)sail(r,v,S);else drift(r,S*.5);
    if(--r.c<=0||r.c===undefined){r.c=26;let b=null,q=42;for(const o of rides)if(o.hp>0&&(o.k=='ship'||o.k=='boat')){const kk=V.get(o.v)?.k;if(k.war[kk]){const d=(o.x-r.x)**2+(o.y-r.y)**2;if(d<q){q=d;b=o}}}
     if(b){fx.push({x:r.x,y:r.y-.4,X:b.x,Y:b.y,l:6,s:'shell'});b.hp-=30+v.era*12;if(b.hp<=0)sink(b,`${rideName(b)}ของ${K.get(V.get(b.v)?.k)?.n}ถูกยิงจม`)}
     else if(E.length){let e=null,m=40;for(const o of E){const d=(o.x-r.x)**2+(o.y-r.y)**2;if(d<m){m=d;e=o}}if(e){const x=e.x+(R()-.5)*5,y=e.y+(R()-.5)*5;fx.push({x:r.x,y:r.y-.4,X:x,Y:y,l:6,s:'shell'});blast(x,y,1.2,16+v.era*7,k.id)}}}}}
  else{const pad=padOf(v);if(pad<0){r.hp=0;continue}const px=pad%W+.5,py=(pad/W|0)+.5;
   if(r.st=='park'){r.x=px+(r.k=='jet'?.9:0);r.y=py+(r.k=='jet'?.3:0);if(--r.w>0)continue;
    if(r.k=='plane'){const L=[...V.values()].filter(o=>o.id!=v.id&&!k.war[o.k]&&padOf(o)>=0);if(L.length&&(v.oi||0)>=.5){r.g=pick(L).id;v.oi-=.5}else r.g=0;r.st='out';r.a=R()*6.28}
    else{const E=enemies(k).filter(o=>Math.hypot(o.x-v.x,o.y-v.y)<95);if(E.length&&pay(k,{oi:1},v)){r.g=pick(E).id;r.st='out'}else if(R()<.3){r.g=0;r.st='out';r.a=R()*6.28}else r.w=120}}
   else if(r.st=='out'){const t=r.g&&V.get(r.g);let x,y;if(t){x=t.x+.5;y=t.y+.5}else{x=clamp(v.x+Math.cos(r.a)*18,2,W-2);y=clamp(v.y+Math.sin(r.a)*14,2,H-2)}
    if(r.k=='jet'&&t&&k.war[t.k]&&Math.hypot(t.x-r.x,t.y-r.y)<9&&t.era>=4&&R()<.0035*t.era){sink(r,`${rideName(r)}ของ${k.n}ถูกยิงตกเหนือ${t.n}`);continue}
    if(fly2(r,x,y,S)){if(t&&r.k=='jet'&&k.war[t.k]){const b=t.houses.concat(t.sites),i=b.length&&R()<.7?pick(b):hallI(t);blast(i%W+.5,(i/W|0)+.5,2,75,k.id)}else if(t&&r.k=='plane'){v.au=(v.au||0)+6;t.au=(t.au||0)+3;const o=K.get(t.k);if(o&&o!=k){if(k.met?.[o.id])setRel(k,o,relOf(k,o)+2);else meet(k,o,'ทางอากาศ')}}r.st='home'}}
   else if(fly2(r,px,py,S)){r.st='park';r.w=r.k=='jet'?160:140+ri(160)}}}
 if(tick%30==0&&rides.some(r=>r.hp<=0))rides=rides.filter(r=>r.hp>0)}
// ต่อเรือและเครื่องบินปีละครั้ง
function rideYear(){for(const v of V.values()){const k=K.get(v.k),n=q=>rides.reduce((a,r)=>a+(r.v==v.id&&r.k==q&&r.hp>0),0),add=(q,x,y,st)=>rides.push({id:nid++,k:q,v:v.id,x,y,f:1,st,g:0,w:60+ri(200),hp:RIDE[q].hp*(1+v.era*.15)});if(!k||rides.length>=70)continue;
  const d=dockOf(v),p=padOf(v),war=Object.keys(k.war).length;if(!war&&k.rp>60&&k.era<MAXERA)continue; // เก็บแร่ไว้เลื่อนยุค
  if(d>=0&&v.era>0){if(n('boat')<1+(v.era>2)&&R()<.3&&pay(k,v.era<4?{wood:12}:{fe:8},v))add('boat',d%W+.5,(d/W|0)+.5,'fish');if(v.era>1&&n('ship')<(war?2:1)&&R()<(war?.4:.1)&&pay(k,v.era<4?{wood:24,fe:4}:{fe:16,co:4,gd:2},v))add('ship',d%W+.5,(d/W|0)+.5,'')}
  if(p>=0){if(n('plane')<1&&R()<.4&&pay(k,{fe:10,oi:4},v))add('plane',p%W+.5,(p/W|0)+.5,'park');if(n('jet')<(war?3:1)&&R()<(war?.5:.2)&&pay(k,{fe:12,oi:6,gd:2},v))add('jet',p%W+.5,(p/W|0)+.5,'park')}}}
