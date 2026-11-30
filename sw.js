// بيخلي السيستم يفتح من غير نت. غيّر الرقم لو عايز تجبر الأجهزة تمسح الكاش القديم.
const C = 'mm-cache-v5';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'icon.png', 'icon-192.png', 'mina.jpg', 'marina.jpg', 'manifest.json'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const keep = (req, res) => { if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(C).then(c => c.put(req, cp)); } return res; };
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) // ملفات الموقع: النت الأول عشان التحديثات، والكاش لو مفيش نت
    e.respondWith(fetch(r).then(res => keep(r, res)).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('index.html'))));
  else if (u.hostname === 'www.gstatic.com' || u.hostname.startsWith('fonts.')) // مكتبات Firebase والخطوط: الكاش الأول
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => keep(r, res))));
});
