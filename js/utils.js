const $=s=>document.querySelector(s),p=n=>String(n).padStart(2,'0');
const dk=(d=new Date())=>d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
