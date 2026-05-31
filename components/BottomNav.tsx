'use client'

import { Home, BookMarked, BookOpen, Trophy, History, User } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'

const navItems = [
  {
    id: 'beranda',
    label: 'Beranda',
    icon: Home,
  },
  {
    id: 'kamus',
    label: 'Kamus',
    icon: BookMarked,
  },
  {
    id: 'belajar',
    label: 'Belajar',
    icon: BookOpen,
  },
  {
    id: 'tantangan',
    label: 'Tantangan',
    icon: Trophy,
  },
  {
    id: 'sejarah',
    label: 'Sejarah',
    icon: History,
  },
  {
    id: 'profil',
    label: 'Profil',
    icon: User,
  },
]

const routeMap: Record<string, string> = {
  beranda: '/',
  kamus: '/kamus',
  belajar: '/belajar',
  tantangan: '/tantangan',
  sejarah: '/sejarah',
  profil: '/profil',
}

export default function BottomNav() {
  const [activeTab, setActiveTab] = useState('beranda')

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border">
      <div className="flex items-center justify-around h-16 md:h-20">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          const route = routeMap[item.id]

          return (
            <Link
              key={item.id}
              href={route}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center gap-1 px-3 py-2 transition-all duration-200 flex-1 h-full
                ${
                  isActive
                    ? 'text-primary border-t-2 border-t-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }
              `}
              aria-label={item.label}
            >
              <Icon className="w-5 h-5 md:w-6 md:h-6" />
              <span className="text-xs md:text-xs font-medium hidden md:inline">
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
