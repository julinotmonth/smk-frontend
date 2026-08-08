import { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2, Layers } from 'lucide-react'
import PageWrapper from '@/components/layout/PageWrapper'
import Modal from '@/components/ui/Modal'
import Toast from '@/components/ui/Toast'
import { jurusanApi } from '@/utils/api'

const bgColors = ['bg-blue-50 text-blue-600', 'bg-purple-50 text-purple-600', 'bg-teal-50 text-teal-600', 'bg-amber-50 text-amber-600']

export default function Majors() {
  const [data, setData] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editData, setEditData] = useState(null)
  const [form, setForm] = useState({ nama: '', kode: '' })
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' })

  useEffect(() => { jurusanApi.getAll().then(setData).catch(() => {}) }, [])

  const openAdd = () => { setEditData(null); setForm({ nama: '', kode: '' }); setShowModal(true) }
  const openEdit = (j) => { setEditData(j); setForm({ nama: j.nama, kode: j.kode }); setShowModal(true) }

  const handleSave = async () => {
    try {
      if (editData) await jurusanApi.update(editData.id, form)
      else await jurusanApi.create(form)
      setShowModal(false)
      setToast({ visible: true, message: 'Data jurusan berhasil disimpan!', type: 'success' })
      const updated = await jurusanApi.getAll()
      setData(updated)
    } catch (err) { setToast({ visible: true, message: err.message, type: 'error' }) }
  }

  const handleDelete = async (id) => {
    try {
      await jurusanApi.delete(id)
      setToast({ visible: true, message: 'Jurusan berhasil dihapus.', type: 'success' })
      const updated = await jurusanApi.getAll()
      setData(updated)
    } catch (err) { setToast({ visible: true, message: err.message, type: 'error' }) }
  }

  return (
    <PageWrapper breadcrumb="Data Jurusan">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h1 className="font-heading font-bold text-2xl text-slate-900">Data Jurusan</h1>
          <p className="text-sm text-slate-500 mt-1">Program keahlian di SMK Angkasa Mojosari</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors">
          <Plus size={16} /> Tambah Jurusan
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {data.map((j, i) => (
          <div key={j.id} className="bg-white rounded-2xl shadow-card p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className={`w-14 h-14 rounded-2xl ${bgColors[i % 4]} flex items-center justify-center`}><Layers size={24} /></div>
            <div className="flex-1">
              <p className="font-heading font-semibold text-slate-800">{j.nama}</p>
              <p className="text-sm text-slate-500 mt-0.5">Kode: <span className="font-mono font-semibold text-slate-700">{j.kode}</span></p>
            </div>
            <div className="flex gap-1.5">
              <button onClick={() => openEdit(j)} className="p-2 text-primary hover:bg-blue-50 rounded-lg"><Pencil size={14} /></button>
              <button onClick={() => handleDelete(j.id)} className="p-2 text-red-400 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={showModal} onClose={() => setShowModal(false)} title={editData ? 'Edit Jurusan' : 'Tambah Jurusan'} maxWidth="max-w-sm">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nama Jurusan</label>
            <input value={form.nama} onChange={e => setForm(x=>({...x,nama:e.target.value}))} placeholder="Rekayasa Perangkat Lunak"
              className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Kode</label>
            <input value={form.kode} onChange={e => setForm(x=>({...x,kode:e.target.value}))} placeholder="RPL"
              className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary" />
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={handleSave} className="flex-1 h-10 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors">Simpan</button>
          <button onClick={() => setShowModal(false)} className="flex-1 h-10 bg-slate-100 text-slate-600 rounded-lg text-sm font-semibold">Batal</button>
        </div>
      </Modal>

      <Toast {...toast} onHide={() => setToast(t => ({...t, visible: false}))} />
    </PageWrapper>
  )
}
