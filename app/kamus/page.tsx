'use client'

import { useState } from 'react'
import SearchBar from '@/components/SearchBar'
import BottomNav from '@/components/BottomNav' // <-- Navigasi bawah dipanggil di sini
import { searchWords, LanguageLevel, DictionaryWord } from '@/data/dictionary'
import { Volume2, Heart } from 'lucide-react'

export default function KamusPage() {
  const [query, setQuery] = useState('')
  const [activeLevel, setActiveLevel] = useState<LanguageLevel>('Semua')

  // Jalankan fungsi pencarian otomatis berdasarkan ketikan & filter yang aktif
  const filteredWords = searchWords(query, activeLevel)

  // Fungsi simulasi suara player
  const playAudio = (audioUrl: string) => {
    console.log(`Playing audio from: ${audioUrl}`)
    const audio = new Audio(audioUrl)
    audio.play().catch(err => console.log("Audio file belum ada di public/ folder:", err))
  }

  return (
    // 'pb-24' memastikan konten terbawah tidak terhalang oleh menu navigasi melayang
    <div className="bg-background min-h-screen pb-24">
      
      {/* 1. BAGIAN HEADER KAMUS */}
      <div className="bg-green-800 text-white p-4 flex items-center justify-between sticky top-0 z-10">
        <button onClick={() => window.history.back()} className="text-white font-bold">
          ←
        </button>
        <h1 className="text-xl font-bold">Kamus</h1>
        <Heart className="w-6 h-6 fill-current" />
      </div>

      {/* 2. COMPONENT SEARCH BAR (Sudah support anti-zoom iPhone) */}
      <SearchBar value={query} onChange={setQuery} />

      {/* 3. TOMBOL FILTER / TABS (Semua, Ragam Halus, Ragam Madya, Ragam Kasar) */}
      <div className="px-4 overflow-x-auto flex gap-2 no-scrollbar mb-6">
        {(['Semua', 'Ragam Halus', 'Ragam Madya', 'Ragam Kasar'] as LanguageLevel[]).map((level) => (
          <button
            key={level}
            onClick={() => setActiveLevel(level)} // Mengubah filter saat di-klik
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border ${
              activeLevel === level
                ? 'bg-green-800 text-white border-green-800'
                : 'bg-card text-foreground border-border hover:bg-muted'
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      {/* 4. DAFTAR KATA / CARDS (Data dhahar, mangan, ngakan, dll) */}
      <div className="px-4 space-y-4">
        {filteredWords.length > 0 ? (
          filteredWords.map((word: DictionaryWord) => (
            <div key={word.id} className="bg-card border border-border p-5 rounded-2xl shadow-sm relative">
              
              {/* Baris Atas: Judul Kata, Icon Audio, dan Badge Level */}
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl font-bold text-foreground">{word.word}</h3>
                  <button 
                    onClick={() => playAudio(word.audioUrl)}
                    className="p-1.5 rounded-full bg-muted hover:bg-muted/80 transition-colors"
                  >
                    <Volume2 className="w-5 h-5 text-muted-foreground" />
                  </button>
                </div>
                
                {/* Badge Tingkatan Bahasa */}
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  word.level === 'Halus' ? 'bg-amber-100 text-amber-800' :
                  word.level === 'Madya' ? 'bg-blue-100 text-blue-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {word.level}
                </span>
              </div>

              {/* Detail Contoh Kalimat */}
              <p className="text-sm text-muted-foreground mb-1">
                <span className="font-semibold text-foreground">Arti:</span> {word.definition}
              </p>
              <div className="mt-3 text-sm italic bg-muted/40 p-3 rounded-lg border border-border/50">
                <p className="text-foreground font-medium">{word.exampleSentence}</p>
                <p className="text-muted-foreground text-xs mt-0.5">{word.exampleTranslation}</p>
              </div>

              {/* Icon Heart di Pojok Kanan Bawah Card */}
              <button className="absolute right-5 bottom-5 text-muted-foreground hover:text-red-500 transition-colors">
                <Heart className="w-5 h-5" />
              </button>
            </div>
          ))
        ) : (
          /* Tampilan jika ketikan pencarian tidak ditemukan */
          <div className="text-center py-12 text-muted-foreground">
            Kosakata tidak ditemukan.
          </div>
        )}
      </div>

      {/* 5. MENU BOTTOM NAVIGATION (Nangkring manis di paling bawah halaman) */}
      <BottomNav />

    </div>
  )
}