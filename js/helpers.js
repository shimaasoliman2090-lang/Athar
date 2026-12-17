/* ===== helpers ===== */
const wk=n=>{const a=[];for(let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()-i-7*n);a.push(dk(d))}return a};
function rate(logs,days,hid){const l=logs.filter(x=>days.includes(x.date)&&x.status!='na'&&(!hid||x.habitId==hid));if(!l.length)return null;return Math.round(100*l.reduce((s,x)=>s+(x.status=='done'?1:x.status=='part'?.5:0),0)/l.length)}
const bar=v=>`<div class="bar"><i style="width:${v||0}%"></i></div>`;
