// ใส่เลขเวอร์ชันจากเนื้อไฟล์ให้ js และ css ทุกไฟล์ใน index.html กันเบราว์เซอร์ใช้ไฟล์เก่าปนใหม่
// ใช้: node tests/stamp.js ก่อน commit ทุกครั้งที่แก้ js หรือ css (names.test.js จะเตือนถ้าลืม)
const fs=require('fs'),path=require('path'),crypto=require('crypto'),ROOT=path.join(__dirname,'..'),P=path.join(ROOT,'index.html');
const stamp=s=>s.replace(/((?:src|href)=")((?:js|css)\/[^"?]+)(?:\?v=\w+)?"/g,(_,a,f)=>`${a}${f}?v=${crypto.createHash('sha1').update(fs.readFileSync(path.join(ROOT,f))).digest('hex').slice(0,8)}"`);
const fresh=()=>{const s=fs.readFileSync(P,'utf8');return stamp(s)==s};
if(require.main==module){fs.writeFileSync(P,stamp(fs.readFileSync(P,'utf8')));console.log('ใส่เวอร์ชันแล้ว')}
module.exports={fresh};
