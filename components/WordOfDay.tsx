'use client'

import { Volume2 } from 'lucide-react'

export default function WordOfDay() {
  const handleAudioPlay = () => {
    // Audio play functionality
    console.log('Playing audio for word')
  }

  return (
    <div className="space-y-3">
      <h2 className="text-base md:text-lg font-bold text-foreground">
        Kata Hari Ini
      </h2>

      <div className="bg-card border border-border rounded-lg p-6 space-y-4">
        {/* Word and Audio Button */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-primary">
              Abhento
            </h3>
            <p className="text-sm text-muted-foreground">(bermulung)</p>
          </div>
          <button
            onClick={handleAudioPlay}
            className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground transition-colors flex-shrink-0"
            aria-label="Play audio"
          >
            <Volume2 className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>

        {/* Definition */}
        <div className="space-y-2">
          <p className="text-sm md:text-base text-foreground leading-relaxed">
            Kauh abhento nang market. (Saya bermulung ke pasar.)
          </p>
          <p className="text-xs md:text-sm text-muted-foreground">
            Lihat contoh dalam percakapan harian:
          </p>
        </div>

        {/* Examples */}
        <div className="bg-muted/50 rounded-lg p-3 space-y-2">
          <p className="text-xs md:text-sm text-foreground font-medium">
            Contoh Penggunaan:
          </p>
          <p className="text-xs md:text-sm text-muted-foreground">
            &quot;Nang abhento ke pasar, dapat bunga cemunik.&quot;
          </p>
        </div>
      </div>
    </div>
  )
}
