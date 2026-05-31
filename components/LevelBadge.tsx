import { WordLevel } from '@/data/dictionary'

interface LevelBadgeProps {
  level: WordLevel
  size?: 'sm' | 'md' | 'lg'
}

export default function LevelBadge({ level, size = 'md' }: LevelBadgeProps) {
  const baseClasses = 'font-semibold rounded-full text-center'
  
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base',
  }

  const levelClasses = {
    'Halus': 'bg-yellow-100 text-yellow-800',
    'Madya': 'bg-blue-100 text-blue-800',
    'Kasar': 'bg-red-100 text-red-800',
  }

  return (
    <span className={`${baseClasses} ${sizeClasses[size]} ${levelClasses[level]}`}>
      {level}
    </span>
  )
}
