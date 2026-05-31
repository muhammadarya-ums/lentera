'use client'

import { DictionaryWord } from '@/data/dictionary'
import LevelBadge from './LevelBadge'
import AudioPlayer from './AudioPlayer'
import { ArrowLeft, Heart, Volume2 } from 'lucide-react'
import { useState } from 'react'

interface WordDetailProps {
  word: DictionaryWord
  onBack: () => void
}

export default function WordDetail({ word, onBack }: WordDetailProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  const handlePlayAudio = () => {
    const audio = new Audio(word.audioUrl)
    audio.play().catch(err => console.log('Audio play error:', err))
  }

  return (
    <div className="w-full max-w-2xl mx-auto min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-foreground/10">
        <div className="flex items-center justify-between px-4 py-4">
          <button
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center hover:bg-foreground/5 rounded-lg transition-colors"
          >
            <ArrowLeft size={24} className="text-primary" />
          </button>
          <h1 className="text-lg font-bold text-foreground">Kamus</h1>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="w-10 h-10 flex items-center justify-center hover:bg-red-50 rounded-lg transition-colors"
          >
            <Heart
              size={24}
              className={isFavorite ? 'text-red-500 fill-red-500' : 'text-foreground/40'}
            />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6 pb-8">
        {/* Word Title Section */}
        <div className="mt-4">
          <div className="flex items-end gap-4 mb-4">
            <h2 className="text-5xl font-bold text-foreground">{word.word}</h2>
            <button
              onClick={handlePlayAudio}
              className="w-12 h-12 rounded-full bg-primary/10 hover:bg-primary/20 text-primary flex items-center justify-center transition-colors mb-1"
            >
              <Volume2 size={24} />
            </button>
          </div>
          <p className="text-sm text-foreground/60 mb-3">Pengucapan: {word.pronunciation}</p>
          <LevelBadge level={word.level} size="md" />
        </div>

        {/* Definition */}
        <div>
          <h3 className="text-sm font-bold text-foreground/60 uppercase tracking-wide mb-2">
            Arti
          </h3>
          <p className="text-lg text-foreground leading-relaxed">{word.definition}</p>
        </div>

        {/* Example Sentences */}
        <div>
          <h3 className="text-sm font-bold text-foreground/60 uppercase tracking-wide mb-3">
            Contoh Kalimat
          </h3>
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-foreground font-medium mb-2">{word.exampleSentence}</p>
            <p className="text-sm text-foreground/60 italic">{word.exampleTranslation}</p>
          </div>
        </div>

        {/* Audio Player */}
        <div>
          <h3 className="text-sm font-bold text-foreground/60 uppercase tracking-wide mb-3">
            Pelafalan
          </h3>
          <AudioPlayer
            audioUrl={word.audioUrl}
            title="Dengarkan Pelafalan"
            subtitle="Penutur Asli"
          />
        </div>

        {/* Related Words */}
        {word.relatedWords.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-foreground/60 uppercase tracking-wide mb-3">
              Kata Terkait
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {word.relatedWords.map((relatedWord) => (
                <div
                  key={relatedWord}
                  className="bg-white border border-foreground/10 rounded-lg p-3 hover:border-primary/30 transition-colors cursor-pointer"
                >
                  <p className="font-medium text-foreground">{relatedWord}</p>
                  <p className="text-xs text-foreground/50">Lihat selengkapnya</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Learning Tips Card */}
        <div className="mt-8 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-6">
          <div className="flex gap-3">
            <div className="text-3xl">🏝️</div>
            <div>
              <h4 className="font-bold text-foreground mb-1">Tahukah kamu?</h4>
              <p className="text-sm text-foreground/70">
                Bahasa Bawean memiliki tingkatan ragam yang didasarkan dengan lawan bicara dan situasi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
