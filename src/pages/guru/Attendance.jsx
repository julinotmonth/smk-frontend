import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, CheckSquare, RotateCcw, CheckCircle2 } from 'lucide-react'
import PageWrapper from '@/components/layout/PageWrapper'
import AttendanceStatusButton from '@/components/shared/AttendanceStatusButton'
import { siswaApi, kelasApi, jurusanApi, absensiApi } from '@/utils/api'
import { formatDate } from '@/utils/helpers'

const MATA_PELAJARAN = ['Pemrograman Web','Basis Data','Jaringan Komputer','Matematika','Bahasa Indonesia','Bahasa Inggris','Fisika','PKK','Pemrograman Berorientasi Objek']

const containerVariants = { hidden: {}, show: { transition: { staggerChildren: 0.03 } } }
const itemVariants = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.2 } } }

export default function Attendance() {
  const [filters, setFilters] = useState({ mapel: '', kelas: '', jurusan: '' })
  const [kelasList, setKelasList] = useState([])
  const [jurusanList, setJurusanList] = useState([])
  const [shown, setShown] = useState(false)
  const [search, setSearch] = useState('')
  const [siswaList, setSiswaList] = useState([])
  const [statuses, setStatuses] = useState({})
  const [keterangan, setKeterangan] = useState({})
  const [loading, setLoading] = useState(false)
  const [loadingSiswa, setLoadingSiswa] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    kelasApi.getAll().then(setKelasList).catch(() => {})
    jurusanApi.getAll().then(setJurusanList).catch(() => {})
  }, [])

  const canShow = filters.mapel && filters.kelas && filters.jurusan

  const fetchSiswa = async () => {
    setLoadingSiswa(true)
    try {
      const result = await siswaApi.getAll({
        kelas: filters.kelas,
        jurusan: filters.jurusan,
        limit: 100
      })
      setSiswaList(result.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoadingSiswa(false)
    }
  }

  const filteredSiswa = siswaList.filter(s =>
    s.nama.toLowerCase().includes(search.toLowerCase()) || s.nis.includes(search)
  )

  const setStatus = (id, st) => setStatuses(prev => ({ ...prev, [id]: prev[id] === st ? null : st }))
  const markAll = () => {
    const all = {}
    filteredSiswa.forEach(s => { all[s.id] = 'H' })
    setStatuses(all)
  }
  const resetAll = () => { setStatuses({}); setKeterangan({}) }

  const summary = {
    H: filteredSiswa.filter(s => statuses[s.id] === 'H').length,
    I: filteredSiswa.filter(s => statuses[s.id] === 'I').length,
    S: filteredSiswa.filter(s => statuses[s.id] === 'S').length,
    A: filteredSiswa.filter(s => statuses[s.id] === 'A').length,
  }

  const handleSave = async () => {
    setLoading(true)
    try {
      const today = new Date().toISOString().split('T')[0]
      const records = filteredSiswa
        .filter(s => statuses[s.id])
        .map(s => ({
          siswa_id: s.id,
          status: statuses[s.id],
          keterangan: keterangan[s.id] || null
        }))
      await absensiApi.save({
        tanggal: today,
        mapel: filters.mapel,
        kelas: filters.kelas,
        jurusan: filters.jurusan,
        records
      })
      setSuccess(true)
    } catch (err) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <PageWrapper breadcrumb="Input Absensi">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto mt-16 bg-white rounded-2xl shadow-card p-10 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.1 }}
            className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={32} className="text-green-500" />
          </motion.div>
          <h2 className="font-heading font-bold text-xl text-slate-800 mb-2">Absensi Berhasil Disimpan!</h2>
          <p className="text-sm text-slate-500 mb-6">
            Absensi <strong>{filters.kelas}</strong> · <strong>{filters.mapel}</strong> berhasil dicatat.
          </p>
          <p className="text-xs text-slate-400 mb-6">H: {summary.H} · I: {summary.I} · S: {summary.S} · A: {summary.A}</p>
          <div className="flex gap-3">
            <button onClick={() => { setSuccess(false); setShown(false); setStatuses({}); setFilters({ mapel: '', kelas: '', jurusan: '' }) }}
              className="flex-1 h-10 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors">
              Input Lagi
            </button>
            <button onClick={() => window.location.href = '/guru/laporan'}
              className="flex-1 h-10 bg-slate-100 text-slate-600 rounded-lg text-sm font-semibold">
              Lihat Rekap
            </button>
          </div>
        </motion.div>
      </PageWrapper>
    )
  }

  return (
    <PageWrapper breadcrumb="Input Absensi">
      <div className="mb-5">
        <h1 className="font-heading font-bold text-2xl text-slate-900">Input Absensi Siswa</h1>
        <p className="text-sm text-slate-500 mt-1">{formatDate()}</p>
      </div>

      <div className="bg-white rounded-2xl shadow-card p-5 mb-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Mata Pelajaran</label>
            <select value={filters.mapel} onChange={e => setFilters(f => ({ ...f, mapel: e.target.value }))}
              className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary">
              <option value="">-- Pilih Mapel --</option>
              {MATA_PELAJARAN.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Kelas</label>
            <select value={filters.kelas} onChange={e => setFilters(f => ({ ...f, kelas: e.target.value }))}
              className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary">
              <option value="">-- Pilih Kelas --</option>
              {kelasList.map(k => <option key={k.id} value={k.nama}>{k.nama}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Jurusan</label>
            <select value={filters.jurusan} onChange={e => setFilters(f => ({ ...f, jurusan: e.target.value }))}
              className="w-full h-10 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary">
              <option value="">-- Pilih Jurusan --</option>
              {jurusanList.map(j => <option key={j.id} value={j.kode}>{j.kode}</option>)}
            </select>
          </div>
        </div>
        <div className="flex justify-end">
          <button
            disabled={!canShow}
            onClick={() => { setShown(true); setStatuses({}); setSearch(''); fetchSiswa() }}
            className="px-5 h-10 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
            Tampilkan Siswa
          </button>
        </div>
      </div>

      <AnimatePresence>
        {shown && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="relative flex-1 min-w-[200px]">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nama siswa..."
                  className="w-full pl-9 pr-4 h-9 border border-slate-200 rounded-lg text-sm font-body focus:outline-none focus:border-primary" />
              </div>
              <span className="px-2 py-1 bg-slate-100 rounded-full text-xs text-slate-600 font-medium">{filteredSiswa.length} siswa</span>
              <button onClick={markAll} className="flex items-center gap-1.5 px-3 h-9 bg-green-50 text-green-600 rounded-lg text-sm font-medium hover:bg-green-100 transition-colors">
                <CheckSquare size={14} /> Tandai Semua Hadir
              </button>
              <button onClick={resetAll} className="flex items-center gap-1.5 px-3 h-9 bg-slate-100 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
                <RotateCcw size={14} /> Reset
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-card overflow-hidden mb-4">
              <div className="overflow-x-auto">
                <table className="w-full text-sm font-body">
                  <thead>
                    <tr className="text-left text-slate-500 text-xs bg-slate-50">
                      <th className="px-5 py-3 font-semibold">No</th>
                      <th className="px-4 py-3 font-semibold">Nama Siswa</th>
                      <th className="px-4 py-3 font-semibold">NIS</th>
                      <th className="px-4 py-3 font-semibold">Status Kehadiran</th>
                      <th className="px-4 py-3 font-semibold">Keterangan</th>
                    </tr>
                  </thead>
                  <motion.tbody variants={containerVariants} initial="hidden" animate="show">
                    {loadingSiswa ? (
                      <tr><td colSpan={5} className="py-12 text-center text-slate-400">Memuat daftar siswa...</td></tr>
                    ) : filteredSiswa.map((s, i) => (
                      <motion.tr key={s.id} variants={itemVariants} className="border-t border-slate-100 hover:bg-slate-50">
                        <td className="px-5 py-3 text-slate-500">{i + 1}</td>
                        <td className="px-4 py-3 font-medium text-slate-800">{s.nama}</td>
                        <td className="px-4 py-3 text-slate-500 text-xs">{s.nis}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            {['H','I','S','A'].map(st => (
                              <AttendanceStatusButton key={st} status={st} selected={statuses[s.id] === st} onSelect={() => setStatus(s.id, st)} />
                            ))}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          {(statuses[s.id] === 'I' || statuses[s.id] === 'S') && (
                            <input value={keterangan[s.id] || ''} onChange={e => setKeterangan(k => ({ ...k, [s.id]: e.target.value }))}
                              placeholder="Keterangan..." className="h-8 border border-slate-200 rounded-lg px-2.5 text-xs font-body focus:outline-none focus:border-primary w-36" />
                          )}
                        </td>
                      </motion.tr>
                    ))}
                    {!loadingSiswa && filteredSiswa.length === 0 && (
                      <tr><td colSpan={5} className="py-12 text-center text-slate-400">Tidak ada siswa ditemukan untuk filter ini.</td></tr>
                    )}
                  </motion.tbody>
                </table>
              </div>

              {filteredSiswa.length > 0 && (
                <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100 bg-slate-50 flex-wrap gap-3">
                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1.5 text-green-600 font-medium"><span className="w-3 h-3 rounded-full bg-green-400" />Hadir: {summary.H}</span>
                    <span className="flex items-center gap-1.5 text-blue-600 font-medium"><span className="w-3 h-3 rounded-full bg-blue-400" />Izin: {summary.I}</span>
                    <span className="flex items-center gap-1.5 text-amber-600 font-medium"><span className="w-3 h-3 rounded-full bg-amber-400" />Sakit: {summary.S}</span>
                    <span className="flex items-center gap-1.5 text-red-600 font-medium"><span className="w-3 h-3 rounded-full bg-red-400" />Alpha: {summary.A}</span>
                  </div>
                  <motion.button whileTap={{ scale: 0.97 }} onClick={handleSave} disabled={loading}
                    className="flex items-center gap-2 px-6 h-10 bg-green-500 text-white rounded-xl text-sm font-semibold hover:bg-green-600 transition-colors disabled:opacity-60">
                    {loading ? (
                      <><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4"/><path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8z"/></svg>Menyimpan...</>
                    ) : 'Simpan Absensi'}
                  </motion.button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  )
}
