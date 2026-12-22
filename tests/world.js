// โหลดระบบจำลองใน Node ล้วน (ไม่เปิดเบราว์เซอร์) เร็วพอจำลองได้เป็นพันปี
const vm=require('vm'),fs=require('fs'),path=require('path');
module.exports=(seed=1)=>{let a=seed>>>0;const M=Object.create(Math);for(const k of Object.getOwnPropertyNames(Math))M[k]=Math[k];
 M.random=()=>{a=a+0x6D2B79F5|0;let t=M.imul(a^a>>>15,1|a);t=t+M.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const c={Math:M,console,atob,btoa,news:[],shots:{}};vm.createContext(c);
 const src=['eras','sim','nature','society','council','diplomacy','rides','save'].map(f=>fs.readFileSync(path.join(__dirname,'../js',f+'.js'),'utf8')).join('\n');
 vm.runInContext(`const clamp=(v,a,b)=>v<a?a:v>b?b:v,calm=true;const mark=()=>{},worldChanged=()=>{},snd=()=>{},onNews=s=>news.push(s),vfx=()=>{};const cam={};`+src+`
 quiet=false;globalThis.seed=null;globalThis.run=s=>eval(s)`,c);
 c.seed=n=>{a=n>>>0};return c};
