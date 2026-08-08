import { useState, useEffect } from 'react'
import { Download, Search, Eye } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import PageWrapper from '@/components/layout/PageWrapper'
import Modal from '@/components/ui/Modal'
import { absensiApi, kelasApi } from '@/utils/api'
import { useAuth } from '@/hooks/useAuth'

const MATA_PELAJARAN = ['Pemrograman Web','Basis Data','Jaringan Komputer','Matematika','Bahasa Indonesia','Bahasa Inggris','Fisika','PKK','Pemrograman Berorientasi Objek']

export default function GuruReports() {
  const { user } = useAuth()
  const [filters, setFilters] = useState({ dari: '', sampai: '', kelas: '', mapel: '' })
  const [rekap, setRekap] = useState([])
  const [summary, setSummary] = useState(null)
  const [kelasList, setKelasList] = useState([])
  const [loading, setLoading] = useState(false)
  const [showDetail, setShowDetail] = useState(null)
  const [detailData, setDetailData] = useState([])

  useEffect(() => {
    kelasApi.getAll().then(setKelasList).catch(() => {})
    loadData({})
  }, [])

  const loadData = async (params) => {
    setLoading(true)
    try {
      const [rekapRes, sumRes] = await Promise.all([
        absensiApi.getRekap({ ...params, limit: 30 }),
        absensiApi.getSummary(params)
      ])
      setRekap(rekapRes.data)
      setSummary(sumRes)
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }

  const handleApply = () => {
    const params = {}
    if (filters.dari) params.dari = filters.dari
    if (filters.sampai) params.sampai = filters.sampai
    if (filters.kelas) params.kelas = filters.kelas
    if (filters.mapel) params.mapel = filters.mapel
    loadData(params)
  }

  const openDetail = async (row) => {
    setShowDetail(row)
    try { setDetailData(await absensiApi.getDetail(row.id)) }
    catch { setDetailData([]) }
  }

  const chartData = summary?.chart_data || []

  return (
    <PageWrapper breadcrumb="Laporan Absensi">
      <h1 className="font-heading font-bold text-2xl text-slate-900 mb-1">Laporan Absensi Saya</h1>
      <p className="text-sm text-slate-500 mb-5">Rekap kehadiran siswa di kelas Anda</p>

      <div className="bg-slate-50 rounded-2xl p-5 mb-5 border border-slate-200">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
          {[
            { label: 'Dari Tanggal', key: 'dari', type: 'date' },
            { label: 'Sampai Tanggal', key: 'sampai', type: 'date' },
          ].map(f => (
            <div key={f.key}>
              <label className="block text-xs font-medium text-slate-600 mb-1">{f.label}</label>
              <input type={f.type} value={filters[f.key]} onChange={e => setFilters(x => ({...x,[f.key]:e.target.value}))}
                className="w-full h-9 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary bg-white" />
            </div>
          ))}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Kelas</label>
            <select value={filters.kelas} onChange={e => setFilters(x=>({...x,kelas:e.target.value}))}
              className="w-full h-9 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary bg-white">
              <option value="">Semua</option>
              {kelasList.map(k => <option key={k.id} value={k.nama}>{k.nama}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Mata Pelajaran</label>
            <select value={filters.mapel} onChange={e => setFilters(x=>({...x,mapel:e.target.value}))}
              className="w-full h-9 border border-slate-200 rounded-lg px-3 text-sm font-body focus:outline-none focus:border-primary bg-white">
              <option value="">Semua</option>
              {MATA_PELAJARAN.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
        </div>
        <button onClick={handleApply} className="flex items-center gap-2 px-4 h-9 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors">
          <Search size={14} /> Tampilkan
        </button>
      </div>

      {summary && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
          {[
            { label: 'Total Pertemuan', val: summary.total_pertemuan ?? 0, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Rata-rata Kehadiran', val: `${summary.rata_hadir ?? 0}%`, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Siswa Alpha Terbanyak', val: summary.siswa_alpha || '-', color: 'text-red-600', bg: 'bg-red-50' },
            { label: 'Kehadiran Tertinggi', val: summary.kelas_terbaik || '-', color: 'text-purple-600', bg: 'bg-purple-50' },
          ].map(c => (
            <div key={c.label} className={`${c.bg} rounded-xl p-4`}>
              <p className="text-xs text-slate-500 mb-1">{c.label}</p>
              <p className={`font-heading font-bold text-lg ${c.color}`}>{c.val}</p>
            </div>
          ))}
        </div>
      )}

      {chartData.length > 0 && (
        <div className="bg-white rounded-2xl shadow-card p-5 mb-5">
          <h2 className="font-heading font-semibold text-slate-800 mb-4">Tren Kehadiran per Minggu</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="minggu" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} domain={[0,100]} unit="%" />
              <Tooltip formatter={v => `${v}%`} />
              <Legend />
              <Line type="monotone" dataKey="hadir" stroke="#22C55E" strokeWidth={2} dot={{ r: 3 }} name="Hadir %" />
              <Line type="monotone" dataKey="alpha" stroke="#EF4444" strokeWidth={2} dot={{ r: 3 }} name="Alpha %" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-body">
            <thead>
              <tr className="text-left text-slate-500 text-xs bg-slate-50">
                <th className="px-4 py-3 font-semibold">Tanggal</th>
                <th className="px-4 py-3 font-semibold">Kelas</th>
                <th className="px-4 py-3 font-semibold">Mata Pelajaran</th>
                <th className="px-4 py-3 font-semibold">H</th>
                <th className="px-4 py-3 font-semibold">I</th>
                <th className="px-4 py-3 font-semibold">S</th>
                <th className="px-4 py-3 font-semibold">A</th>
                <th className="px-4 py-3 font-semibold">% Hadir</th>
                <th className="px-4 py-3 font-semibold">Detail</th>
              </tr>
            </thead>
            <tbody>
              {loading ? <tr><td colSpan={9} className="py-16 text-center text-slate-400">Memuat data...</td></tr>
              : rekap.map(r => (
                <tr key={r.id} className="hover:bg-slate-50 border-t border-slate-100">
                  <td className="px-4 py-3 text-slate-500">{r.tanggal}</td>
                  <td className="px-4 py-3 font-medium text-slate-800">{r.kelas}</td>
                  <td className="px-4 py-3 text-slate-600">{r.mapel}</td>
                  <td className="px-4 py-3"><span className="px-1.5 py-0.5 bg-green-100 text-green-700 rounded text-xs">{r.hadir}</span></td>
                  <td className="px-4 py-3"><span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">{r.izin}</span></td>
                  <td className="px-4 py-3"><span className="px-1.5 py-0.5 bg-amber-100 text-amber-700 rounded text-xs">{r.sakit}</span></td>
                  <td className="px-4 py-3"><span className="px-1.5 py-0.5 bg-red-100 text-red-700 rounded text-xs">{r.alpha}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-14 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 rounded-full" style={{ width: `${r.persen}%` }} />
                      </div>
                      <span className="text-xs text-slate-600">{r.persen}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => openDetail(r)} className="p-1.5 text-primary hover:bg-blue-50 rounded-lg transition-colors"><Eye size={14} /></button>
                  </td>
                </tr>
              ))}
              {!loading && rekap.length === 0 && <tr><td colSpan={9} className="py-16 text-center text-slate-400">Belum ada data absensi.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!showDetail} onClose={() => { setShowDetail(null); setDetailData([]) }} title={`Detail — ${showDetail?.kelas} · ${showDetail?.mapel}`}>
        <p className="text-sm text-slate-500 mb-4">{showDetail?.tanggal}</p>
        <div className="max-h-80 overflow-y-auto">
          <table className="w-full text-sm font-body">
            <thead className="sticky top-0 bg-white">
              <tr className="text-left text-slate-500 text-xs border-b border-slate-100">
                <th className="py-2 pr-4 font-semibold">No</th>
                <th className="py-2 pr-4 font-semibold">Nama Siswa</th>
                <th className="py-2 pr-4 font-semibold">NIS</th>
                <th className="py-2 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {detailData.map((d, i) => (
                <tr key={d.id} className="border-t border-slate-50">
                  <td className="py-2 pr-4 text-slate-400">{i + 1}</td>
                  <td className="py-2 pr-4 font-medium text-slate-800">{d.siswa_nama}</td>
                  <td className="py-2 pr-4 text-slate-500 text-xs">{d.nis}</td>
                  <td className="py-2">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${d.status==='H'?'bg-green-100 text-green-700':d.status==='I'?'bg-blue-100 text-blue-700':d.status==='S'?'bg-amber-100 text-amber-700':'bg-red-100 text-red-700'}`}>
                      {d.status==='H'?'Hadir':d.status==='I'?'Izin':d.status==='S'?'Sakit':'Alpha'}
                    </span>
                  </td>
                </tr>
              ))}
              {detailData.length === 0 && <tr><td colSpan={4} className="py-8 text-center text-slate-400">Tidak ada detail.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="mt-4">
          <button onClick={() => { setShowDetail(null); setDetailData([]) }} className="w-full h-10 bg-slate-100 text-slate-600 rounded-lg text-sm font-semibold">Tutup</button>
        </div>
      </Modal>
    </PageWrapper>
  )
}
