// utility.ts

//region isNullOrEmpty
export function isNullOrEmpty(value: any): boolean {
    return value === null || value === undefined || value === "";
  }

  //region deepClone
  export function deepClone<T>(obj: T): T {
    return JSON.parse(JSON.stringify(obj));
  }

  //region debounce
  export function debounce<T extends (...args: any[]) => void>(
    func: T,
    wait: number
  ): (...args: Parameters<T>) => void {
    let timeout: ReturnType<typeof setTimeout>;
    return function (...args: Parameters<T>) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  }

  //region throttle
  export function throttle<T extends (...args: any[]) => void>(
    func: T,
    limit: number
  ): (...args: Parameters<T>) => void {
    let lastFunc: ReturnType<typeof setTimeout>;
    let lastRan: number;

    return function (...args: Parameters<T>) {
      if (!lastRan) {
        func(...args);
        lastRan = Date.now();
      } else {
        clearTimeout(lastFunc);
        lastFunc = setTimeout(() => {
          if (Date.now() - lastRan >= limit) {
            func(...args);
            lastRan = Date.now();
          }
        }, limit - (Date.now() - lastRan));
      }
    };
  }

  //region getQueryParams
  export function getQueryParams(url: string): Record<string, string> {
    const params: Record<string, string> = {};
    new URL(url).searchParams.forEach((value, key) => {
      params[key] = value;
    });
    return params;
  }

  //region isEmptyObject
  export function isEmptyObject(obj: Record<string, unknown>): boolean {
    return Object.keys(obj).length === 0 && obj.constructor === Object;
  }

  //region generateUUID
  export function generateUUID(): string {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0,
        v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  //region capitalizeFirstLetter
  export function capitalizeFirstLetter(string: string): string {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  //region flattenArray
  export function flattenArray<T>(arr: any[]): T[] {
    return arr.reduce<T[]>(
      (flat, toFlatten) =>
        flat.concat(Array.isArray(toFlatten) ? flattenArray(toFlatten) : toFlatten),
      []
    );
  }

  //region getCookie
  export function getCookie(name: string): string | null {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(";").shift() ?? null;
    return null;
  }

  //region setCookie
  export function setCookie(name: string, value: string, days: number): void {
    const d = new Date();
    d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = `expires=${d.toUTCString()}`;
    document.cookie = `${name}=${value}; ${expires}; path=/`;
  }

  //region deleteCookie
  export function deleteCookie(name: string): void {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  }

  //region copyToClipboard
  export function copyTextToClipboard(text: string): void {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }

  //region isMobileDevice
  export function isMobileDevice(): boolean {
    return /Mobi|Android/i.test(navigator.userAgent);
  }

  //region formatDate
  export function formatDate(locales : string,date: Date): string {
    const options: Intl.DateTimeFormatOptions = { year: "numeric", month: "long", day: "numeric" };
    return date.toLocaleDateString(locales, options);
  }

  //region getRandomInt
  export function getRandomInt(min: number, max: number): number {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  //region scrollToTop
  export function scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  //region isInViewport
  export function isInViewport(element: HTMLElement): boolean {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }

  //region getOffset
  export function getOffset(element: HTMLElement): { top: number; left: number } {
    const rect = element.getBoundingClientRect();
    return {
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX,
    };
  }

  //region scrollToPosition
  export function scrollToPosition(x: number, y: number): void {
    window.scrollTo({ top: y, left: x, behavior: "smooth" });
  }

  //region generateGUID
  export function generateGUID(): string {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  //region LocalStorage Utilities
  export function setLocalStorage(key: string, value: string): void {
    localStorage.setItem(key, value);
  }

  export function getLocalStorage(key: string): string | null {
    return localStorage.getItem(key);
  }

  export function removeLocalStorage(key: string): void {
    localStorage.removeItem(key);
  }

  export function clearLocalStorage(): void {
    localStorage.clear();
  }

  export function LocalStorageLength(): number {
    return localStorage.length;
  }
