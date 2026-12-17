/* ===== state ===== */
let S={name:'',mood:null,tags:[],last:null,edit:null,pre:null};
const moods=['هادئ','ممتن','متحمس','متعب','قلق','مشتت'];
const quotes=['ما تلاحظه يتغيّر شيئًا فشيئًا.','خطوة صغيرة اليوم تكفي.','اكتب بصدق، وعش بوعي.','الأثر يبدأ من فعل بسيط.','أنت تتعلم من كل يوم.','الهدوء قرار يتكرر.','الانتباه أول طريق التغيير.'];
const stl={done:'تحقق',part:'تحقق جزئيًا',no:'لم يتحقق',na:'لم أواجه موقفًا'};
const $$=(s,f)=>document.querySelectorAll(s).forEach(f);
function nav(h){const t=[['home','🏡','الرئيسية'],['write','✍️','أسطر'],['plant','🌱','أزرع'],['mirror','🪞','مرآتي'],['more','☰','المزيد']];
 $('#nav').hidden=false;$('#nav').innerHTML=t.map(x=>`<a href="#${x[0]}" class="${h==x[0]?'on':''}"><b>${x[1]}</b>${x[2]}</a>`).join('')}
async function route(){const h=(location.hash||'#home').slice(1);const prof=await DB.get('name');
 if(!prof&&h!='onboard'&&h!='splash'){location.hash='#splash';return}
 S.name=prof||'';const v=V[h]||V.home;$('#nav').hidden=['splash','onboard'].includes(h);if(!$('#nav').hidden)nav(['harvest','letters','archive','settings','message'].includes(h)?'more':h);
 $('#app').innerHTML=await v();scrollTo(0,0);(B[h]||(()=>{}))()}
