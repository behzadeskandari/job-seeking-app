import { Injectable } from '@angular/core';
import { IDBPDatabase, openDB } from 'idb';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  private dbName = 'app-settings';
  private dbVersion = 1;
  private db!: IDBPDatabase;

  async init() {
    try {
      this.db = await openDB(this.dbName, this.dbVersion, {
        upgrade(db) {
          if (!db.objectStoreNames.contains('settings')) {
            db.createObjectStore('settings');
          }
        }
      });
      console.log('IndexedDB initialized successfully');
    } catch (error) {
      console.error('IndexedDB initialization failed:', error);
    }
  }

  async setItem(key: string, value: any) {
    if (!this.db) await this.init(); // Ensure DB is initialized
    try {
      const tx = this.db.transaction('settings', 'readwrite');
      const store = tx.objectStore('settings');
      await store.put(value, key);
      await tx.done;
    } catch (error) {
      console.error(`Error saving ${key} to IndexedDB:`, error);
    }
  }

  async getItem(key: string): Promise<any> {
    if (!this.db) await this.init(); // Ensure DB is initialized
    try {
      const tx = this.db.transaction('settings', 'readonly');
      const store = tx.objectStore('settings');
      return await store.get(key);
    } catch (error) {
      console.error(`Error retrieving ${key} from IndexedDB:`, error);
      return null;
    }
  }
}
