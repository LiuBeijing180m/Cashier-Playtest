"use strict";

var testScope = self.registration.scope;
var correctScope = /\/ipad-astc\/$/.test(
    new URL(testScope).pathname
);

self.addEventListener("install", function (event) {
    if (!correctScope) {
        event.waitUntil(Promise.reject(
            new Error("Invalid ASTC test scope")
        ));
        return;
    }
    event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", function (event) {
    if (correctScope) {
        event.waitUntil(self.clients.claim());
    }
});

self.addEventListener("fetch", function (event) {
    if (!correctScope ||
        event.request.method !== "GET" ||
        event.request.url.indexOf(testScope) !== 0) {
        return;
    }

    event.respondWith(
        fetch(event.request, {cache: "no-store"})
    );
});