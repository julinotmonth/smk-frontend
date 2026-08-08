import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Lock, Eye, EyeOff, AlertCircle, BookOpen, Phone, Mail, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { guruApi } from '@/utils/api'
import logoSMK from './logo-smk.png'

const MATA_PELAJARAN = ['Pemrograman Web','Basis Data','Jaringan Komputer','Matematika','Bahasa Indonesia','Bahasa Inggris','Fisika','PKK','Pemrograman Berorientasi Objek']

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ nama: '', nip: '', mapel: '', email: '', no_hp: '', password: '', confirmPassword: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.nama || !form.nip || !form.mapel) {
      setError('Nama, NIP, dan Mata Pelajaran wajib diisi.'); return
    }
    if (form.password.length < 6) {
      setError('Password minimal 6 karakter.'); return
    }
    if (form.password !== form.confirmPassword) {
      setError('Konfirmasi password tidak cocok.'); return
    }

    setLoading(true)
    try {
      await guruApi.create({
        nama: form.nama,
        nip: form.nip,
        mapel: form.mapel,
        email: form.email,
        no_hp: form.no_hp,
        password: form.password,
      })
      setSuccess(true)
    } catch (err) {
      setError(err.message || 'Registrasi gagal. Coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-card p-10 text-center max-w-sm w-full mx-4">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.1 }}
            className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={32} className="text-green-500" />
          </motion.div>
          <h2 className="font-heading font-bold text-xl text-slate-800 mb-2">Registrasi Berhasil!</h2>
          <p className="text-sm text-slate-500 mb-2">Akun guru <strong>{form.nama}</strong> berhasil dibuat.</p>
          <p className="text-xs text-slate-400 mb-6">Login menggunakan NIP: <strong>{form.nip}</strong></p>
          <button onClick={() => navigate('/login')}
            className="w-full h-10 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors">
            Kembali ke Login
          </button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Panel */}
      <div className="lg:w-1/2 flex flex-col justify-center items-center px-8 py-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(145deg,#0F172A 0%,#1E3A5F 100%)' }}>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle, #3B82F6 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 text-center max-w-sm">
          <img src={logoSMK} alt="Logo SMK" className="w-24 h-24 object-contain mx-auto mb-6 drop-shadow-lg" />
          <h1 className="font-heading font-bold text-3xl text-white mb-2">Daftar Akun Guru</h1>
          <p className="text-sm mb-6" style={{ color: '#93C5FD' }}>SMK Angkasa Mojosari</p>
          <p className="text-sm text-slate-400">Buat akun untuk mengakses sistem absensi sebagai guru pengajar.</p>
          <div className="mt-8 bg-white/5 rounded-xl p-4 text-xs text-slate-400 text-left">
            <p className="font-semibold text-slate-300 mb-2">Catatan:</p>
            <p>• NIP akan digunakan sebagai username login</p>
            <p>• Akun perlu diverifikasi admin setelah daftar</p>
            <p>• Hubungi admin jika ada kendala</p>
          </div>
        </motion.div>
      </div>

      {/* Right Panel */}
      <div className="lg:w-1/2 flex items-center justify-center bg-white px-8 py-12 overflow-y-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
          <Link to="/login" className="flex items-center gap-2 text-sm text-slate-500 hover:text-primary mb-6 transition-colors">
            <ArrowLeft size={15} /> Kembali ke Login
          </Link>
          <h2 className="font-heading font-bold text-2xl text-slate-900 mb-1">Registrasi Guru</h2>
          <p className="text-sm text-slate-500 mb-6">Lengkapi data untuk membuat akun</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nama */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Nama Lengkap *</label>
              <div className="relative">
                <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" value={form.nama} onChange={e => setForm(f=>({...f,nama:e.target.value}))}
                  placeholder="Nama lengkap beserta gelar" className="w-full pl-10 pr-4 h-11 border border-slate-200 rounded-xl text-sm font-body focus:outline-none focus:border-primary" />
              </div>
            </div>

            {/* NIP */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">NIP *</label>
              <div className="relative">
                <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" value={form.nip} onChange={e => setForm(f=>({...f,nip:e.target.value}))}
                  placeholder="Nomor Induk Pegawai" className="w-full pl-10 pr-4 h-11 border border-slate-200 rounded-xl text-sm font-body focus:outline-none focus:border-primary" />
              </div>
            </div>

            {/* Mata Pelajaran */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Mata Pelajaran *</label>
              <div className="relative">
                <BookOpen size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <select value={form.mapel} onChange={e => setForm(f=>({...f,mapel:e.target.value}))}
                  className="w-full pl-10 pr-4 h-11 border border-slate-200 rounded-xl text-sm font-body focus:outline-none focus:border-primary appearance-none">
                  <option value="">-- Pilih Mata Pelajaran --</option>
                  {MATA_PELAJARAN.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="email" value={form.email} onChange={e => setForm(f=>({...f,email:e.target.value}))}
                  placeholder="email@smkangkasa.sch.id" className="w-full pl-10 pr-4 h-11 border border-slate-200 rounded-xl text-sm font-body focus:outline-none focus:border-primary" />
              </div>
            </div>

            {/* No HP */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">No. HP</label>
              <div className="relative">
                <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="tel" value={form.no_hp} onChange={e => setForm(f=>({...f,no_hp:e.target.value}))}
                  placeholder="08xxxxxxxxxx" className="w-full pl-10 pr-4 h-11 border border-slate-200 rounded-xl text-sm font-body focus:outline-none focus:border-primary" />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Password *</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type={showPass ? 'text' : 'password'} value={form.password} onChange={e => setForm(f=>({...f,password:e.target.value}))}
                  placeholder="Min. 6 karakter" className="w-full pl-10 pr-11 h-11 border border-slate-200 rounded-xl text-sm font-body focus:outline-none focus:border-primary" />
                <button type="button" onClick={() => setShowPass(v=>!v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Konfirmasi Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Konfirmasi Password *</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="password" value={form.confirmPassword} onChange={e => setForm(f=>({...f,confirmPassword:e.target.value}))}
                  placeholder="Ulangi password" className="w-full pl-10 pr-4 h-11 border border-slate-200 rounded-xl text-sm font-body focus:outline-none focus:border-primary" />
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="flex items-center gap-1.5 text-red-500 text-xs">
                  <AlertCircle size={13} /> {error}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.button type="submit" disabled={loading} whileTap={{ scale: 0.98 }}
              className="w-full h-12 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all mt-2"
              style={{ background: loading ? '#93C5FD' : 'linear-gradient(135deg,#3B82F6,#1D4ED8)', cursor: loading ? 'not-allowed' : 'pointer' }}>
              {loading ? (
                <><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4"/><path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8z"/></svg>Mendaftarkan...</>
              ) : 'Daftar Sekarang'}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}