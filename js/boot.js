/* ===== boot ===== */
setInterval(async()=>{const r=await DB.get('rem');const n=new Date();if(r&&r==p(n.getHours())+':'+p(n.getMinutes())&&Notification.permission=='granted'&&(await DB.get('last'))!=dk()){await DB.set('last',dk());new Notification('أثَر',{body:'لحظة هادئة لتكتب أثرك اليوم.'})}},30000);
addEventListener('hashchange',route);
DB.open().then(route).catch(()=>{$('#app').innerHTML='<p>تعذّر فتح قاعدة البيانات المحلية.</p>'});
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('service-worker.js').catch(()=>{}));
