const databaseName = 'meadow-studio-preview-v1';
const storeName = 'visits';
const checkpointKey = 'meadow';

export class StudioSaveConflict extends Error {
  constructor() {
    super('The studio was saved in another tab. Reload to continue from that visit.');
  }
}

export async function openStudioCheckpoint() {
  if (!globalThis.indexedDB) throw new Error('This browser does not provide storage for the meadow studio.');
  const database = await new Promise((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('The studio database is busy in another tab.'));
  });
  let revision = 0;
  return {
    read() {
      return new Promise((resolve, reject) => {
        const request = database.transaction(storeName, 'readonly').objectStore(storeName).get(checkpointKey);
        request.onsuccess = () => {
          revision = request.result?.revision ?? 0;
          resolve(request.result?.checkpoint ?? null);
        };
        request.onerror = () => reject(request.error);
      });
    },
    write(checkpoint) {
      return new Promise((resolve, reject) => {
        const transaction = database.transaction(storeName, 'readwrite');
        const store = transaction.objectStore(storeName);
        const existing = store.get(checkpointKey);
        let conflict = false;
        existing.onsuccess = () => {
          if ((existing.result?.revision ?? 0) !== revision) {
            conflict = true;
            transaction.abort();
            return;
          }
          store.put({ revision: revision + 1, checkpoint }, checkpointKey);
        };
        transaction.oncomplete = () => { revision++; resolve(); };
        transaction.onabort = () => reject(conflict ? new StudioSaveConflict() : transaction.error);
        transaction.onerror = () => reject(transaction.error);
      });
    },
  };
}
