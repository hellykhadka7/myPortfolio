'use client'

import { useCallback, useEffect, useSyncExternalStore } from 'react'

export const THEME_STORAGE_KEY = 'nb-portfolio-theme'
export const THEME_EVENT = 'nb-theme-change'

export type ThemeMode = 'light' | 'dark'

export interface UseThemeResult {
  theme: ThemeMode
  isDark: boolean
  toggleTheme: () => void
}

const listeners = new Set<() => void>()
let isListening = false

function notifySubscribers(): void {
  listeners.forEach((listener) => listener())
}

function getServerSnapshot(): ThemeMode {
  return 'light'
}

function getClientSnapshot(): ThemeMode {
  if (typeof document === 'undefined') {
    return 'light'
  }
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

function getSystemTheme(): ThemeMode {
  if (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark'
  }
  return 'light'
}

function resolveClientTheme(): ThemeMode {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return 'light'
  }
  const attr = document.documentElement.dataset.theme
  if (attr === 'dark' || attr === 'light') {
    return attr
  }
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') {
      return saved
    }
  } catch {
    // Ignore storage access restriction errors
  }
  return getSystemTheme()
}

function isLocalStorageEvent(event: StorageEvent): boolean {
  if (!event.storageArea) {
    return true
  }
  try {
    return event.storageArea === window.localStorage
  } catch {
    return false
  }
}

function resolveStorageEventTheme(event: StorageEvent): ThemeMode | null {
  if (event.key === null) {
    return getSystemTheme()
  }
  if (event.key !== THEME_STORAGE_KEY) {
    return null
  }
  if (event.newValue === 'dark' || event.newValue === 'light') {
    return event.newValue
  }
  return getSystemTheme()
}

function handleThemeEvent(): void {
  notifySubscribers()
}

function handleStorageEvent(event: StorageEvent): void {
  if (typeof document === 'undefined' || !isLocalStorageEvent(event)) {
    return
  }

  const next = resolveStorageEventTheme(event)
  if (next === null) {
    return
  }

  const current = getClientSnapshot()
  if (document.documentElement.dataset.theme === next && current === next) {
    return
  }

  document.documentElement.dataset.theme = next
  if (current !== next) {
    notifySubscribers()
  }
}

function subscribe(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {}
  }

  listeners.add(onStoreChange)
  if (!isListening) {
    window.addEventListener(THEME_EVENT, handleThemeEvent)
    window.addEventListener('storage', handleStorageEvent)
    isListening = true
  }

  return () => {
    listeners.delete(onStoreChange)
    if (listeners.size === 0 && isListening) {
      window.removeEventListener(THEME_EVENT, handleThemeEvent)
      window.removeEventListener('storage', handleStorageEvent)
      isListening = false
    }
  }
}

export function useTheme(): UseThemeResult {
  const theme = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot)

  useEffect(() => {
    const resolved = resolveClientTheme()
    if (document.documentElement.dataset.theme !== resolved) {
      document.documentElement.dataset.theme = resolved
      window.dispatchEvent(new Event(THEME_EVENT))
    }
  }, [])

  const toggleTheme = useCallback(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return
    }
    const next: ThemeMode = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Ignore storage access restriction errors
    }
    window.dispatchEvent(new Event(THEME_EVENT))
  }, [])

  return {
    theme,
    isDark: theme === 'dark',
    toggleTheme,
  }
}
