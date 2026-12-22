// ---------- สิ่งมีชีวิต ----------
// 9 เฟรมต่อชุด: 0-1 ยืน, 2-5 เดิน, 6-8 โจมตี วาดแยกซ้าย/ขวาเพื่อให้แสงมาจากซ้ายบนเสมอ
// ชุดภาพสร้างเมื่อเห็นบนจอครั้งแรก แยกตามสีอาณาจักร และทิ้งชุดที่ไม่ได้ใช้นานสุดเมื่อเกินเพดาน
const PU=[160,144,80,132],UD=[PU,PU,PU,PU,[144,112,72,98],[192,128,92,112],PU,[512,400,256,372]];  // หน่วย 128 ต่อช่อง: กว้าง สูง จุดยืน
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const KR={};
function kRamp(c){if(KR[c])return KR[c];const q=hex(c),m=(a,f)=>q.map((v,i)=>v+(a[i]-v)*f|0),D=[28,16,34],L=[255,246,226];return KR[c]=[m(D,.78),m(D,.6),m(D,.42),m(D,.22),q,m(L,.24),m(L,.46),m(L,.7)]}
const skinOf=['skinA','skinO','skinE','skinD',0,0,'skinZ'];

// ท่าทางตามเฟรม: ขาแกว่ง ตัวกระเพื่อม และมุมแขนถืออาวุธ
function pose(f){const P={bob:0,L:0,R:0,lL:0,lR:0,arm:.35,back:-.25,lean:0,f};if(f<2){P.bob=f*2.2;P.arm=.35+f*.06}
 else if(f<6){const a=(f-2)/4*6.2832,s=Math.sin(a+.4),c=Math.cos(a+.4);P.L=s*15;P.R=-s*15;P.lL=Math.max(0,c)*9;P.lR=Math.max(0,-c)*9;P.bob=-Math.abs(c)*3.4;P.arm=.35-s*.5;P.back=-.25+s*.55;P.lean=2.5}
 else{P.lean=[-6,9,4][f-6];P.arm=[-2.35,1.15,.75][f-6];P.back=[.5,-.7,-.3][f-6];P.L=[-6,-12,-8][f-6];P.R=[7,14,9][f-6]}return P}

function sheep(g,f){const P=pose(f),y=98-0,b=f<6?P.bob:0,hx=f>5?[-6,12,4][f-6]:0,hy=f>5?[-4,8,2][f-6]:f==1?3:0;const leg=(x,s,l,d)=>limb(g,x,y-26,x+s*.6,y-l-2,8,6.4,'ash',3-d,1.2);leg(50,P.R,P.lR,1);leg(90,P.L,P.lL,1);leg(42,P.L,P.lL,0);leg(82,P.R,P.lR,0);
 const p=new Pix(144,112);clump(p,[[44,y-44+b,20],[62,y-52+b,21,3],[82,y-46+b,20,2],[58,y-34+b,19,5],[78,y-34+b,17,5],[36,y-36+b,14],[70,y-42+b,22,8]].map(q=>LX<0?q:[144-q[0],...q.slice(1)]),'bone',5,{b:.72,leaf:7,rag:5});const k=p.canvas();g.save();if(LX>0){g.translate(144,0);g.scale(-1,1)}g.drawImage(k,0,0);g.restore();ball(g,26,y-44+b,8,7,'bone',6);
 const X=106+hx,Y=y-50+b+hy;shape(g,[[X-10,Y-8],[X-24,Y-2,X-18,Y-12],[X-8,Y+3]],'ash',3,1);ball(g,X,Y,14,15,'ash',3.4,1.8);ball(g,X+8,Y+6,9.5,8.4,'ash',4,1.6);const q=new Pix(144,112);clump(q,[[X-4,Y-13,11],[X+4,Y-14,8]].map(o=>LX<0?o:[144-o[0],...o.slice(1)]),'bone',8,{b:.74,leaf:5,rag:4});const m=q.canvas();g.save();if(LX>0){g.translate(144,0);g.scale(-1,1)}g.drawImage(m,0,0);g.restore();g.fillStyle=col('bone',7);g.beginPath();g.ellipse(X+5,Y-1,4,4.6,0,0,7);g.fill();g.fillStyle=col('ash',0);g.beginPath();g.ellipse(X+6,Y-.5,2.3,3.2,0,0,7);g.fill();line(g,[[X+11,Y+10],[X+16,Y+8]],1.6,col('ash',.6))}
