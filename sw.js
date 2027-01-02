var C='ph82';
var FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(FILES)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return /^ph\d+$/.test(n)&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return clients.claim()}))});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(e.request.method!=='GET'||(u.origin!==location.origin&&!font))return;
  e.respondWith(fetch(e.request).then(function(r){
    if(r.ok||r.type==='opaque'){var x=r.clone();e.waitUntil(caches.open(C).then(function(c){return c.put(e.request,x)}))}
    return r;
  }).catch(function(){
    return caches.match(e.request,{ignoreSearch:!font}).then(function(m){return m||(e.request.mode==='navigate'?caches.match('index.html'):Response.error())});
  }));
});
