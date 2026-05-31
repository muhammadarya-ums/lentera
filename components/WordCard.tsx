'use client'

import { DictionaryWord } from '@/data/dictionary'
import LevelBadge from './LevelBadge'
import { Heart, Volume2 } from 'lucide-react'
import { useState } from 'react'

interface WordCardProps {
  word: DictionaryWord
  onCardClick: (word: DictionaryWord) => void
  onFavoriteClick?: (wordId: string) => void
  isFavorite?: boolean
}

export default function WordCard({
  word,
  onCardClick,
  onFavoriteClick,
  isFavorite = false,
}: WordCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const handlePlayAudio = (e: React.MouseEvent) => {
    e.stopPropagation()
    const audio = new Audio(word.audioUrl)
    audio.play().catch(err => console.log('Audio play error:', err))
  }

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation()
    onFavoriteClick?.(word.id)
  }

  return (
    <div
      onClick={() => onCardClick(word)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bg-white border border-foreground/10 rounded-2xl p-4 cursor-pointer transition-all duration-200 hover:shadow-md hover:border-primary/30"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-foreground mb-2">{word.word}</h3>
          <LevelBadge level={word.level} size="sm" />
        </div>
        <div className="flex gap-2">
          <button
            onClick={handlePlayAudio}
            className="flex-shrink-0 w-9 h-9 rounded-full bg-foreground/10 hover:bg-primary/20 text-primary flex items-center justify-center transition-colors"
            title="Dengarkan"
          >
            <Volume2 size={18} />
          </button>
          <button
            onClick={handleFavorite}
            className="flex-shrink-0 w-9 h-9 rounded-full bg-foreground/10 hover:bg-red-100 text-foreground/40 hover:text-red-500 flex items-center justify-center transition-colors"
            title="Tambah ke favorit"
          >
            <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm text-foreground/60 font-medium">Contoh kalimat:</p>
        <p className="text-sm text-foreground/80">{word.exampleSentence}</p>
        <p className="text-xs text-foreground/50 italic">{word.exampleTranslation}</p>
      </div>
    </div>
  )
}
