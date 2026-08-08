import { NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, Layers,
  ClipboardList, Settings, LogOut, X, CalendarDays, UserCircle,
  ClipboardCheck,
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { getInitials, stringToColor } from '@/utils/helpers'
import logoSMK from './logo-smk.png'


const adminMenu = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/siswa',     icon: Users,            label: 'Data Siswa' },
  { to: '/admin/guru',      icon: GraduationCap,    label: 'Data Guru' },
  { to: '/admin/kelas',     icon: BookOpen,         label: 'Data Kelas' },
  { to: '/admin/jurusan',   icon: Layers,           label: 'Data Jurusan' },
  { to: '/admin/laporan',   icon: ClipboardList,    label: 'Laporan Absensi' },
  { to: '/admin/pengaturan',icon: Settings,         label: 'Pengaturan' },
]

const guruMenu = [
  { to: '/guru/dashboard',  icon: LayoutDashboard,  label: 'Dashboard' },
  { to: '/guru/absensi',    icon: ClipboardCheck,   label: 'Input Absensi' },
  { to: '/guru/laporan',    icon: ClipboardList,    label: 'Rekap Absensi' },
  { to: '/guru/jadwal',     icon: CalendarDays,     label: 'Jadwal Mengajar' },
  { to: '/guru/profil',     icon: UserCircle,       label: 'Profil Saya' },
]

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const menu = user?.role === 'admin' ? adminMenu : guruMenu

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const content = (
    <div className="flex flex-col h-full" style={{ background: 'var(--color-sidebar-bg)' }}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
        <img src={logoSMK} alt="Logo SMK" className="w-9 h-9 object-contain flex-shrink-0" />
        <div>
          <p className="text-white font-heading font-bold text-sm leading-tight">SMK Absensi</p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>Angkasa Mojosari</p>
        </div>
        {/* Close btn mobile */}
        <button onClick={onClose} className="ml-auto lg:hidden text-slate-400 hover:text-white">
          <X size={18} />
        </button>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {menu.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-body transition-all duration-150 ${
                isActive
                  ? 'bg-primary-dark text-white'
                  : 'text-slate-400 hover:bg-[#1E293B] hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={16} className={isActive ? 'text-blue-300' : ''} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-2 py-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
            style={{ background: stringToColor(user?.nama || '') }}
          >
            {getInitials(user?.nama || 'U')}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-[13px] font-medium truncate">{user?.nama}</p>
            <p className="text-[11px]" style={{ color: '#64748B' }}>
              {user?.role === 'admin' ? 'Administrator' : 'Guru'}
            </p>
          </div>
          <button
            onClick={handleLogout}
            aria-label="Keluar"
            className="text-slate-500 hover:text-red-400 transition-colors"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:flex flex-col w-[260px] flex-shrink-0 h-screen sticky top-0">
        {content}
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={onClose}
            />
            <motion.div
              initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 h-full w-[260px] z-50 lg:hidden"
            >
              {content}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}