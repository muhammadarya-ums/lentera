'use client'

import { Search } from 'lucide-react'

// Kita definisikan tipe data props yang wajib diterima oleh SearchBar
interface SearchBarProps {
  value: string
  onChange: (val: string) => void
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="px-4 md:px-6 py-4">
      <div className="relative w-full">
        <input
          type="text"
          placeholder="Cari kosakata..."
          value={value} // Sekarang nilainya dikontrol oleh halaman Kamus
          onChange={(e) => onChange(e.target.value)} // Mengirimkan ketikan ke halaman Kamus
          // Sudah ditambah text-base biar iPhone gak auto-zoom
          className="w-full px-4 py-3 pl-4 pr-12 text-base rounded-full border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
        />
        <button
          className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground transition-colors"
          aria-label="Search"
          type="button"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}