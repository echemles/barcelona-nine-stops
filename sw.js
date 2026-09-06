/* Cache-first for everything this tour needs, so it runs with no signal. */
const CACHE = 'bcn-nine-stops-v3';
const SHELL = ['./', './index.html', './manifest.webmanifest', './assets.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* <audio> asks for byte ranges. Handing it a whole 200 from cache leaves the
   element unable to work out a duration, so slice the cached body and answer
   with a real 206 instead. Without this the narration is silent offline. */
async function partial(request, cached) {
  const raw = request.headers.get('range') || '';
  const m = /^bytes=(\d*)-(\d*)$/.exec(raw.trim());
  const buf = await cached.arrayBuffer();
  const total = buf.byteLength;
  if (!m) return cached;

  let start = m[1] === '' ? null : parseInt(m[1], 10);
  let end = m[2] === '' ? null : parseInt(m[2], 10);
  if (start === null) {                       /* suffix form: bytes=-500 */
    const len = end || 0;
    start = Math.max(0, total - len);
    end = total - 1;
  } else if (end === null || end >= total) {
    end = total - 1;
  }
  if (start > end || start >= total) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
  }

  const slice = buf.slice(start, end + 1);
  return new Response(slice, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': cached.headers.get('Content-Type') || 'application/octet-stream',
      'Content-Length': String(slice.byteLength),
      'Content-Range': 'bytes ' + start + '-' + end + '/' + total,
      'Accept-Ranges': 'bytes'
    }
  });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   /* fonts etc. go to network */

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(url.pathname, { ignoreSearch: true })
             || await cache.match(req, { ignoreSearch: true });

    if (hit) return req.headers.has('range') ? partial(req, hit.clone()) : hit;

    try {
      const res = await fetch(req);
      if (res && res.ok && res.type === 'basic' && !req.headers.has('range')) {
        cache.put(req, res.clone());
      }
      return res;
    } catch (err) {
      return (await cache.match('./index.html')) || Response.error();
    }
  })());
});
