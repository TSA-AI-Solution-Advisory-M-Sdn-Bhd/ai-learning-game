/* 离线缓存。有网络时总是拿最新的文件，并顺手更新缓存；没网络或太慢时，用缓存里的。
   新增了文件，要加到 FILES 里，并把 CACHE 的编号加一。 */
const CACHE = 'ai-tongguan-2', WAIT = 2500;
const JS = ['core', 'ui', 'w1', 'w2', 'w3', 'w4', 'w5', 'w6', 'w7', 'w8', 'w9', 'projects', 'labs-kit', 'labs-ml', 'labs-llm', 'map', 'pwa', 'app'];
const FILES = ['./', 'manifest.webmanifest', 'css/style.css', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', ...JS.map(n => `js/${n}.js`),
  ...['en', 'ms'].flatMap(l => [`manifest.${l}.webmanifest`, ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `js/${l}/w${n}.js`)])];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ai-tongguan-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const page = req.mode === 'navigate', key = page ? './' : req;      // 任何页面都是同一个入口
  const net = fetch(req).then(async res => {
    if (res.ok && !res.redirected) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  e.respondWith((async () => {
    const saved = await (await caches.open(CACHE)).match(key, { ignoreSearch: true });
    if (!saved) return net;
    const slow = new Promise(ok => setTimeout(ok, WAIT));
    const res = await Promise.race([net.catch(() => null), slow]);
    return res && (res.ok || res.type === 'opaqueredirect') ? res : saved;
  })());
});
