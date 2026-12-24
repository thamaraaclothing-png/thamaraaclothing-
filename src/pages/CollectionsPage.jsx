import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS, CATEGORIES } from '../data/sarees';
import SectionHeading from '../components/SectionHeading';

export default function CollectionsPage() {
  return (
    <div className="bg-[#FAF7F2]">
      {/* Hero Banner */}
      <section className="bg-[#2B0910] text-[#FAF7F2] py-20 lg:py-24 border-b border-[#C5A059]/30 relative overflow-hidden">
        <img
          src="/images/bridal-banner.png"
          alt="THAMARAA Editorial Collections"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#C5A059]" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#DFC388]">
              Curated Lookbooks
            </span>
            <span className="h-px w-8 bg-[#C5A059]" />
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-medium">
            Seasonal Edits &amp; Archives
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#E6DBCB] font-light max-w-2xl mx-auto leading-relaxed">
            Each THAMARAA collection honors a distinct Indian weaving lineage, thoughtfully reimagined
            in burgundy, antique champagne gold, ivory, and warm sandstone tones.
          </p>
        </div>
      </section>

      {/* Alternating Editorial Collection Showcases */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 space-y-20">
        {COLLECTIONS.map((col, idx) => (
          <motion.div
            key={col.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
          >
            <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <Link
                to={`/shop?category=${encodeURIComponent(col.categoryFilter)}`}
                className="group block overflow-hidden border border-[#E2D8C8] bg-[#EAE1D3]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={col.image}
                    alt={col.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </Link>
            </div>

            <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <span className="inline-block px-3 py-1 bg-[#F4EFE6] border border-[#C5A059]/45 text-[10px] uppercase tracking-[0.22em] text-[#9D7A39] font-semibold mb-4">
                {col.tag}
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-[#2A1719] font-medium leading-[1.1]">
                {col.title}
              </h2>
              <p className="text-sm uppercase tracking-[0.2em] text-[#5E1624] mt-2 font-medium">
                {col.subtitle}
              </p>
              <div className="gold-divider-left my-6 w-28" />
              <p className="text-sm sm:text-base text-[#5A4844] leading-relaxed font-light">
                {col.description}
              </p>
              <Link
                to={`/shop?category=${encodeURIComponent(col.categoryFilter)}`}
                className="mt-8 inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#5E1624] hover:bg-[#420D18] text-[#FAF7F2] text-[11px] uppercase tracking-[0.22em] font-semibold transition-colors"
              >
                <span>Explore This Edit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Complete 24-Category Directory */}
      <section className="bg-[#F4EFE6] border-t border-[#E2D8C8] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Full Weave Directory"
            title="All Twenty-Four Collections"
            subtitle="Navigate straight into your preferred silhouette, loom cluster, or occasion."
          />

          <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/shop?category=${encodeURIComponent(cat.name)}`}
                className="group bg-[#FAF7F2] border border-[#E2D8C8] overflow-hidden hover:border-[#C5A059] transition-colors flex flex-col"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#EAE1D3]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover object-top transition-transform duration-600 group-hover:scale-106"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl text-[#2A1719] group-hover:text-[#5E1624] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#6B5B58] mt-1 line-clamp-2">{cat.description}</p>
                  </div>
                  <span className="mt-3 text-[10px] uppercase tracking-[0.2em] text-[#9D7A39] font-semibold inline-flex items-center gap-1">
                    {cat.count} Styles <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
