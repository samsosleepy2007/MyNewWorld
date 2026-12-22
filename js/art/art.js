// ---------- รวมชุดภาพ: สร้าง atlas ทีละส่วน และวาดช่วงช่องลง chunk ----------
const Art={ready:false,top:0,steps:0,TOTAL:260,
 // สร้างภาพทั้งหมดโดยแบ่งงานเป็นชิ้นเล็ก คืนจอให้เบราว์เซอร์ทุก ~14 มิลลิวินาที cb รับความคืบหน้าจริง 0..1
 async load(top,cb){this.ready=false;this.steps=0;this.free();this.top=top;const t0=performance.now();let t=t0;
  const gens=[groundTasks,typeof objectTasks=='function'&&objectTasks,typeof fxTasks=='function'&&fxTasks].filter(Boolean);
  for(const G of gens)for(const _ of G()){this.steps++;if(performance.now()-t>14){cb?.(Math.min(.96,this.steps/this.TOTAL));await new Promise(r=>setTimeout(r));t=performance.now()}}
  makeTone();NC.clear();for(let i=0;i<pages.length;i++){const u=Math.max(...pages[i].sky);if(u<PH-64){const c=mk(PW,u);c.getContext('2d').drawImage(pages[i][0],0,0);pages[i][0].width=0;pages[i][0]=c}for(let l=1;l<5;l++)pages[i][l]=halve(pages[i][l-1]);if(top){pages[i][0].width=0;pages[i][0]=null}cb?.(.96+.04*(i+1)/pages.length);await new Promise(r=>setTimeout(r))}
  this.ms=performance.now()-t0;this.ready=true},
 // ทิ้งภาพละเอียดสุดเมื่อลดคุณภาพ
 drop(top){for(const p of pages)for(let l=0;l<top;l++)if(p[l]){p[l].width=0;p[l]=null}this.top=top},
 free(){for(const p of pages)for(const c of p)if(c)c.width=c.height=0;pages.length=0;for(const k in SP)delete SP[k];for(const s of TINT.values())s.width=s.height=0;TINT.clear()},
 get bytes(){let s=0;for(const p of pages)for(const c of p)if(c)s+=c.width*c.height*4;return s+tintBytes()},
 paint(c,p,li,ox,oy,x0,y0,x1,y1){c.save();c.beginPath();c.rect((x0-ox)*p,(y0-oy)*p,(x1-x0)*p,(y1-y0)*p);c.clip();paintGround(c,p,li,ox,oy,x0,y0,x1,y1);paintBorders(c,p,li,ox,oy,x0,y0,x1,y1);if(typeof paintObjects=='function')paintObjects(c,p,li,ox,oy,x0,y0,x1,y1);c.restore()}};
