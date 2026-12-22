// ---------- ธีมยุคหิน: กรอบหินสกัด มอส และไอคอนภาพสลัก สร้างด้วยโค้ดทั้งหมด ----------
// กรอบเป็น 9-slice (border-image) วาดที่ 2 เท่า: ขอบภาพ 40px = 20px บนจอ โดย 6px นอกสุดเผื่อให้มอสยื่นออก
const SL=40,OUTP=12;
// ใช้ toDataURL เพราะ toBlob รอช่วงว่างของเบราว์เซอร์ ซึ่งแทบไม่มีระหว่างเกมเดิน กรอบจึงขึ้นช้าเป็นวินาที
const toURL=c=>{const u=c.toDataURL();c.width=0;return u};
const seedOf=s=>[...s].reduce((a,c)=>Math.imul(a,31)+c.charCodeAt(0)|0,7)>>>0;
let mossStat={};
function frameArt(id,cw,ch){const w=cw*2+OUTP*2,h=ch*2+OUTP*2,sd=seedOf(id)%9973,R=mul(sd),n=vn(sd),n2=vn(sd+5),p=new Pix(w,h),B=SL-OUTP;
 // รอยแตก: เส้นหยักจากขอบนอกเข้าด้านใน
 const cr=[],per=2*(cw+ch);for(let q=0;q<Math.max(4,per/150);q++){const s=R()*4|0,t=.1+R()*.8;let x=s<2?t*w:s==2?OUTP:w-OUTP,y=s<2?(s?h-OUTP:OUTP):t*h,a=(s==0?1.57:s==1?-1.57:s==2?0:3.14)+(R()-.5)*1.5;const o=[];for(let k=0;k<20;k++){o.push([x,y]);a+=(R()-.5)*.9;x+=Math.cos(a)*2;y+=Math.sin(a)*2}cr.push(o)}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(y>SL&&y<h-SL&&x==SL)x=w-SL;const l=x,r=w-1-x,t=y,b=h-1-y,d0=Math.min(l,r,t,b);if(d0>SL)continue;
  // มุมมนเล็กน้อย และขอบบิ่นไม่เรียบ
  const cx1=Math.min(l,r)-OUTP,cy1=Math.min(t,b)-OUTP,rr=13,co=cx1<rr&&cy1<rr?rr-Math.hypot(rr-cx1,rr-cy1):1e9,big=n2(x/26,y/26);
  const d=Math.min(d0-OUTP,co)-(n(x/9,y/9)-.4)*5-(big>.7?(big-.7)*26:0);if(d<0)continue;
  const m=Math.min(t,l)<Math.min(b,r),tl=m?1:-1;let v=.48+(n(x/5,y/5)-.5)*.16+(n2(x/17,y/13)-.5)*.3+(d<5?tl*.2*(1-d/6):0);const ch2=n(x/22+y/60,y/7);if(ch2>.7)v-=.07;if(ch2<.24)v+=.07;
  const e=d0-OUTP;if(e>B-6)v=tl>0?.14+(B-e)*.02:.58-(B-e)*.05;if(e>B-2)v=.06;p.set(x,y,'stone',clamp(v,.04,.97))}
 for(const o of cr)for(const [x,y] of o){if(Math.min(x,y,w-x,h-y)>SL-4||!p.a[((y|0)*w+(x|0))*4+3])continue;p.set(x,y,'stone',.06);p.set(x+1,y,'stone',.12);p.set(x+1,y+1,'stone',.8)}
 // มอส: กระจุกตามมุม รอยแตก และขอบล่าง หนาบางไม่เท่ากัน รวมราว 10-20% ของขอบ
 const M=new Pix(w,h),ring=f=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(y>SL&&y<h-SL&&x==SL)x=w-SL;f(x,y,(y*w+x)*4)}};
 // แต่ละกระจุกวาดแยกกัน จึงคำนวณเฉพาะกรอบเล็ก ๆ รอบกระจุกนั้น
 const tuft=B=>clump(M,B,'moss',sd+blobN++,{b:.52,leaf:3.4,rag:5});let blobN=3;
 const put=(x,y,k,v)=>{const B=[];for(let q=0;q<k;q++){const a=(R()-.5)*k*5,b=(R()-.5)*13;B.push([x+(v?b:a),y+(v?a:b),4.5+R()*8,R()*3])}tuft(B)};
 const cover=()=>{let on=0,all=0;ring((x,y,i)=>{if(p.a[i+3]){all++;if(M.a[i+3])on++}});return on/all};
 const cs=[[0,0],[1,0],[0,1],[1,1]].sort(()=>R()-.5);cs.slice(0,2+(R()<.4?1:0)).forEach(([a,b],q)=>{const X=a?w-OUTP-8:OUTP+8,Y=b?h-OUTP-7:OUTP+7,k=(q?8:14)+R()*5|0,B=[];for(let i=0;i<k;i++){const f=i/k,s=(q?38:62)*f*(.7+R()*.6);B.push(R()<.55?[X+(a?-s:s),Y+(R()-.4)*8,11-f*5+R()*3,R()*3]:[X+(R()-.5)*8,Y+(b?-s:s)*.8,11-f*5+R()*3,R()*3])}tuft(B)});
 put(cr[0][5][0],cr[0][5][1],4);const goal=.115+R()*.04;let cov=0;for(let q=0;q<14&&(cov=cover())<goal;q++)R()<.6?put(w*(.1+R()*.8),h-OUTP-6-R()*6,5+R()*9|0):ch>120&&R()<.75?put(R()<.5?OUTP+8:w-OUTP-8,h*(.15+R()*.7),4+R()*6|0,1):put(w*(.1+R()*.8),OUTP+5,3+R()*4|0);
 // มอสต้องไม่ล้ำเข้าพื้นที่ตัวอักษรและปุ่ม
 for(let y=SL-3;y<h-SL+4;y++)for(let x=SL-3;x<w-SL+4;x++)M.a[(y*w+x)*4+3]=0;mossStat[id]=cov;
 const c=p.canvas(),g=c.getContext('2d'),m=M.canvas();const sh=mk(w,h),sg=sh.getContext('2d');sg.drawImage(m,0,0);sg.globalCompositeOperation='source-in';sg.fillStyle='#120f0d';sg.fillRect(0,0,w,h);g.globalAlpha=.5;g.globalCompositeOperation='source-atop';g.drawImage(sh,3,4);sh.width=0;g.globalAlpha=1;g.globalCompositeOperation='source-over';g.drawImage(m,0,0);m.width=0;return c}

