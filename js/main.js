// ---------- เริ่มเกม ----------
function stat(){count();let p=0,a=0;for(const u of units)if(u.hp>0)u.t<4?p++:a++;$('wname').textContent=wname;$('info').textContent=`ปีที่ ${year()}  ชาวโลก ${p}  สัตว์และอสูร ${a}`}
function home(){let b=null;count();for(const v of V.values())if(!b||v.pop>b.pop)b=v;cam.z=innerWidth<700?2.4:3;cam.x=b?b.x:W/2;cam.y=b?b.y+4:H/2}
let acc=0,prev=0,ui=0,sv=0;
function loop(now){const dt=Math.min(100,now-prev);prev=now;acc+=dt*speed/50;const t0=performance.now();while(acc>=1){step();acc--;if(performance.now()-t0>22){acc=0;break}}
 const m=dt*.02/cam.z*2;if(keys.KeyA||keys.ArrowLeft)cam.x-=m;if(keys.KeyD||keys.ArrowRight)cam.x+=m;if(keys.KeyW||keys.ArrowUp)cam.y-=m;if(keys.KeyS||keys.ArrowDown)cam.y+=m;
 render(now);if(now-ui>500){ui=now;stat();card()}if(now-sv>20000){sv=now;save('auto')}requestAnimationFrame(loop)}
async function boot(d){size();await Art.load(Q.li);addEventListener('resize',size);let s=d&&d.tile?d:null;if(!s)try{s=JSON.parse(localStorage.getItem(LS+'auto'))}catch{}
 reset();if(!load(s)){generate('cont',1);for(let i=0;i<3000;i++)step();home()}
 tray();szs();setSpeed(1);stat();quiet=false;sv=performance.now();prev=sv;__g.ready=true;requestAnimationFrame(loop)}
addEventListener('pagehide',()=>save('auto'));document.addEventListener('visibilitychange',()=>document.hidden&&save('auto'));
function onNews(s){const p=document.createElement('p');p.textContent=s;$('news').prepend(p);while($('news').children.length>3)$('news').lastChild.remove();setTimeout(()=>p.remove(),5000)}
// ช่องทางสำหรับชุดทดสอบใน tests/
window.__g={ready:false,step,get s(){return{units,V,K,tick,log,tile,obj,own,fire}},stat,TABS,use:(a,b,x,y)=>{regrid();TABS[a][1][b][2](x,y)},pack,load,cam,generate,center:(x,y,z)=>{cam.x=x;cam.y=y;cam.z=z},setQuality,
 get mem(){return{atlasMB:Art.bytes/1048576,loadMs:Art.ms,steps:Art.steps,pages:pages.length,chunkMB:chunkBytes/1048576,chunks:chunks.size,overMB:over?over.width*over.height*4/1048576:0}}};
const hot=window.claude?.hot;hot?.snapshot?.(()=>pack());hot?.ready?hot.ready(boot):boot(hot?.data??{});
