// ---------- วาดสิ่งเคลื่อนไหวทับบน chunk ----------
const TC=new Array(N);                           // แคชผล tallOf ล้างเมื่อช่องหรือเพื่อนบ้านเปลี่ยน
const tall=i=>TC[i]===undefined?TC[i]=tallOf(i):TC[i];
function tallDirty(i){const x=i%W,y=i/W|0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)if(inb(x+a,y+b))TC[i+b*W+a]=undefined}
const BC={4:'#fff3dc',5:'#59636e',6:'#7fae8a',7:'#e03a30',8:'#f2ece0',9:'#e59a94',10:'#fffdf4',11:'#b0713c',12:'#c4a071',13:'#ee6a22',14:'#6b4630',15:'#8b959e',16:'#96552f',17:'#2b2a30'};
// ความกว้างเงาและความสูงของสัตว์ คิดจากขนาดภาพ
const BSH={6:1,7:4},BTOP={7:3.4};for(const t in MCELL){BSH[t]=MCELL[t][0]/38;BTOP[t]=MCELL[t][3]/32+.04}
const GRAZE=new Set([4,8,9,10,11,12,15,16]),TOIL={wood:1,mine:1,farm:1,herd:1,fish:1};
const hallOf=v=>{const n=v.houses.length,l=n>17?2:n>7?1:0;return`C${v.era}${v.r}_${l}`};
const RSIZE={boat:1,ship:1,plane:1.1,jet:1};
let liveN=0;
function drawLive(now,X0,Y0,x0,y0,x1,y1){sheetT=0;const z=ppt,c=cx;let li=3;while(li>Q.li&&LODS[li]<z*.8)li--;
 const SX=x=>X0+x*z,SY=y=>Y0+y*z,far=z<14*Math.max(1,dpr*.75),ax=Math.max(0,x0|0),bx=Math.min(W-1,x1|0),ay=Math.max(0,y0|0),by=Math.min(H-1,y1|0);
 c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=z<PS;const fxOn=!calm&&Q.fx>=1;
 // น้ำ ฟอง และลาวาขยับ
 if(z>=18&&!calm&&!terrBusy){const T=now/230,skip=Q.fx<1?3:1;for(let y=ay-1;y<=by;y++)for(let x=ax-1;x<=bx;x++){const a=tAt(x,y),b=tAt(x+1,y),d=tAt(x,y+1),e=tAt(x+1,y+1),mx=Math.min(LEVEL[a],LEVEL[b],LEVEL[d],LEVEL[e]);if(mx>2)continue;const h=hash((y+1)*(W+1)+x+1,31);if(skip>1&&h*3>1)continue;
   if(a<=WATER&&b<=WATER&&d<=WATER&&e<=WATER){const f=(T*.55+h*12|0)%12;if(f<4)sprS(c,SP[`wa${h*7&1}_${f}`],li,SX(x+.5),SY(y+.5),z)}
   else if(a==LAVA&&b==LAVA&&d==LAVA&&e==LAVA)sprS(c,SP['la'+((T*.7+h*4|0)&3)],li,SX(x+.5),SY(y+.5),z);
   else if(mx<2&&a!=HILL&&b!=HILL&&d!=HILL&&e!=HILL&&a!=MOUNT&&b!=MOUNT&&d!=MOUNT&&e!=MOUNT){const m=(a>WATER)|(b>WATER)<<1|(d>WATER)<<2|(e>WATER)<<3;sprS(c,SP[`f${m}_${(T*.42+(x+y)*.35|0)&3}`],li,SX(x+.5),SY(y+.5),z)}}}
 // เก็บของทุกชิ้นแล้วเรียงตามแกน y
 const L=[],occ=new Set,air=[];
 for(const r of rides){if(r.hp<=0)continue;if(r.rx===undefined||Math.abs(r.x-r.rx)>4){r.rx=r.x;r.ry=r.y}r.rx+=(r.x-r.rx)*.3;r.ry+=(r.y-r.ry)*.3;if(r.rx<x0-4||r.rx>x1+4||r.ry<y0-3||r.ry>y1+5)continue;if(r.k=='boat'||r.k=='ship')L.push([r.ry+.3,4,r]);else if(r.st!='park')air.push(r);else if(r.k=='jet')L.push([r.ry+.5,4,r])}
 for(const u of units){u.rx+=(u.x-u.rx)*.3;u.ry+=(u.y-u.ry)*.3;if(u.hp>0&&!u.in&&u.rx>x0-3&&u.rx<x1+3&&u.ry>y0-1&&u.ry<y1+(u.t==7?4:2)){L.push([u.t==7?u.ry+3:u.ry,0,u]);if(z>26&&u.t!=7){const a=u.rx|0,b=u.ry|0;for(let q=0;q<=1;q++)for(let r=-1;r<=1;r++){const i=(b+q)*W+a+r;if(a+r>=0&&a+r<W&&b+q<H&&!occ.has(i)){const t=tall(i);if(t&&t[2]>u.ry+.04)occ.add(i)}}}}}
 liveN=L.length;
 for(let y=ay;y<=by;y++)for(let x=ax,i=y*W+ax;x<=bx;x++,i++)if(fire[i])L.push([y+.97,1,i]);
 for(const v of V.values()){if(v.x<x0-3||v.x>x1+3||v.y<y0-3||v.y>y1+4)continue;L.push([v.y+.98,2,v]);if(!far)for(let q=1;q<=2;q++)for(let r=-2;r<=2;r++)if(inb(v.x+r,v.y+q)&&tall((v.y+q)*W+v.x+r))occ.add((v.y+q)*W+v.x+r)}
 for(const i of occ){const t=tall(i);L.push([t[2],3,t])}
 L.sort((a,b)=>a[0]-b[0]);
 if(!far)for(const e of L)if(!e[1]){const u=e[2],k=(u.t<4?[1,1.2,.95,1.15][u.t]:BSH[u.t])*(u.t<4&&u.age<ADULT?.7:u.a&&ARMS[u.a].v?1.9:1);if(u.t==7){c.globalAlpha=.8}sprS(c,SP.us,li,SX(u.rx),SY(u.ry),z*k);c.globalAlpha=1}
 if(sel?.u&&sel.u.hp>0&&!sel.u.in&&!far){const u=sel.u,r=z*(u.t==7?1.5:.52);c.lineWidth=Math.max(2,z*.05);c.strokeStyle='#1c1613';c.beginPath();c.ellipse(SX(u.rx),SY(u.ry),r,r*.42,0,0,7);c.stroke();c.lineWidth*=.55;c.strokeStyle='#ffb066';c.stroke()}
 for(const e of L){const o=e[2];
  if(e[1]==0){const u=o;if(far){const s=Math.max(2*dpr,z*(u.t==7?1.6:.42)),C=u.t<4?(u.v&&K.get(kOf(u))?.c||'#c9bcaa'):BC[u.t];px(c,'#1a1410',SX(u.rx)-s/2-1,SY(u.ry)-s-1,s+2,s+2);px(c,C,SX(u.rx)-s/2,SY(u.ry)-s,s,s);if(u.t!=7||li>3)continue;}
   const mv=Math.abs(u.x-u.rx)+Math.abs(u.y-u.ry)>.02,at=u.e&&u.c>0&&Math.hypot(u.e.x-u.x,u.e.y-u.y)<(u.t==7?5:u.t==2?4:2),T=now/(u.t==7?150:u.t==4?170:120)+u.id*1.7;
   let f=at?(u.c>11?7:u.c>6?8:6):mv||u.t==7?2+(T|0)%4:(now/620+u.id*.37|0)%2;if(u.t>3&&u.t!=6&&u.t!=7){if(f==8)f=6;else if(f<2&&GRAZE.has(u.t)&&((now/2600+u.id*.71)|0)%3)f=8}else if(u.t<4&&!at&&!mv&&u.w>0&&TOIL[u.j])f=u.j=='fish'?((now/900+u.id)|0)%7?7:6:[6,7,8,1][(now/230+u.id*.37|0)&3];const man=u.t<4||u.t==6,col=u.t<4?(u.v&&K.get(kOf(u))?.c||'#a99d8f'):'',rd2=u.a&&RCELL[u.a];
   let s,w,h,a,b;if(rd2){f=at&&u.c>10?2:mv?(now/110|0)%2:0;s=rideSheet(u.a,u.ae??eraOf(u),col,u.f<0?-1:1,li,f);[w,h,a,b]=rd2}else if(man){s=manSheet(u,col,li,f);[w,h,a,b]=u.a=='horse'?HCELL:PCELL}else{s=beastSheet(u.t,u.f<0?-1:1,li,f);[w,h,a,b]=UD[u.t].map(q=>q/PK)}if(!s)continue;f=s.f;
   const k=z/PS*(u.t==7?1.12:1),X=Math.round(SX(u.rx)-(u.f<0?w-a:a)*k),Y=Math.round(SY(u.ry)-b*k-(u.t==7?z*.9+Math.sin(now/400)*z*.08:0));
   c.drawImage(s.c,f%3*s.w,(f/3|0)*s.h,s.w,s.h,X,Y,w*k,h*k);
   const top=SY(u.ry)-z*(u.t>6||u.t==4||u.t==5?BTOP[u.t]:rd2?1.4:u.a=='horse'?1.6:1.12)*(u.t<4&&u.age<ADULT?.8:1);
   if(z>24&&(u.ro=='chief'||u.ro=='vice'||u.ro=='guard')){const X=SX(u.rx),q=Math.max(1,z/32|0),Y=top-q*(u.hp<u.m*.95?6:3)-q*4,C=u.ro=='chief'?'#ffd156':u.ro=='vice'?'#e0e8ec':'#df6b4a';px(c,'#1a1410',X-q*4,Y-q,q*8,q*6);px(c,C,X-q*3,Y+q*2,q*6,q*2);for(const p of [-3,-.5,2])px(c,C,X+p*q,Y,q,q*2)}
   if(u.sick)sprS(c,SP.sick,li,SX(u.rx)+z*.3,top+z*.12+Math.sin(now/260+u.id)*z*.05,z*.9);
   if(u.hp<u.m*.95&&z>30){const w=z*(u.t==7?1.8:.62),h=Math.max(2,z*.055);px(c,'#1a1410',SX(u.rx)-w/2-1,top-h-1,w+2,h+2);px(c,'#5c1719',SX(u.rx)-w/2,top-h,w,h);px(c,u.hp<u.m*.35?'#ff5a3a':'#8fae4a',SX(u.rx)-w/2,top-h,w*clamp(u.hp/u.m,0,1),h)}}
  else if(e[1]==1){const x=o%W,y=o/W|0,g=isB(obj[o])||obj[o]==TREE||obj[o]==PINE;if(far){px(c,(now/140+o|0)&1?'#ff7a20':'#ffc13a',SX(x),SY(y),z+1,z+1);continue}
   if(fxOn&&z>26&&hash(o,5)<.4){c.globalCompositeOperation='lighter';c.globalAlpha=.32+.1*Math.sin(now/90+o);sprS(c,SP.gl,li,SX(x+.5),SY(y+.6),z*2.2);c.globalAlpha=1;c.globalCompositeOperation='source-over'}
   const f=(now/95+hash(o,6)*6|0)%6;if(g)sprS(c,SP['fi'+(f+3)%6],li,SX(x+.3),SY(y+.72),z*.9);sprS(c,SP['fi'+f],li,SX(x+.5+(hash(o,7)-.5)*.2),SY(y+.96),z*(g?1.25:.85))}
  else if(e[1]==2){const v=o,n=hallOf(v),s=SP[n],k=Math.max(z,far?15*dpr:0),X=SX(v.x+.5),Y=SY(v.y+1),h=SP[n+'_s'];if(!far)sprS(c,h,li,X,Y,k);sprS(c,s,li,X,Y,k);const [fx,fy]=FLAG[n],C=kRamp(K.get(v.k)?.c||'#ffffff'),q=k/AS,FX0=X+(fx-s.ox-s.ax)*q,FY=Y+(fy-s.oy-s.ay)*q,w=(far?74:58)*q,hh=(far?46:34)*q;
   for(let i=0;i<8;i++){const a=i/8,wv=(Math.sin(now/210-i*.75+v.id)*4.5*a+a*3)*q;c.fillStyle=`rgb(${C[4+(Math.cos(now/210-i*.75+v.id)>.25?1:Math.cos(now/210-i*.75+v.id)<-.5?-1:0)]})`;c.fillRect(FX0+a*w,FY+wv,w/8+1,hh*(1-a*.18))}}
  else if(e[1]==4)drawRide(c,o,li,z,SX(o.rx),SY(o.ry)+(o.k=='jet'?0:Math.sin(now/500+o.id)*z*.03),now);
  else{c.globalAlpha=.66;sprS(c,SP[o[0]],li,SX(o[1]),SY(o[2]),z);c.globalAlpha=1}}
 // ลูกธนู กระสุน ลูกปืนใหญ่ และเลเซอร์
 for(const f of fx){f.l--;const k=f.s||'arrow',a=1-f.l/6,arc=k=='arrow'?.25:k=='shell'?.6:0,at2=q=>[SX(f.x+(f.X-f.x)*q),SY(f.y+(f.Y-f.y)*q-Math.sin(q*3.14)*arc)],[x,y]=at2(a);if(x<-z||y<-z||x>cv.width+z||y>cv.height+z)continue;const q=Math.max(1,Math.round(z/32));
  if(k=='laser'){const [X,Y]=at2(0),[P,Q2]=at2(1);c.strokeStyle='rgba(90,220,210,.45)';c.lineWidth=q*4;c.beginPath();c.moveTo(X,Y);c.lineTo(P,Q2);c.stroke();c.strokeStyle='#e8fffb';c.lineWidth=q*1.5;c.stroke()}
  else if(k=='shell'){px(c,'#1a1410',x-q*2,y-q*2,q*4,q*4);px(c,'#ffb02e',x-q,y-q,q*2,q*2);const [X,Y]=at2(Math.max(0,a-.16));px(c,'#a29284',X-q,Y-q,q*2,q*2)}
  else if(k=='ball'){const [X,Y]=at2(Math.max(0,a-.3));c.strokeStyle='rgba(255,226,140,.8)';c.lineWidth=q;c.beginPath();c.moveTo(X,Y);c.lineTo(x,y);c.stroke();px(c,'#fff4be',x-q,y-q,q*2,q*2)}
  else{const d=Math.atan2(f.Y-f.y,f.X-f.x),l=z*.34;c.strokeStyle='#2a1b14';c.lineWidth=q*2;c.beginPath();c.moveTo(x-Math.cos(d)*l,y-Math.sin(d)*l);c.lineTo(x,y);c.stroke();c.strokeStyle='#f3e0b0';c.lineWidth=q;c.stroke()}}fx=fx.filter(f=>f.l>0);
 // อนุภาค
 let np=0;for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vy+=.003;p.l--;if(p.x<x0-1||p.x>x1+1||p.y<y0-1||p.y>y1+1||np++>260*Q.fx)continue;const X=SX(p.x),Y=SY(p.y);
  if(p.c=='#57504c'||p.c=='#5b524d'||p.c=='#cfd6d8'){if(far)continue;const a=clamp(p.l/20,0,1);c.globalAlpha=a*(p.c=='#cfd6d8'?.45:.6);sprS(c,SP[p.c=='#cfd6d8'?'sm0':'sm1'],li,X,Y-(1-a)*z*.5,z*(.5+(1-a)*.7));c.globalAlpha=1}
  else if(p.c=='#ff8fae'){sprS(c,SP.heart,li,X,Y,z*.8)}
  else{const s=Math.max(1.5*dpr,z*(p.c[1]=='f'?.055:.05));px(c,p.c,X-s/2,Y-s/2,s,s)}}parts=parts.filter(p=>p.l>0);
 // เครื่องบินอยู่เหนือทุกอย่าง มีเงาบนพื้น
 for(const r of air){const h=2.2+(r.id%3)*.35,X=SX(r.rx),Y=SY(r.ry);if(!far){c.globalAlpha=.28;c.fillStyle='#0c1420';c.beginPath();c.ellipse(X+z*.5,Y+z*.2,z*(r.k=='jet'?.7:1.2),z*.2,0,0,7);c.fill();c.globalAlpha=1}drawRide(c,r,li,z,X,Y-h*z,now)}
 drawSky(now,li,z,SX,SY,ax,ay,bx,by,far,x0,y0,x1,y1);
 // ทอร์นาโด
 for(const t of tors){const f=(now/70|0)%6;if(!far)sprS(c,SP.us,li,SX(t.x),SY(t.y),z*3);sprS(c,SP['to'+f],li,SX(t.x),SY(t.y+.2),Math.max(z,10*dpr)*1.15)}
 // เอฟเฟกต์ตามเวลา
 FX=FX.filter(e=>{const t=(now-e.t)/1000,X=SX(e.x),Y=SY(e.y);if(e.k=='boom'){if(t>1.05)return false;const f=Math.min(7,t*8|0),k=z*e.r*.95;if(t<.5){c.globalCompositeOperation='lighter';c.globalAlpha=1-t*2;sprS(c,SP.gl,Q.li,X,Y,z*e.r*3.2);c.globalCompositeOperation='source-over'}c.globalAlpha=t>.75?clamp((1.05-t)/.3,0,1):1;sprS(c,SP['bo'+f],Math.min(3,Math.max(Q.li,li-(e.r>6?1:0))),X,Y,k);c.globalAlpha=clamp(.7-t,0,1);c.strokeStyle='#ffe3b0';c.lineWidth=z*.16*(1-t*.7);c.beginPath();c.ellipse(X,Y,z*e.r*1.7*Math.sqrt(t),z*e.r*1.1*Math.sqrt(t),0,0,7);c.stroke();c.globalAlpha=1}
  else if(e.k=='era'){if(t>3)return false;const g=clamp((3-t)*1.2,0,1);c.globalCompositeOperation='lighter';c.globalAlpha=g*.5;sprS(c,SP.gl,li,X,Y-z*.6,z*5);c.globalCompositeOperation='source-over';for(let q=0;q<18;q++){const h=(t*.45+hash(q,3))%1,x2=X+(hash(q,4)*2-1)*z*2.4,s2=Math.max(2,z*.1);c.globalAlpha=g*(1-h);px(c,q%3?'#ffd156':'#fff4be',x2,Y+z*.6-h*z*4,s2,s2)}c.globalAlpha=1}
  else if(e.k=='quake'){if(t>1.6)return false;for(let q=0;q<14;q++){const a=q*.449+hash(q,9),r=e.r*(.2+hash(q,8)*.8);c.globalAlpha=clamp((1.6-t)*.5,0,.6);sprS(c,SP.sm2,li,X+Math.cos(a)*r*z,Y+Math.sin(a)*r*z*.8-t*z*.5,z*(.7+t))}c.globalAlpha=1}
  else if(e.k=='rain'){if(t>1.5)return false;const a=clamp(t*4,0,1)*clamp((1.5-t)*2.5,0,1),r=e.r*z,hh=r*1.25+z*1.6;c.globalAlpha=a*.85;const n=Math.round(26*Math.min(2,Q.fx+.3));c.strokeStyle='#a9d8ee';c.lineWidth=Math.max(1,z*.028);c.beginPath();for(let q=0;q<n;q++){const u=hash(q,3)*2-1,w=(hash(q,4)*2-1)*Math.sqrt(1-u*u),p=(t*2.3+hash(q,5))%1,x=X+u*r,yy=Y+w*r*.8,y=yy-hh*(1-p);c.moveTo(x,y);c.lineTo(x-z*.05,y+z*.32);if(p>.9){c.moveTo(x-z*.09,yy);c.lineTo(x+z*.09,yy)}}c.stroke();c.globalAlpha=a*.6;sprS(c,SP.cl,li,X-Math.sin(t)*z*.2,Y-hh,z*Math.max(.7,e.r*.5));c.globalAlpha=1}return true});
 // อุกกาบาต: ใกล้ตกยิ่งต่ำ
 for(const m of meteors){const X=SX(m.x+m.l*.5),Y=SY(m.y-m.l*.875),k=Math.max(z,8*dpr)*m.r*.36;if(!far){c.globalAlpha=clamp(1-m.l/60,.15,.7);sprS(c,SP.us,2,SX(m.x),SY(m.y),z*m.r*.8);c.globalAlpha=1}sprS(c,SP['tr'+((now/60|0)%3)],Q.li,X,Y,k);sprS(c,SP.me,Q.li,X,Y,k*.8)}
 // สายฟ้า: ซอยเส้นให้หยัก มีแขนงและแสงเรือง
 for(const b of bolts){b.l--;const X=SX(b.x),Y=SY(b.y),hh=Math.max(z*5.5,Math.min(Y+40,z*16)),P=[],n=22,sd=(b.x*97+b.y*31|0)+(b.l>>1)*7;for(let i=0;i<=n;i++){const a=i/n;P.push([X+(b.s[Math.min(6,a*6|0)]*.5+(hash(sd+i,2)-.5)*.9)*z*(1-a*a)*1.1,Y-hh*(1-a)])}const br=[];for(let q=0;q<4;q++){let i=4+hash(sd+q,4)*12|0,[x,y]=P[i];const d=hash(sd+q,5)<.5?-1:1,A=[[x,y]];for(let k=0;k<5;k++){x+=d*z*(.18+hash(sd+q*9+k,6)*.36);y+=hh/n*(.7+hash(sd+q*9+k,7));A.push([x,y])}br.push(A)}
  const go2=(w,s)=>{c.strokeStyle=s;c.lineCap=c.lineJoin='round';c.lineWidth=w;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.lineWidth=w*.5;c.beginPath();for(const A of br)A.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()},w=Math.max(z*.05,2*dpr);c.globalAlpha=clamp(b.l/6,.2,1);go2(w*6,'rgba(90,140,255,.22)');go2(w*3,'rgba(150,195,255,.5)');go2(w,'#ffffff');c.globalCompositeOperation='lighter';sprS(c,SP.gw,2,X,Y,z*3.4);c.globalCompositeOperation='source-over';c.globalAlpha=1}bolts=bolts.filter(b=>b.l>0);
 // วงแปรง
 if(curs&&tool.b){const X=SX((curs[0]|0)+.5),Y=SY((curs[1]|0)+.5),r=(brush+.6)*z;c.lineWidth=4*dpr;c.strokeStyle='rgba(28,22,19,.7)';c.beginPath();c.arc(X,Y,r,0,7);c.stroke();c.lineWidth=2*dpr;c.strokeStyle='#ffcf9a';c.stroke()}
 // ประเทศแรกที่เลือกไว้ในเครื่องมือการทูต
 if(pair&&K.has(pair)){const v=V.get(K.get(pair).cap);if(v){const r=z*(1.9+.12*Math.sin(now/180));c.lineWidth=5*dpr;c.strokeStyle='rgba(28,22,19,.7)';c.beginPath();c.ellipse(SX(v.x+.5),SY(v.y+.7),r,r*.5,0,0,7);c.stroke();c.lineWidth=2.5*dpr;c.strokeStyle='#ff8a3c';c.stroke()}}
 // ป้ายชื่อเมือง
 if(z/dpr>9){c.setTransform(dpr,0,0,dpr,0,0);c.font='500 14px Mitr,"Noto Sans Thai",sans-serif';c.textAlign='center';c.textBaseline='alphabetic';for(const v of V.values()){const X=SX(v.x+.5)/dpr,Y=(SY(v.y+1)-SP[hallOf(v)].ay*z/AS)/dpr-4;if(X<-70||X>CW+70||Y<0||Y>CH+30)continue;const s=v.n+'  '+v.pop,w=c.measureText(s).width+18;c.fillStyle='rgba(34,29,25,.9)';c.beginPath();c.roundRect(X-w/2,Y-22,w,24,6);c.fill();c.fillStyle=K.get(v.k)?.c||'#fff';c.fillRect(X-w/2+5,Y-1.5,w-10,2.5);c.fillStyle='#f6ecd6';c.fillText(s,X,Y-6)}c.setTransform(1,0,0,1,0,0)}
 if(flash>.02){c.globalAlpha=flash;px(c,'#f2f6ff',0,0,cv.width,cv.height);c.globalAlpha=1;flash*=.8}}
// พาหนะหนึ่งลำ ซูมไกลมากให้คงขนาดขั้นต่ำไว้ให้มองเห็น
function drawRide(c,r,li,z,X,Y,now){const v=V.get(r.v),k=v&&K.get(v.k);if(!k)return;const s=rideSheet(r.k,Math.max(v.era,RMIN[r.k]),k.c,r.f<0?-1:1,li,(now/170+r.id|0)%2);if(!s)return;const [w,h,a,b]=RCELL[r.k],q=Math.max(z,9*dpr)/PS*RSIZE[r.k];c.drawImage(s.c,s.f%3*s.w,(s.f/3|0)*s.h,s.w,s.h,Math.round(X-(r.f<0?w-a:a)*q),Math.round(Y-b*q),w*q,h*q);if(sel?.ride===r){c.strokeStyle='#ffb066';c.lineWidth=2*dpr;c.beginPath();c.ellipse(X,Y,w*q*.55,w*q*.2,0,0,7);c.stroke()}}
const RMIN={boat:1,ship:2,plane:5,jet:5};
let terrBusy=false;
