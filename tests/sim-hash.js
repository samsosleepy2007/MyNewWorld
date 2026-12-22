// รันในหน้าเว็บ: จำลองด้วย seed คงที่ แล้วคืนลายเซ็นของสถานะโลก ใช้เทียบรุ่นเดิมกับรุ่นใหม่
exports.run=()=>{const H=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0).toString(16)};
 const sig=()=>{__g.stat();const p=__g.pack();delete p.cam;for(const u of p.units){delete u.f}return{tick:p.tick,units:p.units.length,V:p.V.length,K:p.K.length,hash:H(JSON.stringify(p))}};
 const out={};
 for(const [kind,seed] of [['cont',11],['islands',22],['pangaea',33]]){__seed(seed);__g.generate(kind,1);__seed(seed+1000);const a=[];for(let r=0;r<4;r++){for(let i=0;i<1500;i++)__g.step();a.push(sig())}out[kind]=a}
 // เครื่องมือทั้ง 30 อย่างต่อโลก
 __seed(5);__g.generate('cont',1);__seed(6);const v=()=>[...__g.s.V.values()][0]||{x:96,y:64};let n=0;const tools=[];
 for(let a=0;a<4;a++)for(let b=0;b<__g.TABS[a][1].length;b++){const c=v();__seed(900+n);__g.use(a,b,c.x+(n%5)*3-6,c.y+(n%4)*3-5);n++;for(let i=0;i<80;i++)__g.step();tools.push([__g.TABS[a][1][b][0],sig().hash])}
 out.tools=tools;return out};
