// IndexedDB autosave scratch storage (with localStorage flag for fast startup check)
const DB_NAME = 'roblox-studio-web-autosave';
const STORE_NAME = 'scratch';
const KEY_NAME = 'latest';
const META_KEY = 'roblox-studio-web:autosave-meta';

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveAutosave(snapshot) {
  const savedAt = new Date().toISOString();
  const payload = { savedAt, snapshot };
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(payload, KEY_NAME);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
    localStorage.setItem(META_KEY, JSON.stringify({ savedAt }));
    return savedAt;
  } catch (err) {
    // Fallback to localStorage if IndexedDB is unavailable
    try {
      localStorage.setItem(`${META_KEY}:fallback`, JSON.stringify(payload));
      localStorage.setItem(META_KEY, JSON.stringify({ savedAt }));
      return savedAt;
    } catch {
      console.warn('Autosave failed:', err);
      return null;
    }
  }
}

export function getAutosaveMeta() {
  try {
    const raw = localStorage.getItem(META_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function loadAutosave() {
  try {
    const db = await openDB();
    const res = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(KEY_NAME);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    if (res) return res;
  } catch {
    // fall through to localStorage fallback
  }
  try {
    const raw = localStorage.getItem(`${META_KEY}:fallback`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function clearAutosave() {
  try {
    localStorage.removeItem(META_KEY);
    localStorage.removeItem(`${META_KEY}:fallback`);
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(KEY_NAME);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // ignore cleanup errors
  }
}
