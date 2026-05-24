/*
  Firebase Cloud Messaging (FCM) Service Worker
  Background push notifications for web.

  IMPORTANT:
  - Replace firebase config + VAPID handling in your client.
  - This is a minimal template so the project can compile.
*/

/* eslint-disable no-undef */

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  // If payload contains notification fields, show them
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (e) {
    payload = {};
  }

  const title =
    payload?.notification?.title || payload?.title || "New Trip Update";
  const options = {
    body:
      payload?.notification?.body ||
      payload?.body ||
      "You have a new notification.",
    icon: payload?.notification?.icon || undefined,
    data: payload?.data || {},
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const url = event?.notification?.data?.url || "/";
  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clientList) => {
        for (const client of clientList) {
          if ("focus" in client) {
            return client.focus();
          }
        }
        if (self.clients.openWindow) {
          return self.clients.openWindow(url);
        }
        return undefined;
      }),
  );
});
