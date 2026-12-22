// ---------- สติปัญญาของรัฐและสภาผู้นำ ----------
// k.wit 0..1 = ความสามารถบริหาร มาจากสัดส่วนคนฉลาด ความรู้ของผู้นำ และนักวิทยาศาสตร์
// k.met {id:ปี} = ประเทศที่เคยเจอกันแล้ว, k.deal {id:ปี} = เปิดการค้า, k.desk = วาระรอประชุม, k.cab = บันทึกการประชุมล่าสุด
const SMART=.5;                                  // ความรู้ตั้งแต่ครึ่งหนึ่งของเพดานยุค นับเป็นคนฉลาด
const iqOf=(u,k)=>Math.min(1,(u?.kn||0)/ERACAP[k.era]);
function brains(k,mem){const by=new Map(mem.map(u=>[u.id,u])),L=mem.filter(u=>u.age>=ADULT),n=L.filter(u=>iqOf(u,k)>=SMART).length;let a=0,b=0;for(const r in k.roles){const w=r=='chief'?4:r=='vice'?2:.6;a+=w*iqOf(by.get(k.roles[r]),k);b+=w}
 k.smart=n;const raw=clamp01(n/(L.length||1)*.55+(b?a/b:0)*.35+Math.min(1,(k.sci||0)/(1+L.length/30))*.1);k.wit=k.wit===undefined?raw:k.wit*.75+raw*.25}
const clamp01=v=>v<0?0:v>1?1:v,witOf=k=>k?.wit??.2;
const witWord=w=>w<.2?'บริหารตามสัญชาตญาณ':w<.38?'บริหารพอใช้':w<.56?'บริหารดี':w<.75?'บริหารเก่งมาก':'บริหารยอดเยี่ยม';

// ---------- จัดลำดับความสำคัญของเมือง ----------
const NEED={food:'อาหาร',house:'ที่อยู่อาศัย',wood:'ไม้',ore:'แร่',know:'การศึกษา',guard:'การป้องกัน',trade:'การค้า'};
// ความจำเป็นจริง 0..1 ของแต่ละเรื่อง
function needs(v,k){const cap=7+v.houses.length*EHOUSE[v.era],has=o=>v.sites.some(i=>obj[i]==o),foeNear=Object.keys(k.rel).some(i=>k.rel[i]<-35&&K.has(+i));
 return{food:clamp01(1.25-v.food/(v.pop*4.5+1)),house:v.pop>cap-5?.72:.08,wood:clamp01(1-(v.wood||0)/(45+v.era*18)),ore:k.need?.62:.22,know:!has(SCHOOL)?.7:v.kids>(v.pc.teach||0)*14?.5:.3,guard:Object.keys(k.war).length?.92:foeNear?.5:.12,trade:has(MARKET)||has(PORT)?.34:.2}}
// สิ่งที่ผู้ปกครองเห็นว่าสำคัญ: รัฐฉลาดเห็นตามจริง รัฐเขลาเดาตามใจ และเปลี่ยนใจทุก 6 ปี
function agenda(v,k){const N1=needs(v,k),w=clamp01(.1+witOf(k)*1.15),y=year()/6|0,o={};let q=0;for(const p in N1)o[p]=N1[p]*w+whim(v.id*7+q++,y)*(1-w);v.pri=Object.keys(o).sort((a,b)=>o[b]-o[a]).slice(0,3);return o}
// ของที่เก็บไว้เลื่อนยุค: รัฐฉลาดไม่เอาไปใช้กับอาคารที่รอได้
function thrift(k,c){if(witOf(k)<.42||k.era>=MAXERA||(k.rp||0)<45)return false;const E=ERACOST[k.era+1];for(const r in c)if(r!='wood'&&E[r]&&stock(k,r)-c[r]<E[r])return true;return false}
// ของในคลังเสียหายตามฝีมือบริหาร และรัฐที่จัดการเป็นส่งของจากเมืองเหลือไปเมืองขาด
function spoil(v,k){const w=1-witOf(k);if(v.food>v.pop*3)v.food*=1-w*.03;for(const r in RES)if(r!='food'&&v[r]>40)v[r]*=1-w*.005}
function share(k){const w=witOf(k),L=towns(k);if(w<.3||L.length<2)return;for(const r of ['food','wood','stone']){const L2=L.slice().sort((a,b)=>(a[r]||0)/a.pop-(b[r]||0)/b.pop),a=L2[0],b=L2[L2.length-1],d=((b[r]||0)/b.pop-(a[r]||0)/a.pop)*Math.min(a.pop,b.pop)*.5;if(d>6){const q=d*Math.min(.7,w);b[r]-=q;a[r]=(a[r]||0)+q}}}