// ปุ่ม = หินก้อนเล็ก on = มีร่องสลักเรืองแสงไฟ
function stoneBtn(k,on,w=176,h=112){const sd=k*37+11,n=vn(sd),n2=vn(sd+3),p=new Pix(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=Math.min(x,w-1-x)-3,Y=Math.min(y,h-1-y)-3,rr=22+(((x>w/2)+(y>h/2)*2+k)%3)*6,co=X<rr&&Y<rr?rr-Math.hypot(rr-X,rr-Y):1e9,d=Math.min(X,Y,co)-(n(x/15,y/15)-.4)*4;if(d<0)continue;
  const tl=(w-x)/w+(h-y)/h-1;let v=on?.24:.36;v+=(n(x/4,y/4)-.5)*.05+(n2(x/26,y/18)-.5)*.1;if(d<6)v+=tl*.34*(1-d/7);if(d>h-1)v=0;if(y>h-14&&d<9)v-=.12;let rm='stone';
  if(on){const e=Math.abs(d-6);if(e<1.9){rm='lava';v=.76-e*.1+(n(x/7,y/7)-.5)*.3}else if(e<4.2){rm='lava';v=.3-(e-1.9)*.07}}w>200?p.smooth(x,y,rm,clamp(v,.03,.98)):p.set(x,y,rm,clamp(v,.03,.98))}return p.canvas()}
