// Gör att radion startar direkt och även utan nät. Finns en nyare version hämtas den i bakgrunden och används nästa gång radion öppnas.
const LADA='radion-3',FILER=['./','ikon.png','radio.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(LADA).then(c=>Promise.all(FILER.map(f=>c.add(f).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('radion-')&&n!==LADA).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const k=r.mode==='navigate'?'./':r,nat=async c=>{const s=await fetch(k,{cache:'no-cache'});if(s.ok)await c.put(k,s.clone());return s};
  e.respondWith(caches.open(LADA).then(async c=>{const sparad=await c.match(k,{ignoreSearch:true});if(!sparad)return nat(c);e.waitUntil(nat(c).catch(()=>{}));return sparad}))});
