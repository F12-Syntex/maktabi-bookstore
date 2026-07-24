import { useEffect, useState } from 'react'

/** Phone layout below 720px: bottom docks, notch, scan enabled. */
export const PHONE_MAX = 719

export function useIsPhone(): boolean {
  const query = `(max-width: ${PHONE_MAX}px)`
  const [isPhone, setIsPhone] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  )

  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = (e: MediaQueryListEvent) => setIsPhone(e.matches)
    mql.addEventListener('change', onChange)
    setIsPhone(mql.matches)
    return () => mql.removeEventListener('change', onChange)
  }, [query])

  return isPhone
}