// ---------- สภาผู้นำ ----------
const OPT={war:'โจมตี',tax:'เรียกบรรณาการ',watch:'ปล่อยไว้และเฝ้าดู',trade:'เปิดการค้า',friend:'ผูกมิตร',peace:'สงบศึก',fight:'รบต่อ',betray:'หักหลัง',keep:'รักษาสัญญา',yes:'ตอบตกลง',no:'ปฏิเสธ',pay:'ยอมจ่าย',refuse:'ไม่ยอมจ่าย',join:'ส่งทัพช่วย',stay:'ไม่ยุ่ง'};
const ABOUT={first:'เจอกันครั้งแรก',war:'ความบาดหมาง',offer:'ชวนเป็นพันธมิตร',reply:'คำชวนเป็นพันธมิตร',peace:'สงครามยืดเยื้อ',betray:'พันธมิตรที่เริ่มระแวง',tax:'ถูกเรียกบรรณาการ',snub:'ถูกปฏิเสธบรรณาการ',call:'พันธมิตรขอให้ช่วยรบ'};
const personOf=(k,r)=>{const id=k.roles?.[r];return id&&units.find(u=>u.id==id&&u.hp>0)||null};
const chiefOf=k=>personOf(k,'chief')||units.find(u=>u.t<4&&u.hp>0&&u.age>=ADULT&&kOf(u)==k.id)||null;
const fierce=u=>whim(u.id,1)*1.05-.4+(u.t==1?.35:u.t==2?-.2:0),kind=u=>whim(u.id,2)*.95-.2+(u.t==1?-.25:u.t==2?.2:0);
// ข้อเท็จจริงเรื่องอีกประเทศ rat = สัดส่วนกำลังเรา 0..1
const facts=(a,b)=>{const p=might(a),q=might(b);return{rat:p/(p+q||1),rel:relOf(a,b),need:a.need?1:0,wars:Object.keys(a.war).length,foe:Object.keys(a.war).some(i=>b.war[i]),clash:Object.keys(b.ally).some(i=>a.war[i]),bad:b.traitor||0,yrs:a.war[b.id]?year()-a.war[b.id]:0,hungry:towns(a).some(v=>v.food<v.pop)}};
// คะแนนที่คนหนึ่งให้กับทางเลือกหนึ่ง คนความรู้น้อยประเมินกำลังอีกฝ่ายคลาดเคลื่อนมากกว่า
function lean(u,r,o,F,k,b){const q=iqOf(u,k),rat=clamp01(F.rat+(whim(u.id+b.id,year())-.5)*.5*(1-q)),weak=rat<.42?.4:0;
 switch(o){
  case'war':case'fight':return(rat-.5)*2.8+fierce(u)-F.rel/70+(r=='guard'?.3:0)-F.wars*.45*(.4+q)-(F.hungry?.25:0)+(o=='fight'?.2-F.yrs/60:0);
  case'betray':return(rat-.55)*2.2+fierce(u)*1.2-F.rel/80+(r=='guard'?.1:0);
  case'tax':return(rat-.64)*2.6+whim(u.id,3)*.45-F.rel/120;
  case'watch':return .3+whim(u.id,4)*.42+(r=='sci'?.12:0)-F.rel/400;
  case'trade':return .08+F.need*.18+whim(u.id,3)*.45+(r=='trade'?.35:0)+q*.12+F.rel/120;
  case'friend':return kind(u)+F.rel/70+(F.foe?.5:0)+weak+q*.12-F.bad*.25;
  case'keep':return .55+F.rel/90+q*.2;
  case'yes':return kind(u)+F.rel/55+(F.foe?.5:0)+weak-F.bad*.3-(F.clash?9:0);
  case'no':case'stay':return .6;
  case'peace':return .25+F.yrs/45+(.5-rat)*1.8+q*.3-fierce(u)*.4;
  case'pay':return(.46-rat)*2.4+q*.2-fierce(u)*.5;
  case'refuse':return .1;
  case'join':return .3+fierce(u)*.4}
 return 0}
