import { useEffect } from 'react'

/**
 * Loads a Google Font once, only when a page needs it.
 * `query` is the Google Fonts css2 family string, e.g. "Rubik:wght@600;700" or "Bebas+Neue".
 */
export function useGoogleFont(query: string) {
  useEffect(() => {
    const id = `gf-${query.replace(/[^a-zA-Z0-9]/g, '-')}`
    if (document.getElementById(id)) return
    const link = document.createElement('link')
    link.id = id
    link.rel = 'stylesheet'
    link.href = `https://fonts.googleapis.com/css2?family=${query}&display=swap`
    document.head.appendChild(link)
  }, [query])
}
