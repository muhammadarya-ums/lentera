'use client'

import { BookOpen, Trophy, Gamepad2, History, User, BookMarked } from 'lucide-react'

const features = [
  {
    id: 1,
    title: 'Kamus',
    description: 'Cari & temukan kosakata',
    icon: BookMarked,
    bgColor: 'bg-green-100',
    iconColor: 'text-green-700',
  },
  {
    id: 2,
    title: 'Belajar',
    description: 'Materi & latihan interaktif',
    icon: BookOpen,
    bgColor: 'bg-blue-100',
    iconColor: 'text-blue-700',
  },
  {
    id: 3,
    title: 'Tantangan',
    description: 'Kuis & misi seru',
    icon: Trophy,
    bgColor: 'bg-amber-100',
    iconColor: 'text-amber-700',
  },
  {
    id: 4,
    title: 'Game',
    description: 'Bermain dengan game',
    icon: Gamepad2,
    bgColor: 'bg-purple-100',
    iconColor: 'text-purple-700',
  },
  {
    id: 5,
    title: 'Sejarah Bawean',
    description: 'Asal & asul budaya',
    icon: History,
    bgColor: 'bg-yellow-100',
    iconColor: 'text-yellow-700',
  },
  {
    id: 6,
    title: 'Profil',
    description: 'Lihat progres dan pengauan',
    icon: User,
    bgColor: 'bg-slate-100',
    iconColor: 'text-slate-700',
  },
]

export default function FeatureGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {features.map((feature) => {
        const Icon = feature.icon
        return (
          <button
            key={feature.id}
            className="flex flex-col items-center justify-center p-6 rounded-lg border border-border bg-card hover:shadow-md transition-all duration-200 active:scale-95"
          >
            <div className={`p-3 rounded-lg mb-2 ${feature.bgColor}`}>
              <Icon className={`w-6 h-6 md:w-8 md:h-8 ${feature.iconColor}`} />
            </div>
            <h3 className="text-sm md:text-base font-semibold text-foreground text-center">
              {feature.title}
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground text-center mt-1">
              {feature.description}
            </p>
          </button>
        )
      })}
    </div>
  )
}
