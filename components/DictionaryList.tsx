'use client'

import { useState, useMemo } from 'react'
import { dictionaryData, LanguageLevel, DictionaryWord, getWordsByLevel, searchWords } from '@/data/dictionary'
import WordCard from './WordCard'
import LevelTabs from './LevelTabs'
import { Search, Heart } from 'lucide-react'

interface DictionaryListProps {
  onWordSelect: (word: DictionaryWord) => void
}

export default function DictionaryList({ onWordSelect }: DictionaryListProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeLevel, setActiveLevel] = useState<LanguageLevel>('Semua')
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  const filteredWords = useMemo(() => {
    if (searchQuery.trim()) {
      return searchWords(searchQuery, activeLevel)
    }
    return getWordsByLevel(activeLevel)
  }, [searchQuery, activeLevel])

  const handleFavorite = (wordId: string) => {
    const newFavorites = new Set(favorites)
    if (newFavorites.has(wordId)) {
      newFavorites.delete(wordId)
    } else {
      newFavorites.add(wordId)
    }
    setFavorites(newFavorites)
  }

  return (
    <div className="w-full max-w-2xl mx-auto min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-foreground/10">
        <div className="px-4 pt-4 pb-3">
          <h1 className="text-xl font-bold text-foreground mb-4">Kamus</h1>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" size={20} />
            <input
              type="text"
              placeholder="Cari kosakata..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-muted text-foreground placeholder:text-foreground/40 border border-foreground/10 focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        {/* Level Tabs */}
        <LevelTabs activeLevel={activeLevel} onLevelChange={setActiveLevel} />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3 pb-24">
        {filteredWords.length > 0 ? (
          filteredWords.map((word) => (
            <WordCard
              key={word.id}
              word={word}
              onCardClick={onWordSelect}
              onFavoriteClick={handleFavorite}
              isFavorite={favorites.has(word.id)}
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 bg-foreground/5 rounded-full flex items-center justify-center mb-4">
              <Search className="text-foreground/30" size={32} />
            </div>
            <p className="text-foreground/60 font-medium mb-1">Tidak ada hasil</p>
            <p className="text-sm text-foreground/40">
              Coba gunakan kata kunci yang berbeda
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
