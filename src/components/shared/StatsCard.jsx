import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'

/**
 * StatsCard — kartu statistik dengan icon, angka, label, dan trend badge.
 * @param {React.ReactElement} icon
 * @param {string} iconBg - CSS gradient atau warna
 * @param {string|number} value
 * @param {string} label
 * @param {string} [trend]
 * @param {boolean} [trendPositive]
 * @param {number} [delay]
 */
export default function StatsCard({ icon, iconBg, value, label, trend, trendPositive = true, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ y: -4, boxShadow: '0 8px 24px rgba(0,0,0,.10)' }}
      className="bg-white rounded-2xl p-6 shadow-card"
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
          style={{ background: iconBg }}
        >
          {icon}
        </div>
        {trend && (
          <span
            className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
              trendPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
            }`}
          >
            {trendPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {trend}
          </span>
        )}
      </div>
      <p className="font-heading font-bold text-3xl text-slate-900 mb-1">{value}</p>
      <p className="text-sm text-slate-500 font-body">{label}</p>
    </motion.div>
  )
}
