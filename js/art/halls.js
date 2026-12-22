// ---------- ศาลากลาง 4 เผ่า x 3 ระดับ ----------
const HALLA=[208,312],FLAG={};                   // จุดยึด และปลายเสาธงของแต่ละแบบ
function hallArt(r,l){const c=mk(416,336),g=rd(c);HALLFN[r](g,l);return finish(c,{line:.5,grain:6})}
const pole=(g,x,y,h)=>{limb(g,x,y,x,y-h,5,4,'wood',4,1.4);ball(g,x,y-h-3,4,4,'gold',5.4);return[x,y-h+2]};
const box=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
function humanHall(g,l){const y=312,cx=208;
 const tower=(x,w,top,rl)=>{blocks(g,box(x-w,top,x+w,y),'rock',5,13,20,x);shape(g,box(x+w*.5,top,x+w,y),'rock',3.2,.5);blocks(g,box(x+w*.5,top,x+w,y),'rock',3.6,13,14,x+3);glow(g,x-6,top+26,12,19,6);for(let q=-2;q<=2;q++)blocks(g,box(x+q*(w*.5)-6,top-14,x+q*(w*.5)+6,top+2),'rock',5.4-q*.4,8,8,q+9);if(rl){shingles(g,[[x-w-9,top-6],[x,top-74],[x+w+9,top-6],[x,top+2,x+w*.5,top+2]],'red',4,11,12,x);ball(g,x,top-76,4,4,'gold',5.5)}};
 if(l==2){tower(76,34,118,1);tower(340,34,118,1);blocks(g,box(100,204,316,y),'rock',4.6,14,24,71);for(let q=0;q<9;q++)blocks(g,box(104+q*25,190,120+q*25,206),'rock',5.2,8,9,q)}
 if(l==1){tower(320,32,136,1)}
 const w=l==2?86:l==1?98:92,top=l==2?142:176,x0=cx-w-(l==1?26:0),x1=cx+w-(l==1?26:0),mx=(x0+x1)/2;
 shape(g,box(x0,top,x1,y),'bone',5.4,1.1);blocks(g,box(x0,y-26,x1,y+2),'rock',5,13,22,41);if(l==2)blocks(g,box(x0,y-76,x1,y+2),'rock',5,13,22,42);
 const by=l==2?y-76:y-26;for(let q=0;q<=6;q++){const x=x0+3+(x1-x0-6)*q/6;if(q!=3)line(g,[[x,top],[x,by]],6,col('wood',3.3-q*.12))}line(g,[[x0,top+44],[x1,top+44]],6,col('wood',3));for(const q of [0,1,4,5]){const a=x0+3+(x1-x0-6)*q/6,b=x0+3+(x1-x0-6)*(q+1)/6;glow(g,(a+b)/2-7,top+14,14,19,2);if(l<2)line(g,[[a,by],[b,top+46]],4,col('wood',2.7))}
 door(g,mx-22,y-62,44,62);for(let q=0;q<3;q++)shape(g,box(mx-32-q*7,y-2+q*5,mx+32+q*7,y+4+q*5),'rock',6-q*.4,.8);for(const a of [-1,1])glow(g,mx+a*46-6,y-46,12,18,6);
 const rt=top-(l==2?78:88);shingles(g,[[x0+26,rt],[x1-26,rt],[x1+20,top+6],[x0-20,top+6]],'red',l==2?3.7:4,13,14,81);line(g,[[x0+26,rt],[x1-26,rt]],9,col('red',5.6));line(g,[[x0-19,top+8],[x1+19,top+8]],5,col('red',1.6));
 shape(g,[[mx-36,top+2],[mx,rt+22],[mx+36,top+2]],'bone',5.6,.8);glow(g,mx-9,top-30,18,18,9);line(g,[[mx-43,top+7],[mx,rt+16],[mx+43,top+7]],9,col('wood',3.7));ball(g,mx,rt+14,5,5,'gold',5.4);
 if(l)blocks(g,box(x0+34,rt-22,x0+54,rt+24),'rock',4.6,10,11,6);
 FLAG['0_'+l]=pole(g,mx,rt+4,l==2?40:46)}
