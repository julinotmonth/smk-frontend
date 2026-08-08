import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Phone, BookOpen, Lock, CheckCircle2, Save } from 'lucide-react'
import PageWrapper from '@/components/layout/PageWrapper'
import Toast from '@/components/ui/Toast'
import { useAuth } from '@/hooks/useAuth'
import { authApi, guruApi } from '@/utils/api'
import { getInitials, stringToColor } from '@/utils/helpers'

export default function GuruProfile() {
  const { user } = useAuth()
  const [profile, setProfile] = useState({ nama: '', email: '', no_hp: '' })
  const [pwForm, setPwForm] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' })
  const [loadingProfile, setLoadingProfile] = useState(false)
  const [loadingPw, setLoadingPw] = useState(false)
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' })
  const [guruId, setGuruId] = useState(null)

  useEffect(() => {
    if (user?.guruId) {
      setGuruId(user.guruId)
      guruApi.getById(user.guruId).then(g => {
        setProfile({ nama: g.nama || '', email: g.email || '', no_hp: g.no_hp || '' })
      }).catch(() => {})
    } else if (user) {
      setProfile({ nama: user.nama || '', email: user.email || '', no_hp: '' })
    }
  }, [user])

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    if (!guruId) return
    setLoadingProfile(true)
    try {
      await guruApi.updateProfil(guruId, profile)
      setToast({ visible: true, message: 'Profil berhasil diperbarui!', type: 'success' })
    } catch (err) {
      setToast({ visible: true, message: err.message, type: 'error' })
    } finally { setLoadingProfile(false) }
  }

  const handleChangePassword = async (e) => {
    e.preventDefault()
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setToast({ visible: true, message: 'Password baru tidak cocok!', type: 'error' }); return
    }
    setLoadingPw(true)
    try {
      await authApi.changePassword(pwForm.oldPassword, pwForm.newPassword)
      setToast({ visible: true, message: 'Password berhasil diubah!', type: 'success' })
      setPwForm({ oldPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err) {
      setToast({ visible: true, message: err.message, type: 'error' })
    } finally { setLoadingPw(false) }
  }

  return (
    <PageWrapper breadcrumb="Profil Guru">
      <h1 className="font-heading font-bold text-2xl text-slate-900 mb-6">Profil Saya</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-card p-6 text-center">
          <div className="w-20 h-20 rounded-full flex items-center justify-center text-white font-heading font-bold text-2xl mx-auto mb-4"
            style={{ background: stringToColor(user?.nama || 'G') }}>
            {getInitials(user?.nama || 'Guru')}
          </div>
          <h2 className="font-heading font-bold text-xl text-slate-800">{user?.nama || '—'}</h2>
          <p className="text-sm text-slate-500 mt-1">{user?.mapel || 'Guru'}</p>
          <div className="mt-5 text-left space-y-3">
            <div className="flex items-center gap-3 text-sm text-slate-600"><User size={15} className="text-slate-400" /><span>NIP: <strong>{user?.nip || '—'}</strong></span></div>
            <div className="flex items-center gap-3 text-sm text-slate-600"><BookOpen size={15} className="text-slate-400" /><span>Mapel: <strong>{user?.mapel || '—'}</strong></span></div>
            <div className="flex items-center gap-3 text-sm text-slate-600"><Mail size={15} className="text-slate-400" /><span>{user?.email || '—'}</span></div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {/* Edit Profile */}
          <div className="bg-white rounded-2xl shadow-card p-6">
            <h2 className="font-heading font-semibold text-slate-800 mb-5 flex items-center gap-2"><Save size={18} className="text-primary" /> Edit Profil</h2>
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Nama Lengkap</label>
                <input value={profile.nama} onChange={e => setProfile(x => ({...x,nama:e.target.value}))}
                  className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                <input type="email" value={profile.email} onChange={e => setProfile(x => ({...x,email:e.target.value}))}
                  className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">No. HP</label>
                <input value={profile.no_hp} onChange={e => setProfile(x => ({...x,no_hp:e.target.value}))}
                  className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary" />
              </div>
              <motion.button type="submit" disabled={loadingProfile} whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-5 h-10 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors disabled:opacity-60">
                {loadingProfile ? 'Menyimpan...' : <><CheckCircle2 size={15} /> Simpan Profil</>}
              </motion.button>
            </form>
          </div>

          {/* Change Password */}
          <div className="bg-white rounded-2xl shadow-card p-6">
            <h2 className="font-heading font-semibold text-slate-800 mb-5 flex items-center gap-2"><Lock size={18} className="text-primary" /> Ganti Password</h2>
            <form onSubmit={handleChangePassword} className="space-y-4">
              {[
                { label: 'Password Lama', key: 'oldPassword' },
                { label: 'Password Baru', key: 'newPassword' },
                { label: 'Konfirmasi Password Baru', key: 'confirmPassword' },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">{f.label}</label>
                  <input type="password" value={pwForm[f.key]} onChange={e => setPwForm(x => ({...x,[f.key]:e.target.value}))}
                    className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary" />
                </div>
              ))}
              <motion.button type="submit" disabled={loadingPw} whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-5 h-10 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors disabled:opacity-60">
                {loadingPw ? 'Menyimpan...' : <><CheckCircle2 size={15} /> Simpan Password</>}
              </motion.button>
            </form>
          </div>
        </div>
      </div>

      <Toast {...toast} onHide={() => setToast(t => ({...t, visible: false}))} />
    </PageWrapper>
  )
}
