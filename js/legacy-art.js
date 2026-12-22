// ---------- ภาพชุดเดิม 8x8 (ใช้ชั่วคราวเพื่อทดสอบระบบ chunk ก่อนเปลี่ยนภาพ) ----------
const OT=8;
const COL=[['#17476b','#1a4c72'],['#2f7fa8','#3489b2'],['#e8cf8c','#dfc47e'],['#69a83f','#73b347'],['#8d8763','#9a946e'],['#6d6a72','#5f5c65'],['#e8f0f2','#d8e5ea'],['#ff6a1f','#ffb02e'],['#4a3d35','#54463c']];
function ground(c,i,X,Y){const t=tile[i],C=COL[t],x=i%W,y=i/W|0;px(c,C[(x+y)&1&&t!=MOUNT?1:0],X,Y,OT,OT);
 for(let q=0;q<3;q++){const a=hash(i,q)*7|0,b=hash(i,q+9)*7|0;px(c,t==GRASS?(q?'#84c455':'#588f35'):t==LAVA?'#ffe06a':C[1],X+a,Y+b,t==GRASS?1:2,t==GRASS?2:1)}
 if(t==GRASS&&hash(i,40)<.05){px(c,pickH(i,['#fff','#ffd84d','#f48fb0']),X+3,Y+3,2,2)}
 if(t==MOUNT){px(c,'#8f8b95',X+1,Y+1,3,6);px(c,'#a9a5ae',X+2,Y,2,3);px(c,'#4c4952',X+5,Y+2,3,6);const u=y&&tile[i-W];if(u==MOUNT||u==SNOW)px(c,'#dfe7ea',X+2,Y,3,1)}
 if(t==HILL){px(c,'#aba57c',X+1,Y+2,4,1);px(c,'#746e50',X+2,Y+5,5,1)}
 const w=j=>j>=0&&j<N&&tile[j]<=WATER;
 if(t<=WATER){const f=(j)=>j>=0&&j<N&&tile[j]>WATER;if(y&&f(i-W))px(c,'#a7dbe2',X,Y,OT,2);if(f(i+W))px(c,'#8acbd8',X,Y+OT-1,OT,1);if(x&&f(i-1))px(c,'#8acbd8',X,Y,1,OT);if(x<W-1&&f(i+1))px(c,'#8acbd8',X+OT-1,Y,1,OT)}
 else if(t!=SAND&&t!=LAVA&&w(i+W))px(c,t==SNOW?'#a9c3cf':'#6b4f33',X,Y+OT-2,OT,2)}
function thing(c,i,X,Y){const k=obj[i];if(!k)return;const s=hash(i,3)*2|0;
 if(k==TREE){px(c,'#1d3a1d55',X+1,Y+6,6,2);px(c,'#6b4426',X+3,Y+4,2,3);px(c,'#2f6b2c',X+1,Y-2+s,6,6);px(c,'#2f6b2c',X,Y-1+s,8,4);px(c,'#458c38',X+1,Y-2+s,4,3);px(c,'#64ad4a',X+2,Y-2+s,2,1)}
 if(k==PINE){px(c,'#5a3a24',X+3,Y+5,2,2);px(c,'#1f5247',X+1,Y+2,6,3);px(c,'#286357',X+2,Y-1,4,3);px(c,'#37786a',X+3,Y-3,2,2);px(c,'#e8f0f2',X+3,Y-3,1,1)}
 if(k==HOUSE){const v=V.get(own[i]),r=RACES[v?v.r:0];px(c,'#0004',X,Y+6,8,2);px(c,r.wall,X+1,Y+1,6,6);px(c,r.roof,X,Y-1,8,3);px(c,r.roof,X+1,Y-3,6,2);px(c,'#fff3',X+1,Y-3,6,1);px(c,'#3b2519',X+3,Y+4,2,3);px(c,'#ffe08a',X+5,Y+3,1,1)}
 if(k==FARM){px(c,'#8a5a33',X,Y,8,8);for(let q=0;q<4;q++){px(c,hash(i,5)<.5?'#ecc94f':'#a5c94a',X+q*2,Y+1,1,6)}}
 if(k==RUIN){px(c,'#6f6660',X+1,Y+3,2,4);px(c,'#574f4a',X+4,Y+5,3,2);px(c,'#7d746d',X+5,Y+2,1,3)}}
