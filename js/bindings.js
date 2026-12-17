/* ===== bindings ===== */
const B={
onboard(){$('#go').onclick=async()=>{const n=$('#nm').value.trim();if(!n)return;await DB.set('name',n);location.hash='#home'}},
write(){$$('#md .chip',c=>c.onclick=()=>{S.mood=S.mood==c.textContent?null:c.textContent;$$('#md .chip',x=>x.classList.toggle('on',x.textContent==S.mood))});
 $('#sv').onclick=async()=>{const t=$('#tx').value.trim();if(!t)return;const tags=$('#tg').value.split(/[,،]/).map(x=>x.trim()).filter(Boolean);
  if(S.edit){await DB.put('entries',{...S.edit,text:t,mood:S.mood,tags});S.edit=null;S.mood=null;location.hash='#archive';return}
  const en={id:uid(),text:t,mood:S.mood,tags,date:dk(),at:Date.now()};await DB.put('entries',en);
  const cnt=(await DB.all('entries')).length,r=await AI.message(t,{count:cnt});const l={id:uid(),entryId:en.id,date:en.date,at:Date.now(),text:r.message,step:r.step};await DB.put('letters',l);S.last=l;S.mood=null;S.tags=[];location.hash='#message'}},
message(){const b=$('#pl');if(b)b.onclick=async()=>{const e=(await DB.all('entries')).find(x=>x.id==b.dataset.id);S.pre={phrase:e?e.text:'',behavior:S.last?S.last.step:''};location.hash='#plant'}},
plant(){const pk=$('#pk');if(pk)pk.onchange=()=>{if(pk.value)$('#hp').value=pk.value};
 $('#sh').onclick=async()=>{const a=$('#hp').value.trim(),b=$('#hbv').value.trim();if(!a||!b)return;await DB.put('habits',{id:uid(),phrase:a,behavior:b,at:Date.now()});S.pre=null;location.hash='#track';route()};
 $$('[data-del]',b=>b.onclick=async()=>{if(confirm('حذف العادة وسجلها؟')){const id=b.dataset.del;await DB.del('habits',id);for(const l of await DB.all('logs'))if(l.habitId==id)await DB.del('logs',l.id);route()}})},
track(){$$('[data-h]',g=>$$('[data-h="'+g.dataset.h+'"] .chip',c=>c.onclick=async()=>{await DB.put('logs',{id:g.dataset.h+'_'+dk(),habitId:g.dataset.h,date:dk(),status:c.dataset.s});route()}))},
harvest(){$('#hw').onclick=()=>{S.hm=0;route()};$('#hmn').onclick=()=>{S.hm=1;route()}},
archive(){$$('[data-rm]',b=>b.onclick=async()=>{if(confirm('حذف هذه الكتابة؟')){await DB.del('entries',b.dataset.rm);route()}});
 $$('[data-ed]',b=>b.onclick=async()=>{S.edit=(await DB.all('entries')).find(x=>x.id==b.dataset.ed);location.hash='#write'})},
settings(){$('#rs').onclick=async()=>{const v=$('#rt').value;await DB.set('rem',v);if(v&&'Notification' in window)Notification.requestPermission();alert('تم الحفظ')};
 $('#as').onclick=async()=>{await DB.set('aiUrl',$('#au').value.trim());alert('تم الحفظ')};
 $('#ex').onclick=async()=>{const d={v:1,name:await DB.get('name'),entries:await DB.all('entries'),habits:await DB.all('habits'),logs:await DB.all('logs'),letters:await DB.all('letters')};const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d)],{type:'application/json'}));a.download='athar-backup-'+dk()+'.json';a.click()};
 $('#im').onclick=()=>$('#fi').click();
 $('#fi').onchange=async e=>{try{const d=JSON.parse(await e.target.files[0].text());if(!d.entries)throw 0;for(const s of['entries','habits','logs','letters'])for(const x of d[s]||[])await DB.put(s,x);if(d.name)await DB.set('name',d.name);alert('تمت الاستعادة');route()}catch(x){alert('ملف غير صالح')}};
 $('#wp').onclick=async()=>{if(confirm('سيتم حذف كل شيء نهائيًا. متابعة؟')){for(const s of['entries','habits','logs','letters','kv'])await DB.clear(s);location.hash='#splash';route()}}}};
