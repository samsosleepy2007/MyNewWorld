// ---------- ภูเขา เนิน หิน: สร้างจากแผนที่ความสูงจริงแล้วฉายเงาแสงจากซ้ายบน ----------
// w,h ขนาดภาพ, R รัศมีฐาน, Hm ความสูง, snow ระดับหิมะ (0..1 ของความสูง, 2 = ไม่มี)
function relief(seed,w,h,R,Hm,ramp,{snow=2,sharp=1,squash=.46,rough=1,strata=.07,base=.56,by=h-34}={}){const p=new Pix(w,h),n=vn(seed),gw=R*2+1|0,gd=R*2+1|0,A=new Float32Array(gw*gd),cx=w/2;
 const r0=mul(seed),px1=(r0()-.5)*.3,pz1=(r0()-.5)*.24,px2=(r0()-.5)*1,pz2=(r0()-.2)*.5,h2=.45+r0()*.3;
 for(let j=0;j<gd;j++)for(let i=0;i<gw;i++){const u=(i-R)/R,v=(j-R)/R,x=i/R,y=j/R,wx=(n(x*2.2,y*2.2)-.5)*.5,wy=(n(x*2.2+9,y*2.2+5)-.5)*.5;
  const c1=1-Math.hypot(u-px1+wx*.6,v-pz1+wy*.6)*1.12,c2=h2-Math.hypot(u-px2+wx*.5,v-pz2+wy*.5)*1.1,edge=1-Math.hypot(u,v);let c=Math.max(c1,c2);if(c<=0||edge<=0){A[j*gw+i]=0;continue}
  const rd=1-Math.abs(2*n(x*3+wx*2,y*3+wy*2)-1),r2=1-Math.abs(2*n(x*7+3,y*7)-1),q=n(x*17,y*17);
  A[j*gw+i]=Hm*Math.pow(c,sharp)*(1-rough*.42+rough*(rd*.42+r2*.2)*Math.min(1,(1-c)*2.2+.25)+q*.05*rough)*sm(0,.22,edge)}
 const top=new Int16Array(w).fill(h);const Z=(i,j)=>i<0||j<0||i>=gw||j>=gd?0:A[j*gw+i];
 // หน้าไปหลัง: เติมเฉพาะพิกเซลที่ยังไม่มีอะไรบัง
 for(let i=0;i<gw;i++){const X=Math.round(cx-R+i);if(X<0||X>=w)continue;let lim=h;for(let j=gd-1;j>=0;j--){const z=Z(i,j);if(z<2.5+n(i*.2,j*.2)*3)continue;const gy=by+(j-R)*squash,Y=Math.round(gy-z);if(lim==h)lim=Math.min(h,Math.round(gy+1+n(i*.3,7)*3));if(Y>=lim)continue;
  const dx=(Z(i+2,j)-Z(i-2,j))/4,dy=(Z(i,j+2)-Z(i,j-2))/4,L=1/Math.hypot(dx,dy,1),li=(dx*.62+dy*.3+.62)*L,f=z/Hm;
  let v=base-.3+li*.56,rm=ramp;const st=((z*.085+n(i*.03,j*.05)*2.2)%1+1)%1;v+=st<.2?-strata:st<.34?strata*.8:0;v+=(n(i*.45,z*.22)-.5)*.12;
  if(f>snow+(n(i*.09,j*.09)-.5)*.3&&Math.hypot(dx,dy)<2.6+n(i*.2,j*.2)*1.6){rm='snow';v=.44+li*.58}
  else if(f<.16)v-=.05;
  for(let y=Math.max(0,Y);y<lim;y++)p.set(X,y,rm,clamp(v-(y-Y)*.012,.03,.99));lim=Math.max(0,Y)}}
 return p.canvas()}

