// 20/12 (Dave: "do phone notifications for upcoming viewings"): Dad's alerts.
// The server sends {title, body, url}; tapping opens (or brings forward) his
// Viewings home-screen app. Nothing is cached here.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Viewings', {
    body: d.body || '', icon: 'icon-192.png', badge: 'icon-192.png', data: { url: d.url || './' }, tag: (d.title || 'viewings').slice(0, 40)
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) if (list[i].url.indexOf('/viewings/') !== -1 && 'focus' in list[i]) return list[i].focus();
    return self.clients.openWindow(url);
  }));
});
