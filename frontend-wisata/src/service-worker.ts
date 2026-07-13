/// <reference lib="webworker" />
/* eslint-disable no-restricted-globals */

import { clientsClaim } from "workbox-core";
import { ExpirationPlugin } from "workbox-expiration";
import { precacheAndRoute, cleanupOutdatedCaches } from "workbox-precaching";
import {
  registerRoute,
  NavigationRoute,
  createHandlerBoundToURL,
} from "workbox-routing";
import {
  StaleWhileRevalidate,
  CacheFirst,
  NetworkFirst,
} from "workbox-strategies";

declare const self: ServiceWorkerGlobalScope;

clientsClaim();

// Precache manifest will be populated by workbox during build
precacheAndRoute(self.__WB_MANIFEST);

cleanupOutdatedCaches();

// Navigation route to index.html for SPA
const navigationRoute = new NavigationRoute(
  createHandlerBoundToURL("index.html"),
  {
    allowlist: [/^(?!\/api).*/],
    denylist: [/\.json$/],
  },
);
registerRoute(navigationRoute);

// Cache strategies for API endpoints

// Orders API - Network first, fallback to cache
registerRoute(
  ({ url }) => url.pathname.includes("/api/orders"),
  new NetworkFirst({
    cacheName: "orders-cache",
    plugins: [
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 24 * 60 * 60, // 24 hours
      }),
    ],
    networkTimeoutSeconds: 5,
  }),
);

// Jelajahi API - Cache first, fallback to network
registerRoute(
  ({ url }) => url.pathname.includes("/api/jelajahi"),
  new CacheFirst({
    cacheName: "jelajahi-cache",
    plugins: [
      new ExpirationPlugin({
        maxEntries: 100,
        maxAgeSeconds: 7 * 24 * 60 * 60, // 7 days
      }),
    ],
  }),
);

// Destinations API - Cache first
registerRoute(
  ({ url }) => url.pathname.includes("/api/destinations"),
  new CacheFirst({
    cacheName: "destinations-cache",
    plugins: [
      new ExpirationPlugin({
        maxEntries: 100,
        maxAgeSeconds: 7 * 24 * 60 * 60, // 7 days
      }),
    ],
  }),
);

// Images - Cache first with expiration
registerRoute(
  ({ request }) =>
    request.destination === "style" || request.destination === "script",

  new StaleWhileRevalidate({
    cacheName: "static-cache",
    plugins: [
      new ExpirationPlugin({
        maxEntries: 200,
        maxAgeSeconds: 30 * 24 * 60 * 60,
      }),
    ],
  }),
);

// Static assets (JS, CSS) - Cache first
registerRoute(
  ({ request }) =>
    request.destination === "style" ||
    request.destination === "script" ||
    new StaleWhileRevalidate({
      cacheName: "static-cache",
      plugins: [
        new ExpirationPlugin({
          maxEntries: 200,
          maxAgeSeconds: 30 * 24 * 60 * 60, // 30 days
        }),
      ],
    }),
);

// Broadcast update when cache is updated
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