function orcHall(g,l){const y=312,cx=208,tent=(x,w,h,li,sd)=>{for(const a of [-12,2,15])limb(g,x,y-h+22,x+a*1.3,y-h-26-Math.abs(a)*.4,8,5,'wood',3,1.4);hide(g,[[x-w,y],[x-6,y-h,x-w*.55,y-h*.45],[x+7,y-h],[x+w,y,x+w*.55,y-h*.45],[x,y+9,x+w*.5,y+9]],li,sd);line(g,[[x-12,y-h+12],[x+13,y-h+12]],8,col('bone',4.6));for(let q=0;q<5;q++){const u=w*(.62-q*.105);line(g,[[x-u,y-h*.24-q*h*.12],[x+u,y-h*.24-q*h*.12,x,y-h*.19-q*h*.12]],2,col('hide',1.6))}};
 const spikes=(a,b,h)=>{for(let x=a;x<=b;x+=19){if(Math.abs(x-cx)<44)continue;limb(g,x,y+4,x+(x<cx?-3:3),y-h,11,9,'wood',3-(x-a)/(b-a),1.4);shape(g,[[x-6+(x<cx?-3:3),y-h+2],[x+(x<cx?-4:4),y-h-17],[x+6+(x<cx?-3:3),y-h+2]],'wood',5,1.4)}line(g,[[a,y-h*.5],[cx-46,y-h*.5]],5,col('hide',3));line(g,[[cx+46,y-h*.5],[b,y-h*.5]],5,col('hide',2.4))};
 const totem=(x,h)=>{limb(g,x,y+4,x,y-h,15,13,'wood',3.2,1.5);for(let q=0;q<h/34-1;q++){const Y=y-h+16+q*33;ball(g,x,Y,13,13,q%2?'red':'skinO',3.6,1.8);g.fillStyle=col('bone',6);g.fillRect(x-8,Y-4,5,4);g.fillRect(x+3,Y-4,5,4);g.fillRect(x-6,Y+5,12,3);g.fillStyle=col('ash',0);g.fillRect(x-6,Y-3,2,3);g.fillRect(x+5,Y-3,2,3)}skull(g,x,y-h-8,12)};
 if(l==2){tent(92,66,150,3,21);tent(324,66,150,2.6,22)}
 tent(cx,l==2?118:l==1?112:104,l==2?236:l==1?214:196,3.8,11+l);
 if(l==2){skull(g,cx,y-112,54);shape(g,[[cx-34,y+6],[cx-30,y-52],[cx,y-68,cx-20,y-68],[cx+30,y-52,cx+20,y-68],[cx+34,y+6]],'ash',.8,.4);for(let q=-2;q<=2;q++)tusk(g,cx+q*13,y-60,cx+q*12,y-36+Math.abs(q)*3,9,0)}
 else{shape(g,[[cx-34,y+6],[cx,y-94,cx-20,y-50],[cx+34,y+6,cx+20,y-50]],'ash',.9,.4);shape(g,[[cx-34,y+6],[cx,y-94,cx-20,y-50],[cx-12,y+6,cx-6,y-40]],'hide',4.8,1);skull(g,cx,y-106,l?26:22)}
 for(const a of [-1,1]){tusk(g,cx+a*50,y+8,cx+a*72,y-84,19,a*16);if(l)tusk(g,cx+a*74,y+8,cx+a*100,y-62,16,a*16)}
 if(l)spikes(l==2?14:40,l==2?402:376,l==2?46:38);if(l)for(const a of [-1,1])totem(cx+a*(l==2?176:146),l==2?116:96);
 for(const a of [-1,1]){const x=cx+a*46;limb(g,x,y+8,x,y-22,6,6,'wood',2.4);ball(g,x,y-24,10,6,'iron',2);clipFire(g,x,y-28,11)}
 FLAG['1_'+l]=pole(g,cx+2,y-(l==2?236:l==1?214:196)+6,48)}
