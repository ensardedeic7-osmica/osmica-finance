// ═══════════════════════════════════════════════════════════════════════════
// storage.js — IndexedDB wrapper with window.storage-compatible API
// ═══════════════════════════════════════════════════════════════════════════
// Drop-in replacement for Claude's window.storage.
// All methods return the same shapes the app expects.

const DB_NAME = "osmica-db";
const DB_VERSION = 1;
const STORE = "kv";

let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: "key" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

async function tx(mode, fn) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const store = t.objectStore(STORE);
    const result = fn(store);
    t.oncomplete = () => resolve(result);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error);
  });
}

// Public API — shape matches window.storage
window.storage = {
  async get(key) {
    try {
      const db = await openDB();
      return new Promise((resolve) => {
        const t = db.transaction(STORE, "readonly");
        const req = t.objectStore(STORE).get(key);
        req.onsuccess = () => {
          const rec = req.result;
          if (!rec) {
            // Throw to match original API behavior for missing keys
            const err = new Error("Key not found");
            err.notFound = true;
            resolve(null);
            return;
          }
          resolve({ key: rec.key, value: rec.value, shared: rec.shared || false });
        };
        req.onerror = () => resolve(null);
      });
    } catch (e) { return null; }
  },

  async set(key, value, shared = false) {
    try {
      const db = await openDB();
      return new Promise((resolve) => {
        const t = db.transaction(STORE, "readwrite");
        const req = t.objectStore(STORE).put({ key, value, shared, updatedAt: Date.now() });
        req.onsuccess = () => resolve({ key, value, shared });
        req.onerror = () => resolve(null);
      });
    } catch (e) { return null; }
  },

  async delete(key) {
    try {
      const db = await openDB();
      return new Promise((resolve) => {
        const t = db.transaction(STORE, "readwrite");
        const req = t.objectStore(STORE).delete(key);
        req.onsuccess = () => resolve({ key, deleted: true });
        req.onerror = () => resolve(null);
      });
    } catch (e) { return null; }
  },

  async list(prefix = "") {
    try {
      const db = await openDB();
      return new Promise((resolve) => {
        const t = db.transaction(STORE, "readonly");
        const req = t.objectStore(STORE).getAllKeys();
        req.onsuccess = () => {
          const keys = req.result.filter(k => typeof k === "string" && k.startsWith(prefix));
          resolve({ keys, prefix });
        };
        req.onerror = () => resolve({ keys: [], prefix });
      });
    } catch (e) { return { keys: [], prefix }; }
  },

  // Bulk operations for backup/restore
  async exportAll() {
    const db = await openDB();
    return new Promise((resolve) => {
      const t = db.transaction(STORE, "readonly");
      const req = t.objectStore(STORE).getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve([]);
    });
  },

  async importAll(records, mode = "merge") {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const t = db.transaction(STORE, "readwrite");
      const store = t.objectStore(STORE);
      if (mode === "replace") store.clear();
      for (const r of records) {
        store.put(r);
      }
      t.oncomplete = () => resolve(records.length);
      t.onerror = () => reject(t.error);
    });
  },

  async clearAll() {
    const db = await openDB();
    return new Promise((resolve) => {
      const t = db.transaction(STORE, "readwrite");
      t.objectStore(STORE).clear();
      t.oncomplete = () => resolve(true);
      t.onerror = () => resolve(false);
    });
  },
};
