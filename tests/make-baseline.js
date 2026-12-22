// สร้างข้อมูลอ้างอิงจากเกมรุ่นเดิม (ไฟล์เดียว) : node tests/make-baseline.js <โฟลเดอร์ที่มี index.html รุ่นเดิม>
const {serve,chromium,SEED,fs,path}=require('./lib');
const {run}=require('./sim-hash');
(async()=>{const s=await serve(process.argv[2]),b=await chromium.launch(),p=await b.newPage();
 await p.addInitScript(SEED);await p.goto(s.url);await p.waitForFunction(()=>window.__g);
 fs.writeFileSync(path.join(__dirname,'fixtures/baseline.json'),JSON.stringify(await p.evaluate(run),null,1));
 const save=await p.evaluate(()=>{__seed(77);__g.generate('cont',1);__seed(78);for(let i=0;i<9000;i++)__g.step();__g.stat();return JSON.stringify(__g.pack())});
 fs.writeFileSync(path.join(__dirname,'fixtures/save-v1.json'),save);
 const q=JSON.parse(save);console.log('save',save.length,'units',q.units.length,'V',q.V.length,'K',q.K.length);
 await b.close();s.close()})();
