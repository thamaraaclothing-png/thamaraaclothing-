import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col max-w-2xl ${alignment}`}
    >
      {eyebrow && (
        <div className={`flex items-center gap-3 mb-3 ${align === 'center' ? 'justify-center' : ''}`}>
          <span className="h-px w-7 bg-[#C5A059]" />
          <span
            className={`text-[10px] sm:text-[11px] uppercase tracking-[0.28em] font-semibold ${
              light ? 'text-[#DFC388]' : 'text-[#9D7A39]'
            }`}
          >
            {eyebrow}
          </span>
          <span className="h-px w-7 bg-[#C5A059]" />
        </div>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.12] tracking-tight ${
          light ? 'text-[#FAF7F2]' : 'text-[#2A1719]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-sm sm:text-[15px] leading-relaxed font-light ${
            light ? 'text-[#DFD4C4]' : 'text-[#6B5B58]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
