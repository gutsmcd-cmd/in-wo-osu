// Stamp & Sign moved from /in-wo-osu/ to /stamp-and-sign/. This worker replaces the old one, clears only this app's old caches, unregisters itself and sends open windows to the new address.
var O='/in-wo-osu/',N='/stamp-and-sign/';
function to(u){u=new URL(u);return u.origin+N+(u.pathname.indexOf(O)===0?u.pathname.slice(O.length):'')+u.search+u.hash}
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil((async function(){
  try{for(const k of await caches.keys())if(k.indexOf(O)>=0)await caches.delete(k)}catch(x){}
  try{await self.clients.claim()}catch(x){}
  const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  await self.registration.unregister();
  for(const c of cs){try{if(new URL(c.url).pathname.indexOf(O)===0)c.navigate(to(c.url))}catch(x){}}
})())});
self.addEventListener('fetch',function(e){if(e.request.mode==='navigate')e.respondWith(Response.redirect(to(e.request.url),302))});
