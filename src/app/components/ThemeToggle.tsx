'use client'

import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    console.log('Dark Mode:', dark)
  }, [dark])

  return (
    <button onClick={() => setDark(!dark)} className="p-2 rounded-4xl bg-gray-200 dark:bg-gray-700">
      {dark ? '☀️ Light Mode' : '🌙 Dark Mode'}
    </button>
  )
}
