// 離線也能玩：頁面每次都向網路確認有沒有新版，其他檔案（網址帶版本）先用快取
const V = '__V__', C = 'xmzq-' + V, CORE = ['./', 'manifest.webmanifest', 'app/__JS__', 'app/__CSS__', 'app/fonts/b.woff2?v=' + V, 'app/fonts/r.woff2?v=' + V, 'app/img/cats.webp?v=' + V, 'app/img/items.webp?v=' + V];
const ALL = __ALL__; // 其餘的貓和圖：進遊戲後在背景慢慢抓
self.addEventListener('message', e => { if (e.data === 'all') e.waitUntil((async () => { const c = await caches.open(C); for (const p of ALL) { const u = p + '?v=' + V; if (!(await c.match(u))) await c.add(u).catch(() => { }); } })()); });
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('xmzq-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return; if (r.mode === 'navigate') { e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(x => { if (x.ok) { const y = x.clone(); caches.open(C).then(c => c.put('./', y)); } return x; }).catch(() => caches.match('./'))); return; } e.respondWith(caches.match(r).then(m => m || fetch(r).then(x => { if (x.ok) { const y = x.clone(); caches.open(C).then(c => c.put(r, y)); } return x; }))); });
