// Wrapper sessionStorage/localStorage. Bisa gagal di mode privat, jadi semua dibungkus try/catch.

export const ANSWERS_KEY = 'estafet:v1:answers';
export const guideKey = (slug: string) => `estafet:v1:guide:${slug}`;

type Area = 'session' | 'local';

function area(which: Area): Storage | null {
  try {
    return which === 'session' ? window.sessionStorage : window.localStorage;
  } catch {
    return null;
  }
}

export function readJson<T>(which: Area, key: string): T | null {
  try {
    const raw = area(which)?.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function writeJson(which: Area, key: string, value: unknown): boolean {
  try {
    area(which)?.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeKey(which: Area, key: string): void {
  try {
    area(which)?.removeItem(key);
  } catch {
    // abaikan
  }
}
