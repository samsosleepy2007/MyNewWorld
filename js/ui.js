// ---------- หน้าจอ: หมวด ถาดเครื่องมือ แถบเครื่องมือที่เลือก ----------
let tool=HAND,openCat=0,brush=2,hintT;
const desk=matchMedia('(min-width:1000px) and (min-height:521px)');
const el=(t,s,c)=>{const e=document.createElement(t);if(s!=null)e.textContent=s;if(c)e.className=c;return e};
const btn=(s,f,c)=>{const b=el('button',s,c);b.type='button';b.onclick=f;return b};
const icBtn=(ic,s,f,c)=>{const b=btn(null,f,c);b.append(icon(ic));if(s)b.append(el('span',s));return b};
function hint(s){const t=$('tip');if(!t)return toast(s);t.textContent=s;clearTimeout(hintT);hintT=setTimeout(()=>{if($('tip'))$('tip').textContent=descOf(tool)},2500)}
const descOf=t=>t==HAND?'ลากเพื่อเลื่อน แตะเพื่อดูข้อมูล':DESC[t.n];
function toast(s){const p=el('p',s),n=$('news');n.prepend(p);while(n.children.length>3)n.lastChild.remove();setTimeout(()=>p.remove(),5000)}
// แต่ละหมวดสร้างถาดครั้งเดียวแล้วเก็บไว้ใช้ซ้ำ
const trayC=new Map;
function trayOf(i){if(trayC.has(i))return trayC.get(i);const out=[];for(const [r,c,w,h,...ns] of CATS[i][2]){const t=el('h3',h),g=el('div',null,'grp');g.setAttribute('role','group');g.setAttribute('aria-label',h);t.style.cssText=`--r:${r*2+1};--c:${c};--w:${w}`;g.append(t);
  const span=w/ns.length;ns.forEach((n,k)=>{const b=icBtn(TOOLS.get(n).ic,n,()=>choose(TOOLS.get(n)),'tool');b.dataset.n=n;if(span>1)b.classList.add('wide');b.style.gridArea=`${r*2+2}/${c+k*span}/auto/span ${span}`;g.append(b)});out.push(g)}trayC.set(i,out);return out}
function choose(t){tool=t;if(!desk.matches)openCat=0;else if(t.cat)openCat=t.cat;show()}
function show(){const t=$('tray'),b=$('bar'),open=openCat>0;document.body.classList.toggle('open',open);
 if(open){t.replaceChildren(...trayOf(openCat));t.querySelectorAll('.tool').forEach(e=>e.setAttribute('aria-pressed',e.dataset.n==tool.n));t.setAttribute('aria-label','เครื่องมือ'+CATS[openCat][0]);if(!desk.matches)closeCard()}t.hidden=!open;
 [...$('nav').children].forEach((e,i)=>{e.setAttribute('aria-pressed',i==(openCat||tool.cat));if(i)e.setAttribute('aria-expanded',i==openCat)});
 b.hidden=desk.matches?false:open||tool==HAND;clearTimeout(hintT);
 if(!b.hidden){const p=el('div',null,'pick'),d=el('div'),s=el('span',descOf(tool));s.id='tip';d.append(el('b',tool.n),s);p.append(icon(tool.ic),d);if(tool!=HAND)p.append(btn('ยกเลิก',()=>{tool=HAND;show()}));b.replaceChildren(p);
  if(tool.b){const z=el('div');z.id='sz';z.setAttribute('role','group');z.setAttribute('aria-label','ขนาดแปรง');z.append(el('span','ขนาดแปรง'));[['เล็ก',1],['กลาง',2],['ใหญ่',4]].forEach(([n,v],i)=>{const e=icBtn('s'+i,n,()=>{brush=v;show()});e.setAttribute('aria-pressed',brush==v);z.append(e)});b.append(z)}}
 skin(t);skin(b)}
