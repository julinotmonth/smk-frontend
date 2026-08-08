import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle } from 'lucide-react'
import { useEffect } from 'react'

/**
 * Toast — notifikasi pojok kanan bawah, auto-dismiss.
 */
export default function Toast({ message, type = 'success', visible, onHide }) {
  useEffect(() => {
    if (visible) {
      const t = setTimeout(onHide, 3000)
      return () => clearTimeout(t)
    }
  }, [visible, onHide])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, x: 20 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-white text-sm font-body font-medium ${
            type === 'success' ? 'bg-green-500' : 'bg-red-500'
          }`}
        >
          {type === 'success' ? <CheckCircle size={16} /> : <XCircle size={16} />}
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