const clipFire=(g,x,y,s)=>{shape(g,[[x-s,y],[x-s*.2,y-s*2.2,x-s*1.1,y-s],[x+s*.4,y-s*1.2],[x+s*.7,y-s*1.8],[x+s,y,x+s*1.2,y-s*.8],[x,y+s*.4]],'lava',4.4,1.2);shape(g,[[x-s*.5,y],[x,y-s*1.2,x-s*.5,y-s*.6],[x+s*.5,y,x+s*.5,y-s*.5]],'lava',6.6,.6)};
function elfHall(g,l){const y=312,cx=208,tw=[34,44,54][l],th=[150,176,196][l];
 // ลำต้นยักษ์ที่กลายเป็นบ้าน
 for(const [a,b,w] of [[-.8,-2.3,17],[.8,2.4,17],[-.4,-1.4,14],[.45,1.5,14]])limb(g,cx+tw*a,y-26,cx+tw*b,y+4,w+6,5,'wood',3.8-(a>0?1:0),1.5);
 const T=[[cx-tw*1.35,y+2],[cx-tw*.72,y-th,cx-tw*.8,y-th*.4],[cx+tw*.72,y-th],[cx+tw*1.35,y+2,cx+tw*.8,y-th*.4],[cx,y+9]];shape(g,T,'honey',4.4,2);clipTo(g,T,()=>{const R=mul(l+4);for(let q=-6;q<=6;q++)line(g,[[cx+q*tw*.21,y+6],[cx+q*tw*.11,y-th,cx+q*tw*.08+(R()-.5)*8,y-th*.5]],2.6,col('honey',2.6-(q>1?1:0)))});
 const win=(x,yy,r)=>{g.fillStyle=col('wood',2);g.beginPath();g.ellipse(x,yy,r+3.5,r*1.4+3.5,0,0,7);g.fill();ball(g,x,yy,r,r*1.4,'gold',5.7,1.2);line(g,[[x,yy-r*1.4],[x,yy+r*1.4]],1.6,col('wood',1.6))};
 const leafy=(S,b,sd)=>{const p=new Pix(416,336);clump(p,S,'leaf',sd,{b,leaf:6,rag:8,fruit:['gold',l*7+5,2]});const k=p.canvas();g.drawImage(k,0,0);k.width=0};
 const pod=(x,yy,w,h,s)=>{const P=[[x-w*.55,yy],[x,yy-h,x-w*1.3,yy-h*.6],[x+w*.55,yy,x+w*1.3,yy-h*.6],[x,yy+w*.7,x+w*.3,yy+w*.4],[x-w*.55,yy,x-w*.3,yy+w*.4]];shape(g,P,'honey',5.2,1.6);win(x,yy-h*.26,6);shingles(g,[[x-w*.95,yy-h*.46],[x+s,yy-h*1.35,x-w*.5,yy-h*.8],[x+w*.95,yy-h*.46,x+w*.5,yy-h*.8],[x,yy-h*.34,x+w*.4,yy-h*.36],[x-w*.95,yy-h*.46,x-w*.4,yy-h*.36]],'teal',4.2,9,11,x,.9);line(g,[[x+s,yy-h*1.33],[x+s*2,yy-h*1.55]],4,col('teal',5.5))};
 const deck=(yy,w)=>{line(g,[[cx-tw*.8,yy+26],[cx-w+12,yy+5]],7,col('wood',2.6));line(g,[[cx+tw*.8,yy+26],[cx+w-12,yy+5]],7,col('wood',2));planks(g,[[cx-w,yy],[cx,yy-7,cx-w*.5,yy-6],[cx+w,yy,cx+w*.5,yy-6],[cx+w-9,yy+10],[cx-w+9,yy+10]],'wood',4.7,13,l+8);for(let x=-w+4;x<=w-3;x+=16)line(g,[[cx+x,yy],[cx+x,yy-17]],3,col('wood',4));line(g,[[cx-w+3,yy-17],[cx+w-3,yy-17]],3.4,col('wood',5.4))};
 if(l>0){for(const a of [-1,1])limb(g,cx+a*tw*.4,y-th*.62,cx+a*118,y-th*.8,19,11,'wood',a<0?4:3,1.4)}
 if(l==2)leafy([[84,84,44],[332,84,44],[208,46,42],[140,56,46],[276,56,46]],.36,71);
 if(l==0)leafy([[208,96,56,6],[154,118,42],[262,118,42],[180,142,34,8],[236,142,34,8],[208,72,40]],.48,72);
 if(l==1)leafy([[208,72,56,6],[138,98,44],[278,98,44],[104,118,30],[312,118,30],[176,116,40,10],[242,116,40,10],[208,52,38]],.46,73);
 if(l==2)leafy([[208,72,52,8],[150,92,42,6],[266,92,42,6],[70,104,34],[346,104,34],[112,104,34,4],[304,104,34,4],[180,108,36,14],[238,108,36,14]],.48,74);
 if(l>0){pod(cx-112,y-104,29,58,-4);pod(cx+112,y-104,29,58,4);for(const a of [-1,1])line(g,[[cx+a*112,y-162],[cx+a*112,y-140]],3,col('wood',2))}
 if(l>0)deck(y-96,tw+30);if(l==2){pod(cx-62,y-8,31,62,-5);pod(cx+66,y-8,31,62,5);win(cx-16,y-122,7);win(cx+16,y-122,7)}
 win(cx-tw*.52,y-64,7);win(cx+tw*.52,y-64,7);
 g.fillStyle=col('wood',2);g.beginPath();g.ellipse(cx,y-26,24,36,0,0,7);g.fill();g.save();g.beginPath();g.ellipse(cx,y-26,18,30,0,0,7);g.clip();planks(g,box(cx-22,y-60,cx+22,y+8),'teal',3.2,9,4);g.restore();ball(g,cx+10,y-22,2.6,2.6,'gold',6);
 for(const [a,b] of [[-tw-14,0],[tw+14,0]]){line(g,[[cx+a,y+4],[cx+a,y-34]],3.4,col('wood',3));ball(g,cx+a,y-38,6,8,'gold',6,1)}
 FLAG['2_'+l]=pole(g,cx,[62,42,40][l],[26,24,22][l])}
