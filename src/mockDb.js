// ─── MOCK DATA STORE ──────────────────────────────────────────
// In-memory store that simulates Firestore in Demo Mode.
// Supports real-time listeners via a simple pub/sub pattern.

import { v4 as uuid } from 'uuid';

let sessions = {};
let items = {};      // items[sessionId] = { [itemId]: item }
let listeners = {};  // listeners[sessionId] = Set of callbacks

export const mock = {
  // ── Sessions ─────────────────────────────────────────────────
  getSessions: () => Object.values(sessions),
  getSession:  (id) => sessions[id] || null,

  createSession: (data) => {
    const id = uuid().slice(0, 8).toUpperCase();
    sessions[id] = { ...data, id, status: 'open', createdAt: new Date().toISOString() };
    items[id] = {};
    return sessions[id];
  },

  updateSession: (id, patch) => {
    if (!sessions[id]) return null;
    sessions[id] = { ...sessions[id], ...patch };
    notify(id);
    return sessions[id];
  },

  // ── Items ─────────────────────────────────────────────────────
  getItems: (sessionId) => Object.values(items[sessionId] || {}),

  addItem: (sessionId, data) => {
    if (!items[sessionId]) items[sessionId] = {};
    const id = uuid();
    items[sessionId][id] = { ...data, id, addedAt: new Date().toISOString() };
    notify(sessionId);
    return items[sessionId][id];
  },

  removeItem: (sessionId, itemId) => {
    if (!items[sessionId]) return;
    delete items[sessionId][itemId];
    notify(sessionId);
  },

  updateItemQty: (sessionId, itemId, qty) => {
    if (!items[sessionId]?.[itemId]) return;
    if (qty <= 0) {
      delete items[sessionId][itemId];
    } else {
      items[sessionId][itemId].quantity = qty;
    }
    notify(sessionId);
  },

  // ── Listeners ─────────────────────────────────────────────────
  subscribe: (sessionId, callback) => {
    if (!listeners[sessionId]) listeners[sessionId] = new Set();
    listeners[sessionId].add(callback);
    // Immediately fire with current state
    callback(Object.values(items[sessionId] || {}));
    return () => listeners[sessionId]?.delete(callback);
  },
};

function notify(sessionId) {
  listeners[sessionId]?.forEach(cb => cb(Object.values(items[sessionId] || {})));
}

// ── Seed data for a believable first run ─────────────────────
const demoSessionId = 'DEMO01';
sessions[demoSessionId] = {
  id: demoSessionId,
  hostId: 'user-host',
  hostName: 'Arjun (Host)',
  platform: 'zomato',
  restaurantName: "Wow! Momo",
  deliveryFee: 49,
  taxRate: 0.05,
  status: 'open',
  expiresAt: new Date(Date.now() + 12 * 60 * 1000).toISOString(),
  createdAt: new Date().toISOString(),
};
items[demoSessionId] = {
  'item-1': { id: 'item-1', name: 'Chicken Momo (8 pcs)', price: 149, quantity: 1, addedBy: 'user-host', addedByName: 'Arjun', addedAt: new Date().toISOString() },
  'item-2': { id: 'item-2', name: 'Veg Fried Momo',       price: 119, quantity: 2, addedBy: 'user-2',    addedByName: 'Priya', addedAt: new Date().toISOString() },
  'item-3': { id: 'item-3', name: 'Schezwan Momo',         price: 129, quantity: 1, addedBy: 'user-3',    addedByName: 'Rahul', addedAt: new Date().toISOString() },
};
