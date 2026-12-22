// ---------- หน้าจอ: หมวด ถาดเครื่องมือ แถบเครื่องมือที่เลือก ----------
let tool=HAND,openCat=0,brush=2,hintT;
const desk=matchMedia('(min-width:1000px) and (min-height:521px)');
const el=(t,s,c)=>{const e=document.createElement(t);if(s!=null)e.textContent=s;if(c)e.className=c;return e};
const btn=(s,f,c)=>{const b=el('button',s,c);b.type='button';b.onclick=f;return b};
const icBtn=(ic,s,f,c)=>{const b=btn(null,f,c);b.append(icon(ic));if(s)b.append(el('span',s));return b};
function hint(s){const t=$('tip');if(!t)return toast(s);t.textContent=s||descOf(tool);clearTimeout(hintT);hintT=setTimeout(()=>{if($('tip'))$('tip').textContent=descOf(tool)},2500)}
const descOf=t=>t==HAND?'ลากเพื่อเลื่อน แตะเพื่อดูข้อมูล':PACT.has(t.n)&&K.has(pair)?`เลือก${K.get(pair).n}แล้ว แตะอีกประเทศ`:isRace(t)?'เลือกยุค แล้วแตะพื้นดิน':DESC[t.n];
const isRace=t=>['human','orc','elf','dwarf'].includes(t.ic),SIZES=[['เล็ก',1],['กลาง',2],['ใหญ่',4]];
function toast(s){const p=el('p',s),n=$('news');n.prepend(p);while(n.children.length>3)n.lastChild.remove();setTimeout(()=>p.remove(),5000)}
// แต่ละหน้าของถาดสร้างครั้งเดียวแล้วเก็บไว้ใช้ซ้ำ
const trayC=new Map,pageOf={};
function trayOf(i){const pg=pageOf[i]||0,key=i*2+pg;if(trayC.has(key))return trayC.get(key);const out=[],[,,L0,,nx]=CATS[i];for(const [r,c,w,h,...ns] of pg?nx[4]:L0){const t=el('h3',h),g=el('div',null,'grp');g.setAttribute('role','group');g.setAttribute('aria-label',h);t.style.cssText=`--r:${r*2+1};--c:${c};--w:${w}`;g.append(t);let x=c;
  for(const q of ns){const [n,sp]=q.split(':'),span=+sp||w/ns.length,b=icBtn(TOOLS.get(n).ic,n,()=>choose(TOOLS.get(n)),'tool');b.dataset.n=n;if((CATS[i][3]||4)<9?span>1:span>5)b.classList.add('wide');b.style.gridArea=`${r*2+2}/${x}/auto/span ${span}`;x+=span;g.append(b)}out.push(g)}
 if(nx){const b=icBtn(nx[pg?1:3],nx[pg?0:2],()=>{pageOf[i]=pg?0:1;show();$('tray').querySelector('.flip').focus({preventScroll:true})},'tool flip');b.setAttribute('aria-label','เปิดหน้า'+nx[pg?0:2]);b.style.setProperty('--fc',pg&&nx[5]||5);out.push(b)}
 trayC.set(key,out);return out}
function choose(t){tool=t;if(!desk.matches)openCat=0;else if(t.cat)openCat=t.cat;show()}
function show(){pair=0;const t=$('tray'),b=$('bar'),open=openCat>0;document.body.classList.toggle('open',open);
 if(open){t.style.gridTemplateColumns=`repeat(${pageOf[openCat]&&CATS[openCat][4]?.[5]||CATS[openCat][3]||4},1fr)`;t.replaceChildren(...trayOf(openCat));t.querySelectorAll('.tool').forEach(e=>e.setAttribute('aria-pressed',e.dataset.n==tool.n));t.setAttribute('aria-label','เครื่องมือ'+CATS[openCat][0]);if(!desk.matches)closeCard()}t.hidden=!open;
 [...$('nav').children].forEach((e,i)=>{e.setAttribute('aria-pressed',i==(openCat||tool.cat));if(i)e.setAttribute('aria-expanded',i==openCat)});
 b.hidden=desk.matches?false:open||tool==HAND;clearTimeout(hintT);
 if(!b.hidden){const p=el('div',null,'pick'),d=el('div'),s=el('span',descOf(tool));s.id='tip';d.append(el('b',tool.n),s);p.append(icon(tool.ic),d);if(isRace(tool)){const k=SIZES.findIndex(q=>q[1]==brush),e=icBtn('s'+k,null,()=>{brush=SIZES[(k+1)%3][1];show();$('szc').focus({preventScroll:true})});e.id='szc';e.setAttribute('aria-label',`ปล่อยครั้งละ ${brush+1} คน แตะเพื่อเปลี่ยน`);p.append(e)}if(tool!=HAND)p.append(btn('ยกเลิก',()=>{tool=HAND;show()}));b.replaceChildren(p);
  if(isRace(tool)){const z=el('div');z.id='era';z.setAttribute('role','group');z.setAttribute('aria-label','ยุคเริ่มต้นของเผ่า');ERAS.forEach((E,i)=>{const e=btn(i==4?'อุตฯ':E.s,()=>{bornEra=i;show();$('era').children[i].focus({preventScroll:true})});e.setAttribute('aria-label',E.n);e.setAttribute('aria-pressed',i==bornEra);z.append(e)});b.append(z)}
  else if(tool.b){const z=el('div');z.id='sz';z.setAttribute('role','group');z.setAttribute('aria-label','ขนาดแปรง');z.append(el('span','ขนาดแปรง'));SIZES.forEach(([n,v],i)=>{const e=icBtn('s'+i,n,()=>{brush=v;show()});e.setAttribute('aria-pressed',brush==v);z.append(e)});b.append(z)}}
 skin(t);skin(b)}
