import { useCallback, useEffect, useState } from 'react'

const THEME_STORAGE_KEY = 'nb-portfolio-theme'
const THEME_EVENT = 'nb-theme-change'

function getInitialTheme() {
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
      document.documentElement.dataset.theme = saved
      return saved
    }
  } catch {
    // Ignore storage access restriction errors
  }
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.dataset.theme = 'dark'
    return 'dark'
  }
  document.documentElement.dataset.theme = 'light'
  return 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    const sync = () => {
      const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
      setTheme(current)
    }
    window.addEventListener(THEME_EVENT, sync)
    return () => window.removeEventListener(THEME_EVENT, sync)
  }, [])

  const toggleTheme = useCallback(() => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Ignore storage access restriction errors
    }
    setTheme(next)
    window.dispatchEvent(new Event(THEME_EVENT))
  }, [])

  return {
    theme,
    isDark: theme === 'dark',
    toggleTheme,
  }
}
