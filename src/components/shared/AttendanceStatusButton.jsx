import { motion } from 'framer-motion'

const STATUS_CONFIG = {
  H: { label: 'H', bg: '#DCFCE7', text: '#16A34A', activeBg: '#22C55E' },
  I: { label: 'I', bg: '#DBEAFE', text: '#1D4ED8', activeBg: '#3B82F6' },
  S: { label: 'S', bg: '#FEF3C7', text: '#B45309', activeBg: '#F59E0B' },
  A: { label: 'A', bg: '#FEE2E2', text: '#B91C1C', activeBg: '#EF4444' },
}

/**
 * AttendanceStatusButton — tombol bulat status absensi per siswa.
 */
export default function AttendanceStatusButton({ status, selected, onSelect }) {
  const cfg = STATUS_CONFIG[status]

  return (
    <motion.button
      whileTap={{ scale: 0.85 }}
      animate={selected ? { scale: 1.1 } : { scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      onClick={() => onSelect(status)}
      aria-label={`Status ${status}`}
      aria-pressed={selected}
      style={{
        width: 36, height: 36,
        borderRadius: '50%',
        background: selected ? cfg.activeBg : cfg.bg,
        color: selected ? '#fff' : cfg.text,
        border: 'none',
        cursor: 'pointer',
        fontSize: 13,
        fontWeight: 700,
        fontFamily: 'var(--font-body)',
        boxShadow: selected ? `0 2px 8px ${cfg.activeBg}66` : 'none',
        transition: 'background 0.15s, color 0.15s',
      }}
    >
      {cfg.label}
    </motion.button>
  )
}
