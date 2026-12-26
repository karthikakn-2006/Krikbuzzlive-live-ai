// network first, cached copy when offline
const C='kb3',SHELL=['/','/api/health','/manifest.json','/icon.svg'],KEEP=[...SHELL,'/api/matches','/api/matches/demo/summary','/api/matches/demo/leaderboard'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(KEEP)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/auth'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&KEEP.includes(u.pathname)){const c=r.clone();caches.open(C).then(x=>x.put(u.pathname,c))}return r}).catch(()=>caches.match(u.pathname).then(r=>r||Response.error())))});
self.addEventListener('push',e=>{const d=e.data?.json()||{};e.waitUntil(self.registration.showNotification(d.title||'Krikbuzz',{body:d.body,tag:'kb',icon:'/icon.svg'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('/'))});