function category(i){if(!i){openCat=0;tool=HAND}else openCat=openCat==i?0:i;show()}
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
function inspect(x,y){regrid();let b=null,q=9;near(x,y+.4,2,(u,d)=>{if(d<q){q=d;b=u}});const v=inb(x,y)&&V.get(own[idx(x,y)]);sel=b?{u:b}:v?{v}:null;if(!sel)return closeCard();if(!desk.matches&&openCat){openCat=0;show()}$('side').hidden=$('card').hidden=false;card()}
const JOB={wood:'ตัดไม้',stone:'ขุดหิน',farm:'หาอาหาร',back:'ขนของกลับเมือง',army:'ออกรบ',settle:'ไปตั้งเมืองใหม่'};
function closeCard(){sel=null;follow=null;$('card').hidden=true;$('side').hidden=!desk.matches}
const rows=L=>{const d=el('dl');for(const [a,b] of L)d.append(el('dt',a),el('dd',b));return d};
const foes=k=>Object.keys(k.war).map(q=>K.get(+q)?.n).filter(Boolean);
function card(){if(!sel)return;const u=sel.u,v=sel.v,P=$('cp');if(u){const t=V.get(u.v),k=t&&K.get(t.k),dead=u.hp<=0;$('ch').textContent=u.nm;const L=[['เผ่าพันธุ์',u.t<4?RACES[u.t].n:BEAST[u.t].n],['อายุ',u.age+' ปี'],['ระดับ',u.lv],['สังหาร',u.k]];if(!dead)L.push(['สภาพ',u.sick?'กำลังป่วย':u.bl?'ได้รับพร':'แข็งแรง']);if(k)L.push(['เมือง',t.n],['อาณาจักร',k.n],['กำลัง',u.e?'ต่อสู้':u.age<8?'เล่นตามวัยเด็ก':JOB[u.j]||'พักผ่อน']);
  const m=el('div',null,'meter'),i=el('i');i.style.width=clamp(u.hp/u.m*100,0,100)+'%';m.append(i);P.replaceChildren(el('div',dead?'เสียชีวิตแล้ว':`พลังชีวิต ${Math.ceil(u.hp)}/${Math.round(u.m)}`),m,rows(L));$('cf').hidden=dead;$('cf').textContent=follow==u?'หยุดติดตาม':'ติดตาม'}
 else{const k=K.get(v.k);$('cf').hidden=true;$('ch').textContent='เมือง'+v.n;if(!V.has(v.id)||!k){P.textContent='เมืองนี้ล่มสลายแล้ว';return}const w=foes(k);P.replaceChildren(rows([['อาณาจักร',k.n],['เผ่าพันธุ์',RACES[v.r].n],['ประชากร',v.pop],['บ้าน / นา',`${v.houses.length} / ${v.farms.length}`],['อาหาร',v.food|0],['ไม้ / หิน',`${v.wood} / ${v.stone}`],['สถานะ',w.length?'รบกับ '+w.join(', '):'สงบสุข']]))}}
$('cx').onclick=closeCard;$('cf').onclick=()=>{follow=follow==sel?.u?null:sel?.u;card()};
const ranks=()=>{count();return[...K.values()].map(k=>{const vs=[...V.values()].filter(v=>v.k==k.id);return{k,vs,p:vs.reduce((a,v)=>a+v.pop,0)}}).sort((a,b)=>b.p-a.p)};
// ภาพรวมโลก: แสดงตลอดบนจอคอมในแผงขวา
function worldPanel(){if(!desk.matches)return;const c=[0,0,0,0,0,0,0,0];for(const u of units)if(u.hp>0)c[u.t]++;const w=$('world'),L=ranks().slice(0,4);w.replaceChildren(el('h2','ภาพรวมโลก'),rows([...RACES.map((r,i)=>[r.n,c[i]]),['แกะ / หมาป่า',c[4]+' / '+c[5]],['ซอมบี้ / มังกร',c[6]+' / '+c[7]],['เมือง',V.size]]),el('h2','อาณาจักรใหญ่'),L.length?rows(L.map(r=>[r.k.n,r.p+' คน'])):el('p','ยังไม่มีอาณาจักร'))}
// ---------- หน้าต่างเมนูและอาณาจักร ----------
const fly=(x,y)=>{follow=null;cam.x=x;cam.y=y;cam.z=Math.max(cam.z,3);closeDlg()};
const MODAL=['map','top','dock','side','tut'];const inertAll=(on,extra=[])=>{for(const i of [...MODAL,...extra])$(i).inert=on};
let dlgFrom=null;
function openDlg(kind,title,tabs,at=0){const d=$('dlg');if(d.hidden)dlgFrom=document.activeElement;d.dataset.w=kind;d.hidden=$('veil').hidden=false;inertAll(true);$('dh').textContent=title;const T=$('dtabs'),B=$('dbody');
 const go=i=>{[...T.children].forEach((e,q)=>{e.setAttribute('aria-selected',q==i);e.tabIndex=q==i?0:-1});B.replaceChildren();B.scrollTop=0;B.setAttribute('aria-label',tabs[i][0]);tabs[i][1](B)};
 T.replaceChildren(...tabs.map(([n],i)=>{const b=btn(n,()=>go(i));b.setAttribute('role','tab');b.onkeydown=e=>{const s={ArrowRight:1,ArrowLeft:-1}[e.key];if(s){const q=(i+s+tabs.length)%tabs.length;go(q);T.children[q].focus()}};return b}));go(at);T.children[at].focus({preventScroll:true});skin(d)}
