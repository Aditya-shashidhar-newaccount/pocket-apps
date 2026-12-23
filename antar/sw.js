const V='antar-v22',SHELL=['./','index.html','data.js','hc.js','sadhana.js','extra.js','chart.js','buddha.js','faiths.js','anxiety.js','lifelong.js','more.js','moods.js','voice.js','mantras.js','vendor/swisseph-browser.js','vendor/swisseph.js','vendor/swisseph.wasm','vendor/astronomy.browser.min.js','manifest.webmanifest','icon-192.png','icon-512.png','audio/bell.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k.startsWith(V.split('-v')[0]+'-v')).map(k=>caches.delete(k)))));self.clients.claim()});
// Pages and code: network first, so every open gets the newest version; cache only when offline.
// Audio and the big vendor files: cache first.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const heavy=u.pathname.includes('/audio/')||u.pathname.includes('/vendor/')||/\.(png|apk)$/.test(u.pathname);
 const put=res=>{if(res.ok&&!u.pathname.endsWith('.apk')){const cl=res.clone();caches.open(V).then(c=>c.put(e.request,cl))}return res};
 if(heavy){e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>u.pathname.includes('/audio/')&&!u.pathname.includes('/audio/v/')&&!u.pathname.includes('/audio/d/')&&!u.pathname.includes('/audio/m/')&&!u.pathname.includes('/audio/s/')&&!u.pathname.includes('/audio/r/')&&!u.pathname.includes('mantra_bed')?res:put(res))));return}
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(put).catch(()=>caches.match(e.request,{ignoreSearch:true,ignoreVary:true}).then(r=>r||caches.match('index.html'))))});
