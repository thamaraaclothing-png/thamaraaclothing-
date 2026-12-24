import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Toast() {
  const { toasts } = useStore();
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 pointer-events-none w-[92vw] max-w-md items-center">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-3 px-5 py-3 bg-[#2B0910] text-[#FAF7F2] border border-[#C5A059]/40 shadow-2xl text-sm tracking-wide"
          >
            {toast.type === 'info' ? (
              <Info className="w-4 h-4 text-[#DFC388] shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#DFC388] shrink-0" />
            )}
            <span className="truncate">{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
