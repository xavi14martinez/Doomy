import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';

/**
 * Provides safe JSON persistence through browser local storage.
 * Storage access is disabled during server-side rendering.
 */
@Injectable({
  providedIn: 'root',
})
export class BrowserStorageService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  /**
   * Reads and parses a stored value.
   * Returns null when the key is missing, the JSON is invalid,
   * or browser storage is unavailable.
   */
  get<T>(key: string): T | null {
    if (!this.isBrowser) {
      return null;
    }

    try {
      const storedValue = localStorage.getItem(key);

      return storedValue === null ? null : (JSON.parse(storedValue) as T);
    } catch {
      return null;
    }
  }

  /**
   * Serializes and stores a value.
   * Storage errors are intentionally contained so they do not
   * interrupt the application's in-memory state.
   */
  set<T>(key: string, value: T): void {
    if (!this.isBrowser) {
      return;
    }

    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Keep the application functional when browser storage is unavailable.
    }
  }
}