// ---------- พุ่มใบ: ก้อนกลมหลายก้อนรวมกัน ลายใบสุ่ม แสงซ้ายบน ----------
function clump(p,S,ramp,seed,{leaf=5,b=.44,rag=7,snow=0,fruit=null}={}){const n=vn(seed),m=vn(seed+9);let x0=1e9,y0=1e9,x1=0,y1=0;for(const s of S){x0=Math.min(x0,s[0]-s[2]-6);x1=Math.max(x1,s[0]+s[2]+6);y0=Math.min(y0,s[1]-s[2]-6);y1=Math.max(y1,s[1]+s[2]+6)}
 for(let y=y0|0;y<=y1;y++)for(let x=x0|0;x<=x1;x++){let z=-1e9,q=null,dx,dy;const k=(n(x/3.2,y/3.2)-.5)*rag;for(const s of S){const a=x-s[0],b2=y-s[1],r=s[2]+k,d=r*r-a*a-b2*b2;if(d>0){const w=Math.sqrt(d)+(s[3]||0);if(w>z){z=w;q=s;dx=a/r;dy=b2/r}}}if(!q)continue;
  const nz=Math.sqrt(Math.max(0,1-dx*dx-dy*dy)),li=-dx*.5-dy*.66+nz*.5,lf=m(x/leaf+Math.floor(y/leaf*1.4)*.5,y/leaf*1.4),f=(y-y0)/(y1-y0);
  let v=b-.12+li*.34+(lf-.5)*.34-f*.12;if(lf>.72&&li>.35)v+=.12;if(nz<.35&&dx+dy>.2)v-=.13;
  if(snow&&-dy*.8+nz*.35+(lf-.5)*.7>1-snow){p.set(x,y,'snow',clamp(.62+li*.4,.3,1));continue}p.set(x,y,ramp,clamp(v,.04,.97))}
 if(fruit){const r=mul(seed+5);for(let q=0;q<fruit[1];q++){const s=S[r()*S.length|0],a=r()*6.3,d=s[2]*.7*Math.sqrt(r()),x=s[0]+Math.cos(a)*d,y=s[1]+Math.sin(a)*d,k=fruit[2]||3;for(let j=-k;j<=k;j++)for(let i=-k;i<=k;i++)if(i*i+j*j<=k*k)p.set(x+i,y+j,fruit[0],.55-(i+j)*.09)}}}
function trunk(g,x,y0,y1,w,ramp='wood',lean=0){shape(g,[[x-w*.85,y1+2],[x-w*.42+lean,y0,x-w*.4,y1-w*1.2],[x+w*.42+lean,y0],[x+w*.95,y1+1,x+w*.45,y1-w*1.2],[x+w*.3,y1-2],[x,y1+4],[x-w*.3,y1-1]],ramp,3.2,1.6);const r=mul(x*7+y1);for(let i=0;i<9;i++){const a=(r()-.5)*w*.8,b=y0+r()*(y1-y0);line(g,[[x+a+lean*.5,b],[x+a+(r()-.5)*2,b+6+r()*8]],1.4,col(ramp,r()<.5?1:4.6))}}
function overlayC(a,b){rd(a).drawImage(b,0,0);b.width=0;return a}
function treeArt(k){const c=mk(192,224),g=rd(c),p=new Pix(192,224),R=mul(50+k);
 if(k==0){trunk(g,96,120,204,17);line(g,[[96,150],[70,120]],8,col('wood',3));line(g,[[98,146],[122,118]],7,col('wood',2.3));clump(p,[[96,62,40,6],[62,84,34],[130,86,33],[78,112,30,6],[116,114,30,6],[96,92,38,14],[50,106,20],[143,108,19]],'leaf',11,{leaf:8,b:0.53})}
 if(k==1){trunk(g,96,130,204,14,'wood',3);clump(p,[[98,42,28,4],[82,68,30],[116,70,30],[96,94,36,8],[74,112,24,6],[120,114,25,4],[97,124,24,10]],'leaf',23,{leaf:8,b:0.47})}
 if(k==2){trunk(g,92,128,204,18);line(g,[[92,158],[54,126]],9,col('wood',3));line(g,[[94,156],[140,122]],9,col('wood',2.2));clump(p,[[56,88,34,4],[40,110,24],[78,72,32,2],[112,66,34],[142,88,32],[126,110,30,8],[84,108,34,12],[160,108,18],[58,120,24,8]],'grass',37,{leaf:8,b:0.57,leaf:6})}
 if(k==3){trunk(g,96,126,204,15);clump(p,[[96,64,36,4],[66,82,30],[126,82,31],[96,100,36,10],[70,112,24,4],[122,112,25,6]],'leaf',41,{leaf:8,b:0.59,fruit:['red',17,4]})}
 return finish(overlayC(c,p.canvas()),{grain:4,line:.4})}
