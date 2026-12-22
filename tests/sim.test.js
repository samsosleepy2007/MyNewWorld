// ระบบจำลองต้องให้ผลเหมือนรุ่นเดิมทุกบิตเมื่อใช้ seed เดียวกัน
const {serve,chromium,SEED,ROOT}=require('./lib');const {run}=require('./sim-hash');const assert=require('assert');
(async()=>{const s=await serve(ROOT),b=await chromium.launch(),p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()=='error'&&errs.push(m.text()));
 await p.addInitScript(SEED);await p.goto(s.url);await p.waitForFunction(()=>window.__g&&__g.ready!==false,null,{timeout:120000});
 const got=await p.evaluate(run),want=require('./fixtures/baseline.json');
 for(const k in want){assert.deepStrictEqual(got[k],want[k],k);console.log('ok',k)}assert.deepStrictEqual(errs,[]);console.log('ok ไม่มี error');await b.close();s.close()})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