function wolf(g,f){const P=pose(f),y=112,b=f<6?P.bob:0,at=f>5?[-8,16,6][f-6]:0,cr=f==6?6:0,R='iron';const leg=(x,s,l,d,back)=>{const k=x+s*.5+(back?-5:3);limb(g,x+at*.4,y-46+cr,k+at*.3,y-24-l*.6,15-d*2,9,R,3.4-d,1.4);limb(g,k+at*.3,y-24-l*.6,x+s+at*.2,y-l-4,9,6.4,R,3.8-d,1.2);ball(g,x+s+3+at*.2,y-l-3,7,4.2,R,4-d)};
 const tl=f==0?0:f==1?4:Math.sin(f)*5;shape(g,[[42,y-58+b],[8,y-58+tl,24,y-74],[2,y-34+tl,2,y-48],[22,y-42+tl,12,y-36],[46,y-46+b,34,y-48]],R,3.2,1.5);shape(g,[[12,y-52+tl],[2,y-34+tl,1,y-46],[14,y-42+tl]],R,6,.8);
 leg(56,P.R,P.lR,1.2,1);leg(116,P.L,P.lL,1.2,0);
 shape(g,[[40,y-56+b+cr],[78,y-68+b,56,y-72],[126+at,y-66+b+cr,108+at,y-72],[132+at,y-44+b+cr,138+at,y-56],[90,y-34+b,112,y-34],[46,y-40+b,64,y-30]],R,3.7,1.8);shape(g,[[62,y-37+b],[112+at,y-38+b+cr,90,y-44],[124+at,y-46+b+cr],[90,y-33+b,108,y-34]],R,6,.9);const rr=mul(f+3);for(let q=0;q<26;q++){const x=46+rr()*78,Y=y-64+b+rr()*20;line(g,[[x,Y],[x-6,Y+4]],1.7,col(R,rr()<.5?2:5))}
 leg(48,P.L,P.lL,0,1);leg(110+at*.3,P.R,P.lR,0,0);
 const X=134+at,Y=y-74+b+cr*1.5+(f==7?4:0);shape(g,[[114+at,y-70+b+cr],[X-6,Y-16],[X+6,Y+12],[120+at,y-42+b+cr]],R,3.8,1.4);for(const [d,l] of [[-9,2.4],[3,4]]){shape(g,[[X+d-7,Y-8],[X+d-2,Y-28],[X+d+7,Y-9]],R,l,1);shape(g,[[X+d-3,Y-10],[X+d-1,Y-21],[X+d+3,Y-10]],'red',2.6,.6)}ball(g,X,Y,16.5,14.5,R,4,1.7);
 const o=f==7?8:f==6?4:0;if(o){shape(g,[[X+4,Y+5],[X+30,Y+5+o],[X+25,Y+11+o],[X+4,Y+14]],R,3,1);shape(g,[[X+6,Y+3],[X+31,Y+2],[X+27,Y+6+o],[X+8,Y+10]],'red',1.6,.6);for(let q=0;q<4;q++){shape(g,[[X+12+q*5,Y+3],[X+16+q*5,Y+3],[X+14+q*5,Y+8]],'bone',7,.2)}}shape(g,[[X+4,Y-8],[X+33,Y-2,X+20,Y-8],[X+33,Y+5],[X+6,Y+9]],R,4.8,1.3);ball(g,X+33,Y-1,4,3.4,'ash',1.2);if(!o)line(g,[[X+12,Y+8],[X+30,Y+5]],1.6,col('ash',.6));g.fillStyle=col('gold',5.6);g.beginPath();g.ellipse(X+7,Y-3,4.4,3.4,.3,0,7);g.fill();g.fillStyle=col('ash',0);g.fillRect(X+7,Y-5,2.2,4.4);line(g,[[X+1,Y-9],[X+12,Y-6]],2.6,col(R,1.4))}