function pineArt(k,snow){const c=mk(176,240),g=rd(c),p=new Pix(176,240),one=(cx,by,ht,hw,tiers,sd)=>{const n=vn(sd),m=vn(sd+3),ty=by-ht;for(let q=0;q<tiers;q++){const a=ty+ht*.86*(q/tiers)*.94,h=ht*.86*(1.55/tiers),w=hw*Math.pow((q+1.1)/(tiers+.1),.85);
   for(let y=0;y<h+10;y++){const f=y/h,ww=w*Math.pow(Math.min(f,1),.8);for(let x=-ww-3|0;x<=ww+3;x++){const e=Math.abs(x)/w,dr=e*e*9+(n(x/3.6+q*9,q)-.5)*13,edge=ww+(m(q*5+3,y/2.6)-.5)*7;if(Math.abs(x)>edge||y>h-6+dr)continue;
    const nd=m(x*.32+y*.16*Math.sign(x),y*.3+q*4),t=x/(w+1);let v=.46-t*.27-(f<.28?.2*(1-f/.28)*(q?1:0):0)+f*.05+(nd-.5)*.32;if(y>h-11+dr)v+=.1*(t<.2?1:.3);
    if(snow&&f>.18&&(1-f)*.35+(nd-.5)*.9-t*.25+.12>.28-(q==0?.2:0)){p.set(cx+x,a+y,'snow',clamp(.72-t*.38+(nd-.5)*.2,.25,1));continue}p.set(cx+x,a+y,'pine',clamp(v,.03,.95))}}}};
 const tr=(x,y,w)=>shape(g,[[x-w,y],[x-w*.6,y-40],[x+w*.6,y-40],[x+w,y],[x,y+3]],'wood',2.8,1.4);
 if(k==0){tr(88,222,9);one(88,214,196,56,6,5)}if(k==1){tr(88,222,10);one(88,214,158,62,5,17)}
 if(k==2){tr(62,212,7);one(62,205,138,42,5,29);tr(112,222,8);one(112,215,182,46,6,33)}if(k==3){tr(88,222,8);one(88,216,206,42,8,43)}
 return finish(overlayC(c,p.canvas()),{grain:3,line:.42})}

