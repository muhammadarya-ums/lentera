'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import SearchBar from '@/components/SearchBar'
import FeatureGrid from '@/components/FeatureGrid'
import WordOfDay from '@/components/WordOfDay'
import Leaderboard from '@/components/Leaderboard'
import BottomNav from '@/components/BottomNav'

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  
  // 🛠️ TAMBAHKAN STATE INI BIAR SEARCH BAR DI BERANDA GAK ERROR
  const [homeSearch, setHomeSearch] = useState('')

  return (
    <div className="bg-background min-h-screen flex flex-col pb-20">
      {/* Header */}
      <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Hero Section */}
        <HeroSection />

        {/* 🛠️ UBAH BAGIAN INI: Masukin props value dan onChange-nya */}
        <SearchBar value={homeSearch} onChange={setHomeSearch} />

        {/* Feature Grid */}
        <div className="px-4 py-6">
          <FeatureGrid />
        </div>

        {/* Word of Day */}
        <div className="px-4 py-4">
          <WordOfDay />
        </div>

        {/* Leaderboard */}
        <div className="px-4 py-4">
          <Leaderboard />
        </div>
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  )
}