const WHY={war:F=>F.rat>.55?'เชื่อว่ากองทัพเราเหนือกว่า':F.rel<-30?'แค้นที่สะสมมานาน':'ผู้นำใจร้อน',tax:()=>'เห็นว่าอีกฝ่ายอ่อนแอกว่ามาก',watch:F=>F.wars?'ยังติดศึกอื่นอยู่':'ยังไม่รู้จักอีกฝ่ายดีพอ',trade:F=>F.need?'เรายังขาดแร่ที่เขาอาจมี':'ทั้งสองฝ่ายได้ประโยชน์',friend:F=>F.foe?'มีศัตรูร่วมกัน':F.rat<.42?'อีกฝ่ายแข็งแกร่งกว่าเรา':'อยากมีเพื่อนบ้านที่ไว้ใจได้',peace:F=>F.rat<.45?'รบต่อไปมีแต่เสีย':'ผู้คนเหนื่อยล้าจากสงคราม',fight:()=>'ยังเชื่อว่าจะชนะ',betray:()=>'เห็นโอกาสที่อีกฝ่ายไม่ทันตั้งตัว',keep:()=>'คำสัญญามีค่ากว่า',yes:F=>F.foe?'มีศัตรูร่วมกัน':'ไว้ใจกันมากพอ',no:F=>F.clash?'เขารบกับพันธมิตรของเรา':F.bad?'เขาเคยหักหลังผู้อื่น':'ยังไม่ไว้ใจพอ',pay:()=>'สู้ไม่ไหวจึงยอมจ่าย',refuse:()=>'ศักดิ์ศรีของประเทศสำคัญกว่า',join:()=>'พันธมิตรต้องช่วยกัน',stay:()=>'ไม่ใช่ศึกของเรา'};
// ประชุม: ที่ปรึกษาออกความเห็นก่อน แล้วผู้นำตัดสิน ผู้นำที่มีความรู้ฟังที่ปรึกษามากกว่า add = คะแนนเสริมจากสถานการณ์
function council(a,b,about,opts,add={}){const F=facts(a,b),ch=chiefOf(a);if(!ch)return opts[opts.length-1];const L=[];for(const r of ['vice','guard','trade','sci','farm']){const u=personOf(a,r);if(u&&u!=ch&&L.length<4)L.push([r,u])}
 const sc=(u,r)=>opts.map(o=>lean(u,r,o,F,a,b)+(add[o]||0)),top=s=>opts[s.indexOf(Math.max(...s))],S=sc(ch,'chief'),hear=.35+iqOf(ch,a)*.8,V2=[];
 const T=S.slice();for(const [r,u] of L){const s=sc(u,r);V2.push([r,u.nm,top(s)]);s.forEach((q,i)=>T[i]+=q*hear/L.length)}
 const pick1=top(T);a.cab=[{y:year(),id:b.id,n:b.n,ab:about,c:ch.nm,own:top(S),o:pick1,w:WHY[pick1](F),v:V2},...(a.cab||[])].slice(0,6);return pick1}

