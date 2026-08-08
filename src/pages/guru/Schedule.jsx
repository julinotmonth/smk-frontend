import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react'
import PageWrapper from '@/components/layout/PageWrapper'
import { useAuth } from '@/hooks/useAuth'
import { jadwalApi } from '@/utils/api'
import { format, startOfWeek, addDays, addWeeks, subWeeks } from 'date-fns'
import { id } from 'date-fns/locale'

const HARI = ['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu']
const MAPEL_COLORS = {
  'Pemrograman Web': '#3B82F6',
  'Basis Data': '#8B5CF6',
  'Jaringan Komputer': '#14B8A6',
  'Matematika': '#F59E0B',
  'Bahasa Indonesia': '#EC4899',
}
function getMapelColor(mapel) { return MAPEL_COLORS[mapel] || '#64748B' }

export default function Schedule() {
  const { user } = useAuth()
  const [weekOffset, setWeekOffset] = useState(0)
  const [openDay, setOpenDay] = useState(null)
  const [jadwal, setJadwal] = useState([])

  useEffect(() => {
    jadwalApi.getAll().then(setJadwal).catch(() => {})
  }, [])

  const today = new Date()
  const baseMonday = startOfWeek(addWeeks(today, weekOffset), { weekStartsOn: 1 })
  const weekLabel = `${format(baseMonday, 'd MMM', { locale: id })} – ${format(addDays(baseMonday, 6), 'd MMM yyyy', { locale: id })}`
  const isCurrentWeek = weekOffset === 0

  return (
    <PageWrapper breadcrumb="Jadwal Mengajar">
      <div className="mb-5">
        <h1 className="font-heading font-bold text-2xl text-slate-900">Jadwal Mengajar Saya</h1>
        <p className="text-sm text-slate-500 mt-1">{user?.nama} · {weekLabel}</p>
      </div>

      <div className="flex items-center gap-3 mb-5">
        <button onClick={() => setWeekOffset(w => w - 1)} className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors"><ChevronLeft size={18} /></button>
        <span className="font-medium text-slate-700 text-sm min-w-[180px] text-center">{weekLabel}</span>
        <button onClick={() => setWeekOffset(w => w + 1)} className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors"><ChevronRight size={18} /></button>
        {!isCurrentWeek && (
          <button onClick={() => setWeekOffset(0)} className="ml-2 px-3 py-1.5 text-xs font-medium text-primary border border-primary rounded-lg hover:bg-blue-50 transition-colors">
            Kembali ke Minggu Ini
          </button>
        )}
      </div>

      {/* Desktop Grid */}
      <div className="hidden md:block bg-white rounded-2xl shadow-card overflow-hidden">
        <div className="grid grid-cols-7 border-b border-slate-100">
          {HARI.map((hari, i) => {
            const date = addDays(baseMonday, i)
            const isToday = format(date, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')
            return (
              <div key={hari} className={`p-3 text-center border-r border-slate-100 last:border-0 ${isToday ? 'bg-blue-50' : ''}`}>
                <p className={`text-xs font-semibold ${isToday ? 'text-primary' : 'text-slate-500'}`}>{hari}</p>
                <p className={`text-lg font-heading font-bold mt-0.5 ${isToday ? 'text-primary' : 'text-slate-800'}`}>{format(date, 'd')}</p>
              </div>
            )
          })}
        </div>
        <div className="grid grid-cols-7 min-h-[240px]">
          {HARI.map((hari, i) => {
            const hariJadwal = jadwal.filter(j => j.hari === hari)
            const date = addDays(baseMonday, i)
            const isToday = format(date, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')
            return (
              <div key={hari} className={`p-2 border-r border-slate-100 last:border-0 ${isToday ? 'bg-blue-50/30' : ''}`}>
                {hariJadwal.length === 0 ? (
                  <div className="h-full flex items-center justify-center"><p className="text-xs text-slate-300">—</p></div>
                ) : (
                  <div className="space-y-2 pt-1">
                    {hariJadwal.map(j => (
                      <motion.div key={j.id} whileHover={{ scale: 1.03, boxShadow: '0 4px 12px rgba(0,0,0,.1)' }}
                        className="rounded-lg p-2 text-white cursor-pointer" style={{ background: getMapelColor(j.mapel) }}>
                        <p className="text-[10px] font-bold opacity-80">{j.jam}</p>
                        <p className="text-xs font-semibold leading-tight mt-0.5">{j.mapel}</p>
                        <p className="text-[10px] opacity-75 mt-0.5">{j.kelas}</p>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Mobile Accordion */}
      <div className="md:hidden space-y-2">
        {HARI.map((hari, i) => {
          const hariJadwal = jadwal.filter(j => j.hari === hari)
          const date = addDays(baseMonday, i)
          const isToday = format(date, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')
          const isOpen = openDay === hari
          return (
            <div key={hari} className="bg-white rounded-xl shadow-card overflow-hidden">
              <button onClick={() => setOpenDay(isOpen ? null : hari)} className={`w-full flex items-center justify-between px-4 py-3 ${isToday ? 'bg-blue-50' : ''}`}>
                <div className="flex items-center gap-3">
                  <CalendarDays size={16} className={isToday ? 'text-primary' : 'text-slate-400'} />
                  <span className={`font-medium text-sm ${isToday ? 'text-primary' : 'text-slate-700'}`}>{hari}</span>
                  <span className="text-xs text-slate-400">{format(date, 'd MMM', { locale: id })}</span>
                  {hariJadwal.length > 0 && <span className="px-2 py-0.5 bg-blue-100 text-blue-600 rounded-full text-xs font-medium">{hariJadwal.length} jadwal</span>}
                </div>
                <ChevronRight size={16} className={`text-slate-400 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                    <div className="px-4 pb-3 space-y-2">
                      {hariJadwal.length === 0 ? (
                        <p className="text-sm text-slate-400 py-3 text-center">Tidak ada jadwal hari ini.</p>
                      ) : hariJadwal.map(j => (
                        <div key={j.id} className="flex items-center gap-3 p-3 rounded-xl"
                          style={{ background: getMapelColor(j.mapel) + '15', borderLeft: `3px solid ${getMapelColor(j.mapel)}` }}>
                          <div>
                            <p className="text-xs text-slate-500">{j.jam}</p>
                            <p className="font-semibold text-sm text-slate-800">{j.mapel}</p>
                            <p className="text-xs text-slate-500">{j.kelas}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        {Object.entries(MAPEL_COLORS).map(([mapel, color]) => (
          <div key={mapel} className="flex items-center gap-2 text-xs text-slate-600">
            <span className="w-3 h-3 rounded-sm" style={{ background: color }} />{mapel}
          </div>
        ))}
      </div>
    </PageWrapper>
  )
}