function dragon(g,f){g.translate(256,372);g.scale(.9,.9);g.translate(-248,-372);const R='dragon',w=f<2?[.2,.45][f]:f<6?Math.sin((f-2)/4*6.2832)*1:[-.7,.5,.15][f-6],by=250-(f<2?f*4:w*12),nx=f>5?[-34,28,12][f-6]:0,ny=f>5?[-18,22,8][f-6]:0;
 // ปีก: มุมตามจังหวะกระพือ w (1 = ยกสุด, -1 = กดสุด)
 const wing=(x,y,s,l)=>{const up=-w*128-36,E=[x-8*s,y+up*.55],T=[x-66*s,y+up*1.12-14],F=[[x-196*s,y+up*.62+18],[x-178*s,y+up*.12+54],[x-128*s,y-up*.05+74],[x-62*s,y+52]];const P=[[x+22*s,y],E,T];let q=T;for(const p of F){P.push([p[0],p[1],(q[0]+p[0])/2+16*s,(q[1]+p[1])/2+14]);q=p}P.push([x-18*s,y+20]);shape(g,P,R,l,1.6);
  clipTo(g,P,()=>{for(const p of F){line(g,[E,p],12,col(R,l-1.3));line(g,[[E[0]+LX*4,E[1]-3],[p[0]+LX*4,p[1]-3]],3,col(R,l+1.5))}const r=mul(s*9+3);for(let k=0;k<16;k++)line(g,[[x-r()*170*s,y+up*.4+r()*90],[x-r()*170*s,y+up*.4+r()*90]],1,col(R,l-.8))});
  limb(g,x+16*s,y+2,E[0],E[1],19,13,R,l+.8,1.6);limb(g,E[0],E[1],T[0],T[1],13,7,R,l+.8,1.6);tusk(g,T[0],T[1]+2,T[0]+12*s,T[1]-20,8,0);for(const p of F)line(g,[E,p],4,col(R,l+.6))};
 wing(262,by-42,.86,1.7);
 // หาง
 const tail=(n)=>{const a=n,sw=Math.sin(f*1.6)*12;return[210-a*190,by+4+a*34+Math.sin(a*3.4)*-46+sw*a]};for(let q=0;q<=24;q++){const a=q/24,[X,Y]=tail(1-a),r=5+a*a*30+a*6;ball(g,X,Y,r,r*.92,R,3.7,1.8);if(q%3==1&&q>2)shape(g,[[X-6,Y-r+4],[X-5,Y-r-12-a*6],[X+7,Y-r+4]],'gold',3.6,1.3)}{const [X,Y]=tail(1);shape(g,[[X+8,Y-5],[X-10,Y-22,X,Y-20],[X-34,Y-2,X-26,Y-14],[X-12,Y+18,X-26,Y+14],[X+8,Y+5]],R,3,1.6)}
 // ขาหลัง
 const claw=(x,y,l)=>{for(let q=-1;q<=1;q++)tusk(g,x+q*7,y-2,x+q*10+4,y+12,7,0)};const leg=(x,y,l,s)=>{ball(g,x,y,27*s,25*s,R,l,1.8);limb(g,x+2,y+10,x-10,y+42*s,22*s,14*s,R,l-.2,1.4);limb(g,x-10,y+42*s,x+4,y+62*s,14*s,11*s,R,l,1.4);claw(x+7,y+64*s,l)};leg(222,by+18,2.4,.86);leg(318,by+24,2.4,.74);
 // ลำตัว
 shape(g,[[176,by-4],[232,by-50,196,by-46],[326,by-40,290,by-58],[352,by+4,354,by-24],[290,by+48,336,by+40],[190,by+26,228,by+52]],R,3.9,2);const Bp=[[200,by+26],[270,by+30,232,by+36],[346,by-4,322,by+18],[338,by+20],[288,by+48,326,by+40],[196,by+28,226,by+52]];shape(g,Bp,'gold',4.8,1.4);clipTo(g,Bp,()=>{for(let q=0;q<11;q++)line(g,[[206+q*14,by+6],[200+q*14,by+56,212+q*14,by+32]],2.4,col('gold',2))});
 {const r=mul(7);clipTo(g,[[184,by-6],[232,by-46,200,by-42],[326,by-36,290,by-54],[344,by-6],[270,by+22],[200,by+20]],()=>{for(let y=-48;y<24;y+=8)for(let x=184+(y/8&1)*5;x<348;x+=11){g.strokeStyle=col(R,r()<.5?2.2:5.3);g.lineWidth=1.4;g.beginPath();g.arc(x,by+y,5,.3,2.8);g.stroke()}})}for(let q=0;q<8;q++)shape(g,[[198+q*17,by-36-Math.sin(q/7*3.1)*13],[199+q*17,by-60-Math.sin(q/7*3.1)*16],[214+q*17,by-38-Math.sin(q/7*3.1)*13]],'gold',4.2-q*.15,1.3);
 leg(244,by+26,3.9,.96);leg(334,by+28,3.8,.8);
 // คอและหัว
 const neck=a=>[338+a*(70+nx)+Math.sin(a*3)*8,by-20-Math.sin(a*1.9)*78+a*ny+a*8];for(let q=0;q<=16;q++){const a=q/16,[X,Y]=neck(a),r=31-a*13;ball(g,X,Y,r,r,R,3.9,1.8);ball(g,X+r*.45,Y+r*.42,r*.52,r*.5,'gold',4.4,1.2);if(q%3==0&&q<15)shape(g,[[X-r*.6,Y-r*.6],[X-r*1.15,Y-r*1.35],[X-r*.1,Y-r*.86]],'gold',4,1.2)}
 const [HX,HY]=neck(1),X=HX+12,Y=HY-6,o=f==7?20:f==6?6:3;tusk(g,X-8,Y-14,X-52,Y-44,15,14);tusk(g,X+2,Y-16,X-30,Y-58,14,14);
 shape(g,[[X-10,Y+10],[X+56,Y+13+o,X+20,Y+20+o],[X+62,Y+19+o],[X+48,Y+26+o],[X-6,Y+28,X+20,Y+32+o*.6]],R,3,1.3);if(o>4){shape(g,[[X+4,Y+8],[X+58,Y+8],[X+54,Y+16+o],[X+6,Y+20]],'lava',f==7?6:4,1);for(let q=0;q<5;q++)shape(g,[[X+22+q*8,Y+17+o],[X+28+q*8,Y+17+o],[X+25+q*8,Y+8+o]],'bone',6.6,.4)}
 ball(g,X,Y,25,22,R,4.1,1.9);shape(g,[[X-6,Y-18],[X+40,Y-8,X+20,Y-18],[X+72,Y+2,X+66,Y-10],[X+68,Y+13],[X+8,Y+17]],R,4.5,1.6);for(let q=0;q<6;q++)shape(g,[[X+18+q*8,Y+12],[X+24+q*8,Y+12],[X+21+q*8,Y+20]],'bone',6.8,.4);ball(g,X+64,Y-2,3,2.4,'ash',.8);g.fillStyle=col('gold',6);g.beginPath();g.ellipse(X+16,Y-5,7.6,5.4,.25,0,7);g.fill();g.fillStyle=col('ash',0);g.beginPath();g.ellipse(X+17,Y-5,2,5,0,0,7);g.fill();line(g,[[X+4,Y-14],[X+27,Y-8]],5,col(R,1.6));shape(g,[[X-16,Y+4],[X-42,Y+12],[X-14,Y+20]],R,3,1.3);
 if(f==7)for(let q=0;q<6;q++)ball(g,X+74+q*8,Y+18+o*.4+Math.sin(q*2)*5,9+q*1.6,8+q*1.5,'lava',5.6,1.6);
 wing(286,by-40,1,3.7)}

