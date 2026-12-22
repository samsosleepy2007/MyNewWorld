// ---------- สิ่งมีชีวิต ----------
// 9 เฟรมต่อชุด: 0-1 ยืน, 2-5 เดิน, 6-8 โจมตี วาดแยกซ้าย/ขวาเพื่อให้แสงมาจากซ้ายบนเสมอ
// ชุดภาพสร้างเมื่อเห็นบนจอครั้งแรก แยกตามสีอาณาจักร และทิ้งชุดที่ไม่ได้ใช้นานสุดเมื่อเกินเพดาน
const UD=[[208,192,76,174],[240,208,84,188],[176,208,82,190],[208,176,80,158],[144,112,72,98],[192,128,92,112],[176,192,88,174],[512,400,256,372]];
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const KR={};
function kRamp(c){if(KR[c])return KR[c];const q=hex(c),m=(a,f)=>q.map((v,i)=>v+(a[i]-v)*f|0),D=[28,16,34],L=[255,246,226];return KR[c]=[m(D,.78),m(D,.6),m(D,.42),m(D,.22),q,m(L,.24),m(L,.46),m(L,.7)]}
const skinOf=['skinA','skinO','skinE','skinD',0,0,'skinZ'];

// ท่าทางตามเฟรม: ขาแกว่ง ตัวกระเพื่อม และมุมแขนถืออาวุธ
function pose(f){const P={bob:0,L:0,R:0,lL:0,lR:0,arm:.35,back:-.25,lean:0,f};if(f<2){P.bob=f*2.2;P.arm=.35+f*.06}
 else if(f<6){const a=(f-2)/4*6.2832,s=Math.sin(a+.4),c=Math.cos(a+.4);P.L=s*15;P.R=-s*15;P.lL=Math.max(0,c)*9;P.lR=Math.max(0,-c)*9;P.bob=-Math.abs(c)*3.4;P.arm=.35-s*.5;P.back=-.25+s*.55;P.lean=2.5}
 else{P.lean=[-6,9,4][f-6];P.arm=[-2.35,1.15,.75][f-6];P.back=[.5,-.7,-.3][f-6];P.L=[-6,-12,-8][f-6];P.R=[7,14,9][f-6]}return P}

const BODY=[// ขา ลำตัวสูง ไหล่กว้าง สะโพก หัว แขน
 {leg:34,th:46,sw:25,hw:19,hr:26,al:35,aw:13,lw:15},{leg:30,th:52,sw:36,hw:23,hr:25,al:43,aw:18,lw:18},
 {leg:43,th:46,sw:20,hw:16,hr:23.5,al:38,aw:11,lw:13},{leg:19,th:42,sw:31,hw:26,hr:26,al:31,aw:17,lw:18},0,0,{leg:34,th:46,sw:24,hw:18,hr:25,al:37,aw:12,lw:13}];
