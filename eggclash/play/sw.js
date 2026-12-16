// Egg Clash offline cache (generated)
const CACHE = 'egg-clash-5acbf99b5aa2';
const FILES = ["./", ".last_build_id", "assets/AssetManifest.bin", "assets/AssetManifest.bin.json", "assets/FontManifest.json", "assets/NOTICES", "assets/assets/fonts/Bangers-Regular.ttf", "assets/assets/fonts/ComicNeue-Bold.ttf", "assets/assets/fonts/ComicNeue-Regular.ttf", "assets/assets/sfx/achieve.wav", "assets/assets/sfx/beep.wav", "assets/assets/sfx/boing.wav", "assets/assets/sfx/coin.wav", "assets/assets/sfx/combo1.wav", "assets/assets/sfx/combo2.wav", "assets/assets/sfx/combo3.wav", "assets/assets/sfx/combo4.wav", "assets/assets/sfx/combo5.wav", "assets/assets/sfx/crack1.wav", "assets/assets/sfx/crack2.wav", "assets/assets/sfx/crack3.wav", "assets/assets/sfx/crack_big.wav", "assets/assets/sfx/fail.wav", "assets/assets/sfx/go.wav", "assets/assets/sfx/hatch.wav", "assets/assets/sfx/hurt.wav", "assets/assets/sfx/music_game.mp3", "assets/assets/sfx/music_menu.mp3", "assets/assets/sfx/powerup.wav", "assets/assets/sfx/shatter.wav", "assets/assets/sfx/squeak1.wav", "assets/assets/sfx/squeak2.wav", "assets/assets/sfx/squeak3.wav", "assets/assets/sfx/tap1.wav", "assets/assets/sfx/tap2.wav", "assets/assets/sfx/tap3.wav", "assets/assets/sfx/tap4.wav", "assets/assets/sfx/tick.wav", "assets/assets/sfx/ui.wav", "assets/assets/sfx/ui_back.wav", "assets/fonts/MaterialIcons-Regular.otf", "assets/shaders/ink_sparkle.frag", "assets/shaders/stretch_effect.frag", "canvaskit/canvaskit.js", "canvaskit/canvaskit.wasm", "canvaskit/chromium/canvaskit.js", "canvaskit/chromium/canvaskit.wasm", "favicon.png", "flutter.js", "flutter_bootstrap.js", "icons/Icon-192.png", "icons/Icon-512.png", "icons/Icon-maskable-192.png", "icons/Icon-maskable-512.png", "icons/apple-touch-icon.png", "index.html", "main.dart.js", "manifest.json", "version.json"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request).then(resp => {
    if (resp.ok && new URL(e.request.url).origin === location.origin) {
      const copy = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, copy));
    }
    return resp;
  }).catch(() => caches.match('./'))));
});