// ---------- ของตกแต่งพื้น ----------
function decal(kind,k){const R=mul(kind.length*97+k*13+kind.charCodeAt(0)),c=mk(80,64),g=rd(c);let ol=.35;
 const petal=(x,y,r,ramp,l,n)=>{for(let q=0;q<n;q++){const a=q/n*6.283+.3;g.fillStyle=col(ramp,l-(Math.cos(a)+Math.sin(a))*.9);g.beginPath();g.ellipse(x+Math.cos(a)*r*.72,y+Math.sin(a)*r*.55,r*.52,r*.4,a,0,7);g.fill()}g.fillStyle=col('gold',5.5);g.beginPath();g.arc(x,y,r*.36,0,7);g.fill()};
 const tuft=(x,y,n,h,ramp,l)=>{for(let q=0;q<n;q++){const f=(q/(n-1)-.5)*2,X=x+f*n*1.1,hh=h*(1-Math.abs(f)*.4)*(.8+R()*.35);g.fillStyle=col(ramp,l+R()*2.2-f*.8);g.beginPath();g.moveTo(X-2,y);g.quadraticCurveTo(X+f*3,y-hh*.6,X+f*hh*.45,y-hh);g.quadraticCurveTo(X+f*4+1.5,y-hh*.5,X+2,y);g.fill()}};
 if(kind=='flower'){const T=[['bone',7],['gold',5.4],['red',6.2],['cloth',7]][k],n=4+k%2;const P=Array.from({length:n},(_,i)=>[14+i*13+R()*6,22+R()*24]);tuft(24,54,7,18,'grass',2);tuft(54,52,7,16,'grass',2);for(const [x,y] of P){line(g,[[x,y],[x+1,y+13]],2,col('grass',2));petal(x,y,6.5+R()*1.5,T[0],T[1],k==1?6:5)}}
 if(kind=='tuft')tuft(40,54,9+k*3,24+k*6,k==2?'hill':'grass',2.6);
 if(kind=='bush'){const p=new Pix(80,64);clump(p,[[26,38,16],[50,36,19,3],[38,28,16,2],[62,44,11]],k?'grass':'leaf',60+k,{b:.42,leaf:4,rag:5,fruit:k?['gold',8,2]:['red',9,2]});overlayC(c,p.canvas())}
 if(kind=='rock'){const p=relief(80+k,80,64,[26,20,30][k],[30,24,24][k],k==1?'cliff':'rock',{sharp:.55,squash:.5,by:44,rough:.7,strata:.04,base:.54});overlayC(c,p)}
 if(kind=='shell'){if(k==0){for(let q=-3;q<=3;q++){const a=-1.57+q*.33;line(g,[[40,46],[40+Math.cos(a)*19,46+Math.sin(a)*21]],6.5,col('red',6.8-Math.abs(q)*.4-q*.25));}for(let q=-3;q<3;q++){const a=-1.57+q*.33+.16;line(g,[[40,45],[40+Math.cos(a)*17,45+Math.sin(a)*19]],1.4,col('red',4))}shape(g,[[34,46],[46,46],[43,51],[37,51]],'red',5.5,1)}
  else if(k==1){for(let q=0;q<5;q++){const a=q/5*6.283-1.2;limb(g,40,36,40+Math.cos(a)*18,36+Math.sin(a)*14,9,3,'lava',4.6,1.1)}ball(g,40,36,5,4,'lava',5)}
  else{shape(g,[[22,42],[36,26,24,30],[54,30,48,24],[60,40,60,34],[46,46,56,46]],'sand',5.6,1.4);for(let q=0;q<4;q++)line(g,[[30+q*7,30-q*.3],[33+q*7,44,36+q*6.5,37]],1.6,col('sand',2.4))}}
 if(kind=='pebble')for(let q=0;q<6+k*2;q++){const r=3+R()*5;ball(g,12+R()*56,24+R()*28,r,r*.72,R()<.5?'cliff':'rock',4.4,1.8)}
 if(kind=='drift'){const p=relief(120+k,80,64,34,20,'snow',{sharp:.6,squash:.42,by:42,rough:.25,strata:0,base:.7});overlayC(c,p);ol=.12}
 if(kind=='stump'){if(k<2){shape(g,[[26,54],[31,30],[34,22+k*8],[40,30],[47,18+k*6],[51,32],[56,54],[41,58]],'ash',2,1.4);line(g,[[37,36],[36,52]],2,col('lava',3.6));line(g,[[45,32],[46,48]],1.6,col('lava',4.6))}else{limb(g,14,48,62,38,13,10,'ash',2.4,1.5);line(g,[[24,46],[52,40]],1.8,col('lava',4))}}
 if(kind=='weed'){for(let q=0;q<5;q++){const x=20+q*10,h=16+R()*18;line(g,[[x,56],[x+3,56-h*.5,x-6,56-h*.3],[x-1,56-h,x+7,56-h*.8]],3.4,col('teal',2.4+R()*1.6))}ol=.2}
 return finish(c,{line:ol,grain:4})}

// ---------- ผิววัสดุ ----------
function blocks(g,P,ramp,l,bh,bw,seed){const R=mul(seed);let a=1e9,b=1e9,e=-1e9,f=-1e9;for(const p of P){a=Math.min(a,p[0]);e=Math.max(e,p[0]);b=Math.min(b,p[1]);f=Math.max(f,p[1])}
 clipTo(g,P,()=>{g.fillStyle=col(ramp,l-2.6);g.fillRect(a,b,e-a,f-b);for(let y=b;y<f;y+=bh)for(let x=a-R()*bw;x<e;){const w=bw*(.65+R()*.7),L=l+.7-(x-a)/(e-a)*1.4+(R()-.5)*1.2;g.fillStyle=col(ramp,L);g.fillRect(x+1,y+1,w-2,bh-2);g.fillStyle=col(ramp,L+1.2);g.fillRect(x+1,y+1,w-2,1.8);g.fillRect(x+1,y+1,1.6,bh-2);g.fillStyle=col(ramp,L-1.1);g.fillRect(x+2,y+bh-3,w-3,1.7);x+=w}})}