function stoneTile(){const p=new Pix(AS*2,AS*2),a=tnoise(1200,3),b=tnoise(1201,14),d=tnoise(1202,40);for(let y=0;y<AS*2;y++)for(let x=0;x<AS*2;x++){const i=(y>>1)*AS+(x>>1),q=(y*2&127)*AS+(x*2&127);const v=(a[i]-.5)*13+(b[i]-.5)*7+(d[q]-.5)*4,j=(y*AS*2+x)*4;p.a[j]=44+v;p.a[j+1]=40+v;p.a[j+2]=36+v*.95;p.a[j+3]=255}return p.canvas()}
function vineArt(k){const c=mk(72,[104,76,128][k]),g=rd(c),R=mul(k+90),h=c.height;for(let q=0;q<2+(k==2);q++){const x=16+q*20+R()*6,l=h*(q?.5+R()*.35:.92)-8;let X=x,Y=0;const P=[[x,0]];while(Y<l){Y+=9;X=x+Math.sin(Y*.07+k*2+q)*5;P.push([X,Y])}line(g,P,3,col('moss',1.6));P.forEach(([a,b],i)=>{if(!i)return;const s=i&1?-1:1,z=7.5*(1-i/P.length*.45);g.fillStyle=col('moss',s<0?5.4:3.6);g.beginPath();g.ellipse(a+s*z*.8,b,z,z*.52,s*.6,0,7);g.fill();line(g,[[a,b],[a+s*z*1.3,b+s*2]],1.2,col('moss',2))})}return finish(c,{line:.35,grain:3})}