function dwarfHall(g,l){const y=312,cx=208;
 const m=relief(230+l,416,336,[132,166,198][l],[190,236,268][l],'rock',{sharp:[.5,.6,.72][l],squash:.26,by:[286,280,276][l],rough:.8,strata:.09,snow:[2,.86,.72][l]});g.drawImage(m,0,0);m.width=0;
 const w=[72,92,112][l],h=[118,140,158][l],stp=l+2;
 blocks(g,box(cx-w,y-h+26,cx+w,y+2),'rock',5,16,28,l+90);for(let q=0;q<stp;q++){const a=w+10-q*(w/(stp+.6)),b=y-h+28-q*18;shape(g,box(cx-a,b-18,cx+a,b),'rock',5.8+q*.2,1);line(g,[[cx-a,b],[cx+a,b]],3,col('rock',1.6))}
 shape(g,[[cx-26,y-h+28-stp*18],[cx,y-h-8-stp*18],[cx+26,y-h+28-stp*18]],'gold',4.8,1.4);
 // เสาสลักและประตูยักษ์
 const n=l+1;for(let q=1;q<=n;q++)for(const a of [-1,1]){const x=cx+a*(w-14-(q-1)*25);if(Math.abs(x-cx)<34)continue;shape(g,box(x-9,y-h+34,x+9,y+4),'rock',a<0?6.2:4.6,1.4);for(let k=0;k<3;k++)line(g,[[x-5+k*5,y-h+44],[x-5+k*5,y-6]],1.6,col('rock',2));shape(g,box(x-13,y-h+28,x+13,y-h+38),'gold',4.3,1.2);shape(g,box(x-13,y-4,x+13,y+7),'rock',5.6,1)}
 const dw=[25,29,33][l],dh=[66,78,88][l];shape(g,[[cx-dw-9,y+4],[cx-dw-9,y-dh],[cx-dw*.5,y-dh-17],[cx+dw*.5,y-dh-17],[cx+dw+9,y-dh],[cx+dw+9,y+4]],'gold',4,1.4);shape(g,[[cx-dw,y+4],[cx-dw,y-dh+5],[cx-dw*.45,y-dh-8],[cx+dw*.45,y-dh-8],[cx+dw,y-dh+5],[cx+dw,y+4]],'iron',2.8,1.2);line(g,[[cx,y+4],[cx,y-dh-7]],2.6,col('iron',.4));for(let q=1;q<5;q++){line(g,[[cx-dw+3,y-dh*q/5],[cx+dw-3,y-dh*q/5]],3,col('iron',4.7));for(const a of [-.6,.6])ball(g,cx+dw*a,y-dh*q/5,2.8,2.8,'gold',5.6)}
 // หน้าสลักเหนือประตู
 const fy=y-h+8;ball(g,cx,fy-2,17,17,'rock',5.8,1.4);shape(g,[[cx-15,fy+4],[cx+15,fy+4],[cx+9,fy+24],[cx,fy+31],[cx-9,fy+24]],'gold',4.6,1.3);g.fillStyle=col('lava',5.4);g.fillRect(cx-9,fy-6,6,4);g.fillRect(cx+3,fy-6,6,4);
 for(const a of [-1,1])glow(g,cx+a*(w*.62)-6,y-58,12,18,1);
 if(l)for(const a of [-1,1]){// รูปปั้นยาม
  const x=cx+a*(w+34);shape(g,box(x-20,y-18,x+20,y+6),'rock',5.6,1.2);shape(g,[[x-16,y-18],[x-19,y-64],[x+19,y-64],[x+16,y-18]],'rock',4.9,1.6);ball(g,x,y-74,13,13,'rock',5.4,1.6);shape(g,[[x-11,y-70],[x+11,y-70],[x,y-40]],'rock',6.2,1);shape(g,[[x-15,y-78],[x,y-96],[x+15,y-78]],'gold',4.6,1.4);limb(g,x+a*-15,y-14,x+a*-15,y-76,5,5,'iron',4);shape(g,[[x+a*-15-10,y-82],[x+a*-15,y-72],[x+a*-15+10,y-82],[x+a*-15,y-92]],'iron',5.4,1.4)}
 if(l==2)for(const a of [-1,1]){const x=cx+a*112;blocks(g,box(x-20,y-h-28,x+20,y-h+34),'rock',a<0?5.2:3.9,13,18,x);shape(g,[[x-25,y-h-26],[x,y-h-62],[x+25,y-h-26]],'gold',4.4,1.5);glow(g,x-6,y-h-14,12,17,1)}
 for(let q=0;q<3;q++)shape(g,box(cx-dw-18-q*9,y+2+q*5,cx+dw+18+q*9,y+8+q*5),'rock',6-q*.5,.8);
 FLAG['3_'+l]=pole(g,cx,y-h-6-stp*18,40)}
const HALLFN=[humanHall,orcHall,elfHall,dwarfHall];
