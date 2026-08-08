import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Phone, Shield, Lock, CheckCircle2 } from 'lucide-react'
import PageWrapper from '@/components/layout/PageWrapper'
import Toast from '@/components/ui/Toast'
import { useAuth } from '@/hooks/useAuth'
import { authApi } from '@/utils/api'

export default function AdminProfile() {
  const { user } = useAuth()
  const [pwForm, setPwForm] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' })
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' })

  const handleChangePassword = async (e) => {
    e.preventDefault()
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setToast({ visible: true, message: 'Password baru tidak cocok!', type: 'error' }); return
    }
    if (pwForm.newPassword.length < 6) {
      setToast({ visible: true, message: 'Password minimal 6 karakter!', type: 'error' }); return
    }
    setLoading(true)
    try {
      await authApi.changePassword(pwForm.oldPassword, pwForm.newPassword)
      setToast({ visible: true, message: 'Password berhasil diubah!', type: 'success' })
      setPwForm({ oldPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err) {
      setToast({ visible: true, message: err.message, type: 'error' })
    } finally { setLoading(false) }
  }

  return (
    <PageWrapper breadcrumb="Profil Admin">
      <h1 className="font-heading font-bold text-2xl text-slate-900 mb-6">Profil Saya</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-card p-6 text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-blue-700 flex items-center justify-center text-white font-heading font-bold text-2xl mx-auto mb-4">
            A
          </div>
          <h2 className="font-heading font-bold text-xl text-slate-800">{user?.nama || 'Administrator'}</h2>
          <p className="text-sm text-slate-500 mt-1">Administrator Sistem</p>
          <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-primary rounded-full text-xs font-semibold">
            <Shield size={12} /> Admin
          </div>
          <div className="mt-5 text-left space-y-3">
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <User size={15} className="text-slate-400" />
              <span>Username: <strong>{user?.username || 'admin'}</strong></span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <Shield size={15} className="text-slate-400" />
              <span>Role: <strong>Administrator</strong></span>
            </div>
          </div>
        </div>

        {/* Change Password */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-card p-6">
          <h2 className="font-heading font-semibold text-slate-800 mb-5 flex items-center gap-2">
            <Lock size={18} className="text-primary" /> Ganti Password
          </h2>
          <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
            {[
              { label: 'Password Lama', key: 'oldPassword', placeholder: 'Masukkan password lama' },
              { label: 'Password Baru', key: 'newPassword', placeholder: 'Min. 6 karakter' },
              { label: 'Konfirmasi Password Baru', key: 'confirmPassword', placeholder: 'Ulangi password baru' },
            ].map(f => (
              <div key={f.key}>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">{f.label}</label>
                <input type="password" value={pwForm[f.key]} onChange={e => setPwForm(x => ({...x,[f.key]:e.target.value}))}
                  placeholder={f.placeholder}
                  className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary" />
              </div>
            ))}
            <motion.button type="submit" disabled={loading} whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-5 h-10 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors disabled:opacity-60">
              {loading ? 'Menyimpan...' : <><CheckCircle2 size={15} /> Simpan Password</>}
            </motion.button>
          </form>
        </div>
      </div>

      <Toast {...toast} onHide={() => setToast(t => ({...t, visible: false}))} />
    </PageWrapper>
  )
}
