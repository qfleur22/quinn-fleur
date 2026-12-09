'use client'

import { useEffect, useState } from 'react'
import { GiftsQuiz } from '@/components/portfolio/gifts-quiz'

export const GiftsQuizLoader = () => {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    setIsReady(true)
  }, [])

  if (!isReady) {
    return <p className="text-lg text-white/70">Loading the quiz…</p>
  }

  return <GiftsQuiz />
}