const cache={};
function sprite(t,col,fr,kid){const key=t+col+fr+kid;if(cache[key])return cache[key];const c=mk(t==7?26:10,t==7?18:12),x=c.getContext('2d');
 if(t<4){const r=RACES[t],b=t==3||kid?2:0,big=t==1&&!kid;px(x,'#0004',2,11,6,1);px(x,'#33261f',3+(fr?0:0),9,1,fr?3:2);px(x,'#33261f',6,9,1,fr?2:3);px(x,col,big?1:2,5+b,big?8:6,5-b);px(x,'#0003',2,8,6,1);px(x,r.skin,3,1+b,4,4);px(x,r.hair,3,b,4,2);px(x,r.hair,2,1+b,1,t==2?4:1);px(x,'#1b1310',6,2+b,1,1);px(x,r.skin,big?1:2,7,1,2);
  if(t==1)px(x,'#fff',5,4+b,1,1);if(t==2)px(x,r.skin,2,2+b,1,1);if(t==3)px(x,r.hair,3,4+b,4,3);if(!kid)px(x,t==1?'#8d6a45':'#dfe5ea',8,4,1,5)}
 if(t==4){px(x,'#0004',1,11,8,1);px(x,'#fff8ea',1,5,7,5);px(x,'#e3d8c4',1,8,7,2);px(x,'#40332e',7,5,3,3);px(x,'#40332e',2,10,1,fr?1:2);px(x,'#40332e',6,10,1,fr?2:1)}
 if(t==5){px(x,'#0004',1,11,8,1);px(x,'#6f7681',1,6,7,3);px(x,'#8d95a1',6,4,4,3);px(x,'#6f7681',6,3,1,1);px(x,'#6f7681',0,5,1,3);px(x,'#ffcf3e',8,5,1,1);px(x,'#4c525b',2,9,1,fr?1:3);px(x,'#4c525b',6,9,1,fr?3:1)}
 if(t==6){px(x,'#0004',2,11,6,1);px(x,'#7fae8a',3,1,4,4);px(x,'#c22f2f',6,2,1,1);px(x,'#5a4a6b',2,5,6,4);px(x,'#7fae8a',7,5,3,1);px(x,'#3c3247',3,9,1,fr?3:2);px(x,'#3c3247',6,9,1,fr?2:3)}
 if(t==7){px(x,'#b3212b',5,9,13,4);px(x,'#e8874a',7,12,9,1);px(x,'#b3212b',0,10,6,1);px(x,'#b3212b',16,6,3,4);px(x,'#cf3038',17,4,7,4);px(x,'#ffd23e',21,5,1,1);px(x,'#ffe9c4',18,2,1,2);px(x,'#7d1620',8,13,2,3);px(x,'#7d1620',14,13,2,3);if(fr){px(x,'#7d1620',6,1,3,8);px(x,'#97202a',9,3,4,6);px(x,'#97202a',4,0,3,3)}else{px(x,'#7d1620',5,10,9,4);px(x,'#97202a',6,14,6,3)}}
 return cache[key]=c}
const pickH=(i,a)=>a[hash(i,77)*a.length|0];
// ภาพเดิมในรูปแบบเดียวกับชุดใหม่: วาดช่วงช่อง [x0,x1)x[y0,y1) ลง ctx ที่ p พิกเซลต่อช่อง
const Art={ready:true,paint(c,p,li,ox,oy,x0,y0,x1,y1){c.save();c.beginPath();c.rect((x0-ox)*p,(y0-oy)*p,(x1-x0)*p,(y1-y0)*p);c.clip();c.scale(p/OT,p/OT);c.translate(-ox*OT,-oy*OT);
 const a=Math.max(0,x0-1),b=Math.min(W-1,x1),e=Math.max(0,y0-1),d=Math.min(H-1,y1);
 for(let y=e;y<=d;y++)for(let x=a;x<=b;x++)ground(c,y*W+x,x*OT,y*OT);
 for(let y=e;y<=d;y++)for(let x=a;x<=b;x++){const i=y*W+x,k=kingAt[i];if(!k)continue;const col=K.get(k)?.c;if(!col)continue;const X=x*OT,Y=y*OT;c.globalAlpha=.2;px(c,col,X,Y,OT,OT);c.globalAlpha=.95;if(kingAt[i-W]!=k)px(c,col,X,Y,OT,1);if(kingAt[i+W]!=k)px(c,col,X,Y+OT-1,OT,1);if(kingAt[i-1]!=k)px(c,col,X,Y,1,OT);if(kingAt[i+1]!=k)px(c,col,X+OT-1,Y,1,OT);c.globalAlpha=1}
 for(let y=e;y<=d;y++)for(let x=a;x<=b;x++)thing(c,y*W+x,x*OT,y*OT);c.restore()}};