function category(i){if(tool.cat==i&&tool.page!=null)pageOf[i]=tool.page;if(!i){openCat=0;tool=HAND}else openCat=openCat==i?0:i;show()}
function buildUI(){$('nav').replaceChildren(...CATS.map((c,i)=>icBtn(c[1],c[0],()=>category(i))));$('bK').prepend(icon('crown'));$('bM').prepend(icon('menu'));$('dx').append(icon('close'));
 const ro=new ResizeObserver(L=>{for(const e of L){if(e.target.id=='dock'&&e.target.offsetHeight)document.documentElement.style.setProperty('--dock',e.target.offsetHeight+'px');else if(e.target.id=='top')document.documentElement.style.setProperty('--top',e.target.offsetHeight+'px');if(e.target.id!='dock')skin(e.target)}place()});document.querySelectorAll('.panel,#dock').forEach(e=>ro.observe(e));
 desk.onchange=()=>{if(!desk.matches)openCat=0;$('side').hidden=!sel&&!desk.matches;show();stat()};if(desk.matches)openCat=1;$('side').hidden=!desk.matches;$('card').hidden=true;show()}
// ---------- การควบคุม ----------
const pts=new Map;let mode='',last,wait,start,moved,lastUse=0;
const use=(x,y)=>{if(inb(x,y)){regrid();tool.fn(x,y)}};
function stroke(e){const p=toW(e.clientX,e.clientY);curs=p;if(tool.once)return;const t=performance.now();if(tool.slow&&tool.n!='ลาวา'&&tool.n!='ไฟ'&&t-lastUse<130)return;lastUse=t;const d=Math.hypot(p[0]-last[0],p[1]-last[1]),n=tool.slow?1:Math.max(1,Math.ceil(d/Math.max(1,brush)));for(let q=1;q<=n;q++)use(last[0]+(p[0]-last[0])*q/n,last[1]+(p[1]-last[1])*q/n);last=p}
function begin(e){mode='paint';last=toW(e.clientX,e.clientY);curs=last;lastUse=performance.now();use(...last)}
cv.onpointerdown=e=>{if(!ac)try{ac=new (window.AudioContext||webkitAudioContext)}catch{}ac?.resume?.();try{cv.setPointerCapture(e.pointerId)}catch{}pts.set(e.pointerId,e);moved=0;start=e;
 if(pts.size==2){clearTimeout(wait);mode='pinch';return}if(pts.size>2)return;
 if(tool==HAND||e.button>0){mode='pan';return}if(e.pointerType=='touch'){mode='wait';wait=setTimeout(()=>{if(mode=='wait')begin(e)},90)}else begin(e)};
cv.onpointermove=e=>{const o=pts.get(e.pointerId);if(!o){curs=toW(e.clientX,e.clientY);return}
 const dx=e.clientX-o.clientX,dy=e.clientY-o.clientY;
 if(mode=='pinch'&&pts.size==2){const a=[...pts.values()],m0=[(a[0].clientX+a[1].clientX)/2,(a[0].clientY+a[1].clientY)/2],d0=Math.hypot(a[0].clientX-a[1].clientX,a[0].clientY-a[1].clientY);pts.set(e.pointerId,e);const b=[...pts.values()],m1=[(b[0].clientX+b[1].clientX)/2,(b[0].clientY+b[1].clientY)/2],d1=Math.hypot(b[0].clientX-b[1].clientX,b[0].clientY-b[1].clientY);const w=toW(...m0);follow=null;cam.z*=d1/(d0||1);clampCam();const n=toW(...m1);cam.x+=w[0]-n[0];cam.y+=w[1]-n[1];return}
 pts.set(e.pointerId,e);moved+=Math.abs(dx)+Math.abs(dy);
 if(mode=='pan'){if(moved>6){follow=null;cam.x-=dx/tilePx();cam.y-=dy/tilePx()}}
 else if(mode=='wait'&&moved>8){clearTimeout(wait);begin(start)}else if(mode=='paint')stroke(e)};
