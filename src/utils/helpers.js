import { format } from 'date-fns'
import { id } from 'date-fns/locale'

export const formatDate = (date = new Date()) =>
  format(date, 'EEEE, dd MMMM yyyy', { locale: id })

export const formatDateShort = (date = new Date()) =>
  format(date, 'dd MMM yyyy', { locale: id })

/** Generate background color from string (for avatars) */
export const stringToColor = (str = '') => {
  const colors = [
    '#3B82F6','#8B5CF6','#EC4899','#14B8A6','#F59E0B',
    '#EF4444','#10B981','#6366F1','#F97316','#06B6D4',
  ]
  let hash = 0
  for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash)
  return colors[Math.abs(hash) % colors.length]
}

/** Get initials from full name */
export const getInitials = (name = '') =>
  name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()

export const getStatusColor = (persen) => {
  if (persen >= 80) return 'bg-green-100 text-green-700'
  if (persen >= 60) return 'bg-yellow-100 text-yellow-700'
  return 'bg-red-100 text-red-700'
}

export const HARI_INI = new Date().toLocaleDateString('id-ID', { weekday: 'long' })