// ---------- ไอคอนภาพเขียนผนังถ้ำ ----------
const PG={c:'#f3dfb4',o:'#e59a3f',r:'#d4552f',g:'#9cbc55',b:'#86c1d2',k:'#1b1512',s:'#b9ac98',d:'#7d6a55'};
const IC=(()=>{const L=(g,P,w,c)=>line(g,P,w,PG[c]||c),F=(g,P,c)=>{g.fillStyle=PG[c]||c;path(g,P);g.fill()},O=(g,x,y,r,c,r2=r,a=0)=>{g.fillStyle=PG[c]||c;g.beginPath();g.ellipse(x,y,r,r2,a,0,7);g.fill()};
 const wave=(g,y,c,w=5)=>L(g,[[6,y],[23,y,14,y-10],[40,y,31,y+10],[58,y,49,y-10]],w,c),eye=(g,x,y,r=2.4)=>O(g,x,y,r,'k');
 const flame=(g,x,y,s)=>{F(g,[[x-15*s,y],[x-4*s,y-36*s,x-20*s,y-16*s],[x+4*s,y-22*s,x+3*s,y-30*s],[x+10*s,y-30*s,x+9*s,y-24*s],[x+15*s,y,x+21*s,y-14*s],[x,y+7*s]],'r');F(g,[[x-8*s,y+1],[x,y-20*s,x-9*s,y-8*s],[x+8*s,y+1,x+9*s,y-8*s],[x,y+4*s]],'o')};
 const tree=(g,x,y,s)=>{L(g,[[x,y],[x,y-20*s]],5*s,'d');O(g,x,y-32*s,15*s,'g',13*s);O(g,x-9*s,y-24*s,9*s,'g');O(g,x+9*s,y-24*s,9*s,'g')};
 const skullI=(g,c)=>{O(g,32,27,20,c,18);F(g,[[21,40],[43,40],[41,55],[23,55]],c);O(g,24,28,5.4,'k',6);O(g,40,28,5.4,'k',6);F(g,[[32,34],[35,41],[29,41]],'k');for(const x of [28,32,36])L(g,[[x,47],[x,54]],1.8,'k')};
 return{
 explore:g=>{O(g,32,41,13,'r',14);for(const [x,y,a,b] of [[22,34,17,12],[29,30,27,6],[36,30,37,7],[42,34,47,13]])L(g,[[x,y],[a,b]],7,'r');L(g,[[43,46],[56,36]],7.4,'r');L(g,[[24,42],[32,38,28,37],[40,43,38,38]],2.4,'c');L(g,[[25,50],[39,50,32,54]],2.4,'c')},
 terrain:g=>{O(g,47,16,7,'o');F(g,[[3,54],[22,16],[34,38],[41,28],[61,54]],'c');F(g,[[22,16],[28,27],[22,31],[16,28]],'b');L(g,[[24,34],[20,50]],2.6,'d');L(g,[[42,36],[46,50]],2.6,'d')},
 life:g=>{F(g,[[10,31],[18,25],[40,25],[47,17],[54,19],[57,24],[49,28],[45,36],[20,37]],'r');for(const [a,b] of [[15,13],[21,22],[39,38],[44,46]])L(g,[[a+2,34],[b,54]],3.6,'r');L(g,[[48,18],[45,8],[39,5]],2.8,'r');L(g,[[46,10],[51,5]],2.8,'r');L(g,[[10,31],[6,25]],3,'r');L(g,[[24,31],[38,31]],2.4,'c')},
 doom:g=>{F(g,[[36,4],[16,34],[29,34],[22,60],[50,25],[36,25],[45,4]],'o');L(g,[[37,8],[23,31]],2.4,'c')},
 god:g=>{for(let i=0;i<9;i++){const a=3.5+i*.285;L(g,[[32+Math.cos(a)*21,40+Math.sin(a)*21],[32+Math.cos(a)*32,40+Math.sin(a)*32]],3.6,'o')}F(g,[[6,41],[32,24,18,24],[58,41,46,24],[32,56,46,56],[6,41,18,56]],'c');O(g,32,40,9.6,'r');O(g,32,40,4.4,'k')},
 deep:g=>{wave(g,16,'b',5);wave(g,31,'#4f93b0',6);wave(g,46,'#2f6f92',7)},water:g=>{O(g,46,15,6.6,'o');wave(g,33,'b',5.4);wave(g,48,'b',5.4)},
 sand:g=>{F(g,[[3,52],[27,28,14,28],[61,52,42,30]],'o');L(g,[[27,30],[24,51,34,42]],2.8,'c');for(const [x,y] of [[13,20],[25,14],[40,18],[50,27],[34,23]])O(g,x,y,2.2,'c')},
 grass:g=>{for(const [x,a,h,c] of [[15,-9,26,'g'],[22,-3,37,'g'],[31,2,43,'#b7d46c'],[40,6,36,'g'],[48,11,26,'g']])F(g,[[x-4,55],[x+a,55-h,x-2,55-h*.5],[x+4,55,x+5,55-h*.4]],c);L(g,[[8,56],[56,56]],3.4,'d')},
 forest:g=>{tree(g,19,56,.86);tree(g,45,56,.86);tree(g,32,59,1.12)},snow:g=>{for(let i=0;i<3;i++){const a=i*1.047+.52,c=Math.cos(a),s=Math.sin(a);L(g,[[32-c*25,32-s*25],[32+c*25,32+s*25]],4,'c');for(const k of [-1,1])for(const d of [-1,1])L(g,[[32+k*c*15,32+k*s*15],[32+k*c*22+d*-s*7,32+k*s*22+d*c*7]],3,'b')}},
 hill:g=>{F(g,[[2,53],[20,28,8,28],[36,53,32,28]],'g');F(g,[[22,53],[42,22,28,22],[62,53,56,22]],'#c2b27a');L(g,[[33,42],[52,42,42,36]],2.6,'d');L(g,[[30,49],[56,49,43,43]],2.6,'d')},
 mount:g=>{F(g,[[2,55],[21,22],[32,40],[44,10],[62,55]],'s');F(g,[[44,10],[51,28],[45,24],[41,30],[37,27]],'c');F(g,[[21,22],[26,31],[21,30],[16,31]],'c');L(g,[[45,34],[50,52]],2.8,'d');L(g,[[20,38],[15,52]],2.8,'d')},
 human:g=>{O(g,27,14,7.6,'c');F(g,[[19,24],[35,24],[33,42],[21,42]],'r');L(g,[[23,42],[17,58]],4.6,'c');L(g,[[31,42],[38,58]],4.6,'c');L(g,[[33,27],[46,34]],4.4,'c');L(g,[[21,27],[13,38]],4.4,'c');L(g,[[50,8],[43,57]],3,'o');F(g,[[51,2],[55,13],[46,12]],'c')},
 orc:g=>{F(g,[[12,24],[32,8,14,8],[52,24,50,8],[50,44],[32,57,44,57],[14,44,20,57]],'g');F(g,[[13,24],[2,17],[13,36]],'g');F(g,[[51,24],[62,17],[51,36]],'g');L(g,[[18,24],[28,29]],3.6,'k');L(g,[[46,24],[36,29]],3.6,'k');O(g,24,32,3.2,'r');O(g,40,32,3.2,'r');L(g,[[20,45],[44,45]],2.6,'k');F(g,[[19,47],[21,33],[27,46]],'c');F(g,[[45,47],[43,33],[37,46]],'c')},
 elf:g=>{F(g,[[18,20],[1,9],[18,37]],'c');F(g,[[46,20],[63,9],[46,37]],'c');F(g,[[17,24],[32,12,18,12],[47,24,46,12],[32,56,46,48],[17,24,18,48]],'c');F(g,[[14,34],[32,5,10,6],[50,34,54,6],[45,22],[32,18],[19,22]],'o');O(g,25,33,2.8,'k',3.6);O(g,39,33,2.8,'k',3.6);L(g,[[27,45],[37,45,32,49]],2.2,'k');L(g,[[16,21],[48,21,32,13]],3,'g')},
 dwarf:g=>{F(g,[[14,34],[50,34],[45,52],[32,62,40,60],[19,52,24,60]],'r');F(g,[[17,26],[47,26],[46,38],[18,38]],'c');F(g,[[11,27],[32,5,13,7],[53,27,51,7]],'s');L(g,[[11,27],[53,27]],5,'o');F(g,[[13,20],[3,6,3,16],[17,14]],'c');F(g,[[51,20],[61,6,61,16],[47,14]],'c');eye(g,25,33);eye(g,39,33);O(g,32,38,4.4,'o',3.4);L(g,[[27,45],[29,55]],2,'o');L(g,[[37,45],[35,55]],2,'o')},
 sheep:g=>{for(const x of [21,29,39,46])L(g,[[x,42],[x,57]],4,'d');for(const [x,y,r] of [[20,32,11],[30,26,12],[42,29,11],[26,37,11],[39,38,11]])O(g,x,y,r,'c');O(g,53,28,7.4,'d',8.6);O(g,49,20,5,'c');O(g,55,26,1.7,'c');L(g,[[24,31],[30,31,27,35]],2,'s');L(g,[[35,34],[41,34,38,38]],2,'s')},
 wolf:g=>{F(g,[[5,26],[13,30],[34,25],[42,17],[43,7],[49,14],[61,20],[60,26],[50,28],[45,37],[17,39],[10,36]],'s');for(const [a,b] of [[16,12],[21,23],[39,37],[43,46]])L(g,[[a,36],[b,57]],4,'s');L(g,[[13,31],[3,40]],5,'s');O(g,49,19,1.9,'r');L(g,[[52,25],[60,24]],1.8,'k')},
 zombie:g=>{O(g,25,14,9,'g');F(g,[[16,25],[34,25],[33,40],[29,46],[25,41],[21,46],[17,40]],'d');L(g,[[33,28],[54,24]],5,'g');L(g,[[31,33],[52,34]],5,'g');L(g,[[21,43],[17,59]],5,'g');L(g,[[29,43],[34,59]],5,'g');O(g,22,13,2.6,'k');O(g,29,13,2.6,'k');L(g,[[21,19],[30,19]],2,'k');L(g,[[18,30],[24,36]],2,'r')},
 dragon:g=>{F(g,[[22,34],[10,8],[30,15],[44,30],[36,40]],'r');F(g,[[3,54],[14,42,4,44],[34,33,24,34],[45,18,42,30],[44,10],[50,14],[62,20],[60,26],[52,27],[46,44,52,38],[22,50,34,54],[3,54,12,46]],'r');L(g,[[26,48],[24,59]],4.4,'r');L(g,[[40,45],[42,58]],4.4,'r');O(g,51,19,1.9,'c');L(g,[[24,30],[14,13]],2.2,'o');L(g,[[30,30],[27,17]],2.2,'o');L(g,[[27,46],[44,40,37,46]],2.6,'o')},
 bolt:g=>{F(g,[[4,20],[14,8,2,8],[32,6,22,0],[50,9,46,0],[58,20,64,10],[4,20,32,26]],'s');F(g,[[35,20],[19,42],[30,42],[24,62],[46,35],[35,35],[42,20]],'o')},
 meteor:g=>{L(g,[[34,30],[58,5]],7,'r');L(g,[[27,26],[45,5]],5,'o');L(g,[[40,36],[60,19]],5,'o');O(g,23,42,15,'d');O(g,18,38,4,'k');O(g,28,46,3,'k');O(g,20,49,2.3,'k')},
 comet:g=>{for(const [a,b,w,c] of [[60,2,13,'r'],[46,2,7,'o'],[62,18,7,'o']])L(g,[[27,37],[a,b]],w,c);O(g,24,40,20,'o');O(g,24,40,14,'c');L(g,[[4,61],[60,61]],3,'d')},
 tornado:g=>{for(const [y,a,b,c] of [[10,5,59,'c'],[20,11,54,'s'],[30,18,48,'c'],[39,22,42,'s'],[48,25,37,'c'],[56,26,32,'s']])L(g,[[a,y],[b,y,(a+b)/2,y+5]],6,c)},
 fire:g=>flame(g,32,52,1.32),lava:g=>{F(g,[[3,58],[22,24],[42,24],[61,58]],'d');F(g,[[22,24],[42,24],[45,34],[40,46],[36,33],[31,56],[27,34],[23,40],[19,30]],'r');L(g,[[32,19],[32,5]],4.4,'o');L(g,[[25,18],[16,9]],4,'r');L(g,[[39,18],[48,9]],4,'r')},
 quake:g=>{F(g,[[2,22],[28,22],[23,34],[31,42],[24,58],[2,58]],'c');F(g,[[37,22],[62,22],[62,58],[34,58],[41,44],[32,34]],'o');L(g,[[10,14],[10,6]],3.4,'r');L(g,[[32,16],[32,4]],3.4,'r');L(g,[[54,14],[54,6]],3.4,'r')},
 plague:g=>{for(let i=0;i<9;i++){const a=i*.698;L(g,[[32,32],[32+Math.cos(a)*25,32+Math.sin(a)*25]],3.6,'g');O(g,32+Math.cos(a)*26,32+Math.sin(a)*26,3.4,'g')}O(g,32,32,16.5,'g');O(g,26,27,4,'k');O(g,38,34,4.6,'k');O(g,28,40,2.8,'k')},
 rain:g=>{for(const [x,y,r] of [[20,22,12],[33,16,13],[46,23,11]])O(g,x,y,r,'c');F(g,[[9,23],[56,23],[52,33],[14,33]],'c');for(const [x,y] of [[16,42],[30,40],[44,42],[23,53],[37,53]])L(g,[[x,y],[x-3,y+8]],4.2,'b')},
 bless:g=>{F(g,[[32,58],[8,24,8,42],[32,24,18,8],[56,24,46,8],[32,58,56,42]],'r');for(let i=0;i<5;i++){const a=-2.6+i*.51;L(g,[[32+Math.cos(a)*27,34+Math.sin(a)*24],[32+Math.cos(a)*33,34+Math.sin(a)*31]],3,'o')}L(g,[[16,28],[22,22,16,22]],3,'c')},
 war:g=>{for(const s of [1,-1]){const X=x=>32+s*(x-32);L(g,[[X(12),56],[X(48),14]],4,'d');F(g,[[X(40),10],[X(60),14,X(56),4],[X(50),32,X(62),26],[X(48),20]],s>0?'c':'s')}O(g,32,33,3.4,'r')},
 peace:g=>{F(g,[[6,30],[22,26],[34,34],[44,18,38,20],[54,20,50,14],[62,24],[54,27],[40,48,52,42],[20,46,28,52]],'c');F(g,[[22,30],[18,8,14,18],[40,30,36,14]],'c');eye(g,53,21.5,1.7);L(g,[[58,27],[54,44,62,36]],2.4,'d');for(const [x,y,a] of [[59,35,.4],[53,38,2.4],[57,44,.6]])O(g,x,y,4.6,'g',2.4,a)},
 kill:g=>skullI(g,'c'),demolish:g=>{F(g,[[6,58],[6,34],[13,29],[17,37],[23,33],[27,45],[33,43],[36,58]],'s');F(g,[[12,58],[12,48],[20,48],[20,58]],'k');L(g,[[60,56],[36,18]],5,'d');F(g,[[24,17],[41,5],[48,16],[31,28]],'o')},
 crown:g=>{F(g,[[8,48],[5,18],[19,31],[32,11],[45,31],[59,18],[56,48]],'o');L(g,[[9,54],[55,54]],5,'o');O(g,32,38,4,'r');O(g,19,40,3,'c');O(g,45,40,3,'c')},menu:g=>{for(const y of [15,32,49])F(g,[[8,y-5],[55,y-6],[57,y+4],[9,y+5]],'c')},
 pause:g=>{F(g,[[16,11],[27,10],[27,54],[17,53]],'c');F(g,[[37,10],[48,11],[47,53],[37,54]],'c')},close:g=>{L(g,[[14,14],[50,50]],8,'c');L(g,[[50,14],[14,50]],8,'c')},
 s0:g=>O(g,32,32,8,'c'),s1:g=>O(g,32,32,16,'c'),s2:g=>O(g,32,32,26,'c'),
 cont:g=>{F(g,[[6,30],[18,12,8,16],[38,14,28,20],[56,28,54,14],[46,48,58,42],[20,50,34,42],[6,30,6,46]],'g');F(g,[[24,34],[32,22],[40,34]],'s')},islands:g=>{O(g,18,20,11,'g',8);O(g,45,29,12,'g',9);O(g,22,47,10,'g',7);O(g,51,51,5,'g',4);wave(g,36,'b',2.6)},pangaea:g=>{O(g,32,32,25,'g',22);O(g,32,32,9,'s',7)},flat:g=>{L(g,[[4,40],[60,40]],7,'g');for(const x of [14,32,50])L(g,[[x,36],[x+2,24]],3.4,'g')},ocean:g=>{wave(g,24,'b');wave(g,42,'b')}}})();
