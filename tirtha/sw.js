const V='tirtha-v26';
const SHELL=['./','index.html','content.js','visit.js','guide.js','forms.js','extra.js','legends.js','arch_temples.js','arch_wd.json','visiting.js','etiquette.js','guide_all.js','darshan.js','diagram.js','audit.js','horo.js','finds.js','img/thanjavur_chola.jpg','img/thanjavur_nayak.jpg','chart.js','i18n.js','temples.json','book_stories.json','manifest.json','icon-192.png',
'lib/leaflet.css','lib/leaflet.js',
'lib/MarkerCluster.css','lib/leaflet.markercluster.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('tirtha-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET') return;
  const isShell=u.origin===location.origin;
  const isTile=/tile\.openstreetmap\.org|upload\.wikimedia\.org/.test(u.host);
  if(isShell){ e.respondWith(fetch(e.request).then(r=>{const c=r.clone(); caches.open(V).then(x=>x.put(e.request,c)); return r}).catch(()=>caches.match(e.request))); return }
  const isWiki=/\.wikipedia\.org$/.test(u.host)&&u.pathname==='/w/api.php';
  if(isWiki){ e.respondWith(fetch(e.request).catch(()=>caches.match(e.request.url).then(m=>m||Response.error()))); return }
  if(isTile){ e.respondWith(caches.match(e.request.url).then(async p=>{ if(p) return p; const c=await caches.open(V+'-media'); const m=await c.match(e.request); if(m) return m; const r=await fetch(e.request); if(r.ok||r.type==='opaque') c.put(e.request,r.clone()); return r})); }
});