function closeDlg(){if($('dlg').hidden)return;$('dlg').hidden=$('veil').hidden=true;inertAll(false);dlgFrom?.focus?.({preventScroll:true})}
$('dx').onclick=$('veil').onclick=closeDlg;
let askYes=null,askFrom=null;
function ask(h,p,yes,f){askFrom=document.activeElement;$('ah').textContent=h;$('ap').textContent=p;$('ayes').textContent=yes;askYes=f;$('ask').hidden=$('veil2').hidden=false;inertAll(true,['dlg']);$('ano').focus({preventScroll:true});skin($('ask'))}
function askClose(){$('ask').hidden=$('veil2').hidden=true;$('dlg').inert=false;if($('dlg').hidden)inertAll(false);askFrom?.focus?.({preventScroll:true})}
$('ano').onclick=$('veil2').onclick=askClose;$('ayes').onclick=()=>{const f=askYes;askClose();f?.()};
$('bK').onclick=()=>openDlg('k','อาณาจักร',[['อันดับ',B=>{const L=ranks();if(!L.length)B.append(el('p','ยังไม่มีอาณาจักร เปิดหมวดสิ่งมีชีวิต เลือกมนุษย์ แล้วแตะบนทุ่งหญ้า'));else B.append(el('p','แตะชื่ออาณาจักรเพื่อไปดูเมืองหลวง'));L.forEach(({k,vs,p})=>{const b=btn(null,()=>vs[0]&&fly(vs[0].x,vs[0].y),'big'),f=el('i',null,'flag'),s=el('span'),w=foes(k);f.style.background=k.c;s.append(el('b',k.n),el('small',`${RACES[k.r].n} ${vs.length} เมือง ตั้งปีที่ ${k.born}`));if(w.length)s.append(el('small','รบกับ '+w.join(', ')));b.append(f,s,el('em',p+' คน'));B.append(b)})}],
 ['พงศาวดาร',B=>{if(!log.length)return B.append(el('p','ยังไม่มีเหตุการณ์ให้จดจำ'));const u=el('ul',null,'log');for(const l of log.slice(0,60)){const i=el('li');i.append(el('b','ปี '+l.yr),el('span',l.s));u.append(i)}B.append(u)}]]);
const WORLDS=[['ทวีป','cont',1,'แผ่นดินใหญ่หลายผืน มีสี่เผ่ารออยู่'],['หมู่เกาะ','islands',1,'เกาะเล็กกระจายทั่วทะเล'],['แผ่นดินเดียว','pangaea',1,'ทุกเผ่าอยู่ติดกัน สงครามเกิดง่าย'],['ทุ่งราบว่าง','flat',0,'ที่ราบว่างเปล่า ปั้นเองทั้งหมด'],['ทะเลว่าง','ocean',0,'มีแต่ทะเล เริ่มจากศูนย์']];
const readSlot=n=>{try{const s=JSON.parse(localStorage.getItem(LS+n));return s&&s.v==1?s:null}catch{return null}};
function tabNew(B){B.append(el('p','เลือกแบบโลก โลกปัจจุบันจะถูกแทนที่'));for(const [n,k,l,d] of WORLDS){const b=btn(null,()=>ask('สร้างโลกใหม่?',`"${wname}" จะหายไปถ้ายังไม่ได้บันทึกลงช่อง แล้วแทนที่ด้วยโลกแบบ${n}`,'สร้างโลก',()=>{quiet=true;generate(k,l);closeCard();home();quiet=false;closeDlg();$('news').textContent='';stat();save('auto')}),'big'),s=el('span');s.append(el('b',n),el('small',d));b.append(icon(k),s);B.append(b)}}
function tabSave(B){const msg=el('p','บันทึกอยู่ในเบราว์เซอร์นี้ เกมบันทึกอัตโนมัติทุก 20 วินาที');msg.setAttribute('role','status');B.append(msg);
 for(const n of [1,2,3]){const w=el('div',null,'slot'),t=el('div'),lo=btn('โหลด',()=>{const q=readSlot(n);if(!q)return;ask('โหลดโลกนี้?',`"${wname}" ที่เล่นอยู่จะถูกแทนที่ด้วย "${q.wname}"`,'โหลด',()=>{if(load(q)){closeCard();closeDlg();$('news').textContent='';stat()}else msg.textContent=`โหลดช่อง ${n} ไม่สำเร็จ ข้อมูลบันทึกเสียหาย`})}),
  fill=()=>{const s=readSlot(n);t.replaceChildren(el('b',`ช่อง ${n}`),el('span',s?`${s.wname} ปีที่ ${1+(s.tick/60|0)} ประชากร ${s.units.filter(u=>u.t<4).length}`:'ว่าง'));lo.disabled=!s},
  put=()=>{msg.textContent=save(n)?`บันทึกลงช่อง ${n} แล้ว`:'บันทึกไม่สำเร็จ พื้นที่เบราว์เซอร์เต็มหรือถูกปิดไว้';fill()};
  w.append(t,btn('บันทึก',()=>{const s=readSlot(n);s?ask('บันทึกทับ?',`ช่อง ${n} มี "${s.wname}" ปีที่ ${1+(s.tick/60|0)} อยู่แล้ว ของเดิมจะหายไป`,'บันทึกทับ',put):put()}),lo);fill();B.append(w)}}