// ---------- การพบกันของสองประเทศ ----------
// รู้จักกันแบบไม่ต้องประชุม (เทพบังคับ กบฏ เซฟเก่า)
const know=(a,b)=>{a.met??={};b.met??={};if(a==b||a.met[b.id])return false;a.met[b.id]=b.met[a.id]=year();return true};
const waiting=(a,b)=>(a.desk||[]).some(d=>d.id==b.id)||(b.desk||[]).some(d=>d.id==a.id);
function meet(a,b,how){if(!a||!b||!know(a,b))return;setRel(a,b,(a.r==b.r?14:0)-(a.r==1||b.r==1?12:0)+R()*16-8);(a.desk??=[]).push({id:b.id,t:tick+55});const v=V.get(b.cap);say(`${a.n}พบ${b.n}ครั้งแรก${how} ผู้นำทั้งสองเรียกประชุม`,v?.x,v?.y)}
// วันที่ประชุมเสร็จ: เอาคำตัดสินของสองฝ่ายมาชนกัน
function firstTalk(a,b){if(a.war[b.id]||a.ally[b.id])return;const O=['war','tax','watch','trade','friend'];let x=council(a,b,'first',O),y=council(b,a,'first',O),p=a,q=b;if(y=='war'&&x!='war'||y=='tax'&&x!='war'&&x!='tax'){[p,q,x,y]=[b,a,y,x]}const v=V.get(q.cap);
 if(x=='war'){say(`สภา${p.n}ตัดสินใจโจมตี${q.n}`,v?.x,v?.y);war(p,q);return}
 if(x=='tax'){say(`${p.n}เรียกบรรณาการจาก${q.n}`,v?.x,v?.y);if(council(q,p,'tax',['pay','refuse'])=='pay'){const c=V.get(p.cap),d=V.get(q.cap);if(c&&d){const f=Math.min(d.food*.3,60),g=Math.min((d.au||0)*.5,20);d.food-=f;c.food+=f;d.au=(d.au||0)-g;c.au=(c.au||0)+g}setRel(p,q,-12);say(`${q.n}ยอมจ่ายบรรณาการให้${p.n}`)}else{setRel(p,q,relOf(p,q)-28);say(`${q.n}ไม่ยอมจ่ายบรรณาการ`);if(council(p,q,'snub',['war','watch'])=='war')war(p,q)}return}
 const good=o=>o=='friend'||o=='trade';
 if(x=='friend'&&y=='friend'){setRel(a,b,58);deal(a,b);say(`${a.n}กับ${b.n}ตกลงผูกมิตรกัน`,v?.x,v?.y)}
 else if(good(x)&&good(y)){setRel(a,b,relOf(a,b)+34);deal(a,b);say(`${a.n}กับ${b.n}เปิดการค้าระหว่างกัน`,v?.x,v?.y)}
 else{const g=good(x)||good(y);setRel(a,b,relOf(a,b)+(g?10:0));say(g?`${good(x)?p.n:q.n}ยื่นไมตรี แต่${good(x)?q.n:p.n}ขอเฝ้าดูก่อน`:`${a.n}กับ${b.n}ต่างฝ่ายต่างเฝ้าดูกัน`,v?.x,v?.y)}}
function deal(a,b){a.deal??={};b.deal??={};a.deal[b.id]=b.deal[a.id]=year()}
// ส่งคนออกสำรวจไปทางประเทศที่ยังไม่รู้จัก ยุคหลังไปได้ไกลกว่า
function explore(k){const c=V.get(k.cap);if(!c||c.adult<8||R()>.14+witOf(k)*.12)return;const f=field(c);let b=null,q=70+k.era*25;for(const v of V.values())if(v.k!=k.id&&!k.met?.[v.k]&&f[hallI(v)]<q){q=f[hallI(v)];b=v}if(!b)return;
 const L=units.filter(u=>u.v==c.id&&u.t<4&&u.hp>0&&!u.in&&!u.ro&&u.age>=ADULT&&u.age<RACES[u.t].life*.6&&u.j!='army'&&u.j!='scout');if(!L.length)return;const u=pick(L);u.j='scout';u.g=b.id;u.path=null;u.w=0;u.jt=tick}
// คนที่เดินเข้าเขตประเทศอื่น ทำให้สองประเทศรู้จักกัน
function crossing(u,k){const v=own[idx(u.x,u.y)]&&V.get(own[idx(u.x,u.y)]);if(v&&v.k!=k.id&&!k.met?.[v.k]&&K.has(v.k)){meet(k,K.get(v.k),'ที่ชายแดน');return true}return false}
function contacts(L){for(const k of L){const D=k.desk||[];k.desk=D.filter(d=>K.has(d.id)&&d.t>tick);for(const d of D)if(d.t<=tick&&K.has(d.id)&&K.has(k.id))firstTalk(k,K.get(d.id))}
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(a.met?.[b.id]||!K.has(a.id)||!K.has(b.id))continue;const d=kDist(a,b);if(d<13)meet(a,b,'ที่ชายแดน');else if(a.era>4&&b.era>4&&d<reach(a,b))meet(a,b,'ผ่านคลื่นวิทยุ')}
 for(const k of L)if(K.has(k.id)&&L.length>Object.keys(k.met||{}).length+1)explore(k)}