const up=e=>{if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);clearTimeout(wait);if(e.type=='pointerup'){if(mode=='wait')begin(e);if(mode=='pan'&&moved<=6)inspect(...toW(e.clientX,e.clientY))}if(e.pointerType=='touch')curs=null;mode=pts.size?'none':''};cv.onpointerup=up;cv.onpointercancel=up;cv.oncontextmenu=e=>e.preventDefault();
cv.addEventListener('wheel',e=>{e.preventDefault();const w=toW(e.clientX,e.clientY);cam.z*=Math.exp(-e.deltaY*.0015);clampCam();const n=toW(e.clientX,e.clientY);cam.x+=w[0]-n[0];cam.y+=w[1]-n[1]},{passive:false});
const keys={};onkeydown=e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(e.key=='Escape'){if(!$('ask').hidden)askClose();else if(!$('dlg').hidden)closeDlg();else if(!$('tut').hidden)tutEnd();else if(openCat&&!desk.matches){openCat=0;show()}else if(tool!=HAND){tool=HAND;show()}else closeCard();return}
 if(!$('dlg').hidden||!$('ask').hidden)return;if(e.target.tagName=='BUTTON'&&(e.key==' '||e.key=='Enter'))return;keys[e.code]=1;if(/^Arrow/.test(e.key)||e.code=='Space')e.preventDefault();if(e.code=='Space'&&!e.repeat)setSpeed(speed?0:lastSpeed);const n=/^Digit([1-5])$/.exec(e.code);if(n&&!e.repeat)category(n[1]-1)};
onkeyup=e=>keys[e.code]=0;onblur=()=>{for(const k in keys)keys[k]=0};
let lastSpeed=1;function setSpeed(s){speed=s;if(s)lastSpeed=s;document.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.s==s))}
$('speeds').onclick=e=>{const s=e.target.closest('button')?.dataset.s;if(s!=null)setSpeed(+s)};
// ---------- ข้อมูลที่แตะดู ----------
// แตะโดนอะไร: คน เรือหรือเครื่องบิน อาคาร เมืองหลวง หรือดินแดน ภาพอาคารสูงกว่าช่อง จึงเช็กช่องด้านล่างด้วย
function hitB(x,y){for(const q of [0,1]){const i=inb(x,y+q)&&idx(x,y+q);if(i!==false&&isB(obj[i])&&own[i]&&(!q||y%1>.35))return i}return -1}
function hitHall(x,y){for(const v of V.values())if(Math.abs(x-v.x-.5)<(v.houses.length>7?1.35:1.1)&&y>v.y-1.3&&y<v.y+1)return v;return null}
function inspect(x,y){regrid();const hv=hitHall(x,y),bi=hv?-1:hitB(x,y);let b=null,q=hv||bi>=0?.2:.9;near(x,y+.4,2,(u,d)=>{if(!u.in&&d<q){q=d;b=u}});
 const r=rides.find(r=>r.hp>0&&(r.k!='plane'||r.st!='park')&&Math.hypot(r.x-x,(r.k=='plane'||r.k=='jet')&&r.st!='park'?r.y-2.5-y:r.y-.6-y)<(r.k=='boat'||r.k=='jet'?.8:1.3)),v=inb(x,y)&&V.get(own[idx(x,y)]);
 if(!b&&!r&&hv&&K.get(hv.k)?.cap==hv.id)return openCountry(hv.k);
 sel=b?{u:b}:r?{ride:r}:bi>=0?{b:bi,o:obj[bi]}:hv?{v:hv}:v?{v}:null;if(!sel)return closeCard();openCard()}