const seg=(L,cur,f)=>{const d=el('div',null,'seg');for(const [n,v] of L){const b=btn(n,()=>{[...d.children].forEach(e=>e.setAttribute('aria-pressed',e==b));f(v)});b.setAttribute('aria-pressed',v===cur);d.append(b)}return d};
const QTXT={eco:'ภาพเล็กลง ประหยัดแบตและหน่วยความจำ',normal:'ภาพ 128 พิกเซลต่อช่อง เหมาะกับมือถือทั่วไป',high:'คมชัดที่สุด เอฟเฟกต์เต็ม สำหรับเครื่องแรง'};
function tabSet(B){const q=el('p',QTXT[ql]);B.append(el('h3','คุณภาพภาพ'),seg(Object.entries(QUAL).map(([k,v])=>[v.n,k]),ql,k=>{q.textContent=QTXT[k];chooseQuality(k)}),q,el('h3','ลดคุณภาพเองเมื่อภาพกระตุก'),seg([['เปิด',true],['ปิด',false]],SET.auto,v=>{SET.auto=v;keepSet()}),el('h3','เสียง'),seg([['เปิด',false],['ปิด',true]],mute,v=>{SET.mute=mute=v;keepSet()}),el('h3','ตัวเลข FPS'),seg([['แสดง',true],['ซ่อน',false]],SET.fps,v=>{SET.fps=v;$('fps').hidden=!v;keepSet()}))}
function tabHow(B){const L=(t,a,c)=>{const u=el('ol',null,'how'+(c||''));a.forEach(s=>u.append(el('li',s)));B.append(...(t?[el('h3',t)]:[]),u)};B.append(btn('เปิดคำแนะนำ 3 ขั้นอีกครั้ง',()=>{closeDlg();tutStart()}));
 L('เริ่มเล่น',['แตะหมวดด้านล่าง แล้วเลือกเครื่องมือ','แตะหรือลากบนแผนที่เพื่อใช้','แตะ "ยกเลิก" หรือ "สำรวจ" เพื่อกลับไปเลื่อนแผนที่']);
 L('เลื่อนและซูม',['ลากนิ้วเดียวในโหมดสำรวจเพื่อเลื่อน','ใช้สองนิ้วเลื่อนและซูมได้ทุกเมื่อ แม้ถือเครื่องมืออยู่','แตะคนหรือเมืองเพื่อดูข้อมูล กด "ติดตาม" ให้กล้องตามไป']);
 L('โลกทำงานอย่างไร',['ผู้คนตั้งเมือง ปลูกบ้าน ทำนา และขยายดินแดนเอง','เมืองต้องการทุ่งหญ้า ป่าไม้ และภูเขาหิน','อาณาจักรโตพอจะแย่งดินแดนและทำสงครามกัน']);
 const k=el('div',null,'kbd');k.append(el('h3','คีย์บอร์ดและเมาส์'),rows([['ลูกศร / WASD','เลื่อนแผนที่'],['ล้อเมาส์','ซูม'],['คลิกขวาลาก','เลื่อนแผนที่'],['เว้นวรรค','หยุดหรือเดินเวลา'],['1 ถึง 5','เปิดหมวด'],['Esc','ปิดหรือยกเลิก']]));B.append(k)}
