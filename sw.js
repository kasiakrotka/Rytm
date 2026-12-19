const CACHE_NAME = 'rytm-shell-v38';
const APP_SHELL = ['./','./index.html','./styles.css','./app.js','./app-data.js','./morning-routine.js','./anchor.js','./weather.js','./manifest.webmanifest','./icons/icon.svg','./illustrations/moring-stretching/0-skret-na-lezaco-ramiona-wzdluz.png','./illustrations/moring-stretching/01-skret-na-lezaco-ramiona-wzdluz.png','./illustrations/moring-stretching/02-skret-na-lezaco-pozycja-ze-zdjecia-flat.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(APP_SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(event.request,copy));return response;}).catch(()=>caches.match('./index.html'))));
});
