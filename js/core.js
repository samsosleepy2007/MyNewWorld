// ---------- ของใช้ร่วมกันทุกไฟล์ ----------
// ทุกไฟล์เป็นสคริปต์ธรรมดา (ไม่ใช่ module) จึงเปิด index.html ตรง ๆ จากเครื่องได้โดยไม่ต้องมีเซิร์ฟเวอร์
const $=i=>document.getElementById(i);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const px=(c,col,x,y,w=1,h=1)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
// ค่าสุ่มคงที่ตามพิกัด ใช้กับงานภาพเท่านั้น ไม่แตะลำดับ Math.random ของระบบจำลอง
const hash=(i,n=0)=>{let h=Math.imul(i+1,374761393)+Math.imul(n+7,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