function planks(g,P,ramp,l,pw,seed,horiz=false){const R=mul(seed);let a=1e9,b=1e9,e=-1e9,f=-1e9;for(const p of P){a=Math.min(a,p[0]);e=Math.max(e,p[0]);b=Math.min(b,p[1]);f=Math.max(f,p[1])}
 clipTo(g,P,()=>{const n=horiz?(f-b)/pw:(e-a)/pw;for(let i=0;i<n;i++){const L=l+.8-i/n*1.6+(R()-.5)*1.1;g.fillStyle=col(ramp,L);if(horiz){g.fillRect(a,b+i*pw,e-a,pw);g.fillStyle=col(ramp,L-1.7);g.fillRect(a,b+i*pw+pw-1.5,e-a,1.7)}else{g.fillRect(a+i*pw,b,pw,f-b);g.fillStyle=col(ramp,L-1.7);g.fillRect(a+i*pw+pw-1.5,b,1.7,f-b)}g.fillStyle=col(ramp,L-.8);for(let q=0;q<2;q++){const u=R(),v=R();horiz?g.fillRect(a+u*(e-a),b+i*pw+v*pw,10,1):g.fillRect(a+i*pw+v*pw,b+u*(f-b),1,10)}}})}
function hide(g,P,l,seed,ramp='hide'){const R=mul(seed);shape(g,P,ramp,l,1.7);clipTo(g,P,()=>{let a=1e9,b=1e9,e=-1e9,f=-1e9;for(const p of P){a=Math.min(a,p[0]);e=Math.max(e,p[0]);b=Math.min(b,p[1]);f=Math.max(f,p[1])}for(let q=0;q<7;q++){const x=a+R()*(e-a),y=b+(.25+R()*.7)*(f-b),w=9+R()*13,h=8+R()*10,L=l-1.2+R()*1.6;g.fillStyle=col(ramp,L);g.beginPath();g.ellipse(x,y,w,h,R(),0,7);g.fill();g.strokeStyle=col('bone',4.5);g.lineWidth=1.3;g.setLineDash([3,4]);g.stroke();g.setLineDash([])}for(let q=0;q<26;q++){const x=a+R()*(e-a),y=b+R()*(f-b);line(g,[[x,y],[x+(R()-.5)*3,y+5+R()*5]],1.1,col(ramp,l+(R()<.5?-1.6:1.4)))}})}
const door=(g,x,y,w,h,ramp='wood',arch=.5)=>{g.fillStyle=col(ramp,.4);g.beginPath();g.roundRect(x-3,y-3,w+6,h+3,[w*arch+3,w*arch+3,0,0]);g.fill();g.save();g.beginPath();g.roundRect(x,y,w,h,[w*arch,w*arch,0,0]);g.clip();planks(g,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],ramp,3.3,w/4,x+y);g.restore();ball(g,x+w*.78,y+h*.55,1.8,1.8,'gold',5.5)};
const tusk=(g,x,y,X,Y,w,b=10)=>{const mx=(x+X)/2+(Y-y)*b/60,my=(y+Y)/2-(X-x)*b/60;for(const [o,l,k] of [[0,3,1],[-.18,5,.66],[-.3,6.6,.3]]){g.fillStyle=col('bone',l);g.beginPath();g.moveTo(x-w/2*k+o*w,y);g.quadraticCurveTo(mx-w*.36*k+o*w,my,X,Y);g.quadraticCurveTo(mx+w*.36*k+o*w,my,x+w/2*k+o*w,y);g.fill()}};

// ---------- บ้าน 4 เผ่า x 3 แบบ ----------
function ruinArt(k){const c=mk(160,144),g=rd(c),R=mul(k+70),y=118;blocks(g,k==1?[[26,y],[26,76],[38,82],[46,60],[60,72],[66,96],[78,100],[80,y]]:[[22,y],[22,58],[32,66],[40,50],[52,78],[62,84],[64,y]],'rock',3.4,10,15,k+1);blocks(g,k==2?[[96,y],[98,92],[108,98],[118,70],[132,80],[136,y]]:[[104,y],[106,84],[116,90],[124,70],[136,76],[138,y]],'rock',2.8,10,15,k+5);
 limb(g,50,112,108,72+k*8,9,6,'ash',2,1.4);limb(g,72,118,122,104,8,7,'wood',1.8,1.2);limb(g,40,122,82,96,7,5,'ash',2.4,1.4);for(let q=0;q<16;q++){const r=3+R()*6;ball(g,24+R()*112,104+R()*24,r,r*.75,R()<.7?'rock':'ash',3.6,1.8)}for(let q=0;q<4;q++)line(g,[[50+R()*60,100+R()*18],[54+R()*60,104+R()*16]],1.6,col('lava',3));return finish(c,{line:.5})}