function openCard(){if(!desk.matches&&openCat){openCat=0;show()}$('side').hidden=$('card').hidden=false;card()}
const JOB={wood:'ตัดไม้',mine:'ขุดแร่',farm:'ทำนาและหาอาหาร',herd:'ดูแลสัตว์ในคอก',hunt:'ออกล่าสัตว์',tame:'ไปจับสัตว์มาเลี้ยง',fish:'ตกปลา',scout:'ออกสำรวจหาประเทศอื่น',back:'ขนของกลับเมือง',army:'ออกรบ',settle:'ไปตั้งเมืองใหม่',in:'เดินไปเข้าอาคาร'};
const placeName=i=>{const v=V.get(own[i]);return isB(obj[i])?BUILD[obj[i]].n[Math.max(BUILD[obj[i]].e,v?.era||0)]:v&&hallI(v)==i?ERAS[v.era].hall:'อาคาร'};
const jobName=u=>u.t>3?'':u.age<ADULT?'เด็ก':profName(u.p,eraOf(u))||'ชาวบ้าน';
const roleOf=u=>u.ro?roleName(u.ro,eraOf(u)):'';
const doing=u=>u.in?'อยู่ใน'+placeName(u.in):u.e?'ต่อสู้':JOB[u.j]||(u.age<ADULT?'เล่นตามวัยเด็ก':'พักผ่อน');
function closeCard(){sel=null;follow=null;$('card').hidden=true;$('side').hidden=!desk.matches}
const rows=L=>{const d=el('dl');for(const [a,b] of L)d.append(el('dt',a),el('dd',b));return d};
const foes=k=>Object.keys(k.war).map(q=>K.get(+q)?.n).filter(Boolean);
const bar=(f,t)=>{const m=el('div',null,'meter'),i=el('i');i.style.width=clamp(f*100,0,100)+'%';m.append(i);if(t){m.setAttribute('role','img');m.setAttribute('aria-label',t)}return m};
function card(){if(!sel)return;const {u,v,ride:r}=sel,P=$('cp'),H=$('ch'),F=$('cf'),C=$('ci');F.hidden=C.hidden=true;let k=null;
 if(u){const t=V.get(u.v),dead=u.hp<=0;k=t&&K.get(t.k);H.textContent=u.nm;const L=u.t<4?[['เผ่าพันธุ์',RACES[u.t].n],['อายุ',`${u.age} ปี ${u.sx?'หญิง':'ชาย'}`],['อาชีพ',jobName(u)],['ความรู้',u.kn|0]]:[['ชนิด',BEAST[u.t].n],['อายุ',u.age+' ปี'],...(isWild(u.t)?[['สถานะ',V.get(u.hm)?`สัตว์เลี้ยงของเมือง${V.get(u.hm).n}`:BEAST[u.t].hunt?'สัตว์ป่า ผู้ล่า':BEAST[u.t].tame?'สัตว์ป่า จับเลี้ยงได้':'สัตว์ป่า']]:[])];if(u.a)L.push(['อาวุธ',ARMS[u.a].n]);L.push(['ระดับ',u.lv],['สังหาร',u.k]);if(!dead&&(u.sick||u.bl))L.push(['สภาพ',u.sick?'กำลังป่วย':'ได้รับพร']);if(k)L.push(['เมือง',t.n]);if(k&&!dead)L.push(['กำลัง',doing(u)]);
  P.replaceChildren(el('div',dead?'เสียชีวิตแล้ว':(roleOf(u)?`${roleOf(u)}แห่ง${k?.n||''} `:'')+`พลังชีวิต ${Math.ceil(u.hp)}/${Math.round(u.m)}`),bar(u.hp/u.m),rows(L));F.hidden=dead;F.textContent=follow==u?'หยุดติดตาม':'ติดตาม'}
 else if(r){const t=V.get(r.v);k=t&&K.get(t.k);H.textContent=rideName(r);P.replaceChildren(...(r.hp<=0||!k?[el('p','ถูกทำลายแล้ว')]:[bar(r.hp/(RIDE[r.k].hp*(1+t.era*.15))),rows([['ประเทศ',k.n],['ประจำที่',t.n],['กำลัง',rideDoing(r)]])]))}
 else if(sel.b!==undefined){const i=sel.b,t=V.get(own[i]);k=t&&K.get(t.k);H.textContent=sel.nm=obj[i]==sel.o&&k?placeName(i):sel.nm||'อาคาร';if(obj[i]!=sel.o||!k){P.textContent='อาคารนี้ถูกทำลายแล้ว';return}
  const L=folkIn(i),ul=el('ul',null,'folk');for(const u of L.slice(0,4))ul.append(el('li',`${u.nm} ${roleOf(u)||jobName(u)} ${u.age} ปี`));if(L.length>4)ul.append(el('li',`และอีก ${L.length-4} คน`));P.replaceChildren(el('div',L.length?`มีคนอยู่ข้างใน ${L.length} จาก ${capOf(i)} คน`:`ตอนนี้ไม่มีคนอยู่ข้างใน รับได้ ${capOf(i)} คน`),bar(L.length/capOf(i)),ul,rows([['เมือง',t.n],['ประเทศ',k.n]]))}
 else{k=K.get(v.k);H.textContent='เมือง'+v.n;if(!V.has(v.id)||!k){P.textContent='เมืองนี้ล่มสลายแล้ว';return}const w=foes(k);P.replaceChildren(rows([['ประเทศ',k.n],['เผ่าพันธุ์',RACES[v.r].n],['ยุค',ERAS[v.era].s],['ประชากร',v.pop],['บ้าน / นา / คอก',`${v.houses.length} / ${v.farms.length} / ${v.pens.length}`],['สัตว์เลี้ยง',v.pens.reduce((a,i)=>a+(penPop.get(i)||0),0)+' ตัว'],...(v.pri?[['เร่งทำก่อน',v.pri.map(p=>NEED[p]).join(', ')]]:[]),['อาหาร',v.food|0],['ในศูนย์กลาง',(inside.get(hallI(v))||0)+' คน'],['ไม้ / หิน',`${v.wood|0} / ${v.stone|0}`],['สถานะ',w.length?'รบกับ '+w.join(', '):'สงบสุข']]))}
 if(k){C.hidden=false;C.onclick=()=>openCountry(k.id)}}
