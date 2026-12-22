// ---------- ผู้คน: วาดตรงที่ 32 พิกเซลต่อช่อง ----------
// ตัวละครสูงราว 24-30 พิกเซล หันขวาเป็นหลัก เฟรม 0-1 ยืน, 2-5 เดิน, 6-8 ลงมือ (เงื้อ ฟาด ชักกลับ)
// kind = อาชีพ อาวุธ หรือตำแหน่ง: farm wood mine craft trade teach sci chief vice kid spear bow sword horse gun rifle auto laser
const PCELL=[40,36,20,33];                       // กว้าง สูง จุดยืน x y
const HAIR=[['wood',2],['ash',1],['gold',5],['lava',2]];
const PDIM=[{hw:9,hh:8,bw:8,bh:8,lg:5},{hw:10,hh:8,bw:11,bh:8,lg:5},{hw:8,hh:8,bw:7,bh:9,lg:6},{hw:10,hh:8,bw:10,bh:7,lg:3},0,0,{hw:9,hh:8,bw:8,bh:8,lg:5}];
// ชุดชาวบ้านแต่ละยุค: เสื้อ แขน กางเกง รองเท้า เข็มขัด ('C' = สีอาณาจักร, 'S' = สีผิว)
const WEAR=[{t:['hide',3],a:'S',p:'S',s:'S',b:'C'},{t:['bone',5],a:'S',p:'S',s:['wood',3],b:'C'},{t:'C',a:'C',p:['wood',2],s:['wood',1],b:['gold',3]},{t:'C',a:'C',p:['cloth',5],s:['ash',1],b:['bone',6]},{t:['wood',2],a:['cloth',6],p:['ash',3],s:['ash',1],b:'C'},{t:'C',a:'C',p:['deep',3],s:['bone',6],b:['deep',2]},{t:['snow',5],a:['snow',5],p:['snow',4],s:'C',b:'C'}];
const GUNS={gun:1,rifle:1,auto:1,laser:1},FIGHT={spear:1,bow:1,sword:1,horse:1,gun:1,rifle:1,auto:1,laser:1};
function person(d,o,f){const {t,e,sx,k}=o,C=o.C||'cloth',S=skinOf[t],kid=k=='kid',zom=t==6;let {hw,hh,bw,bh,lg}=PDIM[t];if(kid){hw-=1;hh-=1;bw-=2;bh-=3;lg=Math.max(2,lg-2)}
 const cx=d.cx??20,G=d.gy??33,walkF=f>1&&f<6,act=f>5?f-5:0,bob=f==1?1:walkF&&f%2?-1:0,la=walkF?[3,1,-3,-1][f-2]:act==2?-3:0,lift=walkF&&f%2;
 const w=zom?{t:['cloth',2],a:'S',p:['ash',3],s:'S',b:['cloth',1]}:WEAR[e],R=(x,l=0)=>x=='C'?[C,4+l]:x=='S'?[S,4+l]:[x[0],x[1]+l];
 let top=R(w.t),arm=R(w.a),pant=R(w.p),shoe=R(w.s),belt=R(w.b);const sol=FIGHT[k],ld=k=='chief'||k=='vice';
 // เครื่องแบบทหารและตำแหน่งพิเศษทับชุดชาวบ้าน
 if(sol){if(e==0){belt=['bone',5]}else if(e==1){top=['gold',4];arm=[S,4]}else if(e==2){top=k=='bow'?['leaf',3]:[C,4];arm=['iron',4];pant=['iron',3];shoe=['iron',2]}else if(e==3){top=[C,3];arm=[C,3];pant=['bone',6];belt=['bone',7]}else if(e==4){top=['hill',3];arm=['hill',3];pant=['hill',2];shoe=['wood',1];belt=['wood',1]}else if(e==5){top=['leaf',3];arm=['leaf',2];pant=['leaf',2];shoe=['ash',1];belt=['ash',2]}else{top=['iron',4];arm=['iron',3];pant=['iron',2];shoe=['iron',5];belt=[C,5]}}
 if(k=='sci'){if(e<2){top=['cloth',5];arm=['cloth',5]}else if(e<4){top=['deep',3];arm=['deep',3];belt=['gold',5]}else{top=['snow',6];arm=['snow',6];belt=['snow',4]}}
 if(k=='teach'&&e>0&&e<4){top=['wood',3];arm=['wood',3]}if(k=='trade'&&e>3){top=['ash',2];arm=['ash',2];pant=['ash',2];belt=['bone',7]}if(k=='craft'&&e>3&&e<6){top=['deep',4];arm=['deep',4];pant=['deep',3]}
 if(ld){if(e>0&&e<4){top=[k=='chief'?'red':C,3];arm=top}else if(e>3&&e<6){top=['ash',1];arm=['ash',1];pant=['ash',1];shoe=['ash',0];belt=['bone',7]}}
 const by=G-lg-bh+1+bob,hy=by-hh+1,x0=cx-(bw>>1),x1=x0+bw,hx=cx-(hw>>1)+(walkF?1:act==2?2:0),long=!zom&&(k=='sci'||k=='teach'&&e<4||ld&&e<4||sx&&!sol&&e<5&&e!=0&&k!='mine')&&!kid;
 // ผ้าคลุมและของด้านหลัง
 if(ld&&e<4&&!kid)for(let q=0;q<bh+lg-1;q++)d.r(x0-2-(q>>2)-(la>0?1:0),by+1+q,bw-1,1,k=='chief'?(e==0?'hide':'red'):C,q>bh?1:2);
 if(sol&&e==2&&k=='sword')for(let q=0;q<bh+1;q++)d.r(x0-1-(q>>2),by+1+q,4,1,C,2);
 if(k=='trade'&&e<4){d.b(x0-4,by,5,7,'wood',3);d.r(x0-4,by+2,5,1,'wood',5)}
 if(k=='bow'&&t<4){d.r(x0-2,by-1,3,6,'wood',2);d.p(x0-2,by-2,'bone',7);d.p(x0,by-3,'bone',7)}
 // แขนหลัง
 const bs=walkF?-la:0;d.r(x0-1+(bs>0?1:bs<0?-1:0),by+2,2,bh-4,arm[0],arm[1]-1);d.r(x0-1+(bs>0?2:bs<0?-2:0),by+bh-3,2,2,zom?S:sol&&e==6?'iron':S,3);
 // ขา
 const leg=(x,dx,up,dk)=>{for(let q=0;q<lg-1;q++){const X=x+Math.round(dx*q/(lg||1));d.r(X,G-lg+q-(up&&q>lg-3?1:0),3,1,pant[0],pant[1]-dk)}d.r(x+dx,G-2-up,3,2,shoe[0],shoe[1]-dk);d.r(x+dx+2,G-1-up,2,1,shoe[0],shoe[1]-dk)};
 leg(cx-(bw>4?4:3)+(bw>8?-1:0),-la,la<0&&lift?1:0,1);leg(cx+(bw>8?1:0),la,la>0&&lift?1:0,0);
 // ลำตัว
 d.b(x0,by,bw,bh,top[0],top[1]);d.r(x0+1,by+bh-2,bw-2,1,belt[0],belt[1]);
 if(e==0&&!zom){d.r(x0,by+bh-1,bw,2,top[0],top[1]-1);d.p(x0+1,by+bh+1,top[0],2);d.p(x1-2,by+bh+1,top[0],2);d.r(x0,by,3,3,S,4);d.p(cx+1,by+3,'hide',5);d.p(cx-1,by+5,'hide',1);if(!sol)d.l(x0+3,by,x1-2,by+4,C,4)}
 if(e==1&&!sol&&!long&&!zom){d.r(x0,by+bh-1,bw,2,'bone',4);d.r(x0,by+bh,bw,1,C,4)}
 if(e==2&&!sol&&!long&&!zom)d.r(x0,by+bh-1,bw,2,top[0],top[1]-1);
 if(e==3&&!long&&!zom){d.r(cx,by+1,1,bh-1,'bone',6);d.r(cx-1,by,3,2,'bone',7);if(sol){d.l(x0+1,by+1,x1-2,by+bh-2,'bone',7);d.l(x1-2,by+1,x0+1,by+bh-2,'bone',7)}}
 if(e==4&&!sol&&!ld&&k!='craft'&&!long){d.r(cx,by+1,2,bh-3,'cloth',7);d.r(cx-1,by,4,1,C,5)}
 if(e==4&&sol){d.p(cx,by+3,'gold',5);d.p(cx,by+5,'gold',5);d.r(x0,by+1,2,1,C,5)}
 if(e==5&&sol){d.r(x0+1,by+2,bw-2,4,'leaf',1);d.p(x0+2,by+3,'hill',4);d.p(cx+2,by+4,'hill',4);d.r(x0,by+1,2,1,C,5);d.p(x0+1,by+6,'grass',5)}
 if(e==6&&!zom){d.r(cx,by+1,1,bh-3,sol?C:'teal',sol?6:6);d.p(cx+2,by+2,C,6);if(sol){d.b(x0-1,by-1,3,4,C,4);d.b(x1-2,by-1,3,4,C,4)}}
 if(e==1&&sol){d.r(x0+1,by+3,bw-2,1,'gold',2);d.r(x0,by+bh-1,bw,2,C,3);for(let q=0;q<bw;q+=2)d.p(x0+q,by+bh,'bone',5)}
 if(e==2&&sol){d.r(x0,by+bh-1,bw,2,top[0],3);if(k!='bow'){d.r(cx,by+2,1,4,'gold',5);d.r(cx-1,by+3,3,1,'gold',5)}}
 if(k=='craft'&&e<6)d.b(x0+2,by+3,bw-3,bh-2,e>3?'hide':'hide',e>3?4:3);if(k=='mine'&&e>3)d.r(x0+1,by+2,bw-2,1,'gold',6);
 if(ld&&e>3&&e<6){d.r(cx,by+1,2,3,'bone',7);d.r(cx,by+1,1,4,k=='chief'?'red':C,4);d.l(x0,by+1,x0+2,by+bh-2,'gold',5)}
 if(ld&&e==6)d.l(x0,by+1,x1-2,by+bh-2,'gold',6);
 if(long){const sl=k=='sci'||k=='teach'||ld?lg-1:Math.max(1,lg-2),l2=top;for(let q=0;q<sl;q++){const ex=(q+1)>>1;d.r(x0-ex+(la>0?0:0),by+bh-1+q,bw+ex*2,1,l2[0],l2[1]-(q&1?1:0));d.p(x0+bw+ex-1,by+bh-1+q,l2[0],l2[1]-2)}if(e==2&&k!='sci'&&!ld)d.r(cx-1,by+bh-1,4,sl-1,'bone',6);if(e==1)d.r(x0-1,by+bh-2+sl,bw+2,1,C,4)}
 if(zom){d.p(x0+2,by+2,'skinZ',2);d.r(cx+1,by+3,2,3,'red',1);d.p(x0,by+bh-1,'cloth',4)}
 // หัว
 const hr=zom?['ash',1]:HAIR[t],old=k=='sci'&&e<4&&!sx,hc=old?['bone',6]:hr;
 if(!zom&&(sx||t==2)&&!(sol&&e==6))d.r(hx-1,hy+2,3,sx||t==2?hh+2:4,hc[0],hc[1]-1);
 d.r(hx,hy,hw,hh-1,S,5);d.r(hx+1,hy+hh-1,hw-2,1,S,4);d.r(hx+hw-1,hy+2,1,hh-4,S,4);d.r(hx+2,hy+3,2,3,S,4);
 // ผม
 d.r(hx,hy-1,hw,3,hc[0],hc[1]+1);d.r(hx+1,hy-2,hw-3,1,hc[0],hc[1]+1);d.r(hx+2,hy-1,3,1,hc[0],hc[1]+3);d.r(hx+hw-2,hy,2,2,hc[0],hc[1]);d.r(hx,hy+1,3,t==1?2:5,hc[0],hc[1]);d.r(hx+hw-3,hy+1,2,1,hc[0],hc[1]);if(sx&&!sol&&!zom&&e>0)d.p(hx+1,hy+1,C,6);
 if(e==0&&!zom&&!sol){d.p(hx+1,hy-2,hc[0],hc[1]);d.p(hx+4,hy-2,hc[0],hc[1]+1);if(sx)d.l(hx+3,hy-3,hx+7,hy-2,'bone',7)}
 // ตา ปาก
 const ex=hx+hw-5,ey=hy+3+(kid?0:0);if(zom){d.r(ex,ey,2,2,'ash',0);d.r(ex+3,ey,2,2,'ash',0);d.p(ex+1,ey+1,'lava',5);d.p(ex+4,ey+1,'lava',5);d.r(ex+1,ey+3,3,1,'red',1)}else{d.r(ex+1,ey,1,2,'ash',0);d.r(ex+3,ey,1,2,'ash',0);if(t!=1)d.p(ex,ey+2,'red',5)}
 if(t==1){d.p(ex+1,ey+2,'bone',7);d.p(ex+4,ey+2,'bone',7);d.r(ex+1,ey+3,3,1,S,2);d.p(hx-1,hy+3,S,4);d.p(hx-2,hy+2,S,3);if(!(sol&&e>0))d.r(hx+3,hy-4,2,3,'ash',1)}
 if(t==2){d.p(hx,hy+4,S,5);d.p(hx-1,hy+3,S,5);d.p(hx-2,hy+2,S,4);d.p(hx-3,hy+1,S,4)}
 if(t==3&&!kid&&!sx){d.r(ex-1,ey+2,6,2,'lava',4);d.r(ex-1,ey+4,6,4,'lava',3);d.r(ex,ey+8,4,1,'lava',2);d.p(ex+2,ey+2,'red',2);d.p(ex+1,ey+6,'gold',5)}
 if(old&&t!=3){d.r(ex,ey+3,4,3,'bone',6);d.r(ex+1,ey+6,2,1,'bone',5)}
 // หมวก
 const brim=(ramp,l,tw,th,ew=1)=>{d.r(hx-ew,hy,hw+ew*2,1,ramp,l-1);d.b(cx-(tw>>1)+(hx-cx+(hw>>1)),hy-th,tw,th,ramp,l)},hm=(ramp,l,down=0)=>{d.b(hx-1,hy-2,hw+1,4+down,ramp,l);d.r(hx,hy-3,hw-1,1,ramp,l+1)};
 if(!zom&&!kid){
  if(sol){if(e==0){d.r(hx-1,hy+1,hw+1,1,'red',3);d.p(hx+1,hy-3,'bone',7);d.p(hx+1,hy-2,'bone',6);d.p(hx+3,hy-4,C,5);d.p(hx+3,hy-3,C,4);d.p(hx+3,hy-2,C,4);d.p(ex+3,ey+2,'red',4)}
   if(e==1){hm('gold',4);d.r(hx-1,hy+2,2,3,'gold',3);d.r(hx+1,hy-5,hw-3,2,C,5);d.r(hx-1,hy-4,3,2,C,3)}
   if(e==2)if(k=='bow'){hm('leaf',3);d.r(hx-1,hy+2,2,4,'leaf',2)}else{hm('iron',5);d.r(hx-1,hy+2,3,5,'iron',3);d.r(hx+hw-2,hy+2,1,3,'iron',4);d.r(ex+2,ey-1,1,4,'iron',5);d.p(hx+3,hy-4,C,5);d.p(hx+2,hy-5,C,4)}
   if(e==3){d.b(hx-2,hy-1,hw+3,2,'ash',2);d.b(hx+1,hy-3,hw-3,2,'ash',2);d.r(hx-1,hy-2,2,1,'ash',3);d.r(hx+hw-2,hy-2,2,1,'ash',3);d.p(hx+hw-3,hy-3,C,6);d.r(hx-2,hy,hw+3,1,'gold',4)}
   if(e==4){d.b(hx-1,hy-3,hw+1,3,'hill',3);d.r(hx-1,hy-1,hw+1,1,C,5);d.r(hx+hw-3,hy,4,1,'ash',0)}
   if(e==5){hm('leaf',2);d.p(hx+2,hy-1,'hill',4);d.p(hx+5,hy-2,'hill',3);d.r(hx-1,hy+2,1,3,'ash',2)}
   if(e==6){hm('iron',5,1);d.r(hx-1,hy+3,3,5,'iron',4);d.r(ex-1,ey,6,2,C,4);d.p(ex+3,ey,'snow',7);d.r(hx+1,hy-2,2,3,C,4);d.r(ex-1,ey+2,6,3,'iron',3)}}
  else if(k=='chief'){if(e==0){for(let q=0;q<5;q++){d.l(hx+q*2-1,hy-1,hx+q*2-2,hy-5+Math.abs(q-2),q&1?C:'bone',q&1?5:7)}d.r(hx-1,hy,hw+1,1,'red',3)}else if(e<4){d.r(hx-1,hy-1,hw+1,2,'gold',5);for(const q of [0,3,6,8])if(q<hw)d.r(hx+q-1,hy-3,1,2,'gold',6);d.p(hx+3,hy-1,'red',5);if(e>2)d.r(hx+2,hy-4,3,2,'red',3)}else if(e==4){d.r(hx-2,hy,hw+3,1,'ash',1);d.b(hx,hy-6,hw-1,6,'ash',2);d.r(hx,hy-2,hw-1,1,C,5)}else if(e==6){d.r(hx-1,hy-1,hw+1,1,'gold',6);d.p(hx+4,hy-3,'teal',7);d.p(hx+4,hy-2,'gold',6)}}
  else if(k=='vice'){if(e<4){d.r(hx-1,hy,hw+1,1,e?'gold':'bone',5);d.p(hx+hw-3,hy-1,C,6)}else if(e==4){d.r(hx-2,hy,hw+3,1,'wood',2);d.b(hx,hy-4,hw-1,4,'wood',3)}}
  else if(k=='farm'&&e>0&&e<6){brim('gold',e==5?C&&4:5,hw-2,3,2);d.r(hx,hy-1,hw,1,C,4)}
  else if(k=='herd'&&e<6){if(e)brim('honey',4,hw-2,3,2);d.r(hx,hy-1,hw,1,'red',4)}
  else if(k=='fish'){d.r(hx-1,hy-2,hw+1,2,e<4?C:'teal',4);d.r(hx,hy-3,hw-1,1,e<4?C:'teal',5);d.r(hx-2,hy,hw+4,1,e<4?C:'teal',2)}
  else if(k=='mine'&&e>1){hm(e>3?'gold':'iron',e>3?5:3);d.p(hx+hw-2,hy-1,'gold',7)}
  else if(k=='craft'&&e>3){hm(e==6?'snow':'lava',e==6?6:5)}
  else if(k=='wood'&&e>1&&e<6){d.r(hx-1,hy-2,hw,2,'red',3);d.p(hx+hw-1,hy-1,'red',2)}
  else if(k=='trade'&&e>0&&e<5){brim(e<3?C:'ash',e<3?4:2,hw-3,e>2?4:2,1)}
  else if(k=='teach'&&e>1&&e<4){d.r(hx-1,hy-2,hw+1,2,'ash',2);d.r(hx-2,hy-3,hw+3,1,'ash',3);d.p(hx-2,hy-2,'gold',5);d.p(hx-2,hy-1,'gold',5)}
  else if(k=='sci'&&e>1&&e<4){for(let q=0;q<5;q++)d.r(hx+1+(q>>1),hy-1-q,Math.max(1,hw-3-q),1,'deep',3);d.p(hx+3,hy-3,'gold',6)}
  if((k=='sci'&&e>3||k=='teach'&&e>3)&&t!=6){d.r(ex,ey,5,1,'iron',2);d.p(ex+1,ey+1,'teal',7);d.p(ex+3,ey+1,'teal',7)}
  if(t==3&&!sol&&k!='chief'&&(k=='farm'||k=='vice'?e==0:k=='trade'?e==0:k!='sci'&&k!='teach'&&k!='mine'&&k!='craft'&&k!='wood'&&k!='herd'&&k!='fish'))hm('iron',3)}
 // แขนหน้าและของในมือ
 const sh=[x1-1,by+2],gun=GUNS[k],H=zom?[x1+4+(f&1),by+2+(act==2?2:0)]:gun||k=='bow'?[x1+2,by+4]:act?[[x1-1,by-3],[x1+4,by+3],[x1+2,by+5]][act-1]:[x1+(walkF?(la>0?-2:2):0),by+bh-3];
 const X=H[0],Y=H[1],st=act;if(!kid&&!zom)held(d,k,e,X,Y,st,C,cx,by);
 d.l(sh[0],sh[1],X-1,Y,arm[0],arm[1]);d.l(sh[0]-1,sh[1],X-2,Y,arm[0],arm[1]+1);d.l(sh[0],sh[1]+1,X-1,Y+1,arm[0],arm[1]-1);d.r(X-1,Y,2,2,sol&&e==6?'iron':S,5);
 if(zom)d.l(x0+2,by+3,X-1,Y+2,S,3);
 if(k=='sword'){const q=act==2?1:0,sx2=x0-2+q*3,sy=by+2;d.o(sx2+1,sy+3,3,4,e==1?'gold':C,4);d.p(sx2+1,sy+3,'gold',6);if(e==2){d.r(sx2+1,sy,1,7,'bone',6);d.r(sx2-1,sy+2,5,1,'bone',6)}}
 if(k=='spear'&&e==0||k=='farm'&&e==0&&!sx)pup(d,3,G,f)}