// วาดไอคอน: รอยสลักมีเงาเข้มซ้ายบน แสงขวาล่าง เนื้อสีด่างแบบสีดินบนหิน
function iconCanvas(name,size=88){const c=mk(size,size),g=rd(c),L=mk(size,size),l=rd(L);l.scale(size/64,size/64);IC[name](l);const im=l.getImageData(0,0,size,size),d=im.data,n=vn(seedOf(name)%997),z=88/size;
 for(let y=0,i=0;y<size;y++)for(let x=0;x<size;x++,i+=4){if(!d[i+3])continue;const q=n(x*z/3,y*z/3),r=n(x*z/11+7,y*z/11);if(d[i+3]<250&&q<.42)d[i+3]=0;const f=.84+q*.2+(r-.5)*.24;d[i]*=f;d[i+1]*=f;d[i+2]*=f;if(q<.13)d[i+3]*=.45}l.putImageData(im,0,0);
 const lay=(dx,dy,colr)=>{const t=mk(size,size),e=t.getContext('2d');e.drawImage(L,0,0);e.globalCompositeOperation='source-in';e.fillStyle=colr;e.fillRect(0,0,size,size);g.drawImage(t,dx,dy);t.width=0};lay(1.6/z,1.8/z,'rgba(255,238,206,.28)');lay(-1.6/z,-1.8/z,'rgba(14,11,9,.95)');lay(-.6/z,1.2/z,'rgba(14,11,9,.7)');g.drawImage(L,0,0);L.width=0;return c}
