// ---------- ฟ้าและอากาศ: เงาเมฆ ควันปล่องไฟ ฝูงนก กลางวันกลางคืน และไฟเมือง ----------
// วันหนึ่งยาว 4 นาทีจริง เดินเฉพาะตอนเวลาในเกมเดิน เป็นเรื่องของภาพล้วน ไม่แตะระบบจำลอง
const DAYLEN=240,SKY={t:.12*DAYLEN,last:0};
// [เวลา 0..1, สีคูณทั้งฉาก, ความแรงของไฟ] ช่วงกลางวันยาวสุด กลางคืนยังอ่านแผนที่ออก
const SKYKEY=[[0,[255,222,196],.25],[.07,[255,255,255],0],[.62,[255,255,255],0],[.71,[255,206,158],.35],[.78,[150,146,196],.9],[.84,[112,128,184],1],[.93,[112,128,184],1],[1,[255,222,196],.25]];
function skyAt(p){let i=0;while(i<SKYKEY.length-2&&p>=SKYKEY[i+1][0])i++;const a=SKYKEY[i],b=SKYKEY[i+1],f=clamp((p-a[0])/(b[0]-a[0]),0,1);return{c:a[1].map((v,k)=>Math.round(v+(b[1][k]-v)*f)),lamp:a[2]+(b[2]-a[2])*f}}
let CLOUDSH=null;
function cloudShade(){const w=96,h=64,c=mk(w,h),g=c.getContext('2d'),im=g.createImageData(w,h),n=vn(77);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const e=1-Math.hypot((x-w/2)/(w/2),(y-h/2)/(h/2)),v=e*1.5+(n(x/13,y/11)-.5)*1.5+(n(x/5,y/5)-.5)*.35-.35,i=(y*w+x)*4;im.data[i]=14;im.data[i+1]=26;im.data[i+2]=52;im.data[i+3]=v>.3?255:v>.12?150:0}g.putImageData(im,0,0);return c}
const wrap=(v,n)=>((v%n)+n)%n;
function drawSky(now,li,z,SX,SY,ax,ay,bx,by,far,x0,y0,x1,y1){const c=cx,dt=Math.min(.1,(now-SKY.last)/1000);SKY.last=now;if(speed)SKY.t+=dt;const t=SKY.t,fxOn=!calm&&Q.fx>=1,q=Math.max(1,Math.round(z/32));
 const sky=SET.day?skyAt(t/DAYLEN%1):{c:[255,255,255],lamp:0};
 // เงาเมฆลอยตามลมทิศเดียวกันทั้งโลก
 if(fxOn&&z>8){CLOUDSH=CLOUDSH||cloudShade();c.globalAlpha=.15*(1-sky.lamp*.7);for(let k=0;k<9;k++){const w=20+hash(k,81)*14,h=w*.6,X=wrap(hash(k,82)*W+t*.45,W+w*2)-w,Y=hash(k,83)*H;if(X>x1||X+w<x0||Y>y1||Y+h<y0)continue;c.drawImage(CLOUDSH,SX(X),SY(Y),w*z,h*z)}c.globalAlpha=1}
 // ควันจากบ้านและโรงงาน: ก้อนพิกเซลลอยเอนตามลม
 const lamps=sky.lamp>.05,smoke=fxOn&&!far&&z>22;
 const L=[];if(lamps||smoke){for(let y=ay;y<=Math.min(H-1,by+2);y++)for(let x=ax;x<=bx;x++){const i=y*W+x;if(!isB(obj[i])&&obj[i]!=HOUSE)continue;const a=tall(i);if(a)L.push([i,a])}}
 if(smoke){let n=0;for(const [i,a] of L){const mill=obj[i]==7;if(!mill&&hash(i,91)>.3||n++>28)continue;const s=SP[a[0]];if(!s)continue;const h=(s.ay/AS)*.86,sp=mill?.32:.2;for(let k=0;k<4;k++){const f=(t*sp+k/4+hash(i,92))%1,m=Math.round((mill?3:2)+f*(mill?5:3))*q;c.globalAlpha=(1-f)*(mill?.5:.4);px(c,mill?'#8d8680':'#d9d6cf',Math.round(SX(a[1]+.12+f*f*.7)-m/2),Math.round(SY(a[2]-h-f*1.3)-m/2),m,m)}}c.globalAlpha=1}
 // ฝูงนก
 if(fxOn&&!far&&sky.lamp<.5)for(let k=0;k<5;k++){const X=wrap(hash(k,95)*W+t*(1.6+hash(k,96)),W+20)-10,Y=hash(k,97)*H+Math.sin(t*.2+k)*2;if(X<x0-4||X>x1+4||Y<y0-3||Y>y1+3)continue;for(let b=0;b<5;b++){const r=(b+1)>>1,sx=Math.round(SX(X-r*.55)),sy=Math.round(SY(Y+(b&1?-1:1)*r*.4)),up=(t*5+b*.7|0)%3;c.globalAlpha=.16;px(c,'#0c1420',sx+z*.6|0,sy+z*1.6|0,q*4,q);c.globalAlpha=1;px(c,'#2b333c',sx-q,sy,q*3,q);for(const d of [-1,1]){px(c,'#f1f6f9',sx+d*q*2,sy-(up==0?q:0),q,q);px(c,'#f1f6f9',sx+d*q*3,sy+(up==0?-q*2:up==1?0:q),q,q)}}}
 if(sky.c[0]+sky.c[1]+sky.c[2]<760){c.globalCompositeOperation='multiply';px(c,`rgb(${sky.c})`,0,0,cv.width,cv.height);c.globalCompositeOperation='source-over'}
 if(!lamps)return;
 // ไฟเมือง: วาดเฉพาะพิกเซลที่เรืองแสงทับความมืด แล้วแผ่แสงอุ่นลงพื้นหน้าบ้าน
 const G=(X,Y,s,a)=>{c.globalAlpha=a*sky.lamp;sprS(c,SP.gl,li,X,Y,s)};
 for(const v of V.values())if(v.x>=ax-2&&v.x<=bx+2&&v.y>=ay-1&&v.y<=by+3)L.push([0,[hallOf(v),v.x+.5,v.y+1]]);
 if(far){for(const [i,a] of L){const s=Math.max(1,z*.35);c.globalAlpha=sky.lamp*.9;px(c,'#ffd156',SX(a[1])-s/2,SY(a[2]-.4),s,s)}c.globalAlpha=1;return}
 c.globalAlpha=sky.lamp;for(const [,a] of L){const s=SP[a[0]+'_l'];if(s)sprS(c,s,li,SX(a[1]),SY(a[2]),z)}
 c.globalCompositeOperation='lighter';let n=0;for(const [i,a] of L)if(SP[a[0]+'_l']&&n++<90)G(SX(a[1]),SY(a[2]-.2),z*(i?1.9:3.4),i?.26:.34);
 for(let y=ay;y<=by;y++)for(let x=ax;x<=bx;x++){const i=y*W+x;if(fire[i])G(SX(x+.5),SY(y+.6),z*3,.5);else if(tile[i]==LAVA&&(x+y&1))G(SX(x+.5),SY(y+.5),z*2.4,.34)}
 c.globalCompositeOperation='source-over';
 // หิ่งห้อยเหนือพงหญ้า
 if(fxOn&&z>24)for(let y=ay;y<=by;y++)for(let x=ax;x<=bx;x++){const i=y*W+x;if(tile[i]!=GRASS||hash(i,98)>.05)continue;const b=Math.sin(t*1.7+hash(i,99)*40);if(b<.2)continue;c.globalAlpha=sky.lamp*b;px(c,'#dcf08a',Math.round(SX(x+.5+Math.sin(t*.5+i)*.4)),Math.round(SY(y+.4+Math.cos(t*.4+i)*.3)),q,q)}
 c.globalAlpha=1}
