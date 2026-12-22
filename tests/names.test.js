// ทุกไฟล์ใช้ขอบเขตเดียวกัน ชื่อระดับบนสุดจึงห้ามซ้ำกัน
const {ROOT,fs,path}=require('./lib');const files=[...fs.readFileSync(ROOT+'/index.html','utf8').matchAll(/src="(js\/[^"?]+)[^"]*"/g)].map(m=>m[1]);const seen={};let bad=0;
for(const f of files){const src=fs.readFileSync(path.join(ROOT,f),'utf8');new Function(src);
 for(const m of src.matchAll(/^(?:async )?(?:function\*?|class|const|let) ?([A-Za-z_$][\w$]*)/gm)){if(seen[m[1]]){console.log('ซ้ำ',m[1],seen[m[1]],f);bad++}seen[m[1]]=f}}
// คอมไพล์ทุกไฟล์รวมกัน จับชื่อซ้ำที่ประกาศหลายตัวในบรรทัดเดียวด้วย
try{new Function(files.map(f=>fs.readFileSync(path.join(ROOT,f),'utf8')).join('\n;'))}catch(e){console.log(e.message);bad++}
if(!require("./stamp").fresh()){console.log("เลขเวอร์ชันใน index.html เก่า รัน node tests/stamp.js");bad++}
process.exit(bad?1:(console.log('ok ชื่อไม่ซ้ำ',Object.keys(seen).length),0));
