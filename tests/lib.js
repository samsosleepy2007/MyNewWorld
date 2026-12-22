// ตัวช่วยร่วมของชุดทดสอบ: เปิดเว็บเซิร์ฟเวอร์จิ๋ว + เบราว์เซอร์ + Math.random แบบกำหนด seed ได้
const http=require('http'),fs=require('fs'),path=require('path');
const {chromium}=require('playwright');
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.png':'image/png','.json':'application/json'};
function serve(root){return new Promise(r=>{const s=http.createServer((q,a)=>{const p=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));
 fs.readFile(p,(e,d)=>{if(e){a.writeHead(404);a.end();return}a.writeHead(200,{'content-type':MIME[path.extname(p)]||'application/octet-stream','cache-control':'no-store'});a.end(d)})}).listen(0,()=>r({url:`http://127.0.0.1:${s.address().port}/`,close:()=>s.close()}))})}
// mulberry32 แทน Math.random เปลี่ยน seed ได้ด้วย window.__seed(n)
const SEED=()=>{let a=1;window.__seed=n=>{a=n>>>0};Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const ROOT=path.join(__dirname,'..');
module.exports={serve,chromium,SEED,ROOT,fs,path};
// เปิดเกมพร้อมเซฟเก่า v:1 รอจนเล่นได้ เก็บ error ทุกชนิดไว้ใน errs
const OLD=fs.readFileSync(path.join(__dirname,'fixtures/save-v1.json'),'utf8');
async function open(b,url,{w=390,h=844,dpr=2,touch=w<1000,save=OLD,tut='1',set=null,slot='auto'}={}){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:dpr,hasTouch:touch});p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>['error','warning'].includes(m.type())&&p.errs.push(m.text()));p.on('dialog',d=>{p.errs.push('ใช้หน้าต่างของเบราว์เซอร์ '+d.type());d.dismiss()});
 await p.addInitScript(SEED);await p.addInitScript(([s,t,q,n])=>{if(sessionStorage.x)return;sessionStorage.x=1;if(s)localStorage.setItem('god-world-'+n,s);if(t)localStorage.setItem('god-world-tutorial',t);if(q)localStorage.setItem('god-world-settings',JSON.stringify(q))},[save,tut,set,slot]);
 await p.goto(url);await p.waitForFunction(()=>window.__g&&__g.ready,null,{timeout:90000});return p}
Object.assign(module.exports,{open,OLD});