// สัตว์: วาดต้นฉบับละเอียดแล้วลดเป็น 32 พิกเซลต่อช่อง
function beastFrame(t,dir,f){const [w,h]=UD[t],c=mk(w,h),g=rd(c);if(dir<0){g.translate(w,0);g.scale(-1,1);LX=1}[sheep,wolf,0,dragon][t-4](g,f);LX=-1;const o=ink(reduce(finish(c,{line:.5,grain:4})));c.width=0;return o}
const flipX=c=>{const o=mk(c.width,c.height),g=rd(o);g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0);c.width=0;return o};
function manFrame(t,look,color,e,sx,dir,f){const hz=look=='horse',[w,h]=hz?HCELL:PCELL,d=new Dot(w,h);(hz?rider:person)(d,{t,e,sx,k:look,C:t==6?'cloth':kRamp(color)},f);const c=ink(d.canvas(.2));return dir<0?flipX(c):c}

// ---------- แคชชุดภาพ: 9 เฟรมต่อชุด สร้างเมื่อเห็นบนจอครั้งแรก ----------
const SHEETS=new Map;let sheetBytes=0,sheetT=0;
function dropSheet(k,s){sheetBytes-=s.c.width*s.c.height*4;s.c.width=s.c.height=0;SHEETS.delete(k)}
// k = กุญแจ, [w,h] = ขนาดจริงต่อเฟรม, draw(f) คืนแคนวาส 32 พิกเซลต่อช่อง คืนชุดภาพพร้อมเฟรมที่ขอหรือเฟรมที่มีอยู่ถ้ายังวาดไม่ทัน
function sheet(k,w,h,li,f,draw){k+='|'+li;let s=SHEETS.get(k);const n=li-BASE;if(s){SHEETS.delete(k);SHEETS.set(k,s)}else{const W2=w>>n,H2=h>>n,b=W2*3*H2*3*4;for(const[kk,q]of SHEETS){if(sheetBytes+b<=Q.unitMB*1048576)break;if(q.fr<frameNo-1)dropSheet(kk,q)}const c=mk(W2*3,H2*3);s={c,g:c.getContext('2d'),w:W2,h:H2,m:0};sheetBytes+=b;SHEETS.set(k,s)}
 s.fr=frameNo;if(!(s.m>>f&1)){if(sheetT<Q.build||!s.m&&sheetT<Q.build*3){const t0=performance.now();let c=draw(f);for(let l=0;l<n;l++){const o=halve(c);c.width=0;c=o}s.g.drawImage(c,f%3*s.w,(f/3|0)*s.h);c.width=0;s.m|=1<<f;sheetT+=performance.now()-t0}else if(s.m)f=31-Math.clz32(s.m&-s.m);else return null}s.f=f;return s}
function beastSheet(t,dir,li,f){return sheet('b'+t+dir,UD[t][0]/PK,UD[t][1]/PK,li,f,q=>beastFrame(t,dir,q))}
function manSheet(u,color,li,f){const L=u.t==6?'':lookOf(u),e=u.t==6?0:eraOf(u),sx=u.sx||0,dir=u.f<0?-1:1,z=L=='horse'?HCELL:PCELL;return sheet(`${u.t}|${color}|${e}${sx}${L}${dir}`,z[0],z[1],li,f,q=>manFrame(u.t,L,color,e,sx,dir,q))}
