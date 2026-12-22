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