const rideDoing=r=>{const t=r.g&&V.get(r.g);return r.k=='boat'?r.st=='trade'?'ค้าขายกับ'+(t?.n||'ต่างเมือง'):r.st=='home'?'กลับท่า':'หาปลา':r.k=='ship'?t?'ออกรบที่'+t.n:'ลาดตระเวน':r.st=='park'?'จอดที่สนามบิน':r.st=='home'?'บินกลับฐาน':t?(r.k=='jet'?'โจมตี':'บินไป')+t.n:r.k=='jet'?'ลาดตระเวน':'บินชมวิว'};
$('cx').onclick=closeCard;$('cf').onclick=()=>{follow=follow==sel?.u?null:sel?.u;card()};
const ranks=()=>{count();return[...K.values()].map(k=>{const vs=[...V.values()].filter(v=>v.k==k.id);return{k,vs,p:vs.reduce((a,v)=>a+v.pop,0)}}).sort((a,b)=>b.p-a.p)};
// ภาพรวมโลก: แสดงตลอดบนจอคอมในแผงขวา
function worldPanel(){if(!desk.matches)return;const c=Array(18).fill(0);let pets=0,wild=0;for(const u of units)if(u.hp>0){c[u.t]++;if(isWild(u.t))u.hm?pets++:wild++}const w=$('world'),L=ranks().slice(0,4);w.replaceChildren(el('h2','ภาพรวมโลก'),rows([...RACES.map((r,i)=>[r.n,c[i]]),['สัตว์ป่า / สัตว์เลี้ยง',wild+' / '+pets],['ซอมบี้ / มังกร',c[6]+' / '+c[7]],['เมือง',V.size]]),el('h2','อาณาจักรใหญ่'),L.length?rows(L.map(r=>[r.k.n,r.p+' คน'])):el('p','ยังไม่มีอาณาจักร'))}
// ---------- หน้าต่างเมนูและอาณาจักร ----------
const fly=(x,y)=>{follow=null;cam.x=x;cam.y=y;cam.z=Math.max(cam.z,3);closeDlg()};
const MODAL=['map','top','dock','side','tut'];const inertAll=(on,extra=[])=>{for(const i of [...MODAL,...extra])$(i).inert=on};
let dlgFrom=null,dlgRe=null,dlgAt=0;               // dlgRe วาดเนื้อหาแท็บปัจจุบันใหม่โดยคงตำแหน่งเลื่อน
function openDlg(kind,title,tabs,at=0){const d=$('dlg');if(d.hidden)dlgFrom=document.activeElement;d.dataset.w=kind;d.hidden=$('veil').hidden=false;inertAll(true);$('dh').textContent=title;const T=$('dtabs'),B=$('dbody');
 const go=i=>{dlgAt=i;[...T.children].forEach((e,q)=>{e.setAttribute('aria-selected',q==i);e.tabIndex=q==i?0:-1});B.replaceChildren();B.scrollTop=0;B.setAttribute('aria-label',tabs[i][0]);tabs[i][1](B)};dlgRe=()=>{const y=B.scrollTop,n=[...B.querySelectorAll('button')].indexOf(document.activeElement);B.replaceChildren();tabs[dlgAt][1](B);B.scrollTop=y;if(n>=0)B.querySelectorAll('button')[n]?.focus({preventScroll:true})};
 T.replaceChildren(...tabs.map(([n],i)=>{const b=btn(n,()=>go(i));b.setAttribute('role','tab');b.onkeydown=e=>{const s={ArrowRight:1,ArrowLeft:-1}[e.key];if(s){const q=(i+s+tabs.length)%tabs.length;go(q);T.children[q].focus()}};return b}));go(at);T.children[at].focus({preventScroll:true});skin(d)}
