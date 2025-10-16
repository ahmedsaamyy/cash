const CACHE_NAME = "haramain-cash-v1.0.6";
const urlsToCache = [
    "/",
    "/index.html",
    "/style.css",
    "/manifest.json",
    "/l.jpg",
    "https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js",
    "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore-compat.js",
];

// Install Service Worker
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log("Opened cache");
            return cache.addAll(urlsToCache);
        }),
    );
});

// Fetch event
self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        }),
    );
});

// Activate event
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) =>
            Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                }),
            ),
        ),
    );
});

// Background sync
self.addEventListener("sync", (event) => {
    if (event.tag === "background-sync") {
        event.waitUntil(doBackgroundSync());
    }
});

function doBackgroundSync() {
    return new Promise((resolve) => {
        // implement offline sync logic
        resolve();
    });
}

// Push notifications
self.addEventListener("push", (event) => {
    const options = {
        body: event.data ? event.data.text() : "رسالة جديدة من كاش مؤسسة الحرمين",
        icon: "/l.jpg",
        badge: "/l.jpg",
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1,
        },
        actions: [
            {
                action: "explore",
                title: "فتح التطبيق",
                icon: "/l.jpg",
            },
            {
                action: "close",
                title: "إغلاق",
                icon: "/l.jpg",
            },
        ],
    };

    event.waitUntil(
        self.registration.showNotification("كاش مؤسسة الحرمين", options)
    );
});

// Handle notification clicks
self.addEventListener("notificationclick", (event) => {
    event.notification.close();
    if (event.action === "explore") {
        event.waitUntil(clients.openWindow("/"));
    }
});

// Log version
const VERSION = "1.0.0";
console.log(`Service Worker Version: ${VERSION}`);
