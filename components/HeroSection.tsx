'use client'

import Image from 'next/image'

export default function HeroSection() {
  return (
    <div className="relative w-full h-64 md:h-80 bg-gradient-to-b from-primary/20 to-secondary/20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-primary/30 via-secondary/20 to-transparent"
        style={{
          backgroundImage: `linear-gradient(135deg, #2d5016 0%, #5a8c3a 25%, #4a7c2f 50%, #3d6b28 75%, #2d5016 100%)`
        }}
      />

      {/* Decorative Mountains & Water */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-primary/40 to-transparent" />

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col justify-between h-full p-6 md:p-8">
        {/* Top Text */}
        <div className="space-y-2">
          <p className="text-sm md:text-base font-semibold text-white">
            Merangi Ragam Halus
          </p>
          <p className="text-sm md:text-base font-semibold text-white">
            Bahasa Bawean
          </p>
        </div>

        {/* Bottom Text */}
        <div className="space-y-2">
          <p className="text-xs md:text-sm text-white/90 leading-relaxed">
            Assalamu&apos;alaikum, Sampurasun! 👋
          </p>
          <p className="text-xs md:text-sm text-white/90 font-medium">
            Belajar bahasa Bawean yuk, menghargai budaya menghargai identitas.
          </p>
        </div>
      </div>
    </div>
  )
}
