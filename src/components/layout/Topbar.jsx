import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, Bell, CheckCheck, Trash2, ClipboardCheck, UserPlus, AlertCircle, Info } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { getInitials, stringToColor } from '@/utils/helpers'

// ── Data notifikasi awal (simulasi) ──────────────────────────────
const INITIAL_NOTIFS = [
  {
    id: 1, read: false,
    type: 'absensi',
    icon: ClipboardCheck,
    iconBg: '#DCFCE7', iconColor: '#16A34A',
    title: 'Absensi belum diisi',
    desc: 'XI RPL 1 · Pemrograman Web belum diisi hari ini.',
    time: '08.30',
  },
  {
    id: 2, read: false,
    type: 'siswa',
    icon: UserPlus,
    iconBg: '#DBEAFE', iconColor: '#1D4ED8',
    title: 'Siswa baru ditambahkan',
    desc: 'Andi Pratama berhasil didaftarkan ke kelas X RPL 1.',
    time: '07.15',
  },
  {
    id: 3, read: false,
    type: 'peringatan',
    icon: AlertCircle,
    iconBg: '#FEF3C7', iconColor: '#B45309',
    title: 'Tingkat alpha tinggi',
    desc: 'Kelas XI TKJ 1 memiliki alpha >20% minggu ini.',
    time: 'Kemarin',
  },
  {
    id: 4, read: true,
    type: 'info',
    icon: Info,
    iconBg: '#F3E8FF', iconColor: '#7C3AED',
    title: 'Laporan bulanan tersedia',
    desc: 'Rekap absensi bulan Mei 2025 sudah dapat diunduh.',
    time: '2 hari lalu',
  },
  {
    id: 5, read: true,
    type: 'absensi',
    icon: ClipboardCheck,
    iconBg: '#DCFCE7', iconColor: '#16A34A',
    title: 'Absensi berhasil disimpan',
    desc: 'X RPL 2 · Basis Data · 28 siswa tercatat.',
    time: '3 hari lalu',
  },
]

export default function Topbar({ onMenuClick, breadcrumb = 'Dashboard' }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [notifs, setNotifs] = useState(INITIAL_NOTIFS)
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  const unreadCount = notifs.filter(n => !n.read).length

  // Tutup dropdown jika klik di luar
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const markAllRead = () => setNotifs(n => n.map(x => ({ ...x, read: true })))
  const markRead = (id) => setNotifs(n => n.map(x => x.id === id ? { ...x, read: true } : x))
  const deleteNotif = (id, e) => {
    e.stopPropagation()
    setNotifs(n => n.filter(x => x.id !== id))
  }

  const profilPath = user?.role === 'admin' ? '/admin/profil' : '/guru/profil'

  return (
    <header
      className="h-16 flex items-center px-4 md:px-6 gap-4 sticky top-0 z-30"
      style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}
    >
      {/* Hamburger */}
      <button onClick={onMenuClick} aria-label="Buka menu"
        className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors">
        <Menu size={20} />
      </button>

      {/* Breadcrumb */}
      <div className="flex-1">
        <p className="text-sm font-body">
          <span className="text-slate-600 font-medium">{breadcrumb}</span>
        </p>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2" ref={ref}>

        {/* ── Bell Button ── */}
        <div className="relative">
          <button
            onClick={() => setOpen(v => !v)}
            aria-label={`Notifikasi${unreadCount > 0 ? `, ${unreadCount} belum dibaca` : ''}`}
            className={`relative p-2 rounded-xl transition-colors ${open ? 'bg-blue-50 text-primary' : 'text-slate-500 hover:bg-slate-100'}`}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                className="absolute top-1 right-1 min-w-[16px] h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-[9px] font-bold px-0.5"
              >
                {unreadCount > 9 ? '9+' : unreadCount}
              </motion.span>
            )}
          </button>

          {/* ── Dropdown Panel ── */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-[340px] bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50"
              >
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <h3 className="font-heading font-semibold text-slate-800 text-sm">Notifikasi</h3>
                    {unreadCount > 0 && (
                      <span className="px-1.5 py-0.5 bg-red-100 text-red-600 rounded-full text-[10px] font-bold">
                        {unreadCount} baru
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllRead}
                      className="flex items-center gap-1 text-xs text-primary hover:text-primary-dark font-medium transition-colors"
                    >
                      <CheckCheck size={13} /> Tandai semua dibaca
                    </button>
                  )}
                </div>

                {/* List */}
                <div className="max-h-[360px] overflow-y-auto divide-y divide-slate-50">
                  {notifs.length === 0 ? (
                    <div className="py-12 text-center">
                      <Bell size={28} className="text-slate-200 mx-auto mb-2" />
                      <p className="text-sm text-slate-400">Tidak ada notifikasi</p>
                    </div>
                  ) : notifs.map(n => {
                    const Icon = n.icon
                    return (
                      <motion.div
                        key={n.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => markRead(n.id)}
                        className={`flex items-start gap-3 px-4 py-3 cursor-pointer group transition-colors ${
                          n.read ? 'hover:bg-slate-50' : 'bg-blue-50/50 hover:bg-blue-50'
                        }`}
                      >
                        {/* Icon */}
                        <div className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center mt-0.5"
                          style={{ background: n.iconBg }}>
                          <Icon size={16} style={{ color: n.iconColor }} />
                        </div>

                        {/* Text */}
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm leading-tight mb-0.5 ${n.read ? 'text-slate-600' : 'text-slate-800 font-semibold'}`}>
                            {n.title}
                          </p>
                          <p className="text-xs text-slate-400 leading-snug">{n.desc}</p>
                          <p className="text-[10px] text-slate-300 mt-1">{n.time}</p>
                        </div>

                        {/* Unread dot + delete */}
                        <div className="flex flex-col items-end gap-2 flex-shrink-0">
                          {!n.read && (
                            <span className="w-2 h-2 rounded-full bg-primary mt-1" />
                          )}
                          <button
                            onClick={(e) => deleteNotif(n.id, e)}
                            aria-label="Hapus notifikasi"
                            className="opacity-0 group-hover:opacity-100 p-1 text-slate-300 hover:text-red-400 transition-all rounded"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </motion.div>
                    )
                  })}
                </div>

                {/* Footer */}
                {notifs.length > 0 && (
                  <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50">
                    <button
                      onClick={() => { setNotifs([]); }}
                      className="text-xs text-slate-400 hover:text-red-500 transition-colors w-full text-center"
                    >
                      Hapus semua notifikasi
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Avatar — klik ke profil */}
        <button
          onClick={() => { navigate(profilPath); setOpen(false) }}
          aria-label="Lihat profil"
          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold hover:opacity-90 transition-opacity ring-2 ring-transparent hover:ring-blue-200"
          style={{ background: stringToColor(user?.nama || '') }}
          title={user?.nama}
        >
          {getInitials(user?.nama || 'U')}
        </button>
      </div>
    </header>
  )
}