function closeDlg(){if($('dlg').hidden)return;$('dlg').hidden=$('veil').hidden=true;inertAll(false);dlgFrom?.focus?.({preventScroll:true})}
$('dx').onclick=$('veil').onclick=closeDlg;
let askYes=null,askFrom=null;
function ask(h,p,yes,f){askFrom=document.activeElement;$('ah').textContent=h;$('ap').textContent=p;$('ayes').textContent=yes;askYes=f;$('ask').hidden=$('veil2').hidden=false;inertAll(true,['dlg']);$('ano').focus({preventScroll:true});skin($('ask'))}
function askClose(){$('ask').hidden=$('veil2').hidden=true;$('dlg').inert=false;if($('dlg').hidden)inertAll(false);askFrom?.focus?.({preventScroll:true})}
$('ano').onclick=$('veil2').onclick=askClose;$('ayes').onclick=()=>{const f=askYes;askClose();f?.()};
$('bK').onclick=()=>openDlg('k','อาณาจักร',[['อันดับ',B=>{const L=ranks();if(!L.length)B.append(el('p','ยังไม่มีอาณาจักร เปิดหมวดสิ่งมีชีวิต เลือกเผ่าและยุค แล้วแตะบนทุ่งหญ้า'));else B.append(el('p','แตะชื่อประเทศเพื่อดูข้อมูลละเอียดและการทูต'));L.forEach(({k,vs,p})=>{const b=btn(null,()=>openCountry(k.id),'big'),f=el('i',null,'flag'),s=el('span'),w=foes(k);f.style.background=k.c;s.append(el('b',k.n),el('small',`${RACES[k.r].n} ${ERAS[k.era].n} ${vs.length} เมือง`));if(w.length)s.append(el('small','รบกับ '+w.join(', ')));b.append(f,s,el('em',p+' คน'));B.append(b)})}],
 ['พงศาวดาร',B=>{if(!log.length)return B.append(el('p','ยังไม่มีเหตุการณ์ให้จดจำ'));const u=el('ul',null,'log');for(const l of log.slice(0,60)){const i=el('li');i.append(el('b','ปี '+l.yr),el('span',l.s));u.append(i)}B.append(u)}]]);
const WORLDS=[['ทวีป','cont',1,'แผ่นดินใหญ่หลายผืน มีสัตว์ป่าและแร่ รอเผ่าแรก'],['หมู่เกาะ','islands',1,'เกาะเล็กกระจายทั่วทะเล'],['แผ่นดินเดียว','pangaea',1,'ผืนเดียวติดกัน ปล่อยหลายเผ่าแล้วสงครามเกิดง่าย'],['ทุ่งราบว่าง','flat',0,'ที่ราบว่างเปล่า ปั้นเองทั้งหมด'],['ทะเลว่าง','ocean',0,'มีแต่ทะเล เริ่มจากศูนย์']];
const readSlot=n=>{try{const s=JSON.parse(localStorage.getItem(LS+n));return s&&s.v==1?s:null}catch{return null}};
function tabNew(B){B.append(el('p','เลือกแบบโลก โลกปัจจุบันจะถูกแทนที่'));for(const [n,k,l,d] of WORLDS){const b=btn(null,()=>ask('สร้างโลกใหม่?',`"${wname}" จะหายไปถ้ายังไม่ได้บันทึกลงช่อง แล้วแทนที่ด้วยโลกแบบ${n}`,'สร้างโลก',()=>{quiet=true;generate(k,l);closeCard();home();quiet=false;closeDlg();$('news').textContent='';if(l)toast('ยังไม่มีเผ่า ปล่อยได้ที่หมวดสิ่งมีชีวิต');stat();save('auto')}),'big'),s=el('span');s.append(el('b',n),el('small',d));b.append(icon(k),s);B.append(b)}}
function tabSave(B){const msg=el('p','บันทึกอยู่ในเบราว์เซอร์นี้ เกมบันทึกอัตโนมัติทุก 20 วินาที');msg.setAttribute('role','status');B.append(msg);
 for(const n of [1,2,3]){const w=el('div',null,'slot'),t=el('div'),lo=btn('โหลด',()=>{const q=readSlot(n);if(!q)return;ask('โหลดโลกนี้?',`"${wname}" ที่เล่นอยู่จะถูกแทนที่ด้วย "${q.wname}"`,'โหลด',()=>{if(load(q)){closeCard();closeDlg();$('news').textContent='';stat()}else msg.textContent=`โหลดช่อง ${n} ไม่สำเร็จ ข้อมูลบันทึกเสียหาย`})}),
  fill=()=>{const s=readSlot(n);t.replaceChildren(el('b',`ช่อง ${n}`),el('span',s?`${s.wname} ปีที่ ${1+(s.tick/60|0)} ประชากร ${s.units.filter(u=>u.t<4).length}`:'ว่าง'));lo.disabled=!s},
  put=()=>{msg.textContent=save(n)?`บันทึกลงช่อง ${n} แล้ว`:'บันทึกไม่สำเร็จ พื้นที่เบราว์เซอร์เต็มหรือถูกปิดไว้';fill()};
  w.append(t,btn('บันทึก',()=>{const s=readSlot(n);s?ask('บันทึกทับ?',`ช่อง ${n} มี "${s.wname}" ปีที่ ${1+(s.tick/60|0)} อยู่แล้ว ของเดิมจะหายไป`,'บันทึกทับ',put):put()}),lo);fill();B.append(w)}}
