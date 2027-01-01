'use strict';

const VERSION = 'oxford-kitchen-v2.21';
const OFFLINE_ASSETS = [
  './', './style.css', './palettes.css', './features.css', './data.js', './product-sources.js', './safety-review.js',
  './meal-tools.js', './cooking.js', './app.js', './manifest.webmanifest',
  './recipes-legacy-en.js', './recipes-pot-en.js', './recipes-drinks-en.js', './recipes-noodles-en.js', './recipes-sandwiches-en.js', './recipes-snacks-en.js', './reference-en.js', './safety-en.js', './localization.js',
  './assets/icon-192.png', './assets/icon-512.png', './assets/hero-great-hall.webp',
  './assets/english-breakfast.webp', './assets/salmon-toast.webp', './assets/yoghurt-bowl.webp',
  './assets/chicken-sandwich.webp', './assets/fruit-porridge.webp', './assets/roasted-salmon.webp',
  './assets/steak-chips.webp', './assets/garlic-chicken.webp', './assets/fish-chips.webp',
  './assets/katsu-curry.webp', './assets/honey-wings.webp', './assets/beef-lasagne.webp',
  './assets/haidilao-hot-pot.webp', './assets/tomato-beef-noodles.webp', './assets/malatang.webp',
  './assets/prawn-wonton-soup.webp', './assets/boiled-dumplings.webp', './assets/prawn-udon.webp',
  './assets/budae-jjigae.webp', './assets/tomato-egg-noodles.webp', './assets/mulled-wine.webp',
  './assets/egg-vegetable-stir-fried-noodles.webp', './assets/spring-onion-oil-noodles.webp',
  './assets/kimchi-tofu-noodle-soup.webp',
  './assets/tuna-mayo-sandwich.webp', './assets/double-beef-burger.webp', './assets/bacon-egg-shou-zhua-bing.webp',
  './assets/yangzhou-fried-rice.webp', './assets/chilli-oil-roast-beef.webp',
  './assets/pineapple-beef-skewers.webp', './assets/shrimp-egg-cups.webp',
  './assets/banana-oat-cake.webp', './assets/butter-baked-apples.webp',
  './assets/sweet-corn-pancake.webp',
  './assets/fermented-rice-mini-tangyuan.webp', './assets/red-bean-mini-tangyuan.webp',
  './assets/korean-sweet-chilli-fried-chicken.webp', './assets/air-fryer-dumplings.webp',
  './assets/cheese-sausage-rolls.webp',
  './assets/beef-zha-cai-guokui.webp',
  './assets/purple-sweet-potato-cheese-pies.webp',
  './assets/vegetable-cheese-ring.webp',
  './assets/folded-pancake-sandwich.webp',
  './assets/bacon-mushroom-chicken-rice.webp', './assets/teriyaki-beef-rice.webp',
  './assets/cheesy-tomato-beef-rice.webp', './assets/tomato-egg-rice.webp', './assets/chocolate-nut-yoghurt-sandwiches.webp',
];
const scope = new URL(self.registration.scope);
// Static hosting redirects index.html to the root. Cache the canonical
// response so it can satisfy a navigation with redirect mode "manual".
const shell = scope.href;
const indexPath = new URL('index.html', scope).pathname;
const assets = new Set(OFFLINE_ASSETS.map(path => new URL(path, scope).href));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    const files = OFFLINE_ASSETS.map(path => new Request(new URL(path, scope), {
      cache: 'reload',
      redirect: 'error',
    }));
    await cache.addAll(files);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await self.clients.claim();
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('oxford-kitchen-') && key !== VERSION).map(key => caches.delete(key)));
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin) return;

  if (request.mode === 'navigate' && (url.pathname === scope.pathname || url.pathname === indexPath)) {
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(VERSION);
      return (await cache.match(shell)) || Response.error();
    }));
  } else if (assets.has(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(VERSION);
      return (await cache.match(request)) || fetch(request);
    })());
  }
});
