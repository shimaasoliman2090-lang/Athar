/* ===== views ===== */
const V={
async splash(){setTimeout(()=>location.hash='#onboard',1400);return`<div class="sp"><img class="logo" src="icons/icon-512.png" alt=""><h1 style="margin-top:18px">أثَر | ATHAR</h1><p class="mut">كلمات نكتبها.. وأثر نعيشه.</p></div>`},
async onboard(){return`<div class="sp"><h1>أهلًا بك في أثَر</h1><p class="mut">ما تكتبه ليس مجرد أمنية، بل بداية وعي وسلوك جديد.<br>تكتب بصيغة الحاضر، ثم تحوّل الكلمات إلى عادات صغيرة تقيسها.</p>
 <div class="card" style="width:100%;text-align:right"><b>إنشاء حساب شخصي</b><p class="mut">حسابك محفوظ على جهازك فقط، ولا تُشارَك يومياتك مع أي جهة.</p><input id="nm" placeholder="اسمك"><button class="big" id="go">ابدأ</button></div></div>`},
async home(){const [en,hb,lg]=await Promise.all([DB.all('entries'),DB.all('habits'),DB.all('logs')]);const w=wk(0),t=dk();
 const we=en.filter(e=>w.includes(e.date)).length,tl=lg.filter(l=>l.date==t).length,r=rate(lg,w);
 return`<h1>مرحبًا ${esc(S.name)}</h1><p class="q">«${quotes[new Date().getDay()]}»</p>
 <div class="card"><b>ملخص الأسبوع</b><p class="mut">كتبتَ في ${we} من 7 أيام · ${hb.length} عادة · سجّلت اليوم ${tl} من ${hb.length}</p>${r==null?'<p class="mut">لا توجد بيانات بعد. ستظهر نسبة الالتزام عندما تبدأ التسجيل.</p>':'التزام الأسبوع '+r+'%'+bar(r)}</div>
 <a href="#write"><button class="big">اكتب أثرك اليوم</button></a>`},
async write(){const e=S.edit;S.mood=e?e.mood:S.mood;S.tags=e?e.tags:S.tags;
 return`<h1>ما أسطر</h1><p class="mut">اكتب بصيغة الحاضر. مثال: «أنا أكثر هدوءًا واتزانًا» · «أنا أتعامل مع وقتي بوعي»</p>
 <textarea id="tx" placeholder="أنا ...">${esc(e?e.text:'')}</textarea><div class="chips" id="md">${moods.map(m=>`<span class="chip ${S.mood==m?'on':''}">${m}</span>`).join('')}</div>
 <input id="tg" placeholder="كلمات مفتاحية (افصل بينها بفاصلة)" value="${esc((S.tags||[]).join('، '))}"><button class="big" id="sv">${e?'حفظ التعديل':'حفظ'}</button>`},
async message(){const l=S.last||(await DB.all('letters')).sort((a,b)=>b.at-a.at)[0];if(!l)return'<p class="mut">لا توجد رسائل بعد.</p>';
 return`<h1>رسالتي اليوم</h1><div class="card"><p>${esc(l.text)}</p><b>خطوة صغيرة:</b><p>${esc(l.step)}</p></div><p class="mut">رسالة تشجيع وليست وعدًا بنتيجة.</p>
 <button class="big" id="pl" data-id="${l.entryId}">حوّل عبارتك إلى عادة</button><a href="#home"><button class="big s">لاحقًا</button></a>`},
async plant(){const [en,hb]=await Promise.all([DB.all('entries'),DB.all('habits')]);const pre=S.pre;
 const rec=en.sort((a,b)=>b.at-a.at).slice(0,8);
 return`<h1>ما أزرعه</h1><div class="card"><b>عادة جديدة</b><input id="hp" placeholder="العبارة (أنا أكثر هدوءًا)" value="${esc(pre?pre.phrase:'')}"><input id="hbv" placeholder="السلوك القابل للقياس (توقفت قبل الرد)" value="${esc(pre?pre.behavior:'')}">
 ${rec.length?`<select id="pk"><option value="">أو اختر من كتاباتك…</option>${rec.map(e=>`<option>${esc(e.text.slice(0,60))}</option>`).join('')}</select>`:''}<button class="big" id="sh">زراعة العادة</button></div>
 <h2>عاداتي</h2>${hb.length?hb.map(h=>`<div class="card"><b>${esc(h.behavior)}</b><p class="mut">${esc(h.phrase)}</p><div class="row"><a href="#track"><button class="s">تسجيل</button></a><button class="d" data-del="${h.id}">حذف</button></div></div>`).join(''):'<p class="mut">لا توجد عادات بعد.</p>'}`},
async track(){const [hb,lg]=await Promise.all([DB.all('habits'),DB.all('logs')]);const t=dk();
 return`<h1>متابعة العادات</h1><p class="mut">سجّل ما حدث اليوم بصدق.</p>${hb.length?hb.map(h=>{const c=(lg.find(l=>l.habitId==h.id&&l.date==t)||{}).status;return`<div class="card"><b>${esc(h.behavior)}</b><div class="chips" data-h="${h.id}">${Object.entries(stl).map(([k,v])=>`<span class="chip ${c==k?'on':''}" data-s="${k}">${v}</span>`).join('')}</div></div>`}).join(''):'<p class="mut">ازرع عادة أولًا من «أزرع».</p>'}`},
async mirror(){const [hb,lg]=await Promise.all([DB.all('habits'),DB.all('logs')]);const a=wk(0),b=wk(1),ra=rate(lg,a),rb=rate(lg,b);
 const per=hb.map(h=>({h,a:rate(lg,a,h.id),b:rate(lg,b,h.id)})).filter(x=>x.a!=null);
 const imp=[...per].filter(x=>x.b!=null).sort((x,y)=>(y.a-y.b)-(x.a-x.b))[0];const need=[...per].sort((x,y)=>x.a-y.a)[0];
 return`<h1>مرآتي</h1><div class="card"><b>الالتزام هذا الأسبوع</b> ${ra==null?'<p class="mut">لا توجد تسجيلات بعد.</p>':ra+'%'+bar(ra)}<p class="mut">الأسبوع السابق: ${rb==null?'—':rb+'%'}</p></div>
 <h2>تطور كل عادة</h2>${per.length?per.map(x=>`<div class="card">${esc(x.h.behavior)}<br><span class="mut">${x.a}% ${x.b!=null?'(سابقًا '+x.b+'%)':''}</span>${bar(x.a)}</div>`).join(''):'<p class="mut">لا توجد بيانات.</p>'}
 ${imp&&imp.a>imp.b?`<div class="card">الأكثر تحسنًا: <b>${esc(imp.h.behavior)}</b></div>`:''}${need&&need.a<60?`<div class="card">تحتاج اهتمامًا: <b>${esc(need.h.behavior)}</b></div>`:''}`},
async harvest(){const m=S.hm,days=m?Array.from({length:30},(_,i)=>{const d=new Date();d.setDate(d.getDate()-i);return dk(d)}):wk(0);
 const [en,hb,lg]=await Promise.all([DB.all('entries'),DB.all('habits'),DB.all('logs')]);const e=en.filter(x=>days.includes(x.date)),l=lg.filter(x=>days.includes(x.date)),r=rate(lg,days);
 const wdays=new Set(e.map(x=>x.date)).size,ldays=new Set(l.map(x=>x.date)).size;
 let gap='';if(e.length&&!l.length)gap='كتبتَ دون تسجيل أي فعل؛ الفجوة بين الكلمات والأفعال لم تُقَس بعد.';else if(wdays>ldays+1)gap='كتبتَ في أيام أكثر مما سجّلت فيه أفعالك. جرّب التسجيل بنفس انتظام الكتابة.';else if(r!=null&&r<50)gap='التزامك الفعلي أقل مما كتبته؛ لا حكم هنا، فربما تحتاج لتصغير السلوك.';
 return`<h1>حصاد الكلمات</h1><div class="row"><button class="${m?'s':''}" id="hw">أسبوعي</button><button class="${m?'':'s'}" id="hmn">شهري</button></div>
 <div class="card"><p>أيام الكتابة: <b>${wdays}</b> · عبارات: <b>${e.length}</b></p><p>أيام التسجيل: <b>${ldays}</b> · التزام: <b>${r==null?'—':r+'%'}</b></p>${gap?`<p>🔎 ${gap}</p>`:''}${!e.length&&!l.length?'<p class="mut">لا يوجد ما يُعرض في هذه الفترة.</p>':''}</div>`},
async letters(){const l=(await DB.all('letters')).sort((a,b)=>b.at-a.at);return`<h1>رسائل لنفسي</h1>${l.length?l.map(x=>`<div class="card"><span class="mut">${x.date}</span><p>${esc(x.text)}</p><b>${esc(x.step)}</b></div>`).join(''):'<p class="mut">ستُحفظ هنا الرسائل التي تتلقاها بعد الكتابة.</p>'}`},
async archive(){const en=(await DB.all('entries')).sort((a,b)=>b.at-a.at);const n=new Date(),y=n.getFullYear(),mo=n.getMonth(),first=(new Date(y,mo,1).getDay()+1)%7,dim=new Date(y,mo+1,0).getDate();
 const has=new Set(en.map(e=>e.date));let c='';for(let i=0;i<first;i++)c+='<span></span>';for(let d=1;d<=dim;d++)c+=`<span class="${has.has(y+'-'+p(mo+1)+'-'+p(d))?'h':''}">${d}</span>`;
 return`<h1>الأرشيف</h1><div class="card"><div class="cal">${c}</div></div>${en.length?en.map(e=>`<div class="card"><span class="mut">${e.date}${e.mood?' · '+e.mood:''}${e.tags.length?' · '+esc(e.tags.join('، ')):''}</span><p>${esc(e.text)}</p><div class="row"><button class="s" data-ed="${e.id}">تعديل</button><button class="d" data-rm="${e.id}">حذف</button></div></div>`).join(''):'<p class="mut">لا توجد كتابات بعد.</p>'}`},
async more(){return`<h1>المزيد</h1>${[['harvest','📖 حصاد الكلمات'],['letters','💌 رسائل لنفسي'],['archive','🗂️ الأرشيف'],['track','✅ متابعة العادات'],['settings','⚙️ الإعدادات والخصوصية']].map(x=>`<a href="#${x[0]}" style="text-decoration:none"><div class="card">${x[1]}</div></a>`).join('')}`},
async settings(){const rt=await DB.get('rem');const u=await DB.get('aiUrl');
 return`<h1>الإعدادات والخصوصية</h1><div class="card"><b>الخصوصية</b><p class="mut">كل بياناتك مخزنة على جهازك فقط (IndexedDB). لا تُرسل يومياتك لأي جهة. إن فعّلت خدمة ذكاء اصطناعي خارجية بنفسك فسيُرسل نص العبارة إلى العنوان الذي تحدده فقط.</p></div>
 <div class="card"><b>تذكير يومي لطيف</b><input type="time" id="rt" value="${rt||''}"><button id="rs" class="s">حفظ التذكير</button><p class="mut">يعمل أثناء فتح التطبيق؛ التذكير في الخلفية يحتاج نسخة أصلية (APK).</p></div>
 <div class="card"><b>خدمة الذكاء الاصطناعي (اختياري)</b><input id="au" placeholder="https://..." value="${esc(u||'')}"><button id="as" class="s">حفظ</button><p class="mut">بدونها يعمل التطبيق برسائل محلية.</p></div>
 <div class="card"><b>نسخ احتياطي</b><div class="row"><button id="ex">تصدير</button><button class="s" id="im">استعادة</button></div><input type="file" id="fi" accept=".json" hidden></div>
 <div class="card"><button class="d" id="wp">حذف كل بياناتي</button></div>`}};
