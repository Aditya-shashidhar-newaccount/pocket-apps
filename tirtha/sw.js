self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^(tirtha)-v/.test(x)).map(x=>caches.delete(x)))).then(()=>self.registration.unregister())));
