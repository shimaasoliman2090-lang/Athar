/* ===== AI service (منفصلة عن الواجهة؛ تعمل محليًا إن غابت الخدمة) ===== */
const AI={
 async message(text,ctx){const url=await DB.get('aiUrl');
  if(url&&navigator.onLine){try{const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,ctx}),signal:AbortSignal.timeout(8000)});const j=await r.json();if(j.message)return{message:j.message,step:j.step||this.step(text),src:'ai'}}catch(e){}}
  return{...this.local(text,ctx),src:'local'}},
 step(t){const m=[[/هدوء|اتزان|غضب|انفعال/,'توقف ثلاث ثوانٍ وتنفّس قبل أول رد في موقف مزعج'],[/وقت|تنظيم|أولوي/,'اكتب أهم ثلاث مهام الليلة ليوم الغد'],[/أستمع|أتحدث|حوار/,'دع من يحدثك يُنهي كلامه قبل أن تجيب'],[/جسد|صح|نفسي|أعتني|نوم|رياض/,'خصص عشر دقائق اليوم لشيء واحد يخص جسدك'],[/ممتن|شكر/,'اكتب ثلاثة أشياء صغيرة أنت ممتن لها الليلة']].find(x=>x[0].test(t));
  return m?m[1]:'اختر فعلًا صغيرًا واحدًا يعبّر عن عبارتك، ومدته خمس دقائق فقط'},
 local(t,c){const o=['قرأت ما كتبتَه، وفيه نية واضحة تستحق الاحترام.','كلماتك اليوم تدل على وعي بما تريد أن تكونه.','ما كتبتَه بداية جيدة للانتباه إلى سلوكك لا وعد بالنتيجة.','تسمية ما تريده بوضوح خطوة حقيقية نحو الانتباه له.'],
  e=['التغيير يحدث غالبًا بخطوات صغيرة متكررة، لا بقفزات.','لا بأس إن تعثرت أيامًا؛ المهم أن تلاحظ وتعود.','الاستمرار الهادئ أنفع من الحماس المؤقت.'];
  const n=(c&&c.count)||0;return{message:o[n%o.length]+' '+e[(n+1)%e.length],step:this.step(t)}}};
