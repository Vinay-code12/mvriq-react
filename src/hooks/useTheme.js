import { useState, useEffect } from 'react'
import { DARK, LIGHT } from '../lib/theme'

export function useTheme() {
  const [dark, setDark] = useState(true)

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.remove('light')
    } else {
      root.classList.add('light')
    }
  }, [dark])

  const t = dark ? DARK : LIGHT
  const toggle = () => setDark((v) => !v)

  return { dark, t, toggle }
}