// สุนัขคู่ใจของยุคหิน
function pup(d,x,G,f){const s=f>1&&f<6?(f&1):0;d.b(x+1,G-7,7,3,'hide',4);d.r(x+7,G-9,4,4,'hide',5);d.p(x+7,G-10,'hide',3);d.p(x+10,G-7,'ash',0);d.p(x+9,G-8,'ash',0);d.p(x,G-8+s,'hide',4);d.p(x-1,G-9+s,'hide',5);d.r(x+1+s,G-4,1,4,'hide',3);d.r(x+3-s,G-4,1,3,'hide',2);d.r(x+6+s,G-4,1,3,'hide',3);d.r(x+7-s,G-4,1,4,'hide',2)}
// ของในมือ st: 0 ถือ 1 เงื้อ 2 ฟาด 3 ชักกลับ
function held(d,k,e,X,Y,st,C,cx,by){
 const stick=(L,ramp='wood',l=3)=>{const [ax,ay,bx,by2]=st==0?[X,Y+Math.min(6,L>>1),X+1,Y-L]:st==1?[X+2,Y+3,X-L*.55|0,Y-L*.7|0]:st==2?[X-3,Y-1,X+L*.75|0,Y+3]:[X-2,Y+3,X+L*.6|0,Y-L*.5|0];d.l(ax,ay,bx,by2,ramp,l);return[bx,by2]};
 const met=e==0?['rock',5]:e==1?['gold',5]:['iron',6];
 if(k=='spear'){let a,b;if(st==2){d.l(X-8,Y,X+9,Y,'wood',4);[a,b]=[X+10,Y]}else if(st){d.l(X-9,Y-1,X+7,Y-3,'wood',4);[a,b]=[X+8,Y-3]}else{d.l(X,Y+6,X,Y-12,'wood',4);d.r(X-1,Y-15,3,3,...met);d.p(X,Y-16,met[0],7);return}d.r(a,b-1,3,3,...met);d.p(a+3,b,met[0],7);return}
 if(k=='bow'){d.l(X,Y-6,X+2,Y-3,'honey',4);d.r(X+2,Y-3,1,6,'honey',5);d.l(X+2,Y+3,X,Y+6,'honey',3);const p=st==1?X-4:X;d.l(X,Y-6,p,Y,'bone',7);d.l(p,Y,X,Y+6,'bone',7);if(st==1){d.l(p,Y,X+5,Y,'wood',5);d.p(X+6,Y,'iron',7)}return}
 if(k=='sword'||k=='horse'){const [a,b]=st==0?[X+5,Y-8]:st==1?[X-6,Y-7]:st==2?[X+9,Y+2]:[X+6,Y-5];d.l(X,Y,a,b,met[0],met[1]);d.l(X+(st==2?0:1),Y+(st==2?1:0),a+(st==2?0:1),b+(st==2?1:0),met[0],met[1]-2);d.r(X-1,Y-1,3,1,'gold',5);return}
 if(GUNS[k]){const y=Y-(st==1?1:0),x=X-(st==2?1:0);if(k=='gun'){d.r(x-5,y,5,2,'wood',3);d.r(x,y-1,10,1,'iron',4);d.r(x,y,6,1,'wood',4);d.p(x+10,y-1,'iron',7)}if(k=='rifle'){d.r(x-5,y,5,2,'wood',2);d.r(x-1,y-1,9,1,'iron',3);d.r(x,y,5,1,'wood',3);d.p(x+8,y-1,'iron',7);d.p(x+9,y-1,'iron',7)}if(k=='auto'){d.r(x-4,y-1,4,2,'ash',2);d.r(x,y-1,8,2,'ash',3);d.r(x+1,y+1,2,3,'ash',1);d.r(x+8,y-1,2,1,'ash',4);d.p(x+2,y-2,'ash',4)}if(k=='laser'){d.b(x-3,y-2,10,4,'snow',4);d.r(x,y-1,6,1,C,6);d.r(x+7,y-1,3,1,'teal',7)}
  if(st==2){const m=k=='laser'?'teal':'gold';d.r(x+11,y-2,2,3,m,7);d.p(x+13,y-1,m,6);d.p(x+11,y-3,m,5);d.p(x+11,y+1,m,5)}return}
 if(k=='wood'){if(e>3&&st){d.b(X-1,Y-2,5,4,'lava',5);d.r(X+4,Y-1,8,2,'iron',5);return}const [a,b]=stick(8);d.b(a-1,b,4,3,...met);d.p(a+3,b+1,met[0],7);return}
 if(k=='mine'){if(e>3&&st){d.b(X-2,Y-2,6,4,'gold',4);d.l(X+4,Y,X+10,Y+3,'iron',5);return}const [a,b]=stick(8);d.l(a-3,b+1,a+3,b-1,...met);d.p(a-4,b+2,met[0],5);d.p(a+4,b,met[0],7);return}
 if(k=='farm'){if(e==0){if(!st)d.b(X-1,Y+1,5,4,'honey',4);else stick(6);return}if(e==6){d.b(X,Y-2,4,5,'snow',4);d.r(X+1,Y-1,2,2,'grass',6);return}const [a,b]=stick(11);if(e<3){d.r(a-1,b,4,1,...met);d.r(a+2,b+1,1,2,...met)}else for(const q of [-1,1,3])d.r(a+q-1,b-2,1,3,'iron',5);return}
 if(k=='herd'){const [a,b]=stick(12,e==6?'snow':'wood',e==6?6:4);if(!st)for(const [x,y] of [[0,-1],[1,-2],[2,-2],[3,-1],[3,0]])d.p(a+x,b+y,e==6?'snow':'wood',5);return}
 if(k=='fish'){if(!st){d.l(X-2,Y+4,X+5,Y-13,'honey',4);d.o(X-3,Y+4,2,2,'hide',4);return}const q=st==1?-8:0;d.l(X-2,Y+3,X+9+q,Y-8,'honey',5);d.l(X+9+q,Y-8,X+9+q,Y+5,'bone',7);d.r(X+8+q,Y+5,2,2,'red',5);return}
 if(k=='craft'){if(e==6){d.b(X-1,Y-1,4,3,'snow',4);d.r(X+3,Y,3,1,'teal',7);return}const [a,b]=stick(6);d.b(a-2,b-1,5,3,e==0?'rock':'iron',5);return}
 if(k=='trade'){if(e>3){d.b(X-2,Y+2,6,4,'wood',2);d.p(X,Y+1,'gold',5)}else{d.o(X+1,Y+3,2,2,'gold',4)}return}
 if(k=='teach'){d.b(X-1,Y-2,5,5,e>4?'iron':'red',e>4?2:3);d.r(X,Y-1,3,3,e>4?'teal':'bone',7);return}
 if(k=='sci'){if(e<2){d.l(X,Y+6,X,Y-8,'wood',4);d.o(X,Y-10,1,1,'teal',6)}else if(e<4){d.b(X-1,Y-2,6,5,'wood',3);d.r(X,Y-1,4,3,'bone',7);d.p(X+1,Y,'ash',2);d.p(X+3,Y,'ash',2)}else{d.r(X+1,Y-4,1,3,'snow',6);d.r(X,Y-1,3,3,e==6?'grass':'teal',6);d.p(X+1,Y-6,'teal',7)}return}
 if(k=='chief'&&e<4){d.l(X+1,Y+6,X+1,Y-9,e?'gold':'wood',e?5:3);if(e){d.o(X+1,Y-10,1,1,'red',5)}else{d.o(X+1,Y-10,2,2,'bone',6);d.p(X,Y-10,'ash',0);d.p(X+2,Y-10,'ash',0)}}}