const seg=(L,cur,f)=>{const d=el('div',null,'seg');for(const [n,v] of L){const b=btn(n,()=>{[...d.children].forEach(e=>e.setAttribute('aria-pressed',e==b));f(v)});b.setAttribute('aria-pressed',v===cur);d.append(b)}return d};
const QTXT={eco:'ลดความละเอียดจอและเอฟเฟกต์ ประหยัดแบต',normal:'จอคมปานกลาง เหมาะกับมือถือทั่วไป',high:'คมชัดที่สุด เอฟเฟกต์เต็ม สำหรับเครื่องแรง'};
function tabSet(B){const q=el('p',QTXT[ql]);B.append(el('h3','คุณภาพภาพ'),seg(Object.entries(QUAL).map(([k,v])=>[v.n,k]),ql,k=>{q.textContent=QTXT[k];chooseQuality(k)}),q,el('h3','ลดคุณภาพเองเมื่อภาพกระตุก'),seg([['เปิด',true],['ปิด',false]],SET.auto,v=>{SET.auto=v;keepSet()}),el('h3','กลางวันและกลางคืน'),seg([['เปิด',true],['กลางวันตลอด',false]],SET.day,v=>{SET.day=v;keepSet()}),el('h3','เมฆลอยบังแผนที่'),seg([['แสดง',true],['ซ่อน',false]],SET.cloud,v=>{SET.cloud=v;keepSet()}),el('h3','เสียง'),seg([['เปิด',false],['ปิด',true]],mute,v=>{SET.mute=mute=v;keepSet()}),el('h3','ตัวเลข FPS'),seg([['แสดง',true],['ซ่อน',false]],SET.fps,v=>{SET.fps=v;$('fps').hidden=!v;keepSet()}))}
function tabHow(B){const L=(t,a,c)=>{const u=el('ol',null,'how'+(c||''));a.forEach(s=>u.append(el('li',s)));B.append(...(t?[el('h3',t)]:[]),u)};B.append(btn('เปิดคำแนะนำ 3 ขั้นอีกครั้ง',()=>{closeDlg();tutStart()}));
 L('เริ่มเล่น',['แตะหมวดด้านล่าง แล้วเลือกเครื่องมือ','แตะหรือลากบนแผนที่เพื่อใช้','แตะ "ยกเลิก" หรือ "สำรวจ" เพื่อกลับไปเลื่อนแผนที่']);
 L('เลื่อนและซูม',['ลากนิ้วเดียวในโหมดสำรวจเพื่อเลื่อน','ใช้สองนิ้วเลื่อนและซูมได้ทุกเมื่อ แม้ถือเครื่องมืออยู่','แตะคนหรือเมืองเพื่อดูข้อมูล กด "ติดตาม" ให้กล้องตามไป']);
 L('โลกทำงานอย่างไร',['โลกใหม่มีแต่สัตว์ คุณเป็นคนปล่อยเผ่าและเลือกยุคเริ่มต้น','ผู้คนตั้งเมือง ปลูกบ้าน ทำนา เลี้ยงสัตว์ ตกปลา ล่าสัตว์ และขุดแร่เอง','ยิ่งมีคนฉลาดมาก เมืองยิ่งเลือกทำเรื่องที่จำเป็นก่อน และของเสียหายน้อยลง','ฝนดับไฟ ฟื้นดินไหม้ และช่วยให้นาได้ผลดีขึ้น','แตะเมืองหลวงเพื่อดูข้อมูลทั้งประเทศ แตะอาคารเพื่อดูว่ามีใครอยู่']);
 L('การเลื่อนยุค',['เด็กเรียนที่โรงเรียน ยิ่งคนมีความรู้มาก ยิ่งวิจัยเร็ว','เมื่อความรู้สูงพอจะเกิดนักวิทยาศาสตร์ ไม่มีก็เลื่อนยุคไม่ได้','ต้องมีแร่ครบตามที่ยุคใหม่ต้องการ วางแร่ให้ได้ที่ ภูมิประเทศ > แร่ธาตุ','หนึ่งยุคใช้เวลาราว 150 ถึง 400 ปี เร่งเวลา 8x ได้']);
 L('การทูต',['สองประเทศต้องเจอกันก่อนจึงเริ่มการทูตได้ พบที่ชายแดน ทางเรือ หรือส่งคนออกสำรวจ','เจอกันครั้งแรก ผู้นำเรียกประชุมที่ปรึกษา แล้วเลือกโจมตี เรียกบรรณาการ เฝ้าดู ค้าขาย หรือผูกมิตร','ดูผลประชุมและเหตุผลได้ที่ ข้อมูลประเทศ > การทูต','หมวดพลังเทพ มีจับมือ หมางใจ หักหลัง แตะทีละสองประเทศ']);
 const k=el('div',null,'kbd');k.append(el('h3','คีย์บอร์ดและเมาส์'),rows([['ลูกศร / WASD','เลื่อนแผนที่'],['ล้อเมาส์','ซูม'],['คลิกขวาลาก','เลื่อนแผนที่'],['เว้นวรรค','หยุดหรือเดินเวลา'],['1 ถึง 5','เปิดหมวด'],['Esc','ปิดหรือยกเลิก']]));B.append(k)}
