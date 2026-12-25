// النت الأول عشان أي تعديل يظهر، ولو مفيش نت يفتح آخر نسخة
const C='akrab';
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(C).then(k=>k.put(r,c))}return res}).catch(()=>caches.match(r).then(m=>m||Response.error())))});
