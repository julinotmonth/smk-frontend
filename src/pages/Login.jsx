import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Lock, Eye, EyeOff, AlertCircle, BookOpen, BarChart3, FileText } from 'lucide-react'
import useAuthStore from '@/store/authStore'
import { authApi } from '@/utils/api'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuthStore()

  const [role, setRole] = useState('admin')
  const [form, setForm] = useState({ identifier: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [shaking, setShaking] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.identifier.trim()) {
      setError(role === 'admin' ? 'Username tidak boleh kosong.' : 'NIP tidak boleh kosong.')
      triggerShake(); return
    }
    if (form.password.length < 6) {
      setError('Password minimal 6 karakter.')
      triggerShake(); return
    }

    setLoading(true)
    try {
      const result = await authApi.login(role, form.identifier, form.password)
      if (!result || !result.token || !result.user) {
        throw new Error('Response tidak valid dari server')
      }
      login(result.user, result.token)
      const dest = result.user.role === 'admin' ? '/admin/dashboard' : '/guru/dashboard'
      navigate(dest, { replace: true })
    } catch (err) {
      console.error('Login error:', err)
      setError(err.message || 'Username/NIP atau password salah.')
      triggerShake()
    } finally {
      setLoading(false)
    }
  }

  const triggerShake = () => {
    setShaking(true)
    setTimeout(() => setShaking(false), 600)
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Panel */}
      <div
        className="lg:w-1/2 flex flex-col justify-center items-center px-8 py-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(145deg,#0F172A 0%,#1E3A5F 100%)' }}
      >
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #3B82F6 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative z-10 text-center max-w-sm">
          <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <img src="/logo-smk.png" alt="Logo SMK" className="w-full h-full object-contain drop-shadow-lg" />
          </div>
          <h1 className="font-heading font-bold text-3xl text-white mb-2">Sistem Informasi Absensi</h1>
          <p className="text-sm mb-8" style={{ color: '#93C5FD' }}>SMK Angkasa Mojosari</p>
          <div className="flex justify-center gap-4 mb-8">
            {[
              { icon: <BookOpen size={16} />, label: 'Absensi Digital' },
              { icon: <BarChart3 size={16} />, label: 'Rekap Otomatis' },
              { icon: <FileText size={16} />, label: 'Laporan Mudah' },
            ].map(f => (
              <div key={f.label} className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-blue-300">{f.icon}</div>
                <span className="text-xs text-slate-400">{f.label}</span>
              </div>
            ))}
          </div>
          <p className="text-sm italic" style={{ color: '#475569' }}>"Mencatat kehadiran lebih cerdas, lebih efisien."</p>
          <div className="mt-8 text-left bg-white/5 rounded-xl p-4 text-xs text-slate-400 space-y-1">
            <p className="font-semibold text-slate-300 mb-2">Demo Credentials:</p>
            <p>Admin → username: <span className="text-blue-300">admin</span> / pass: <span className="text-blue-300">admin123</span></p>
            <p>Guru → NIP: <span className="text-blue-300">197001000001</span> / pass: <span className="text-blue-300">guru123</span></p>
          </div>
        </motion.div>
      </div>

      {/* Right Panel */}
      <div className="lg:w-1/2 flex items-center justify-center bg-white px-8 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }} className="w-full max-w-sm">
          <h2 className="font-heading font-bold text-3xl text-slate-900 mb-1">Selamat Datang</h2>
          <p className="text-sm text-slate-500 mb-8">Masuk ke dashboard Anda</p>

          {/* Role Toggle */}
          <div className="flex bg-slate-100 rounded-xl p-1 mb-7">
            {['admin', 'guru'].map(r => (
              <button key={r} onClick={() => { setRole(r); setError(''); setForm({ identifier: '', password: '' }) }}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 capitalize ${role === r ? 'bg-primary text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                style={{ background: role === r ? '#3B82F6' : 'transparent', color: role === r ? 'white' : '' }}>
                {r === 'admin' ? 'Admin' : 'Guru'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className={shaking ? 'shake' : ''}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                {role === 'admin' ? 'Username' : 'NIP'}
              </label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={form.identifier}
                  onChange={e => setForm(f => ({ ...f, identifier: e.target.value }))}
                  placeholder={role === 'admin' ? 'Masukkan username' : 'Masukkan NIP'}
                  className="w-full pl-10 pr-4 h-12 border rounded-xl text-sm font-body transition-colors focus:outline-none"
                  style={{ borderColor: error ? '#EF4444' : '#E2E8F0' }}
                />
              </div>
            </div>

            <div className="mb-2">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  placeholder="Masukkan password"
                  className="w-full pl-10 pr-11 h-12 border rounded-xl text-sm font-body transition-colors focus:outline-none"
                  style={{ borderColor: error ? '#EF4444' : '#E2E8F0' }}
                />
                <button type="button" onClick={() => setShowPass(v => !v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="flex items-center gap-1.5 text-red-500 text-xs mt-2 mb-1">
                  <AlertCircle size={13} /> {error}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="w-full h-12 mt-5 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all"
              style={{ background: loading ? '#93C5FD' : 'linear-gradient(135deg,#3B82F6,#1D4ED8)', cursor: loading ? 'not-allowed' : 'pointer' }}>
              {loading ? (
                <><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4"/><path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8z"/></svg>Memproses...</>
              ) : 'Masuk'}
            </motion.button>

            {/* ⭐ TOMBOL REGISTER — hanya muncul saat tab Guru dipilih */}
            {role === 'guru' && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 text-center"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex-1 h-px bg-slate-200" />
                  <span className="text-xs text-slate-400">atau</span>
                  <div className="flex-1 h-px bg-slate-200" />
                </div>
                <p className="text-sm text-slate-500 mb-3">Belum punya akun guru?</p>
                <Link
                  to="/register"
                  className="block w-full h-11 rounded-xl border-2 border-primary text-primary font-semibold text-sm flex items-center justify-center hover:bg-blue-50 transition-colors"
                >
                  Daftar Akun Guru
                </Link>
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </div>
  )
}