// ---------- การทูต: สงคราม สันติภาพ พันธมิตร การหักหลัง การค้า ----------
const setRel=(a,b,r)=>a.rel[b.id]=b.rel[a.id]=clampRel(r),clampRel=r=>Math.max(-100,Math.min(100,r)),relOf=(a,b)=>a.rel[b.id]||0;
function unally(a,b){if(!a.ally[b.id])return false;delete a.ally[b.id];delete b.ally[a.id];return true}
function war(a,b,call=true){if(a==b||a.war[b.id])return;know(a,b);unally(a,b);if(a.deal)delete a.deal[b.id];if(b.deal)delete b.deal[a.id];a.war[b.id]=b.war[a.id]=year();setRel(a,b,Math.min(-60,relOf(a,b)));const v=V.get(b.cap);say(a.n+'ประกาศสงครามกับ'+b.n,v?.x,v?.y);
 if(!call)return;for(const [me,foeK,p] of [[b,a,.75],[a,b,.4]])for(const i of Object.keys(me.ally)){const c=K.get(+i);if(!c||c==foeK||c.ally[foeK.id]||c.war[foeK.id])continue;if(council(c,foeK,'call',['join','stay'],{join:relOf(c,me)/160+p*.3+(R()-.5)*.5})=='join'){say(`${c.n}ร่วมรบเคียงข้าง${me.n}`);war(c,foeK,false)}else setRel(c,me,relOf(c,me)-15)}}
function peace(a,b){if(!a.war[b.id])return;delete a.war[b.id];delete b.war[a.id];setRel(a,b,20);say(a.n+'ทำสัญญาสันติภาพกับ'+b.n)}
function ally(a,b){if(a==b||a.ally[b.id])return;know(a,b);if(a.war[b.id])peace(a,b);deal(a,b);a.ally[b.id]=b.ally[a.id]=year();setRel(a,b,Math.max(70,relOf(a,b)));const v=V.get(b.cap);say(`${a.n}กับ${b.n}จับมือเป็นพันธมิตร`,v?.x,v?.y)}
// a ชวน b: สภาของ b ตัดสินจากความสัมพันธ์ ศัตรูร่วม และประวัติหักหลังของ a
function offer(a,b){if(council(b,a,'reply',['yes','no'])=='yes'){ally(a,b);return true}setRel(a,b,relOf(a,b)-10);say(`สภา${b.n}ปฏิเสธเป็นพันธมิตรกับ${a.n}`);return false}
function betray(a,b){if(a==b)return;know(a,b);const was=unally(a,b);a.traitor=(a.traitor||0)+1;setRel(a,b,-100);for(const c of K.values())if(c!=a&&c!=b)setRel(a,c,relOf(a,c)-15);const v=V.get(b.cap);say(was?`${a.n}หักหลังพันธมิตร${b.n}`:`${a.n}ลอบโจมตี${b.n}`,v?.x,v?.y);war(a,b);
 // โจมตีก่อนโดยไม่ทันตั้งตัว
 if(v)for(let q=0;q<2;q++){const p=v.houses.length&&pick(v.houses);p&&ignite(p)}}
