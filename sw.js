const CACHE_NAME = 'rytm-shell-v20';
const APP_SHELL = ['./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./icons/icon.svg','./illustrations/01-skret-na-lezaco.png','./illustrations/02-skret-siedzacy-przod.png','./illustrations/03-skret-siedzacy-tylem.png','./illustrations/04-rozciaganie-szyi-w-bok.png','./illustrations/05-rozciaganie-szyi-w-przod.png','./illustrations/06-koci-grzbiet.png','./illustrations/07-krowa.png','./illustrations/08-wykrok-z-kolanem.png','./illustrations/09-boczny-wykrok.png','./illustrations/10-klek-z-otwarciem-klatki.png','./illustrations/11-wyprost-ramion-w-gore.png','./illustrations/12-rozciaganie-calego-ciala.png','./illustrations/13-otwarcie-ramion.png','./illustrations/14-wykrok-ze-skłonem.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(APP_SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(event.request,copy));return response;}).catch(()=>caches.match('./index.html'))));
});
