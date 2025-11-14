"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.log = log;
function log(level, message, meta) {
    const payload = { level, message, ts: new Date().toISOString(), ...meta };
    console.log(JSON.stringify(payload));
}