const icon=(name,cls)=>{const c=iconCanvas(name);c.className='ic '+(cls||'');c.setAttribute('aria-hidden','true');return c};

async function loadTheme(){const st=document.documentElement.style,set=async(k,c)=>st.setProperty(k,`url(${toURL(c)})`);
 await Promise.all([set('--stone',stoneTile()),...[0,1,2,3].map(k=>set('--b'+k,stoneBtn(k,0))),set('--wide',stoneBtn(5,0,640,124)),set('--wideon',stoneBtn(6,1,520,112)),...[0,1].map(k=>set('--on'+k,stoneBtn(k+1,1))),...[0,1,2].map(k=>set('--v'+k,vineArt(k)))])}
// ใส่กรอบให้แผง: สร้างภาพใกล้เคียงขนาดจริง มอสจึงไม่ถูกยืด และแต่ละแผงไม่ซ้ำกัน
const skinned=new Map;
async function skin(e){if(!e||e.hidden)return;const r=e.getBoundingClientRect(),w=Math.round(r.width),h=Math.round(r.height);if(w<40||h<30)return;const o=skinned.get(e);if(o&&Math.abs(o.w-w)<w*.16&&Math.abs(o.h-h)<Math.max(18,h*.2))return;const m={w,h};skinned.set(e,m);
 const u=toURL(frameArt(e.id,w,h));const im=new Image;im.src=u;try{await im.decode()}catch{}if(skinned.get(e)!==m)return;e.style.borderImageSource=`url(${u})`;
 if(e.dataset.vine&&!e.querySelector(':scope>.vine')){const R=mul(seedOf(e.id));for(let q=0;q<+e.dataset.vine;q++){const v=document.createElement('i');v.className='vine v'+((seedOf(e.id)+q)%3);v.style.left=(q?58+R()*32:6+R()*28)+'%';v.setAttribute('aria-hidden','true');e.append(v)}}}
const skinAll=()=>Promise.all([...document.querySelectorAll('.panel')].map(skin));
