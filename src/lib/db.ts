// Simple IndexedDB helper. Runs only in extension pages (background, options),
// so all sites share ONE database (the extension's own origin).

export interface Credential {
  id?: number;
  site: string; // hostname without "www."
  username: string; // email or username
  password: string;
  updatedAt: number;
}

const DB_NAME = "password-manager";
const STORE = "credentials";

let dbPromise: Promise<IDBDatabase> | null = null;

function openDB(): Promise<IDBDatabase> {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, 1);

      request.onupgradeneeded = () => {
        const store = request.result.createObjectStore(STORE, {
          keyPath: "id",
          autoIncrement: true,
        });
        store.createIndex("site", "site");
      };

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  return dbPromise;
}

function wait<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function store(mode: IDBTransactionMode) {
  const db = await openDB();
  return db.transaction(STORE, mode).objectStore(STORE);
}

export async function getAllCredentials(): Promise<Credential[]> {
  const s = await store("readonly");
  return wait(s.getAll());
}

export async function getCredentialsBySite(site: string): Promise<Credential[]> {
  const s = await store("readonly");
  return wait(s.index("site").getAll(site));
}

// Same site + same username => update the password, otherwise add a new row.
export async function saveCredential(
  data: Pick<Credential, "site" | "username" | "password">,
): Promise<void> {
  const existing = (await getCredentialsBySite(data.site)).find(
    (c) => c.username === data.username,
  );
  const s = await store("readwrite");
  const row: Credential = { ...data, updatedAt: Date.now() };
  if (existing) row.id = existing.id; // keep the id => update instead of add
  await wait(s.put(row));
}

export async function deleteCredential(id: number): Promise<void> {
  const s = await store("readwrite");
  await wait(s.delete(id));
}