$('bM').onclick=()=>openDlg('m','เมนู',[['โลกใหม่',tabNew],['บันทึก',tabSave],['ตั้งค่า',tabSet],['วิธีเล่น',tabHow]]);
// ---------- คำแนะนำครั้งแรก 3 ขั้น ----------
const TUT=[['ปั้นแผ่นดิน','แตะ "ภูมิประเทศ" เลือกทุ่งหญ้า แล้วลากบนแผนที่เพื่อระบายพื้น',()=>$('nav').children[1]],['ปล่อยสิ่งมีชีวิต','แตะ "สิ่งมีชีวิต" เลือกมนุษย์ แล้วแตะบนพื้นหญ้า พวกเขาจะสร้างเมืองเอง',()=>$('nav').children[2]],['เฝ้าดูและลองพลัง','เร่งเวลาด้วย 3x หรือ 8x ใช้สองนิ้วซูม แตะผู้คนเพื่อดูข้อมูล แล้วลองภัยพิบัติหรือพลังเทพ',()=>$('speeds')]];let tutI=-1;
function tutStart(){tutI=-1;closeCard();if(!desk.matches){openCat=0;tool=HAND}show();tutNext()}
function tutNext(){if(++tutI>=TUT.length)return tutEnd();const [h,p]=TUT[tutI];$('tn').textContent=`ขั้นที่ ${tutI+1} จาก 3`;$('th').textContent=h;$('tp').textContent=p;$('tnext').textContent=tutI==2?'เริ่มเล่น':'ต่อไป';$('tskip').hidden=tutI==2;$('tut').hidden=$('ring').hidden=false;place();skin($('tut'));$('tnext').focus({preventScroll:true})}
function tutEnd(){tutI=-1;$('tut').hidden=$('ring').hidden=true;try{localStorage.setItem(LS+'tutorial','1')}catch{}}
function place(){if(tutI<0)return;const r=TUT[tutI][2]().getBoundingClientRect(),s=$('ring').style;s.left=r.left-3+'px';s.top=r.top-3+'px';s.width=r.width+6+'px';s.height=r.height+6+'px'}
$('tskip').onclick=tutEnd;$('tnext').onclick=tutNext;addEventListener('resize',()=>{place();skinAll()});
// ---------- ตั้งค่าและคุณภาพ ----------
const SET={q:'normal',auto:true,mute:false,fps:false};try{Object.assign(SET,JSON.parse(localStorage.getItem(LS+'settings'))||{})}catch{}if(!QUAL[SET.q])SET.q='normal';
const keepSet=()=>{try{localStorage.setItem(LS+'settings',JSON.stringify(SET))}catch{}};
let busy=false;
const LOADTXT=[[.3,'กำลังปูพื้นดินและผืนน้ำ'],[.72,'กำลังปลูกป่าและก่อหมู่บ้าน'],[.96,'กำลังก่อไฟและเรียกเมฆ'],[2,'กำลังขัดเงาภาพ']];
function progress(f,s){const b=$('lb');b.firstElementChild.style.width=f*100+'%';b.setAttribute('aria-valuenow',f*100|0);$('lt').textContent=(s||LOADTXT.find(q=>f<q[0])[1])+' '+(f*100|0)+'%'}
// ลดคุณภาพทำได้ทันทีโดยทิ้งภาพ 128 ส่วนการเพิ่มต้องวาดชุดภาพใหม่พร้อมแถบโหลด
async function chooseQuality(k,byAuto){if(busy||k==ql)return;setQuality(k);if(!byAuto){SET.q=k;keepSet()}frameWin.length=0;
 if(Q.li>Art.top)Art.drop(Q.li);else if(Q.li<Art.top){busy=true;const l=$('load');l.classList.remove('done');l.hidden=false;progress(0);await Art.load(Q.li,progress);worldChanged();l.hidden=true;busy=false}}
// เฉลี่ยเฟรมทีละ 2 วินาที ถ้าช้ากว่า 45 FPS สองช่วงติดกันและไม่ได้ช้าเพราะการคำนวณโลก ให้ลดหนึ่งขั้น
const frameWin=[];let fpsNow=0,slowN=0;
function watchFps(dt,sim){if(dt>400||document.hidden){frameWin.length=0;return}frameWin.push([dt,sim]);let t=0,s=0;for(const f of frameWin){t+=f[0];s+=f[1]}if(t<2000)return;const a=t/frameWin.length,b=s/frameWin.length;fpsNow=1000/a;frameWin.length=0;if(SET.fps)$('fps').textContent=`${fpsNow.toFixed(0)} FPS`;
 slowN=a>22.3&&b<a*.5?slowN+1:0;if(slowN>1&&SET.auto&&ql!='eco'){slowN=0;const k=ql=='high'?'normal':'eco';chooseQuality(k,true);toast('ภาพกระตุก จึงลดคุณภาพเป็น'+QUAL[k].n)}}
