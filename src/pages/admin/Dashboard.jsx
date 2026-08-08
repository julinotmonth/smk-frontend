import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Users2, GraduationCap, BookOpen, Layers, Pencil, Trash2, Plus, ClipboardList, UserPlus, Printer } from 'lucide-react'
import PageWrapper from '@/components/layout/PageWrapper'
import StatsCard from '@/components/shared/StatsCard'
import { dashboardApi } from '@/utils/api'
import { getInitials, stringToColor } from '@/utils/helpers'

const containerVariants = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } }
const itemVariants = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.25 } } }

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [dashData, setDashData] = useState(null)
  const [page, setPage] = useState(1)
  const perPage = 5

  useEffect(() => {
    dashboardApi.admin().then(setDashData).catch(() => {})
  }, [])

  const siswa = dashData?.recent_siswa || []
  const paged = siswa.slice((page - 1) * perPage, page * perPage)
  const totalPages = Math.ceil(siswa.length / perPage)
  const stats = dashData?.stats || {}

  const statsCards = [
    { icon: <Users2 size={22} />, iconBg: 'linear-gradient(135deg,#3B82F6,#1D4ED8)', value: String(stats.total_siswa || '—'), label: 'Total Siswa Aktif', trendPositive: true },
    { icon: <GraduationCap size={22} />, iconBg: 'linear-gradient(135deg,#8B5CF6,#6D28D9)', value: String(stats.total_guru || '—'), label: 'Guru Terdaftar' },
    { icon: <BookOpen size={22} />, iconBg: 'linear-gradient(135deg,#F59E0B,#D97706)', value: String(stats.total_kelas || '—'), label: 'Kelas Aktif' },
    { icon: <Layers size={22} />, iconBg: 'linear-gradient(135deg,#14B8A6,#0D9488)', value: String(stats.total_jurusan || '—'), label: 'Program Keahlian' },
  ]

  const quickActions = [
    { label: 'Tambah Siswa', icon: <UserPlus size={18} />, to: '/admin/siswa', color: '#3B82F6' },
    { label: 'Tambah Guru', icon: <Plus size={18} />, to: '/admin/guru', color: '#6D28D9' },
    { label: 'Lihat Absensi', icon: <ClipboardList size={18} />, to: '/admin/laporan', color: '#0D9488' },
    { label: 'Cetak Laporan', icon: <Printer size={18} />, to: '/admin/laporan', color: '#D97706' },
  ]

  return (
    <PageWrapper breadcrumb="Dashboard">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {statsCards.map((s, i) => <StatsCard key={i} {...s} delay={i * 0.08} />)}
      </div>

      <div className="bg-white rounded-2xl shadow-card overflow-hidden mb-6">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="font-heading font-semibold text-slate-800">Data Siswa Terbaru</h2>
          <button onClick={() => navigate('/admin/siswa')} className="text-sm text-primary font-medium hover:underline">Lihat Semua →</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-body">
            <thead>
              <tr className="text-left text-slate-500 text-xs bg-slate-50">
                <th className="px-6 py-3 font-semibold">No</th>
                <th className="px-4 py-3 font-semibold">Nama Siswa</th>
                <th className="px-4 py-3 font-semibold">NIS</th>
                <th className="px-4 py-3 font-semibold">Kelas</th>
                <th className="px-4 py-3 font-semibold">Jurusan</th>
                <th className="px-4 py-3 font-semibold">Aksi</th>
              </tr>
            </thead>
            <motion.tbody variants={containerVariants} initial="hidden" animate="show">
              {paged.map((s, i) => (
                <motion.tr key={s.id} variants={itemVariants} className="hover:bg-slate-50 border-t border-slate-100">
                  <td className="px-6 py-3 text-slate-500">{(page - 1) * perPage + i + 1}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0" style={{ background: stringToColor(s.nama) }}>{getInitials(s.nama)}</div>
                      <span className="font-medium text-slate-800">{s.nama}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{s.nis}</td>
                  <td className="px-4 py-3 text-slate-700">{s.kelas}</td>
                  <td className="px-4 py-3 text-slate-500">{s.jurusan}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => navigate('/admin/siswa')} className="p-1.5 text-primary hover:bg-blue-50 rounded-lg transition-colors"><Pencil size={14} /></button>
                      <button className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </motion.tr>
              ))}
              {paged.length === 0 && (
                <tr><td colSpan={6} className="py-10 text-center text-slate-400">Memuat data...</td></tr>
              )}
            </motion.tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 text-sm text-slate-500">
          <span>Menampilkan {Math.min((page - 1) * perPage + 1, siswa.length)}–{Math.min(page * perPage, siswa.length)} dari {siswa.length} siswa</span>
          <div className="flex items-center gap-1">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">‹</button>
            {[...Array(Math.min(totalPages, 3))].map((_, i) => (
              <button key={i} onClick={() => setPage(i + 1)}
                className={`px-3 py-1 rounded-lg border transition-colors ${page === i + 1 ? 'bg-primary text-white border-primary' : 'border-slate-200 hover:bg-slate-50'}`}>{i + 1}</button>
            ))}
            <button disabled={page === totalPages || totalPages === 0} onClick={() => setPage(p => p + 1)} className="px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed">›</button>
          </div>
        </div>
      </div>

      <div>
        <h2 className="font-heading font-semibold text-slate-800 mb-3">Aksi Cepat</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions.map(a => (
            <motion.button key={a.label} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} onClick={() => navigate(a.to)}
              className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-card text-sm font-medium text-slate-700 hover:shadow-md transition-all">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white flex-shrink-0" style={{ background: a.color }}>{a.icon}</div>
              {a.label}
            </motion.button>
          ))}
        </div>
      </div>
    </PageWrapper>
  )
}
