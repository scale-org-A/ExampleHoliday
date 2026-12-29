import React from 'react'

interface AvatarProps {
  name?: string
  src?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  online?: boolean
}

const sizeClass = { sm: 'w-7 h-7 text-[10px]', md: 'w-9 h-9 text-xs', lg: 'w-11 h-11 text-sm', xl: 'w-14 h-14 text-base' }
const colors = [
  'bg-blue-100 text-blue-700', 'bg-green-100 text-green-700',
  'bg-purple-100 text-purple-700', 'bg-amber-100 text-amber-700',
  'bg-rose-100 text-rose-700', 'bg-teal-100 text-teal-700',
  'bg-indigo-100 text-indigo-700', 'bg-orange-100 text-orange-700',
]

function getInitials(name = ''): string {
  return name.split(' ').map(n => n[0] || '').join('').toUpperCase().slice(0, 2) || '?'
}

function getColor(name = ''): string {
  const idx = (name.charCodeAt(0) || 0) % colors.length
  return colors[idx]
}

export function Avatar({ name, src, size = 'md', className = '', online }: AvatarProps) {
  const initials = getInitials(name)
  const colorClass = getColor(name)

  return (
    <div className={`relative shrink-0 ${sizeClass[size]} ${className}`}>
      {src ? (
        <img
          src={src.startsWith('http') || src.startsWith('/') ? src : `/api/v1/uploads/${src}`}
          alt={name}
          className={`${sizeClass[size]} rounded-full object-cover ring-2 ring-white`}
        />
      ) : (
        <div className={`${sizeClass[size]} rounded-full flex items-center justify-center font-semibold ring-2 ring-white ${colorClass}`}>
          {initials}
        </div>
      )}
      {online !== undefined && (
        <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-white ${online ? 'bg-green-500' : 'bg-surface-300'}`} />
      )}
    </div>
  )
}
