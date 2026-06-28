// src/services/cacheService.js
// Service untuk manage IndexedDB caching

const DB_NAME = "wisataku_db";
const DB_VERSION = 1;

export const STORES = {
  ORDERS: "orders",
  JELAJAHI: "jelajahi",
  DESTINATIONS: "destinations",
};

let db = null;

// Initialize IndexedDB
export const initDB = () => {
  return new Promise((resolve, reject) => {
    if (db) {
      resolve(db);
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const database = event.target.result;

      // Create stores if they don't exist
      if (!database.objectStoreNames.contains(STORES.ORDERS)) {
        database.createObjectStore(STORES.ORDERS, { keyPath: "id" });
      }
      if (!database.objectStoreNames.contains(STORES.JELAJAHI)) {
        database.createObjectStore(STORES.JELAJAHI, { keyPath: "id" });
      }
      if (!database.objectStoreNames.contains(STORES.DESTINATIONS)) {
        database.createObjectStore(STORES.DESTINATIONS, { keyPath: "id" });
      }
    };
  });
};

// Save data to IndexedDB
export const saveToCache = async (storeName, data) => {
  try {
    await initDB();

    const transaction = db.transaction([storeName], "readwrite");
    const store = transaction.objectStore(storeName);

    // If data is array, clear and add all
    if (Array.isArray(data)) {
      store.clear();
      data.forEach((item) => store.add(item));
    } else {
      // If single object
      store.put(data);
    }

    return new Promise((resolve, reject) => {
      transaction.oncomplete = () => resolve(true);
      transaction.onerror = () => reject(transaction.error);
    });
  } catch (error) {
    console.error("Cache save error:", error);
    throw error;
  }
};

// Get all data from IndexedDB
export const getFromCache = async (storeName) => {
  try {
    await initDB();

    const transaction = db.transaction([storeName], "readonly");
    const store = transaction.objectStore(storeName);

    return new Promise((resolve, reject) => {
      const request = store.getAll();

      request.onsuccess = () => {
        resolve(request.result);
      };
      request.onerror = () => {
        reject(request.error);
      };
    });
  } catch (error) {
    console.error("Cache get error:", error);
    return [];
  }
};

// Get single item from cache
export const getCacheById = async (storeName, id) => {
  try {
    await initDB();

    const transaction = db.transaction([storeName], "readonly");
    const store = transaction.objectStore(storeName);

    return new Promise((resolve, reject) => {
      const request = store.get(id);

      request.onsuccess = () => {
        resolve(request.result);
      };
      request.onerror = () => {
        reject(request.error);
      };
    });
  } catch (error) {
    console.error("Cache get by id error:", error);
    return null;
  }
};

// Clear specific store
export const clearCache = async (storeName) => {
  try {
    await initDB();

    const transaction = db.transaction([storeName], "readwrite");
    const store = transaction.objectStore(storeName);

    store.clear();

    return new Promise((resolve, reject) => {
      transaction.oncomplete = () => resolve(true);
      transaction.onerror = () => reject(transaction.error);
    });
  } catch (error) {
    console.error("Cache clear error:", error);
    throw error;
  }
};

export default {
  STORES,
  initDB,
  saveToCache,
  getFromCache,
  getCacheById,
  clearCache,
};
