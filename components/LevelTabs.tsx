'use client'

import { LanguageLevel } from '@/data/dictionary'
import { useRef, useEffect, useState } from 'react'

interface LevelTabsProps {
  activeLevel: LanguageLevel
  onLevelChange: (level: LanguageLevel) => void
}

const levels: LanguageLevel[] = ['Semua', 'Ragam Halus', 'Ragam Madya', 'Ragam Kasar']

export default function LevelTabs({ activeLevel, onLevelChange }: LevelTabsProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = () => {
    const container = scrollContainerRef.current
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0)
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 10
      )
    }
  }

  useEffect(() => {
    checkScroll()
    const container = scrollContainerRef.current
    container?.addEventListener('scroll', checkScroll)
    window.addEventListener('resize', checkScroll)

    return () => {
      container?.removeEventListener('scroll', checkScroll)
      window.removeEventListener('resize', checkScroll)
    }
  }, [])

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current
    if (container) {
      const scrollAmount = 200
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  return (
    <div className="relative bg-white border-b border-foreground/10">
      <div
        ref={scrollContainerRef}
        className="flex gap-6 px-4 overflow-x-auto scrollbar-hide"
      >
        {levels.map((level) => (
          <button
            key={level}
            onClick={() => onLevelChange(level)}
            className={`py-3 px-1 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
              activeLevel === level
                ? 'text-primary border-b-primary'
                : 'text-foreground/60 border-b-transparent hover:text-foreground'
            }`}
          >
            {level}
          </button>
        ))}
      </div>
    </div>
  )
}
