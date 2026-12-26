import { motion } from 'framer-motion';
import { WhatsAppIcon } from './SocialIcons';
import { buildWhatsappUrl } from './EnquiryModal';

const DEFAULT_MESSAGE = 'Hello THAMARAA, I would like to enquire about your saree collection.';

export default function FloatingWhatsApp() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      className="fixed bottom-5 right-4 sm:bottom-7 sm:right-7 z-50 flex items-center gap-3 pointer-events-none"
    >
      <a
        href={buildWhatsappUrl(DEFAULT_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with THAMARAA on WhatsApp"
        className="peer order-2 pointer-events-auto relative flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_10px_28px_rgba(37,211,102,0.4)] hover:shadow-[0_14px_34px_rgba(37,211,102,0.52)] hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping [animation-duration:2.6s]"
        />
        <WhatsAppIcon className="relative w-6 h-6 sm:w-7 sm:h-7" />
      </a>
      <span className="order-1 hidden sm:inline-flex items-center px-3.5 py-2 rounded-full bg-[#2B0910] text-[#FAF7F2] border border-[#C5A059]/45 text-[11px] uppercase tracking-[0.18em] font-medium shadow-xl opacity-0 translate-x-2 peer-hover:opacity-100 peer-hover:translate-x-0 peer-focus-visible:opacity-100 peer-focus-visible:translate-x-0 transition-all duration-300 whitespace-nowrap">
        Chat on WhatsApp
      </span>
    </motion.div>
  );
}