function farmArt(st,k){const c=mk(128,144),g=rd(c),R=mul(st*7+k+300),O=16,P=[[14,O+16],[60,O+10,36,O+6],[113,O+15,90,O+15],[117,O+62,122,O+38],[112,O+111,113,O+90],[62,O+117,90,O+121],[13,O+112,36,O+112],[10,O+60,5,O+90],[14,O+16,14,O+36]];shape(g,P,'wood',3.4,.7);
 clipTo(g,P,()=>{for(let r=0;r<6;r++){const y=O+18+r*18;line(g,[[2,y+7],[64,y+8,30,y+5+R()*4],[126,y+7,96,y+10]],7,col('wood',2));line(g,[[2,y],[64,y+1,30,y-2+R()*3],[126,y,96,y+3]],6,col('wood',4.6))}for(let q=0;q<40;q++){g.fillStyle=col('wood',1+R()*5);g.fillRect(R()*128,O+R()*128,2,2)}});
 for(let r=0;r<6;r++)for(let q=0;q<(st?13:9);q++){const x=13+q*(st?8.4:12.4)+R()*4,y=O+21+r*18+R()*3;if(st==0){for(const a of [-1,1]){g.fillStyle=col('grass',5.4-a*.7);g.beginPath();g.ellipse(x+a*3,y-3,4,2.2,a*-.6,0,7);g.fill()}}
  else if(st==1){for(let a=-1;a<=1;a++)line(g,[[x,y+1],[x+a*4,y-15-R()*4,x+a,y-8]],2.4,col('grass',4.4+a*-.9+R()))}
  else{line(g,[[x,y+1],[x+2,y-14,x-1,y-6]],2.2,col('gold',2.8));const X=x+2+R()*2,Y=y-17-R()*3;g.fillStyle=col('gold',4.6);g.beginPath();g.ellipse(X,Y,3,6,.25,0,7);g.fill();g.fillStyle=col('gold',6.4);g.beginPath();g.ellipse(X-1,Y-1.4,1.3,3.6,.25,0,7);g.fill()}}
 if(k==1){for(let q=0;q<3;q++)limb(g,12+q*50,O+122,12+q*50,O+104,6,5,'wood',4,1.3);line(g,[[8,O+110],[118,O+109]],3.6,col('wood',5));line(g,[[8,O+116],[118,O+116]],3.6,col('wood',3.6))}
 return finish(c,{line:.28,grain:5})}

const put2=(name,c,ax,ay,shadow)=>{if(shadow){const s=shadowOf(c,ax,ay,shadow[0],shadow[1],shadow[2]);put(name+'_s',s.c,s.ax,s.ay)}return put(name,c,ax,ay)};
const DEC={flower:4,tuft:3,bush:2,rock:3,shell:3,pebble:2,drift:2,stump:3,weed:1};
function*objectTasks(){
 for(let k=0;k<4;k++){put2('t'+k,treeArt(k),96,202,[.38,.3,.36]);yield;put2('p'+k,pineArt(k,0),88,220,[.34,.28,.36]);yield;put('ps'+k,pineArt(k,1),88,220);yield}
 for(let k=0;k<4;k++){put2('mb'+k,relief(31+k*7,304,304,144,196,'rock',{snow:.62,sharp:1.05,by:222,rough:1.1}),152,238);yield;put('mm'+k,relief(61+k*7,240,224,112,124,'rock',{snow:k<2?.8:2,sharp:.95,by:162,rough:1.1}),120,178);yield;put('ms'+k,relief(161+k*7,176,160,78,78,'rock',{sharp:.85,by:116,rough:1.1}),88,126);yield;put('mw'+k,relief(91+k*7,272,272,128,164,'rock',{snow:.16,sharp:1,by:198,rough:.95}),136,214);yield}
 for(let k=0;k<4;k++){put('hb'+k,relief(131+k*5,192,144,84,54,'hill',{sharp:.62,by:98,rough:.6,strata:.1,squash:.44,base:.52}),96,106);yield}
 for(const d in DEC)for(let k=0;k<DEC[d];k++){put(d+k,decal(d,k),40,50);yield}
 for(let s=0;s<3;s++)for(let k=0;k<2;k++){put(`fa${s}_${k}`,farmArt(s,k),0,16);yield}
 for(let k=0;k<3;k++){put('ru'+k,ruinArt(k),80,118);yield}}
