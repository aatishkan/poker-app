// Typed localStorage helpers

const PREFIX = 'pokeriq:'

export function storageGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    if (raw === null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function storageSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    // Storage quota exceeded or private browsing — fail silently
    console.warn('[PokerIQ] localStorage write failed for key:', key)
  }
}

export function storageClear(key?: string): void {
  if (key) {
    localStorage.removeItem(PREFIX + key)
  } else {
    // Clear only our keys
    const keys = Object.keys(localStorage).filter(k => k.startsWith(PREFIX))
    keys.forEach(k => localStorage.removeItem(k))
  }
}
