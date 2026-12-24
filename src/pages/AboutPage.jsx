import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Heart, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

export default function AboutPage() {
  return (
    <div className="bg-[#FAF7F2]">
      {/* Hero */}
      <section className="relative bg-[#2B0910] text-[#FAF7F2] py-24 lg:py-32 overflow-hidden">
        <img
          src="/images/hero-saree.png"
          alt="THAMARAA Heritage Atelier"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2B0910]/95 via-[#2B0910]/70 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#C5A059]" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#DFC388]">
                Our Story &amp; Lineage
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.08]">
              Preserving India&rsquo;s Finest Loom Traditions
            </h1>
            <p className="mt-5 text-sm sm:text-base text-[#E6DBCB] font-light leading-relaxed">
              Founded as a modern heirloom house, THAMARAA partners directly with forty-five master
              weaver families across Kanchipuram, Varanasi, Chanderi, and Kerala—bringing museum-grade
              textiles into contemporary wardrobes.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6"
        >
          <div className="aspect-[4/5] overflow-hidden border border-[#E2D8C8] bg-[#EAE1D3]">
            <img
              src="/images/saree-kanchipuram.png"
              alt="Handloom silk craftsmanship"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6 space-y-6"
        >
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#9D7A39] font-semibold">
            Quiet Luxury, Timeless Soul
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-[#2A1719] leading-[1.1]">
            Six Yards of Living Poetry
          </h2>
          <div className="gold-divider-left w-28" />
          <p className="text-sm sm:text-base text-[#5A4844] leading-relaxed font-light">
            Every saree inside the THAMARAA archive begins with ethically sourced mulberry yarns,
            tested antique champagne zari, and weeks of rhythmic hand-shuttle weaving. We reject
            fleeting excess in favor of enduring burgundy, ivory, champagne gold, and warm sand
            palettes that transcend seasons.
          </p>
          <p className="text-sm sm:text-base text-[#5A4844] leading-relaxed font-light">
            When you drape a THAMARAA piece, you carry the signature of a real artisan—certified
            for purity, finished with hand-knotted tassels, and nestled inside breathable unbleached
            cotton muslin built to last generations.
          </p>

          <div className="grid grid-cols-3 gap-5 pt-6 border-t border-[#E2D8C8]">
            {[
              { num: '45+', label: 'Loom Families' },
              { num: '100%', label: 'Pure Certified Silk' },
              { num: '28', label: 'Avg. Loom Days' },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl sm:text-4xl text-[#5E1624] font-medium">
                  {s.num}
                </p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#7D6C66] mt-1">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Values */}
      <section className="bg-[#F4EFE6] border-y border-[#E2D8C8] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Our Pillars"
            title="The THAMARAA Standard"
            subtitle="Four unwavering commitments behind every single handloom silk and couture piece."
          />
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                Icon: ShieldCheck,
                title: 'Silk Mark Purity',
                desc: 'Every pure silk drape is accompanied by authentic Silk Mark verification.',
              },
              {
                Icon: Heart,
                title: 'Fair Weaver Equity',
                desc: 'Direct partnerships ensure dignified livelihoods and multi-generational loom continuity.',
              },
              {
                Icon: Award,
                title: 'Heirloom Inspection',
                desc: 'Each inch of zari, border, and pleat fall is inspected by senior curators before dispatch.',
              },
              {
                Icon: Sparkles,
                title: 'Conscious Packaging',
                desc: 'Zero plastic keepsake boxes with unbleached cotton muslin covers for lifelong care.',
              },
            ].map(({ Icon, title, desc }) => (
              <div key={title} className="bg-[#FAF7F2] border border-[#E2D8C8] p-7">
                <Icon className="w-6 h-6 text-[#C5A059] mb-4" strokeWidth={1.5} />
                <h3 className="font-display text-2xl text-[#2A1719]">{title}</h3>
                <p className="text-sm text-[#6B5B58] mt-2 leading-relaxed font-light">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="font-display text-4xl sm:text-5xl text-[#2A1719]">
          Begin Your Heirloom Wardrobe
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#6B5B58] font-light max-w-xl mx-auto">
          Explore our curated edits or speak with a personal stylist for bridal trousseau guidance.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/shop"
            className="px-8 py-4 bg-[#5E1624] text-[#FAF7F2] text-[11px] uppercase tracking-[0.24em] font-semibold inline-flex items-center gap-2 hover:bg-[#420D18]"
          >
            <span>Explore Sarees</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="px-8 py-4 border border-[#5E1624] text-[#5E1624] text-[11px] uppercase tracking-[0.24em] font-semibold hover:bg-[#5E1624] hover:text-[#FAF7F2]"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
