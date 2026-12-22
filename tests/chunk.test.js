// chunk ที่วาดทีละส่วนและซ่อมเฉพาะช่องที่เปลี่ยน ต้องได้ภาพเหมือนวาดใหม่ทั้งผืน
const {serve,chromium,ROOT,open}=require('./lib');
(async()=>{const s=await serve(ROOT),b=await chromium.launch(),p=await open(b,s.url,{dpr:1,set:{q:'normal',auto:false}});
 const r=await p.evaluate(async()=>{setSpeed(0);const wait=n=>new Promise(r=>setTimeout(r,n)),out=[];for(const z of [16,6,3]){cam.x=70;cam.y=64;cam.z=z;for(let q=0;q<12;q++){const t=[SAND,GRASS,HILL,WATER,MOUNT][q%5];disk(66+q%8,62+q%5,1,i=>{setT(i,t);if(q%3==0)setO(i,0)});await wait(25)}await wait(900);
  let bad=0,n=0;for(const q of chunks.values()){if(q.f<frameNo-3||q.li!=liNow)continue;const w=q.c.width,a=q.ctx.getImageData(0,0,w,w).data,c=mk(w,w),g=c.getContext('2d',{alpha:false});Art.paint(g,LODS[q.li],q.li,q.cx*CS,q.cy*CS,q.cx*CS,q.cy*CS,q.cx*CS+CS,q.cy*CS+CS);const e=g.getImageData(0,0,w,w).data;let d=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-e[i])+Math.abs(a[i+1]-e[i+1])+Math.abs(a[i+2]-e[i+2])>24)d++;n++;if(d/w/w>.002)bad++}out.push([LODS[liNow],n,bad])}return out});
 console.log('ขนาดภาพ, จำนวน chunk, ต่างจากวาดใหม่',JSON.stringify(r));p.errs=p.errs.filter(e=>!e.includes('willReadFrequently'));  // คำเตือนนี้มาจาก getImageData ของชุดทดสอบเอง ไม่ใช่ตัวเกม
 const ok=r.every(q=>q[1]&&!q[2])&&!p.errs.length;console.log(ok?'ok chunk ตรงกัน':'FAIL '+p.errs);await b.close();s.close();process.exit(ok?0:1)})();