function feud(a,b){if(a==b)return;know(a,b);const was=unally(a,b);setRel(a,b,Math.min(-48,relOf(a,b)-60));say(was?`${a.n}กับ${b.n}แตกคอ เลิกเป็นพันธมิตร`:`${a.n}กับ${b.n}หมางใจกัน`)}
function kDist(a,b){let q=999;for(const p of V.values())if(p.k==a.id)for(const r of V.values())if(r.k==b.id)q=Math.min(q,Math.hypot(p.x-r.x,p.y-r.y));return q}
const reach=(a,b)=>55+Math.max(a.era,b.era)*15;  // ยุคหลังติดต่อกันได้ไกลกว่า
const might=k=>{let n=0;for(const v of towns(k))n+=v.adult*(1+v.era*.6);return n};
// ปีละครั้ง: ประเทศที่ยังไม่เคยเจอกันไม่มีเรื่องให้คิดต่อกัน ทุกการตัดสินใจผ่านสภาของประเทศนั้นก่อน
function politics(){const L=[...K.values()];contacts(L);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(!K.has(a.id)||!K.has(b.id)||!a.met?.[b.id]||waiting(a,b))continue;
  if(a.war[b.id]){const y=year()-a.war[b.id];if(y>12&&R()<.14){const [p,q]=might(a)<might(b)?[a,b]:[b,a];if(council(p,q,'peace',['peace','fight'])=='peace'&&council(q,p,'peace',['peace','fight'])=='peace')peace(p,q)}continue}if(kDist(a,b)>reach(a,b))continue;
  const orc=a.r==1||b.r==1,al=!!a.ally[b.id],r=setRel(a,b,relOf(a,b)*.995+(R()*11-5.5)+(a.r==b.r?.4:0)-(orc?.3:0)+(al?.6:0)+(a.deal?.[b.id]?.35:0));
  if(al){if(r<5){unally(a,b);say(`${a.n}กับ${b.n}เลิกเป็นพันธมิตร`)}else if(R()<(orc?.02:.009)){const [p,q]=might(a)>might(b)?[a,b]:[b,a];if(council(p,q,'betray',['betray','keep'])=='betray')betray(p,q)}}
  else if(r<-55&&R()<.22){const [p,q]=R()<.5?[a,b]:[b,a],o=council(p,q,'war',['war','watch','trade']);if(o=='war'){say(`สภา${p.n}ลงมติทำสงครามกับ${q.n}`);war(p,q)}else{setRel(a,b,r+(o=='trade'?26:14));if(o=='trade'){deal(a,b);say(`${p.n}ส่งทูตไปคืนดีกับ${q.n}`)}}}
  else if(r>38&&R()<.09){const [p,q]=R()<.5?[a,b]:[b,a];if(council(p,q,'offer',['friend','watch'])=='friend')offer(p,q)}}
 for(const k of L){const vs=towns(k);if(vs.length>4&&R()<.004+.02*(1-witOf(k))){const v=vs[vs.length-1];if(v.id==k.cap)continue;const n=newK(v.r,v.n,freeColor(),{era:v.era,cap:v.id,rp:(k.rp||0)*.5,wit:k.wit,met:{...k.met}});K.set(n.id,n);for(const i in n.met){const o=K.get(+i);if(o)(o.met??={})[n.id]=year()}v.k=n.id;for(const o of vs)if(o!=v&&o.id!=k.cap&&Math.hypot(o.x-v.x,o.y-v.y)<30)o.k=n.id;for(const o of V.values())if(o.k==n.id){o.food+=60;for(const u of units)if(u.v==o.id&&u.j=='army')u.j=''}terrDirty=true;say(v.n+'ก่อกบฏแยกจาก'+k.n,v.x,v.y);war(k,n,false)}}}
// ซื้อแร่ที่ขาดด้วยทอง พันธมิตรแบ่งให้ฟรี ประเทศที่ไม่มีเหมืองจึงยังโตได้
function trade(){for(const k of K.values()){const n=k.need;if(!n)continue;const c=V.get(k.cap);if(!c)continue;for(const o of K.values()){if(o==k||k.war[o.id]||!k.met?.[o.id]||stock(o,n)<90)continue;const al=!!k.ally[o.id];if(!al&&(!k.deal?.[o.id]&&relOf(k,o)<12||!hasSite(k,MARKET)&&!hasSite(k,PORT)||kDist(k,o)>reach(k,o)*1.6))continue;if(!al&&!pay(k,{au:3},c))continue;pay(o,{[n]:9});c[n]=(c[n]||0)+9;if(!al){const d=V.get(o.cap);if(d)d.au=(d.au||0)+3}break}}}
const hasSite=(k,o)=>towns(k).some(v=>v.sites.some(i=>obj[i]==o));
// การยึดเมือง
function siegeTick(v){if(v.siege>25){let d=0;near(v.x,v.y,6,o=>{if(o.v==v.id&&o.age>=ADULT)d++});if(d<2&&K.has(v.by)){const old=K.get(v.k),nw=K.get(v.by);v.k=v.by;say(nw.n+'ยึดเมือง'+v.n+'จาก'+old.n,v.x,v.y);terrDirty=true;const T=towns(old);if(!T.length)endK(old,v);else if(old.cap==v.id)capital(old,T)}}v.siege=0}
// เกณฑ์ทหารไปรบ: ทหารอาชีพก่อน ไม่พอจึงเกณฑ์ชาวบ้าน
function muster(v,kOld){const k=K.get(v.k);if(k!=kOld||!Object.keys(k.war).length||v.adult<6||R()>.3)return;const f=field(v);let b=null,q=220;for(const o of V.values())if(k.war[o.k]){const d=f[hallI(o)];if(d<q){q=d;b=o}}if(!b)return;
 let n=v.adult*.42|0;const L=units.filter(u=>u.v==v.id&&u.t<4&&u.hp>0&&u.age>=ADULT&&u.age<60&&u.p!='sci'&&u.id!=k.roles.chief).sort((a,c)=>(c.p=='guard')-(a.p=='guard'));for(const u of L){if(n--<=0)break;if(u.j=='army')continue;if(u.in)leave(u);if(!u.a||u.ae!=v.era)equip(u,v,k);u.j='army';u.path=null;u.g=b.id}}
