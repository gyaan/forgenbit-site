// Clean-up for returning visitors. The site that used forgenbit.com before this one
// may have left a service worker that keeps showing its saved pages. Browsers replace
// it with this file, which deletes those saved pages, removes itself and reloads.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const tab of await self.clients.matchAll({ type: 'window' })) tab.navigate(tab.url).catch(() => {});
  })());
});
