"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCached = getCached;
exports.setCached = setCached;
const cache = new Map();
function getCached(key) {
    return cache.get(key);
}
function setCached(key, value, ttlMs = 60000) {
    cache.set(key, value);
    setTimeout(() => cache.delete(key), ttlMs);
}