// ---------- สิ่งเคลื่อนไหว (ภาพเดิม) ----------
function drawLive(now,X0,Y0,x0,y0,x1,y1){const s=ppt/OT;cx.imageSmoothingEnabled=false;cx.setTransform(s,0,0,s,X0,Y0);
 cx.globalAlpha=.5;for(let q=0;q<90;q++){const i=(q*2711+(now/900+q*.37|0)*1777)%N;if(tile[i]<=WATER)px(cx,'#bfe6ee',i%W*OT,(i/W|0)*OT+4,5,1)}cx.globalAlpha=1;
 
 const fa=Math.max(0,x0|0),fb=Math.min(W,x1+1|0);for(let y=Math.max(0,y0|0);y<Math.min(H,y1+1);y++)for(let x=fa;x<fb;x++){const i=y*W+x;if(fire[i]){const f=(now/120+i|0)%3;px(cx,'#ff5a1c',x*OT+1,y*OT+1-f,6,6+f);px(cx,'#ffb02e',x*OT+2,y*OT+3-f,4,4+f);px(cx,'#fff0a0',x*OT+3+f%2,y*OT+5,2,2)}}
 for(const v of V.values()){const X=v.x*OT,Y=v.y*OT,r=RACES[v.r],c=K.get(v.k)?.c||'#fff',n=v.houses.length;px(cx,'#0004',X-4,Y+6,16,3);px(cx,r.wall,X-3,Y-2,14,10);px(cx,r.roof,X-4,Y-5,16,4);px(cx,r.roof,X-1,Y-8,10,3);px(cx,'#3b2519',X+2,Y+3,4,5);if(n>7){px(cx,'#8d8992',X-6,Y-6,4,14);px(cx,'#8d8992',X+10,Y-6,4,14);px(cx,r.roof,X-6,Y-9,4,3);px(cx,r.roof,X+10,Y-9,4,3)}px(cx,'#2a1b14',X+3,Y-16,1,9);px(cx,c,X+4,Y-16+((now/300|0)%2),6,4)}
 const vis=[];for(const u of units){u.rx+=(u.x-u.rx)*.3;u.ry+=(u.y-u.ry)*.3;if(u.hp>0&&u.rx>x0-2&&u.rx<x1+2&&u.ry>y0-2&&u.ry<y1+2)vis.push(u)}vis.sort((a,b)=>a.ry-b.ry);
 for(const u of vis){const mv=Math.abs(u.x-u.rx)+Math.abs(u.y-u.ry)>.02,fr=u.t==7?(now/220|0)%2:mv?(now/130+u.id|0)%2:0,c=u.t<4?(u.v&&K.get(kOf(u))?.c||'#a99d8f'):'',im=sprite(u.t,c,fr,u.t<4&&u.age<8?1:0),w=im.width,h=im.height;cx.save();cx.translate(u.rx*OT,u.ry*OT);if(u==sel?.u){cx.strokeStyle='#fff';cx.lineWidth=1;cx.strokeRect(-6,-11,12,13)}if(u.f<0)cx.scale(-1,1);if(u.t==7){cx.scale(1.6,1.6)}cx.drawImage(im,-w/2,-h+1);cx.restore();if(u.sick)px(cx,'#b4f03c',u.rx*OT-1,u.ry*OT-14,2,2);if(u.hp<u.m*.95&&cam.z>2){px(cx,'#2a1b14',u.rx*OT-4,u.ry*OT-13,8,1);px(cx,'#ff5a4a',u.rx*OT-4,u.ry*OT-13,8*u.hp/u.m,1)}}
 for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vy+=.003;p.l--;px(cx,p.c,p.x*OT,p.y*OT,2,2)}parts=parts.filter(p=>p.l>0);
 for(const f of fx){f.l--;cx.strokeStyle=f.c;cx.lineWidth=1;cx.beginPath();cx.moveTo(f.x*OT,f.y*OT);cx.lineTo(f.X*OT,f.Y*OT);cx.stroke()}fx=fx.filter(f=>f.l>0);
 for(const t of tors)for(let q=0;q<9;q++){const w=3+q*2.4;px(cx,q%2?'#c4ccd0cc':'#eef2f3cc',t.x*OT-w/2+Math.sin(now/90+q)*3,t.y*OT-q*4,w,4)}
 for(const m of meteors){const X=m.x*OT+m.l*4,Y=m.y*OT-m.l*7,z=m.r*1.6;for(let q=6;q;q--)px(cx,q>3?'#ff6a1f99':'#ffc23e',X+q*z*.45-z/2,Y-q*z*.75-z/2,z,z);px(cx,'#4d3a35',X-z/2,Y-z/2,z,z);px(cx,'#806157',X-z/2,Y-z/2,z/2,z/2)}
 for(const b of bolts){b.l--;cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();b.s.forEach((q,n)=>cx.lineTo((b.x+(n==6?0:q))*OT,b.y*OT-(6-n)*22));cx.stroke()}bolts=bolts.filter(b=>b.l>0);
 if(curs&&tool.b){cx.strokeStyle='#fff';cx.lineWidth=1.5/cam.z;cx.beginPath();cx.arc((curs[0]|0)*OT+4,(curs[1]|0)*OT+4,(brush+.6)*OT,0,7);cx.stroke()}
 cx.setTransform(dpr,0,0,dpr,0,0);
 if(cam.z>1.1){cx.font='500 13px Mitr,sans-serif';cx.textAlign='center';for(const v of V.values()){const X=(v.x+.5-cam.x)*OT*cam.z+CW/2,Y=(v.y-cam.y)*OT*cam.z+CH/2-19*cam.z;if(X<-50||X>CW+50||Y<0||Y>CH)continue;const s=v.n+' '+v.pop,w=cx.measureText(s).width+12;px(cx,'#1d1410d0',X-w/2,Y-15,w,19);px(cx,K.get(v.k)?.c||'#fff',X-w/2,Y+4,w,3);px(cx,'#fff1d6',0,0,0,0);cx.fillText(s,X,Y-1)}}
 if(flash>.02){cx.globalAlpha=flash;px(cx,'#fff',0,0,CW,CH);cx.globalAlpha=1;flash*=.8}}
