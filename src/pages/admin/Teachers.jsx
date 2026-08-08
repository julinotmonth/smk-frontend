import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Plus, Search, Pencil, Trash2, AlertTriangle, X } from 'lucide-react'
import PageWrapper from '@/components/layout/PageWrapper'
import Modal from '@/components/ui/Modal'
import Toast from '@/components/ui/Toast'
import { guruApi } from '@/utils/api'
import { getInitials, stringToColor } from '@/utils/helpers'

const MATA_PELAJARAN = ['Pemrograman Web','Basis Data','Jaringan Komputer','Matematika','Bahasa Indonesia','Bahasa Inggris','Fisika','PKK','Pemrograman Berorientasi Objek']

export default function Teachers() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [showDelete, setShowDelete] = useState(null)
  const [editData, setEditData] = useState(null)
  const [form, setForm] = useState({ nama: '', nip: '', mapel: '', email: '', no_hp: '' })
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' })

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const result = await guruApi.getAll({ search })
      setData(result)
    } catch (err) {
      setToast({ visible: true, message: err.message, type: 'error' })
    } finally { setLoading(false) }
  }, [search])

  useEffect(() => { fetchData() }, [fetchData])

  const openAdd = () => { setEditData(null); setForm({ nama: '', nip: '', mapel: '', email: '', no_hp: '' }); setShowModal(true) }
  const openEdit = (g) => { setEditData(g); setForm({ nama: g.nama, nip: g.nip, mapel: g.mapel, email: g.email, no_hp: g.no_hp }); setShowModal(true) }

  const handleSave = async () => {
    if (!form.nama || !form.nip) return
    try {
      if (editData) { await guruApi.update(editData.id, form); setToast({ visible: true, message: 'Data guru berhasil diperbarui!', type: 'success' }) }
      else { await guruApi.create(form); setToast({ visible: true, message: 'Guru baru berhasil ditambahkan!', type: 'success' }) }
      setShowModal(false); fetchData()
    } catch (err) { setToast({ visible: true, message: err.message, type: 'error' }) }
  }

  const handleDelete = async () => {
    try {
      await guruApi.delete(showDelete.id)
      setShowDelete(null)
      setToast({ visible: true, message: 'Data guru berhasil dihapus.', type: 'success' })
      fetchData()
    } catch (err) { setToast({ visible: true, message: err.message, type: 'error' }) }
  }

  return (
    <PageWrapper breadcrumb="Data Guru">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h1 className="font-heading font-bold text-2xl text-slate-900">Manajemen Data Guru</h1>
          <p className="text-sm text-slate-500 mt-1">Kelola seluruh data guru SMK Angkasa Mojosari</p>
        </div>
        <motion.button whileTap={{ scale: 0.97 }} onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors shadow-sm">
          <Plus size={16} /> Tambah Guru
        </motion.button>
      </div>

      <div className="bg-white rounded-2xl shadow-card p-4 mb-5 flex gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nama atau NIP..."
            className="w-full pl-9 pr-4 h-10 border border-slate-200 rounded-lg text-sm font-body focus:outline-none focus:border-primary" />
        </div>
        {search && (<button onClick={() => setSearch('')} className="flex items-center gap-1 px-3 h-10 border border-slate-200 rounded-lg text-sm text-slate-500 hover:bg-slate-50"><X size={13} /> Reset</button>)}
      </div>

      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-body">
            <thead>
              <tr className="text-left text-slate-500 text-xs bg-slate-50">
                <th className="px-6 py-3 font-semibold">No</th>
                <th className="px-4 py-3 font-semibold">Nama Guru</th>
                <th className="px-4 py-3 font-semibold">NIP</th>
                <th className="px-4 py-3 font-semibold">Mata Pelajaran</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={6} className="py-16 text-center text-slate-400">Memuat data...</td></tr>
              : data.map((g, i) => (
                <tr key={g.id} className="hover:bg-slate-50 border-t border-slate-100">
                  <td className="px-6 py-3 text-slate-500">{i + 1}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0" style={{ background: stringToColor(g.nama) }}>{getInitials(g.nama)}</div>
                      <span className="font-medium text-slate-800">{g.nama}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-500 font-mono text-xs">{g.nip}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-xs">{g.mapel}</span></td>
                  <td className="px-4 py-3 text-slate-500">{g.email}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => openEdit(g)} className="p-1.5 text-primary hover:bg-blue-50 rounded-lg transition-colors"><Pencil size={14} /></button>
                      <button onClick={() => setShowDelete(g)} className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {!loading && data.length === 0 && <tr><td colSpan={6} className="py-16 text-center text-slate-400">Tidak ada data ditemukan.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={showModal} onClose={() => setShowModal(false)} title={editData ? 'Edit Data Guru' : 'Tambah Guru Baru'}>
        <div className="space-y-4">
          {[
            { label: 'Nama Lengkap', key: 'nama', placeholder: 'Nama lengkap beserta gelar' },
            { label: 'NIP', key: 'nip', placeholder: 'Nomor Induk Pegawai' },
            { label: 'Email', key: 'email', placeholder: 'email@smkangkasa.sch.id' },
            { label: 'No. HP', key: 'no_hp', placeholder: '08xxxxxxxxxx' },
          ].map(f => (
            <div key={f.key}>
              <label className="block text-sm font-medium text-slate-700 mb-1">{f.label}</label>
              <input value={form[f.key]} onChange={e => setForm(x => ({ ...x, [f.key]: e.target.value }))} placeholder={f.placeholder}
                className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary" />
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Mata Pelajaran</label>
            <select value={form.mapel} onChange={e => setForm(x => ({ ...x, mapel: e.target.value }))}
              className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary">
              <option value="">-- Pilih Mapel --</option>
              {MATA_PELAJARAN.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          {!editData && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password Awal</label>
              <input value={form.password || ''} onChange={e => setForm(x => ({ ...x, password: e.target.value }))}
                placeholder="Default: guru123" className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary" />
              <p className="text-xs text-slate-400 mt-1">Kosongkan untuk menggunakan password default (guru123)</p>
            </div>
          )}
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={handleSave} className="flex-1 h-10 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors">Simpan</button>
          <button onClick={() => setShowModal(false)} className="flex-1 h-10 bg-slate-100 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors">Batal</button>
        </div>
      </Modal>

      <Modal open={!!showDelete} onClose={() => setShowDelete(null)} title="" maxWidth="max-w-sm">
        <div className="text-center">
          <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center mx-auto mb-4"><AlertTriangle size={24} className="text-yellow-500" /></div>
          <p className="font-semibold text-slate-800 mb-1">Hapus Data Guru?</p>
          <p className="text-sm text-slate-500 mb-6">Yakin ingin menghapus <strong>{showDelete?.nama}</strong>?</p>
          <div className="flex gap-3">
            <button onClick={handleDelete} className="flex-1 h-10 bg-red-500 text-white rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors">Hapus</button>
            <button onClick={() => setShowDelete(null)} className="flex-1 h-10 bg-slate-100 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors">Batal</button>
          </div>
        </div>
      </Modal>

      <Toast {...toast} onHide={() => setToast(t => ({ ...t, visible: false }))} />
    </PageWrapper>
  )
}
