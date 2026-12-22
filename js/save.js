// ---------- บันทึก / โหลด (รูปแบบ v:1 เดิม เพิ่มฟิลด์ใหม่ที่เซฟเก่าไม่มีได้) ----------
const LS='god-world-';
const enc=a=>{const b=new Uint8Array(a.buffer);let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)},dec=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
function pack(){return{v:1,wname,tick,nid,log,cam:{...cam},tile:enc(tile),obj:enc(obj),own:enc(own),fire:enc(fire),ore:enc(ore),rains:rains.map(c=>({...c})),rides:rides.filter(r=>r.hp>0),units:units.filter(u=>u.hp>0).map(u=>({...u,e:null,path:undefined,q:undefined,kn:u.kn&&+u.kn.toFixed(1),x:+u.x.toFixed(2),y:+u.y.toFixed(2),rx:0,ry:0})),V:[...V.values()].map(v=>({...v,fd:undefined,fv:0,sf:undefined,sv:0,ores:undefined,bk:undefined,bv:undefined,bt:undefined})),K:[...K.values()]}}
function load(s){try{if(!s||s.v!=1)return false;const a=dec(s.tile),b=dec(s.obj),c=new Uint16Array(dec(s.own).buffer),f=dec(s.fire);if(a.length!=N||c.length!=N)return false;reset();tile=a;obj=b;own=c;fire=f;wname=s.wname;tick=s.tick;nid=s.nid;log=s.log;units=s.units.map(u=>({...u,rx:u.x,ry:u.y}));for(const v of s.V)V.set(v.id,v);for(const k of s.K)K.set(k.id,k);upgradeSave(s);Object.assign(cam,s.cam);worldChanged();return true}catch{return false}}
// เซฟก่อนมีระบบยุค: เริ่มที่ยุคหิน เติมค่าที่ขาด และโรยแร่ให้โลก
function upgradeSave(s){rides=s.rides||[];rains=s.rains||[];const o=s.ore&&dec(s.ore);if(o&&o.length==N)ore=o;else seedOre();
 for(const u of units){if(u.t>3)continue;u.sx??=u.id&1;u.kn??=0;u.p??='';u.in??=0;u.er??=0;if(u.jt===undefined&&u.j!='army'){u.j='';u.w=0}}
 for(const v of V.values()){v.era??=0;v.sites??=[];v.pens??=[];v.pc??={}}
 for(const k of K.values()){k.era??=0;k.rp??=0;k.ally??={};k.roles??={};k.need??='';k.deal??={};k.desk??=[];k.cab??=[];if(!V.has(k.cap))k.cap=towns(k).sort((a,b)=>b.pop-a.pop)[0]?.id||0}
 // เซฟก่อนมีระบบพบกัน: ประเทศที่เคยมีเรื่องกันหรืออยู่ในระยะติดต่อ ถือว่ารู้จักกันแล้ว
 const KL=[...K.values()],oldK=KL.filter(k=>!k.met);for(const a of oldK)a.met={};for(const a of oldK)for(const b of KL)if(a!=b&&(a.war[b.id]||a.ally[b.id]||Math.abs(relOf(a,b))>1||kDist(a,b)<reach(a,b)*.6))know(a,b);
 if(!s.ore)count();else{inside.clear();for(const u of units)if(u.in)inside.set(u.in,(inside.get(u.in)||0)+1)}}
const save=n=>{try{localStorage.setItem(LS+n,JSON.stringify(pack()));return true}catch{return false}};