$('bM').onclick=()=>openDlg('m','เมนู',[['โลกใหม่',tabNew],['บันทึก',tabSave],['ตั้งค่า',tabSet],['วิธีเล่น',tabHow]]);
// ---------- คำแนะนำครั้งแรก 3 ขั้น ----------
const TUT=[['ปั้นแผ่นดิน','แตะ "ภูมิประเทศ" เลือกทุ่งหญ้า แล้วลากบนแผนที่เพื่อระบายพื้น',()=>$('nav').children[1]],['ปล่อยสิ่งมีชีวิต','แตะ "สิ่งมีชีวิต" เลือกเผ่าและยุค แล้วแตะบนพื้นหญ้า พวกเขาจะสร้างเมืองเอง',()=>$('nav').children[2]],['เฝ้าดูและลองพลัง','เร่งเวลาด้วย 3x หรือ 8x ใช้สองนิ้วซูม แตะเมืองหลวงเพื่อดูข้อมูลประเทศ แล้วลองภัยพิบัติหรือพลังเทพ',()=>$('speeds')]];let tutI=-1;
function tutStart(){tutI=-1;closeCard();if(!desk.matches){openCat=0;tool=HAND}show();tutNext()}
function tutNext(){if(++tutI>=TUT.length)return tutEnd();const [h,p]=TUT[tutI];$('tn').textContent=`ขั้นที่ ${tutI+1} จาก 3`;$('th').textContent=h;$('tp').textContent=p;$('tnext').textContent=tutI==2?'เริ่มเล่น':'ต่อไป';$('tskip').hidden=tutI==2;$('tut').hidden=$('ring').hidden=false;place();skin($('tut'));$('tnext').focus({preventScroll:true})}
function tutEnd(){tutI=-1;$('tut').hidden=$('ring').hidden=true;try{localStorage.setItem(LS+'tutorial','1')}catch{}}
function place(){if(tutI<0)return;const r=TUT[tutI][2]().getBoundingClientRect(),s=$('ring').style;s.left=r.left-3+'px';s.top=r.top-3+'px';s.width=r.width+6+'px';s.height=r.height+6+'px'}
$('tskip').onclick=tutEnd;$('tnext').onclick=tutNext;addEventListener('resize',()=>{place();skinAll()});
// ---------- ตั้งค่าและคุณภาพ ----------
const SET={q:'normal',auto:true,mute:false,fps:false,day:true,cloud:true};try{Object.assign(SET,JSON.parse(localStorage.getItem(LS+'settings'))||{})}catch{}if(!QUAL[SET.q])SET.q='normal';
const keepSet=()=>{try{localStorage.setItem(LS+'settings',JSON.stringify(SET))}catch{}};
const LOADTXT=[[.3,'กำลังปูพื้นดินและผืนน้ำ'],[.72,'กำลังปลูกป่าและก่อหมู่บ้าน'],[.96,'กำลังก่อไฟและเรียกเมฆ'],[2,'กำลังขัดเงาภาพ']];
function progress(f,s){const b=$('lb');b.firstElementChild.style.width=f*100+'%';b.setAttribute('aria-valuenow',f*100|0);$('lt').textContent=(s||LOADTXT.find(q=>f<q[0])[1])+' '+(f*100|0)+'%'}
function chooseQuality(k,byAuto){if(k==ql)return;setQuality(k);if(!byAuto){SET.q=k;keepSet()}frameWin.length=0}
// เฉลี่ยเฟรมทีละ 2 วินาที ถ้าช้ากว่า 45 FPS สองช่วงติดกันและไม่ได้ช้าเพราะการคำนวณโลก ให้ลดหนึ่งขั้น
const frameWin=[];let fpsNow=0,slowN=0;
function watchFps(dt,sim){if(dt>400||document.hidden){frameWin.length=0;return}frameWin.push([dt,sim]);let t=0,s=0;for(const f of frameWin){t+=f[0];s+=f[1]}if(t<2000)return;const a=t/frameWin.length,b=s/frameWin.length;fpsNow=1000/a;frameWin.length=0;if(SET.fps)$('fps').textContent=`${fpsNow.toFixed(0)} FPS`;
 slowN=a>22.3&&b<a*.5?slowN+1:0;if(slowN>1&&SET.auto&&ql!='eco'){slowN=0;const k=ql=='high'?'normal':'eco';chooseQuality(k,true);toast('ภาพกระตุก จึงลดคุณภาพเป็น'+QUAL[k].n)}}
