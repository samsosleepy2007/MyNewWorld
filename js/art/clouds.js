// ---------- เมฆและฝน ----------
// เมฆขาวลอยตามลมเหนือแผนที่ เงาบนพื้นเป็นรูปเดียวกับก้อนเมฆ เลื่อนลงมาตามความสูง
// เมฆฝนมาจากกลุ่มฝนในระบบจำลอง (rains ใน nature.js) ฝนที่เห็นจึงตกตรงกับที่มีผลจริง
const CLOUDN=6,CLOUDH=4.2,PUFF=['5f7590','8199b1','a5bbce','c5d6e2','deeaf1','eff6f9','fafdfd','ffffff'],GLOOM=['262e3c','333d4d','43505f','566475','6a798a','808f9e','98a6b3','b4c0c9'];
const ramp8=L=>L.map(h=>[0,2,4].map(i=>parseInt(h.substr(i,2),16))),CR=[ramp8(PUFF),ramp8(GLOOM)];
// ก้อนเมฆ: ลูกกลมซ้อนจากหลังมาหน้า ฐานแบน ท้องเมฆเข้ม
function cloud32(k,dark){const w=[104,136,168,200,232,148][k],h=[52,60,72,80,92,56][k],d=new Dot(w,h),R=mul(k*37+dark*5+11),base=h-6,n=5+(w/28|0),L=[],rp=CR[dark];
 for(let q=0;q<n;q++){const u=(q+.5)/n,e=Math.sin(u*3.14),r=Math.round((h*.2+h*.26*e)*(.8+R()*.4));L.push([Math.round(12+u*(w-24)),base-r+3-Math.round(e*h*.12*R()),r])}
 for(let q=0;q<n-2;q++){const u=(q+1.2)/n,e=Math.sin(u*3.14),r=Math.round(h*.17+h*.12*e*R());L.push([Math.round(12+u*(w-24)),base-r+4,r])}
 for(const [x,y,r] of L)d.o(x,y,Math.round(r*1.18),r,rp,5,3.6);
 for(let y=base-3;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(y>base){d.d[i]=0;continue}if(d.d[i]>>>24)d.p(x,y,rp,y>base-1?1:y>base-2?2:3)}
 return d.canvas(0)}
const shadeOf=c=>{const o=mk(c.width,Math.ceil(c.height*.62)),g=rd(o);g.imageSmoothingEnabled=false;g.drawImage(c,0,0,o.width,o.height);g.globalCompositeOperation='source-in';g.fillStyle='#0b1730';g.fillRect(0,0,o.width,o.height);return o};
function*cloudTasks(){for(let k=0;k<CLOUDN;k++)for(let q=0;q<2;q++){const c=cloud32(k,q),s=shadeOf(c);put32('cv'+q+k,c,c.width>>1,c.height-6);if(!q)put32('cu'+k,s,s.width>>1,s.height>>1);yield}const c=cloud32(4,1);put32('cl',c,c.width>>1,c.height>>1);yield}

// รายการเมฆที่เห็นในเฟรมนี้: [x, y ที่พื้น, แบบ, 1 = เมฆฝน, ความทึบ]
let SKYL=[];
const wrap=(v,n)=>((v%n)+n)%n;
function gatherClouds(t,x0,y0,x1,y1){SKYL=[];if(SET.cloud&&!calm&&Q.fx>=1)for(let k=0;k<54;k++){const X=wrap(hash(k,82)*(W+24)+t*(.3+hash(k,84)*.16),W+24)-12,Y=hash(k,83)*(H+6);if(X>x0-5&&X<x1+5&&Y>y0-4&&Y<y1+CLOUDH+4)SKYL.push([X,Y,hash(k,85)*CLOUDN|0,0,1])}
 for(const c of rains){if(c.rx===undefined||Math.abs(c.rx-c.x)>3)c.rx=c.x;c.rx+=(c.x-c.rx)*.2;const a=clamp(c.a/60,0,1)*clamp(c.l/60,0,1);if(c.rx+c.r<x0-4||c.rx-c.r>x1+4||c.y+c.r<y0-4||c.y-c.r>y1+CLOUDH+5)continue;const n=5+c.r*1.1|0;for(let q=0;q<n;q++){const b=q*2.4+hash(q,c.s%997)*.8,r=Math.sqrt((q+.4)/n)*c.r*.86;SKYL.push([c.rx+Math.cos(b)*r,c.y+Math.sin(b)*r*.8,(q*7+c.s)%CLOUDN,1,a])}}
 SKYL.sort((p,q)=>p[1]-q[1])}
function cloudShadows(c,li,z,SX,SY,lamp){for(const [X,Y,k,w,a] of SKYL){if(w)continue;c.globalAlpha=.24*a*(1-lamp*.65);sprS(c,SP['cu'+k],li,SX(X),SY(Y),z)}c.globalAlpha=1}
// ฝนหนึ่งกลุ่ม: เส้นฝนเฉียงตามลมและวงน้ำตอนถึงพื้น จำนวนตามพื้นที่ที่เห็น
function rainFall(c,z,SX,SY,x0,y0,x1,y1,t){if(z<9)return;const q=Math.max(1,Math.round(z/32));for(const r of rains){const a=clamp((r.a-30)/60,0,1)*clamp(r.l/60,0,1);if(a<=0||r.rx===undefined)continue;const ax=Math.max(x0,r.rx-r.r),bx=Math.min(x1,r.rx+r.r),ay=Math.max(y0,r.y-r.r*.85),by=Math.min(y1+1,r.y+r.r*.85);if(ax>=bx||ay>=by)continue;
  const n=Math.min(260,(bx-ax)*(by-ay)*1.5)*Math.min(1.4,Q.fx+.2)|0;c.globalAlpha=.24*a;c.fillStyle='#14233f';c.beginPath();c.ellipse(SX(r.rx),SY(r.y),r.r*z,r.r*.85*z,0,0,7);c.fill();if(calm){c.globalAlpha=1;continue}
  for(let k=0;k<n;k++){const f=t*(1.5+hash(k,31)*.5)+hash(k,32),g=Math.floor(f),p=f-g,X=ax+hash(k+g*13,33)*(bx-ax),Y=ay+hash(k+g*13,34)*(by-ay);if(((X-r.rx)/r.r)**2+((Y-r.y)/(r.r*.85))**2>1)continue;const sx=Math.round(SX(X)),sy=Math.round(SY(Y));if(p<.8){const e=(1-p/.8)*3.6*z,x=Math.round(sx-e*.22),y=Math.round(sy-e);c.globalAlpha=.8*a;px(c,'#bfe2f2',x,y-q*5,q,q*3);px(c,'#e6f6fb',x+q,y-q*2,q,q*3)}else{const w=p<.9?1:2;c.globalAlpha=.6*a;px(c,'#d6eef7',sx-q*(w+1),sy-(w>1?0:q),q*w,q);px(c,'#d6eef7',sx+q*2,sy-(w>1?0:q),q*w,q)}}}c.globalAlpha=1}
function drawClouds(c,li,z,SX,SY,lamp){const near=clamp((z/dpr-15)/22,0,1);for(const [X,Y,k,w,a] of SKYL){c.globalAlpha=a*(w?.8-near*.66:.9-near*.62)*(1-lamp*.35);sprS(c,SP['cv'+w+k],li,SX(X-.9),SY(Y-CLOUDH-(w?.8:0)),z)}c.globalAlpha=1}
