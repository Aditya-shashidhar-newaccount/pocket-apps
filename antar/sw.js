const V='antar-v16',SHELL=['./','index.html','data.js','hc.js','sadhana.js','extra.js','chart.js','buddha.js','faiths.js','anxiety.js','lifelong.js','more.js','moods.js','vendor/swisseph-browser.js','vendor/swisseph.js','vendor/swisseph.wasm','vendor/astronomy.browser.min.js','manifest.webmanifest','icon-192.png','icon-512.png','audio/bell.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k.startsWith(V.split('-v')[0]+'-v')).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const audio=u.pathname.includes('/audio/');
 e.respondWith(caches.match(e.request,{ignoreSearch:true,ignoreVary:true}).then(r=>{
  if(r)return r;
  if(audio)return fetch(e.request);
  return fetch(e.request).then(res=>{if(res.ok){const cl=res.clone();caches.open(V).then(c=>c.put(e.request,cl))}return res}).catch(()=>caches.match('index.html'))}))});
