'use client'

import { ChevronRight } from 'lucide-react'

const leaderboardData = [
  {
    rank: 1,
    name: 'Dewi Ananda',
    xp: '1250 XP',
    xpColor: 'text-amber-500',
  },
  {
    rank: 2,
    name: 'Budi Santoso',
    xp: '980 XP',
    xpColor: 'text-slate-400',
  },
  {
    rank: 3,
    name: 'Siti Nurhaliza',
    xp: '765 XP',
    xpColor: 'text-orange-600',
  },
]

export default function Leaderboard() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base md:text-lg font-bold text-foreground">
          Peringkat Mingguan
        </h2>
        <button className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors">
          Lihat semua <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-2">
        {leaderboardData.map((item) => (
          <div
            key={item.rank}
            className="flex items-center justify-between p-3 bg-card border border-border rounded-lg hover:shadow-sm transition-shadow"
          >
            <div className="flex items-center gap-3">
              <div className={`flex items-center justify-center w-6 h-6 md:w-8 md:h-8 rounded-full font-bold text-white text-sm
                ${item.rank === 1 ? 'bg-amber-500' : item.rank === 2 ? 'bg-slate-400' : 'bg-orange-600'}
              `}>
                {item.rank}
              </div>
              <span className="text-sm md:text-base font-medium text-foreground">
                {item.name}
              </span>
            </div>
            <span className={`text-sm md:text-base font-semibold ${item.xpColor}`}>
              {item.xp}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
