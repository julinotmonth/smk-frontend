import { motion } from 'framer-motion'
import { Inbox } from 'lucide-react'

export default function EmptyState({ title = 'Tidak ada data', desc = 'Belum ada data untuk ditampilkan.' }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center py-16 text-center"
    >
      <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
        <Inbox size={28} className="text-slate-400" />
      </div>
      <p className="font-heading font-semibold text-slate-600 mb-1">{title}</p>
      <p className="text-sm text-slate-400">{desc}</p>
    </motion.div>
  )
}
