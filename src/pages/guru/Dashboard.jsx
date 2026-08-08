import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ClipboardList, CalendarDays, BarChart3, CheckCircle2 } from 'lucide-react'
import PageWrapper from '@/components/layout/PageWrapper'
import StatsCard from '@/components/shared/StatsCard'
import { useAuth } from '@/hooks/useAuth'
import { dashboardApi } from '@/utils/api'

const containerVariants = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } }
const itemVariants = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }

export default function GuruDashboard() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [data, setData] = useState(null)

  useEffect(() => {
    dashboardApi.guru().then(setData).catch(() => {})
  }, [])

  const stats = data?.stats || {}
  const recentAbsensi = data?.recent_absensi || []

  const statsCards = [
    { icon: <CalendarDays size={22} />, iconBg: 'linear-gradient(135deg,#3B82F6,#1D4ED8)', value: String(stats.total_jadwal ?? '—'), label: 'Total Jadwal Mengajar' },
    { icon: <ClipboardList size={22} />, iconBg: 'linear-gradient(135deg,#8B5CF6,#6D28D9)', value: String(stats.total_sesi_bulan_ini ?? '—'), label: 'Sesi Bulan Ini' },
    { icon: <BarChart3 size={22} />, iconBg: 'linear-gradient(135deg,#14B8A6,#0D9488)', value: `${stats.rata_kehadiran ?? '—'}%`, label: 'Rata-rata Kehadiran' },
  ]

  const STATUS_COLOR = { H: 'text-green-600 bg-green-50', I: 'text-blue-600 bg-blue-50', S: 'text-amber-600 bg-amber-50', A: 'text-red-600 bg-red-50' }

  return (
    <PageWrapper breadcrumb="Dashboard">
      <div className="mb-6">
        <h1 className="font-heading font-bold text-2xl text-slate-900">Selamat Datang, {user?.nama?.split(',')[0]}</h1>
        <p className="text-sm text-slate-500 mt-1">Ringkasan aktivitas mengajar Anda</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {statsCards.map((s, i) => <StatsCard key={i} {...s} delay={i * 0.08} />)}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Input Absensi', desc: 'Catat kehadiran siswa hari ini', color: '#3B82F6', icon: <ClipboardList size={20} />, to: '/guru/absensi' },
          { label: 'Jadwal Saya', desc: 'Lihat jadwal mengajar minggu ini', color: '#8B5CF6', icon: <CalendarDays size={20} />, to: '/guru/jadwal' },
          { label: 'Laporan', desc: 'Rekap absensi kelas Anda', color: '#14B8A6', icon: <BarChart3 size={20} />, to: '/guru/laporan' },
        ].map(a => (
          <motion.button key={a.label} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} onClick={() => navigate(a.to)}
            className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-card text-left hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0" style={{ background: a.color }}>{a.icon}</div>
            <div>
              <p className="font-semibold text-slate-800 text-sm">{a.label}</p>
              <p className="text-xs text-slate-400 mt-0.5">{a.desc}</p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Recent Absensi */}
      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="font-heading font-semibold text-slate-800">Absensi Terbaru</h2>
          <button onClick={() => navigate('/guru/laporan')} className="text-sm text-primary font-medium hover:underline">Lihat Semua →</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-body">
            <thead>
              <tr className="text-left text-slate-500 text-xs bg-slate-50">
                <th className="px-6 py-3 font-semibold">Tanggal</th>
                <th className="px-4 py-3 font-semibold">Kelas</th>
                <th className="px-4 py-3 font-semibold">Mata Pelajaran</th>
                <th className="px-4 py-3 font-semibold">Hadir</th>
                <th className="px-4 py-3 font-semibold">Alpha</th>
                <th className="px-4 py-3 font-semibold">% Hadir</th>
              </tr>
            </thead>
            <motion.tbody variants={containerVariants} initial="hidden" animate="show">
              {recentAbsensi.length === 0 ? (
                <tr><td colSpan={6} className="py-10 text-center text-slate-400">Belum ada data absensi.</td></tr>
              ) : recentAbsensi.map((r, i) => (
                <motion.tr key={i} variants={itemVariants} className="hover:bg-slate-50 border-t border-slate-100">
                  <td className="px-6 py-3 text-slate-500">{r.tanggal}</td>
                  <td className="px-4 py-3 font-medium text-slate-800">{r.kelas}</td>
                  <td className="px-4 py-3 text-slate-600">{r.mapel}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 bg-green-50 text-green-700 rounded-full text-xs">{r.hadir}/{r.total}</span></td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 bg-red-50 text-red-600 rounded-full text-xs">{r.alpha}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 rounded-full" style={{ width: `${r.persen}%` }} />
                      </div>
                      <span className="text-xs text-slate-600">{r.persen}%</span>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </motion.tbody>
          </table>
        </div>
      </div>
    </PageWrapper>
  )
}