function humanoid(g,t,kid,kr,f){const B=BODY[t],S=skinOf[t],P=pose(f),[w,h,ax,ay]=UD[t];g.save();g.translate(ax,ay);if(kid)g.scale(.64,.64);
 const hr=B.hr*(kid?1.2:1),leg=B.leg*(kid?.8:1),hipY=-leg-4+P.bob*.4,top=hipY-B.th*(kid?.86:1)+P.bob,lx=P.lean,C=kr,sh=[lx*1.1,top+9];
 const foot=(x,y,l,r)=>shape(g,[[x-7,y+1],[x-7,y-8],[x+4,y-8],[x+13,y-2,x+12,y-7],[x+13,y+1]],r,l,1.1);
 const Leg=(s,dx,lift,d)=>{const x0=s*B.hw*.46,x1=x0+dx,kx=(x0+x1)/2+3,ky=(hipY-lift-4)/2;const pant=t==1?S:t==6?'ash':t==2?'teal':'wood';limb(g,x0,hipY,kx,ky,B.lw,B.lw*.86,pant,3.4-d,1.2);limb(g,kx,ky,x1,-lift-6,B.lw*.86,B.lw*.7,t==1?S:t==6?S:pant,3-d,1.2);if(t==6)limb(g,x1,-lift-4,x1+7,-lift-1,8,6,S,3.4-d);else foot(x1,-lift,t==3?3-d:3.2-d,t==3?'iron':t==1?'hide':'wood')};
 const hand=a=>[sh[0]+Math.sin(a)*B.al,sh[1]+Math.cos(a)*B.al*.98];
 const Arm=(x,a,d,sleeve,sr)=>{const X=x+Math.sin(a)*B.al*.52,Y=sh[1]+Math.cos(a)*B.al*.5,b=a+.32,HX=X+Math.sin(b)*B.al*.5,HY=Y+Math.cos(b)*B.al*.48;limb(g,X,Y,HX,HY,B.aw*.9,B.aw*.74,S,4.2-d,1.4);limb(g,x,sh[1],X,Y,B.aw*1.12,B.aw,sleeve,sr-d,1.4);ball(g,HX,HY,B.aw*.47,B.aw*.47,S,4.6-d,1.3);return[HX,HY]};
 const zom=t==6,ba=zom?[1.25,1.35,1.2,1.4,1.3,1.35,.9,1.7,1.5][f]:P.back;
 // หลังตัว: ผ้าคลุม ผม ธนู
 if(t==2&&!kid)shape(g,[[-B.sw*.7+lx,top+4],[B.sw*.4+lx,top+4],[B.hw*.7,hipY+22],[-B.hw-9-P.R*.35,hipY+26,-B.sw*1.1,hipY-10],[-B.hw-3,hipY+15]],C,2.8,1.2);
 if(t==0&&!kid)shape(g,[[-B.sw*.8+lx,top+5],[2+lx,top+5],[-3,hipY+12],[-B.hw-8-P.R*.4,hipY+17,-B.sw*1.2,hipY-12]],C,2.4,1);
 const bh=Arm(-B.sw*.62+lx,ba,1.1,t==1?S:C,t==1?3:3.4);
 Leg(-1,P.R,P.lR,.9);Leg(1,P.L,P.lL,0);
 // ลำตัว
 const T=[[-B.sw+lx,top+10],[-B.sw*.55+lx,top,-B.sw*.95+lx,top+1],[B.sw*.55+lx,top],[B.sw+lx,top+10,B.sw*.95+lx,top+1],[B.hw+1,hipY],[-B.hw-1,hipY]],hem=(l,d)=>shape(g,[[-B.hw-1,hipY-3],[B.hw+1,hipY-3],[B.hw+4+P.L*.18,hipY+d],[2,hipY+d+3],[-B.hw-4+P.R*.18,hipY+d]],C,l,1.4);
 if(t==0){shape(g,T,C,4.1,1.7);hem(3.7,15);if(!kid){shape(g,[[-B.sw*.5+lx,top+1],[B.sw*.5+lx,top+1],[B.hw*.62,hipY-12],[-B.hw*.62,hipY-12]],'iron',4,1.7);line(g,[[lx,top+3],[1,hipY-13]],1.6,col('iron',1.6))}line(g,[[-B.hw,hipY-5],[B.hw,hipY-5]],6,col('wood',2.4));ball(g,4,hipY-5,3.6,3.6,'gold',5)}
 if(t==1){shape(g,T,S,4,1.9);line(g,[[lx-15,top+22],[lx,top+27,lx-6,top+28],[lx+17,top+21,lx+8,top+28]],1.8,col(S,1.8));line(g,[[lx,top+28],[lx,hipY-9]],1.6,col(S,2.4));hem(3.8,20);shape(g,[[-B.sw+lx,top+8],[-B.sw+16+lx,top],[B.hw+2,hipY-12],[B.hw,hipY]],C,4.4,1.3);for(let q=-3;q<=3;q++){ball(g,lx+q*9,top+3+Math.abs(q)*-1.2,8,6,'hide',2.6,1.6)}if(!kid)for(let q=-1;q<=1;q++)shape(g,[[lx+q*9-3,top+10],[lx+q*9+3,top+10],[lx+q*9,top+20]],'bone',5.6,1);line(g,[[-B.hw,hipY-4],[B.hw,hipY-4]],7,col('hide',2));ball(g,3,hipY-4,5,4.6,'bone',5.6)}
 if(t==2){shape(g,T,C,4.4,1.7);hem(4.1,kid?12:26);line(g,[[lx-7,top+2],[lx+2,top+17],[lx+9,top+2]],2.6,col('gold',5.6));line(g,[[-B.hw,hipY-6],[B.hw,hipY-6]],4.4,col('honey',3));for(const q of [-1,1]){g.fillStyle=col('leaf',5+q*-.7);g.beginPath();g.ellipse(4+q*4,hipY-6,5,2.8,q*.6,0,7);g.fill()}}
 if(t==3){shape(g,T,'iron',3.9,1.8);hem(3.8,13);shape(g,[[-13+lx,top+2],[13+lx,top+2],[12,hipY+14],[-12,hipY+14]],C,4.3,1.4);for(const q of [-1,1])ball(g,lx+q*B.sw*.8,top+8,11,9,'iron',4.4,1.8);line(g,[[-B.hw-1,hipY-3],[B.hw+1,hipY-3]],8,col('wood',2));shape(g,box(-6,hipY-8,7,hipY+2),'gold',4.8,1.4)}
 if(t==6){shape(g,T,'cloth',2,1.4);shape(g,[[-B.hw-1,hipY-3],[B.hw+1,hipY-3],[B.hw+3,hipY+10],[8,hipY+4],[3,hipY+14],[-5,hipY+5],[-B.hw-3,hipY+12]],'cloth',1.6,1);shape(g,[[2+lx,top+16],[16+lx,top+12],[14,hipY-14],[5,hipY-10]],'skinZ',3,1.2);for(let q=0;q<3;q++)line(g,[[5+lx*.6,top+20+q*7],[14+lx*.6,top+18+q*7]],2,col('bone',5));line(g,[[-14,top+16],[-8,top+28]],3,col('red',1.6))}
 // หัว
 const x=lx*1.5+3,y=top-hr*.62,r=hr;
 if(t==2)shape(g,[[x-r*.95,y-r*.5],[x-r*1.05,y+r*1.7,x-r*1.6,y+r*.7],[x-r*.1,y+r*1.35],[x,y]],'gold',3.4,1.4);
 if(t==0)ball(g,x-r*.24,y-r*.1,r*.88,r*.88,'wood',2.4,1.5);
 ball(g,x,y,r*.92,r*.9,S,4.7,1.5);if(t==1)shape(g,[[x-r*.4,y+r*.3],[x+r*.95,y+r*.12],[x+r*.86,y+r*.92,x+r*1.12,y+r*.6],[x-r*.2,y+r*.95,x+r*.3,y+r*1.12]],S,4.2,1.2);
 const E=(ex,ey,big=1)=>{g.fillStyle=col('bone',7);g.beginPath();g.ellipse(ex,ey,3.9*big,4.8*big,0,0,7);g.fill();g.fillStyle=col('ash',0);g.beginPath();g.ellipse(ex+1.3,ey+.5,2.4*big,3.5*big,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(ex+(LX<0?0:1.6),ey-2.6,1.8,1.8)},ey=y+r*.08;
 if(zom){g.fillStyle=col('ash',.6);for(const q of [.12,.62]){g.beginPath();g.ellipse(x+r*q,ey,5.4,5.8,0,0,7);g.fill()}ball(g,x+r*.14,ey,2.7,2.7,'lava',5.2);ball(g,x+r*.64,ey,2.7,2.7,'lava',5.2);shape(g,[[x-r*.05,y+r*.46],[x+r*.72,y+r*.4],[x+r*.6,y+r*.76],[x+r*.08,y+r*.8]],'red',.6,.4);for(let q=0;q<4;q++)g.fillStyle=col('bone',5),g.fillRect(x+r*(.06+q*.16),y+r*.46,2.8,3.6);shape(g,[[x-r*.9,y-r*.1],[x-r*.5,y-r*.95,x-r*.95,y-r*.7],[x-r*.2,y-r*.68],[x-r*.42,y-r*.2]],'ash',2,1);shape(g,[[x+r*.05,y-r*.95],[x+r*.42,y-r*.8],[x+r*.2,y-r*.42]],'red',2,1);line(g,[[x-r*.3,y+r*.5],[x-r*.1,y+r*.62]],2.4,col('skinZ',1))}
 else{E(x+r*.16,ey);E(x+r*.62,ey,.92);const br=t==1?3.4:2.4,hc=[['wood',2],['ash',1],['gold',3],['lava',3]][t];line(g,[[x+r*.02,ey-7.6+(t==1?0:1)],[x+r*.3,ey-7+(t==1?3:0)]],br,col(...hc));line(g,[[x+r*.5,ey-7+(t==1?3:0)],[x+r*.78,ey-7.6+(t==1?0:1)]],br,col(...hc));
  if(t!=3)ball(g,x+r*.44,y+r*.36,t==1?4.4:3,t==1?3.2:2.6,S,4,1.2);if(t!=1&&t!=3)line(g,[[x+r*.24,y+r*.6],[x+r*.58,y+r*.58,x+r*.42,y+r*.7]],2,col(S,1.4));g.fillStyle=col('red',5.4,.0);}
 if(t==0){shape(g,[[x-r*1.02,y+r*.36],[x-r*.5,y-r*1.02,x-r*1.2,y-r*.7],[x+r*.72,y-r*.72,x+r*.2,y-r*1.26],[x+r*.9,y-r*.3],[x+r*.3,y-r*.46,x+r*.62,y-r*.56],[x-r*.34,y-r*.26],[x-r*.4,y+r*.26],[x-r*.66,y+r*.62]],'wood',3.4,1.7);line(g,[[x-r*.5,y-r*.8],[x+r*.3,y-r*.86,x-r*.1,y-r*.98]],2.4,col('wood',5.4));ball(g,x-r*.36,y+r*.18,4.2,5.4,S,4.2,1.2)}
 if(t==1){shape(g,[[x-r*.95,y],[x-r*.6,y-r*.9,x-r*1.05,y-r*.6],[x+r*.2,y-r*.95],[x-r*.2,y-r*.5],[x-r*.55,y+r*.3]],'ash',1.8,1);shape(g,[[x-r*.5,y-r*.8],[x-r*.42,y-r*1.52,x-r*.8,y-r*1.3],[x+r*.16,y-r*.88,x+r*.1,y-r*1.3]],C,4,1.4);shape(g,[[x-r*.5,y+r*.02],[x-r*1.3,y-r*.36],[x-r*.66,y+r*.42]],S,4,1.4);for(const q of [.12,.68])tusk(g,x+r*q,y+r*.68,x+r*(q+(q>.4?.12:-.1)),y+r*.2,6,0);line(g,[[x+r*.02,y+r*.66],[x+r*.86,y+r*.6]],2,col(S,1.2))}
 if(t==2){shape(g,[[x-r*1.02,y+r*.5],[x-r*.4,y-r*1.06,x-r*1.2,y-r*.7],[x+r*.74,y-r*.66,x+r*.3,y-r*1.22],[x+r*.84,y-r*.22],[x+r*.1,y-r*.5,x+r*.5,y-r*.52],[x-r*.44,y-r*.05],[x-r*.42,y+r*.72],[x-r*.8,y+r*1.1]],'gold',4.9,1.7);shape(g,[[x-r*.3,y+r*.02],[x-r*1.5,y-r*.62,x-r*.9,y-r*.42],[x-r*.36,y+r*.46,x-r*.9,y+r*.2]],S,5,1.4);line(g,[[x-r*.5,y+r*.16],[x-r*1.1,y-r*.34]],1.8,col(S,2.6));line(g,[[x-r*.78,y-r*.5],[x+r*.86,y-r*.4,x+r*.1,y-r*.7]],3,col('teal',4.6));ball(g,x+r*.42,y-r*.55,3.4,3.4,'teal',5.6)}
 if(t==3){if(!kid)shape(g,[[x-r*.78,y+r*.18],[x-r*.12,y+r*.26],[x+r*.96,y+r*.16],[x+r*.55,y+r*1.62,x+r*1.2,y+r*1.1],[x+r*.16,y+r*1.96],[x-r*.4,y+r*1.5],[x-r*.78,y+r*.18,x-r*1.05,y+r*.9]],'lava',2.7,1.7);if(!kid){for(let q=0;q<4;q++)line(g,[[x-r*.4+q*r*.32,y+r*.62],[x-r*.12+q*r*.16,y+r*1.5]],2,col('lava',q<2?4.3:1.4));line(g,[[x-r*.06,y+r*1.36],[x+r*.4,y+r*1.34]],4,col('gold',5))}ball(g,x+r*.42,y+r*.3,6.6,5,S,4.6,1.4);if(!kid)shape(g,[[x-r*.1,y+r*.5],[x+r*.42,y+r*.42,x+r*.1,y+r*.3],[x+r*.98,y+r*.48,x+r*.76,y+r*.28],[x+r*.42,y+r*.66]],'lava',3.8,1.2);
  if(kid)ball(g,x-r*.2,y-r*.45,r*.86,r*.58,'lava',3,1.5);else{shape(g,[[x-r*1.06,y-r*.06],[x-r*.2,y-r*1.36,x-r*1.12,y-r*1.12],[x+r*.98,y-r*.12,x+r*.96,y-r*1.18]],'iron',4.2,2);line(g,[[x-r*1.04,y-r*.08],[x+r*.98,y-r*.14]],6,col('gold',4.6));line(g,[[x,y-r*1.2],[x+r*.06,y-r*.2]],5,col('gold',4));for(const q of [-1,1])tusk(g,x+q*r*.86,y-r*.5,x+q*r*1.4,y-r*1.24,9,q*-14)}}
 if(kid)ball(g,x+r*.8,y+r*.34,3.4,2.6,'red',5.6,.4);
 // แขนหน้าและอาวุธ
 const a=zom?[1.4,1.5,1.35,1.55,1.45,1.5,1.05,1.85,1.6][f]:P.arm,H0=[sh[0]+B.sw*.62+Math.sin(a)*B.al*.52+Math.sin(a+.32)*B.al*.5,sh[1]+Math.cos(a)*B.al*.5+Math.cos(a+.32)*B.al*.48];
 if(!kid&&!zom){g.save();g.translate(...H0);const ang=f<6?[.42,.46,.5,.36,.5,.36][f]:[-.85,2,2.35][f-6];
  if(t==0){g.rotate(ang);shape(g,[[-4,-6],[-3.4,-58],[0,-68],[3.4,-58],[4,-6]],'iron',5.8,1.6);line(g,[[0,-8],[0,-56]],1.4,col('iron',3));line(g,[[-10,-6],[10,-6]],5,col('gold',4.6));limb(g,0,-3,0,8,5,5,'wood',2.4);ball(g,0,11,3.6,3.6,'gold',5)}
  if(t==1){g.rotate(ang);limb(g,0,18,0,-58,7,7,'wood',3,1.4);shape(g,[[2,-62],[29,-70,16,-62],[29,-26,38,-48],[2,-36,14,-36]],'iron',4.2,2);line(g,[[28,-68],[28,-28,37,-48]],2.4,col('iron',7));shape(g,[[-2,-58],[-16,-50],[-2,-42]],'bone',5.4,1.2);line(g,[[-4,-40],[4,-40]],4,col('hide',5))}
  if(t==2){const dr=f==6?1:0;g.rotate(f<6?.12:0);const q=dr?-20:-2;line(g,[[-4,-46],[q,0],[-4,46]],1.4,col('bone',6));for(const [w2,l] of [[6,2],[3,5]])line(g,[[-4,-46],[16,0,14,-30],[-4,46,14,30]],w2,col('honey',l));if(f==6){line(g,[[-20,0],[30,0]],2.4,col('honey',5));shape(g,[[28,-4],[38,0],[28,4]],'iron',6,.6)}}
  if(t==3){g.rotate(ang);limb(g,0,16,0,-46,6.6,6.6,'wood',3.2,1.4);shape(g,box(-18,-64,20,-40),'iron',4.4,1.9);shape(g,box(-19,-66,-13,-38),'gold',4.8,1.3);shape(g,box(14,-66,21,-38),'gold',4.2,1.3)}
  g.restore()}
 Arm(sh[0]+B.sw*.62,a,0,t==1?S:t==6?'cloth':C,t==1?4:t==6?2.4:4.4);if(t==0&&!kid)ball(g,sh[0]+B.sw*.66,sh[1]-1,10,8,'iron',4.8,1.7);if(t==1&&!kid){ball(g,sh[0]+B.sw*.68,sh[1]-3,12,9,'hide',3,1.6);tusk(g,sh[0]+B.sw*.7,sh[1]-7,sh[0]+B.sw*1.05,sh[1]-26,8,4)}
 // โล่ของมนุษย์
 if(t==0&&!kid){const s=f>5?[20,10,12][f-6]:-24,yy=sh[1]+(f>5?20:28);ball(g,-B.sw*.7+lx+s*.35,yy,16,18,'wood',3,1.6);ball(g,-B.sw*.7+lx+s*.35,yy,13,15,C,4.2,1.4);ball(g,-B.sw*.7+lx+s*.35,yy,4.6,4.8,'iron',5.4,1.6)}
 g.restore()}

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

function drawFrame(t,color,kid,dir,f){const [w,h]=UD[t],c=mk(w,h),g=c.getContext('2d',{willReadFrequently:true});if(dir<0){g.translate(w,0);g.scale(-1,1);LX=1}const kr=t<4?kRamp(color):null;if(t<4||t==6)humanoid(g,t,kid,kr||'cloth',f);else[sheep,wolf,0,dragon][t-4](g,f);LX=-1;return finish(c,{line:.5,grain:4,keep:kr})}

const SHEETS=new Map;let sheetBytes=0,sheetT=0;
function dropSheet(k,s){sheetBytes-=s.c.width*s.c.height*4;s.c.width=s.c.height=0;SHEETS.delete(k)}
// คืนชุดภาพที่พร้อมใช้ พร้อมเฟรมที่ขอ หรือเฟรมที่มีอยู่ถ้ายังวาดไม่ทันในรอบนี้
function unitSheet(t,color,kid,dir,li,f){const k=t+'|'+color+'|'+(kid?1:0)+dir+li;let s=SHEETS.get(k);if(s){SHEETS.delete(k);SHEETS.set(k,s)}else{const[w,h]=UD[t],W2=w>>li,H2=h>>li,b=W2*3*H2*3*4;for(const[kk,q]of SHEETS){if(sheetBytes+b<=Q.unitMB*1048576)break;if(q.fr<frameNo-1)dropSheet(kk,q)}const c=mk(W2*3,H2*3);s={c,g:c.getContext('2d'),w:W2,h:H2,m:0,li};sheetBytes+=b;SHEETS.set(k,s)}
 s.fr=frameNo;if(!(s.m>>f&1)){if(sheetT<Q.build||!s.m&&sheetT<Q.build*3){const t0=performance.now();let c=drawFrame(t,color,kid,dir,f);for(let l=0;l<li;l++){const o=halve(c);c.width=0;c=o}s.g.drawImage(c,f%3*s.w,(f/3|0)*s.h);c.width=0;s.m|=1<<f;sheetT+=performance.now()-t0}else if(s.m)f=31-Math.clz32(s.m&-s.m);else return null}s.f=f;return s}
