const V = 'ee2fbc03';
const SHELL = 'bkk-shell-' + V, RT = 'bkk-rt-v1';
const IMGS = ["https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Gaysorn_Plaza_%28I%29.jpg/960px-Gaysorn_Plaza_%28I%29.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Museum_of_Contemporary_Art_%28MOCA%29%2C_Bangkok%2C_Thailand_-_20161201-05.jpg/960px-Museum_of_Contemporary_Art_%28MOCA%29%2C_Bangkok%2C_Thailand_-_20161201-05.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Bangkok_Kunsthalle_-_exterior_%282026%29_-_img_02.jpg/960px-Bangkok_Kunsthalle_-_exterior_%282026%29_-_img_02.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Bangkok_Lumpinee_Boxing_Stadium_1.jpg/960px-Bangkok_Lumpinee_Boxing_Stadium_1.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/%E0%B9%80%E0%B8%88%E0%B8%94%E0%B8%B5%E0%B8%A2%E0%B9%8C%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B2%E0%B8%87%E0%B8%84%E0%B9%8C%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%A3%E0%B8%B8%E0%B8%932.jpg/960px-%E0%B9%80%E0%B8%88%E0%B8%94%E0%B8%B5%E0%B8%A2%E0%B9%8C%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%98%E0%B8%B2%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B2%E0%B8%87%E0%B8%84%E0%B9%8C%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%A3%E0%B8%B8%E0%B8%932.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Bangkok_-_Jatujak_Market_02.JPG/960px-Bangkok_-_Jatujak_Market_02.JPG", "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Platinum_Fashion_Mall_%28I%29.jpg/960px-Platinum_Fashion_Mall_%28I%29.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Siam_Paragon_06.23.jpg/960px-Siam_Paragon_06.23.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%9E%E0%B8%B8%E0%B8%97%E0%B8%98%E0%B9%84%E0%B8%AA%E0%B8%A2%E0%B8%B2%E0%B8%AA%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%8A%E0%B8%95%E0%B8%B8%E0%B8%9E%E0%B8%99.jpg/960px-%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%9E%E0%B8%B8%E0%B8%97%E0%B8%98%E0%B9%84%E0%B8%AA%E0%B8%A2%E0%B8%B2%E0%B8%AA%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%8A%E0%B8%95%E0%B8%B8%E0%B8%9E%E0%B8%99.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Pratunam.jpg/960px-Pratunam.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Warehouse_30_%E0%B9%81%E0%B8%A7%E0%B8%A3%E0%B9%8C%E0%B9%80%E0%B8%AE%E0%B8%B2%E0%B8%AA%E0%B9%8C_30_%E0%B9%80%E0%B8%88%E0%B8%A3%E0%B8%B4%E0%B8%8D%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87_--_04.jpg/960px-Warehouse_30_%E0%B9%81%E0%B8%A7%E0%B8%A3%E0%B9%8C%E0%B9%80%E0%B8%AE%E0%B8%B2%E0%B8%AA%E0%B9%8C_30_%E0%B9%80%E0%B8%88%E0%B8%A3%E0%B8%B4%E0%B8%8D%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87_--_04.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/RajInfront.jpg/960px-RajInfront.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/MBK_CENTER_%288%29.jpg/960px-MBK_CENTER_%288%29.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/River_City_Aerial_02.jpg/960px-River_City_Aerial_02.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Salad_Beach_2.jpg/960px-Salad_Beach_2.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Dib_Bangkok.png/960px-Dib_Bangkok.png", "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Rong_Kuak_Shrine_Talat_Noi_%E0%B8%A8%E0%B8%B2%E0%B8%A5%E0%B9%80%E0%B8%88%E0%B9%89%E0%B8%B2%E0%B9%82%E0%B8%A3%E0%B8%87%E0%B9%80%E0%B8%81%E0%B8%B7%E0%B8%AD%E0%B8%81_%E0%B8%95%E0%B8%A5%E0%B8%B2%E0%B8%94%E0%B8%99%E0%B9%89%E0%B8%AD%E0%B8%A2_2021_June.jpg/960px-Rong_Kuak_Shrine_Talat_Noi_%E0%B8%A8%E0%B8%B2%E0%B8%A5%E0%B9%80%E0%B8%88%E0%B9%89%E0%B8%B2%E0%B9%82%E0%B8%A3%E0%B8%87%E0%B9%80%E0%B8%81%E0%B8%B7%E0%B8%AD%E0%B8%81_%E0%B8%95%E0%B8%A5%E0%B8%B2%E0%B8%94%E0%B8%99%E0%B9%89%E0%B8%AD%E0%B8%A2_2021_June.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Soi_Thong_Lor_26_Sep_2012.JPG/960px-Soi_Thong_Lor_26_Sep_2012.JPG", "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Lebua_at_State_Tower_IMG_1399_01.jpg/960px-Lebua_at_State_Tower_IMG_1399_01.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/%D0%97%D0%B0%D0%BB%D0%B8%D0%B2_Thong_Nai_Pan.jpg/960px-%D0%97%D0%B0%D0%BB%D0%B8%D0%B2_Thong_Nai_Pan.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Pathumwan_rd_and_Siam_area.jpg/960px-Pathumwan_rd_and_Siam_area.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Kohsan_Road_Bangkok.JPG/960px-Kohsan_Road_Bangkok.JPG", "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/BKK_Art_and_Culture_Centre_%28II%29.jpg/960px-BKK_Art_and_Culture_Centre_%28II%29.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Main_House_of_Jim_Thompson_photo_Don_Ramey_Logan.jpg/960px-Main_House_of_Jim_Thompson_photo_Don_Ramey_Logan.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Erawan_museum-001.jpg/960px-Erawan_museum-001.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Central_World_%28I%29.jpg/960px-Central_World_%28I%29.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/%E0%B8%95%E0%B8%B6%E0%B8%81%E0%B9%81%E0%B8%82%E0%B8%81%E0%B8%96%E0%B8%99%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B8%87%E0%B8%A7%E0%B8%B2%E0%B8%94_2.jpg/960px-%E0%B8%95%E0%B8%B6%E0%B8%81%E0%B9%81%E0%B8%82%E0%B8%81%E0%B8%96%E0%B8%99%E0%B8%99%E0%B8%97%E0%B8%A3%E0%B8%87%E0%B8%A7%E0%B8%B2%E0%B8%94_2.jpg", "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Hat_Rin_from_above.jpg/960px-Hat_Rin_from_above.jpg"];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(SHELL);
    await c.addAll(['./', './index.html', './manifest.webmanifest', './icon-180.png']);
    const r = await caches.open(RT);
    await Promise.all(IMGS.map(u => fetch(u, { mode: 'no-cors' }).then(res => r.put(u, res)).catch(() => {})));
    self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('bkk-shell-') && k !== SHELL) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate' || (url.origin === location.origin)) {
    // ağ önce ama en fazla 3,5 sn bekle (zayıf mobil ağ); yalnız başarılı yanıtları önbelleğe yaz
    const key = req.mode === 'navigate' ? './index.html' : req;
    const net = fetch(req).then(res => { if (res.ok) { const cp = res.clone(); caches.open(SHELL).then(c => c.put(key, cp)); } return res; });
    e.waitUntil(net.then(() => {}, () => {}));
    e.respondWith((async () => {
      const cached = (await caches.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? await caches.match('./index.html') : undefined);
      if (!cached) return net.catch(() => new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } }));
      const fromNet = net.then(res => res.ok ? res : cached, () => cached);
      const late = new Promise(r => setTimeout(() => r(cached), 3500));
      return Promise.race([fromNet, late]);
    })());
    return;
  }
  if (/tile\.openstreetmap\.org|upload\.wikimedia\.org/.test(url.host)) {
    e.respondWith(caches.open(RT).then(async c => {
      const hit = await c.match(req); if (hit) return hit;
      try { const res = await fetch(req); if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }
      catch (err) { return new Response('', { status: 504 }); }
    }));
  }
});
