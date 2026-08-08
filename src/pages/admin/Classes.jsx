import { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2, AlertTriangle, ChevronDown, ChevronRight } from 'lucide-react'
import PageWrapper from '@/components/layout/PageWrapper'
import Modal from '@/components/ui/Modal'
import Toast from '@/components/ui/Toast'
import { kelasApi, jurusanApi } from '@/utils/api'

const TINGKAT_CONFIG = {
  'X':   { label: 'Kelas X (10)',   color: 'bg-blue-50 border-blue-200 text-blue-700',   badge: 'bg-blue-100 text-blue-700' },
  'XI':  { label: 'Kelas XI (11)',  color: 'bg-purple-50 border-purple-200 text-purple-700', badge: 'bg-purple-100 text-purple-700' },
  'XII': { label: 'Kelas XII (12)', color: 'bg-green-50 border-green-200 text-green-700',  badge: 'bg-green-100 text-green-700' },
}

export default function Classes() {
  const [data, setData] = useState([])
  const [jurusanList, setJurusanList] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [showDelete, setShowDelete] = useState(null)
  const [editData, setEditData] = useState(null)
  const [form, setForm] = useState({ nama: '', tingkat: 'X', jurusan: '' })
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' })
  const [openTingkat, setOpenTingkat] = useState({ X: true, XI: true, XII: true })

  useEffect(() => {
    kelasApi.getAll().then(setData).catch(() => {})
    jurusanApi.getAll().then(setJurusanList).catch(() => {})
  }, [])

  const reload = async () => { const d = await kelasApi.getAll(); setData(d) }
  const openAdd = () => { setEditData(null); setForm({ nama: '', tingkat: 'X', jurusan: '' }); setShowModal(true) }
  const openEdit = (k) => { setEditData(k); setForm({ nama: k.nama, tingkat: k.tingkat, jurusan: k.jurusan }); setShowModal(true) }

  const handleSave = async () => {
    if (!form.nama || !form.jurusan) return
    try {
      if (editData) await kelasApi.update(editData.id, form)
      else await kelasApi.create(form)
      setShowModal(false)
      setToast({ visible: true, message: 'Data kelas berhasil disimpan!', type: 'success' })
      reload()
    } catch (err) { setToast({ visible: true, message: err.message, type: 'error' }) }
  }

  const handleDelete = async () => {
    try {
      await kelasApi.delete(showDelete.id)
      setShowDelete(null)
      setToast({ visible: true, message: 'Data kelas berhasil dihapus.', type: 'success' })
      reload()
    } catch (err) { setToast({ visible: true, message: err.message, type: 'error' }) }
  }

  const toggleTingkat = (t) => setOpenTingkat(prev => ({ ...prev, [t]: !prev[t] }))

  return (
    <PageWrapper breadcrumb="Data Kelas">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-heading font-bold text-2xl text-slate-900">Manajemen Data Kelas</h1>
          <p className="text-sm text-slate-500 mt-1">Kelola data kelas aktif per tingkat</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors">
          <Plus size={16} /> Tambah Kelas
        </button>
      </div>

      <div className="space-y-4">
        {['X', 'XI', 'XII'].map(tingkat => {
          const kelasTingkat = data.filter(k => k.tingkat === tingkat)
          const cfg = TINGKAT_CONFIG[tingkat]
          const isOpen = openTingkat[tingkat]

          return (
            <div key={tingkat} className="bg-white rounded-2xl shadow-card overflow-hidden">
              {/* Header Tingkat */}
              <button
                onClick={() => toggleTingkat(tingkat)}
                className={`w-full flex items-center justify-between px-6 py-4 border-b transition-colors hover:opacity-90 ${isOpen ? cfg.color : 'bg-slate-50 text-slate-700'}`}
              >
                <div className="flex items-center gap-3">
                  {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  <span className="font-heading font-bold text-base">{cfg.label}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${cfg.badge}`}>
                    {kelasTingkat.length} kelas
                  </span>
                </div>
                <span className="text-xs font-medium opacity-60">{isOpen ? 'Tutup' : 'Buka'}</span>
              </button>

              {/* Grid Kelas */}
              {isOpen && (
                <div className="p-4">
                  {kelasTingkat.length === 0 ? (
                    <p className="text-sm text-slate-400 text-center py-6">Belum ada kelas di tingkat ini.</p>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
                      {kelasTingkat.map(k => (
                        <div key={k.id} className="border border-slate-100 rounded-xl p-4 hover:shadow-md transition-shadow bg-slate-50/50">
                          <div className="flex items-start justify-between mb-2">
                            <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-heading font-bold text-xs ${cfg.badge}`}>
                              {k.tingkat}
                            </div>
                            <div className="flex gap-1">
                              <button onClick={() => openEdit(k)} className="p-1 text-primary hover:bg-blue-50 rounded-lg"><Pencil size={12} /></button>
                              <button onClick={() => setShowDelete(k)} className="p-1 text-red-400 hover:bg-red-50 rounded-lg"><Trash2 size={12} /></button>
                            </div>
                          </div>
                          <p className="font-heading font-semibold text-slate-800 text-sm">{k.nama}</p>
                          <p className="text-xs text-slate-400 mt-0.5">{k.jurusan}</p>
                        </div>
                      ))}
                      {/* Tombol tambah cepat */}
                      <button onClick={() => { setForm({ nama: '', tingkat, jurusan: '' }); setEditData(null); setShowModal(true) }}
                        className="border-2 border-dashed border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center gap-2 text-slate-400 hover:border-primary hover:text-primary transition-colors min-h-[90px]">
                        <Plus size={18} />
                        <span className="text-xs font-medium">Tambah</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Modal Tambah/Edit */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title={editData ? 'Edit Kelas' : 'Tambah Kelas'} maxWidth="max-w-sm">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nama Kelas</label>
            <input value={form.nama} onChange={e => setForm(x => ({...x, nama: e.target.value}))} placeholder="cth: XI RPL 1"
              className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Tingkat</label>
            <div className="grid grid-cols-3 gap-2">
              {['X', 'XI', 'XII'].map(t => (
                <button key={t} type="button" onClick={() => setForm(x => ({...x, tingkat: t}))}
                  className={`h-10 rounded-lg text-sm font-semibold border transition-colors ${form.tingkat === t ? 'bg-primary text-white border-primary' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                  Kelas {t}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Jurusan</label>
            <select value={form.jurusan} onChange={e => setForm(x => ({...x, jurusan: e.target.value}))}
              className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary">
              <option value="">-- Pilih Jurusan --</option>
              {jurusanList.map(j => <option key={j.id} value={j.kode}>{j.kode} — {j.nama}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={handleSave} className="flex-1 h-10 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors">Simpan</button>
          <button onClick={() => setShowModal(false)} className="flex-1 h-10 bg-slate-100 text-slate-600 rounded-lg text-sm font-semibold">Batal</button>
        </div>
      </Modal>

      {/* Modal Hapus */}
      <Modal open={!!showDelete} onClose={() => setShowDelete(null)} title="" maxWidth="max-w-sm">
        <div className="text-center">
          <AlertTriangle size={28} className="text-yellow-500 mx-auto mb-3" />
          <p className="font-semibold text-slate-800 mb-4">Hapus kelas <strong>{showDelete?.nama}</strong>?</p>
          <div className="flex gap-3">
            <button onClick={handleDelete} className="flex-1 h-10 bg-red-500 text-white rounded-lg text-sm font-semibold">Hapus</button>
            <button onClick={() => setShowDelete(null)} className="flex-1 h-10 bg-slate-100 text-slate-600 rounded-lg text-sm font-semibold">Batal</button>
          </div>
        </div>
      </Modal>

      <Toast {...toast} onHide={() => setToast(t => ({...t, visible: false}))} />
    </PageWrapper>
  )
}