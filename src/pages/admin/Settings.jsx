import PageWrapper from '@/components/layout/PageWrapper'
import { Settings } from 'lucide-react'

export default function AdminSettings() {
  return (
    <PageWrapper breadcrumb="Pengaturan">
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
          <Settings size={28} className="text-slate-400" />
        </div>
        <h2 className="font-heading font-semibold text-slate-700 text-lg mb-1">Pengaturan Sistem</h2>
        <p className="text-sm text-slate-400">Halaman ini sedang dalam pengembangan.</p>
      </div>
    </PageWrapper>
  )
}
