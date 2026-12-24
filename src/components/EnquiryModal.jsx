import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, MessageCircle, CheckCircle2, Send } from 'lucide-react';
import { formatPrice } from '../data/sarees';
import { useStore } from '../context/StoreContext';

export const WHATSAPP_NUMBER = '918374845444';

export const buildWhatsappUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const buildProductWhatsappUrl = (product, selectedColor) => {
  if (!product) return `https://wa.me/${WHATSAPP_NUMBER}`;
  return buildWhatsappUrl(
    `Hello THAMARAA, I would like to enquire about:\n• ${product.name}\n• SKU: ${product.sku}\n• Shade: ${selectedColor || product.color}\n• Price: ${formatPrice(product.price)}`
  );
};

export default function EnquiryModal({ open, onClose, product, selectedColor }) {
  const { showToast } = useStore();
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState('');

  useEffect(() => {
    if (open && product) {
      setSubmitted(false);
      setSubmittedUrl('');
      setForm({
        name: '',
        phone: '',
        email: '',
        message: `Hi, I would like to enquire about ${product.name} (${selectedColor || product.color}).`,
      });
    }
  }, [open, product, selectedColor]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!product) return;

    const details = [
      'Hello THAMARAA, I would like to enquire about:',
      `• Product: ${product.name}`,
      `• SKU: ${product.sku}`,
      `• Shade: ${selectedColor || product.color}`,
      `• Price: ${formatPrice(product.price)}`,
      '',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      form.message ? `Message: ${form.message}` : null,
    ]
      .filter((line) => line !== null)
      .join('\n');

    const url = buildWhatsappUrl(details);
    setSubmittedUrl(url);
    setSubmitted(true);
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Enquiry sent — opening WhatsApp');
  };

  const whatsappUrl = product
    ? buildWhatsappUrl(
        `Hello THAMARAA, I would like to enquire about:\n• ${product.name}\n• SKU: ${product.sku}\n• Shade: ${selectedColor || product.color}\n• Price: ${formatPrice(product.price)}`
      )
    : '#';

  return (
    <AnimatePresence>
      {open && product && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#2B0910]/65 backdrop-blur-[3px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#FAF7F2] border border-[#C5A059]/45 shadow-2xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close enquiry dialog"
              className="absolute top-4 right-4 w-9 h-9 border border-[#E2D8C8] flex items-center justify-center text-[#2A1719] hover:text-[#5E1624] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-[10px] uppercase tracking-[0.26em] text-[#9D7A39] font-semibold">
              Personal Concierge
            </span>
            <h2 className="font-display text-3xl text-[#2A1719] mt-1">
              Product Enquiry
            </h2>

            {/* Selected Product Preview */}
            <div className="mt-5 flex items-center gap-4 p-3.5 bg-[#F4EFE6] border border-[#E2D8C8]">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-16 aspect-[3/4] object-cover object-top border border-[#E2D8C8] shrink-0"
              />
              <div className="min-w-0">
                <p className="font-display text-lg leading-snug text-[#2A1719] truncate">
                  {product.name}
                </p>
                <p className="text-[11px] text-[#7D6C66] uppercase tracking-[0.12em] mt-0.5">
                  Shade: {selectedColor || product.color} &middot; {product.sku}
                </p>
                <p className="text-sm font-semibold text-[#5E1624] mt-1">
                  {formatPrice(product.price)}
                </p>
              </div>
            </div>

            {submitted ? (
              <div className="mt-7 py-8 px-4 text-center bg-[#F4EFE6] border border-[#C5A059]/45 space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#5E1624] mx-auto" strokeWidth={1.5} />
                <h3 className="font-display text-2xl text-[#2A1719]">Enquiry Ready on WhatsApp</h3>
                <p className="text-sm text-[#5A4844] font-light">
                  Thank you! Send the pre-filled message to our concierge at{' '}
                  <a
                    href={`tel:+${WHATSAPP_NUMBER}`}
                    className="font-medium text-[#5E1624] hover:underline"
                  >
                    +91 83748 45444
                  </a>{' '}
                  for availability, drape video, and bespoke blouse details.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  {submittedUrl && (
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 border border-[#C5A059] text-[#5E1624] hover:bg-[#C5A059]/15 text-[10px] uppercase tracking-[0.22em] font-semibold inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Open WhatsApp</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-7 py-2.5 bg-[#5E1624] text-[#FAF7F2] text-[10px] uppercase tracking-[0.22em] font-semibold cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A4844] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 bg-[#F4EFE6]/60 border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A4844] mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 bg-[#F4EFE6]/60 border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A4844] mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 bg-[#F4EFE6]/60 border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.18em] text-[#5A4844] mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#F4EFE6]/60 border border-[#D8CBB8] text-sm focus:outline-none focus:border-[#5E1624]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#5E1624] hover:bg-[#420D18] text-[#FAF7F2] text-[11px] uppercase tracking-[0.24em] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Enquiry</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 border border-[#C5A059] text-[#5E1624] hover:bg-[#C5A059]/15 text-[11px] uppercase tracking-[0.22em] font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
