// 1 Dec: Clay Bay no longer plays offline. This file only stays for devices that installed the old offline helper: their old code still
// asks for sw.js, gets this worker, and it deletes the saved files, removes itself and reloads the page from the internet (the new code
// never asks for it). No fetch handler: every request goes to the internet.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith('claybay')) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url);
  })());
});
