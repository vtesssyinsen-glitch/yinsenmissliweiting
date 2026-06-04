// Service Worker - 处理推送通知
self.addEventListener('push', function(event) {
  const data = event.data ? event.data.json() : {};
  const title = data.title || '💕 想你了';
  const options = {
    body: data.body || '我想你～',
    icon: '/yinsenmissliweiting/icon.png',
    badge: '/yinsenmissliweiting/icon.png',
    vibrate: [300, 100, 300, 100, 300],
    requireInteraction: true,
    data: { url: self.location.origin + '/yinsenmissliweiting/' }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data.url));
});