// คนขี่ม้า: ม้าทั้งตัวกับคนครึ่งบน
function rider(d,o,f){const w=f>1&&f<6,s=w?[2,0,-2,0][f-2]:0,G=37,y=w&&f&1?-1:0,H=o.t==2?'bone':o.t==1?'ash':'wood',hl=o.t==2?5:o.t==1?3:4,C=o.C;
 const Lg=(x,dx,l)=>{d.r(x,G-8,3,4,H,l);d.r(x+dx,G-4,2,3,H,l-1);d.r(x+dx,G-1,3,1,'ash',0)};Lg(13,-s,hl-2);Lg(28,s,hl-2);
 d.b(10,G-15+y,23,8,H,hl);d.r(12,G-9+y,20,2,H,hl-1);d.l(9,G-14,6,G-6+s,'ash',1);d.l(10,G-14,7,G-5+s,'ash',2);d.l(9,G-13,7,G-7+s,'ash',1);
 d.r(29,G-17+y,6,6,H,hl);d.r(31,G-20+y,5,5,H,hl);d.b(33,G-22+y,7,5,H,hl+1);d.r(38,G-20+y,4,4,H,hl);d.p(41,G-19+y,'ash',0);d.p(36,G-21+y,'ash',0);d.r(33,G-24+y,1,2,H,hl);d.r(35,G-24+y,1,2,H,hl+1);d.r(30,G-21+y,2,6,'ash',2);d.p(32,G-22+y,'ash',2);
 Lg(16,s,hl);Lg(25,-s,hl);if(o.e==2){d.b(33,G-23+y,6,3,'iron',5);d.r(28,G-14+y,5,6,C,4)}d.r(14,G-15+y,12,8,C,3);d.r(14,G-15+y,12,2,C,5);d.r(14,G-8+y,12,1,'gold',5);
 d.cx=20;d.gy=G-9+y;person(d,{...o,k:'horse'},f>5?f:0);d.r(20,G-13+y,4,5,o.e==2?'iron':'bone',o.e==2?4:6);d.r(20,G-9+y,5,2,'ash',1);d.l(39,G-17+y,27,G-17+y,'hide',2);d.cx=d.gy=undefined}
const HCELL=[48,48,22,37];

// ชนิดภาพของคนหนึ่งคน
const lookOf=u=>u.t==6?'':u.age<ADULT?'kid':u.a&&!ARMS[u.a].v?u.a:u.a=='horse'?'horse':u.ro=='chief'||u.ro=='vice'?u.ro:u.p||'farm';
