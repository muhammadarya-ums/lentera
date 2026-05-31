'use client'

import { Menu, Bell, Lamp } from 'lucide-react'

interface HeaderProps {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}

export default function Header({ sidebarOpen, setSidebarOpen }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-background border-b border-border flex items-center justify-between px-4 py-3 md:px-6 md:py-4">
      {/* Left: Hamburger Menu */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="flex items-center justify-center p-2 hover:bg-muted rounded-lg transition-colors"
        aria-label="Toggle menu"
      >
        <Menu className="w-6 h-6 text-foreground" />
      </button>

      {/* Center: Logo & Title */}
      <div className="flex items-center gap-2 flex-1 justify-center">
        <Lamp className="w-6 h-6 text-primary" />
        <h1 className="text-lg md:text-xl font-bold text-foreground text-center">
          Lentera Abhesa
        </h1>
      </div>

      {/* Right: Notification Icon */}
      <button
        className="relative flex items-center justify-center p-2 hover:bg-muted rounded-lg transition-colors"
        aria-label="Notifications"
      >
        <Bell className="w-6 h-6 text-foreground" />
        <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
      </button>
    </header>
  )
}
