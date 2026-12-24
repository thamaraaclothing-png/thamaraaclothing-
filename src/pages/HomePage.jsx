import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Star,
  Award,
  Truck,
  Sparkles,
  ShieldCheck,
  Quote,
} from 'lucide-react';
import {
  PRODUCTS,
  CATEGORIES,
  COLLECTIONS,
  TESTIMONIALS,
} from '../data/sarees';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/SectionHeading';

const HERO_SLIDES = [
  {
    src: '/images/hero-slide-1.png',
    alt: 'THAMARAA Embroidered Red Silk Saree Editorial Banner',
    position: 'object-[76%_20%]',
    eyebrow: 'Heritage Silk & Bridal Couture',
    headline: 'Elegance Woven in Every Thread.',
  },
  {
    src: '/images/hero-slide-2.png',
    alt: 'THAMARAA Regal Pink Silk Saree in a Heritage Corridor',
    position: 'object-[72%_18%]',
    eyebrow: 'Kanchipuram & Banarasi Archive',
    headline: 'Timeless Grace, Handcrafted Pure.',
  },
  {
    src: '/images/hero-slide-3.png',
    alt: 'THAMARAA Bridal & Festive Group Portrait',
    position: 'object-[72%_20%]',
    eyebrow: 'Bridal & Festive Ensembles',
    headline: 'Celebration Woven in Every Story.',
  },
  {
    src: '/images/hero-slide-4.png',
    alt: 'THAMARAA Handloom Courtyard Editorial Banner',
    position: 'object-[72%_20%]',
    eyebrow: 'Everyday Handloom Edit',
    headline: 'Quiet Luxury, Draped Effortlessly.',
  },
];

export default function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
  const bestsellers = PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const activeSlide = HERO_SLIDES[heroIndex];

  return (
    <div className="w-full overflow-hidden">
      {/* 1. Full-Width Luxury Hero Carousel */}
      <section className="relative w-full min-h-[88vh] lg:min-h-[96vh] flex items-center bg-[#2B0910] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeSlide.src}
            src={activeSlide.src}
            alt={activeSlide.alt}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 0.9 }, scale: { duration: 6, ease: 'easeOut' } }}
            className={`absolute inset-0 w-full h-full object-cover ${activeSlide.position}`}
          />
        </AnimatePresence>
        {/* Luxury editorial vignette gradient for effortless typography & overlaid navbar legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2B0910]/82 via-[#2B0910]/42 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B0910]/55 via-transparent to-[#2B0910]/62" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-36 pb-20 sm:pt-44 sm:pb-24 lg:pt-48 w-full">
          <div className="max-w-xl">
            <motion.div
              key={`eyebrow-${heroIndex}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="h-px w-10 bg-[#C5A059]" />
              <span className="text-[11px] uppercase tracking-[0.32em] text-[#DFC388] font-medium">
                {activeSlide.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              key={`title-${heroIndex}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-6xl lg:text-[68px] font-medium text-[#FAF7F2] leading-[1.06] tracking-tight"
            >
              {activeSlide.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-6 text-sm sm:text-base text-[#EFE6D8] leading-relaxed font-light max-w-lg"
            >
              Heirloom Kanchipuram, luminous tissue silk, and kadwa Banarasi weaves crafted on
              master looms across India—curated for timeless grace and modern bridal poise.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.48 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/shop"
                className="px-8 py-4 bg-[#C5A059] hover:bg-[#DFC388] text-[#2B0910] text-[11px] uppercase tracking-[0.24em] font-semibold flex items-center gap-2.5 transition-all duration-300 shadow-lg"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/collections"
                className="px-8 py-4 bg-transparent border border-[#FAF7F2]/65 hover:border-[#C5A059] hover:bg-[#FAF7F2]/10 text-[#FAF7F2] text-[11px] uppercase tracking-[0.24em] font-medium transition-all duration-300"
              >
                Explore Collections
              </Link>
            </motion.div>

            {/* Subtle Stats Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.65 }}
              className="mt-12 pt-7 border-t border-[#C5A059]/30 flex flex-wrap gap-8 sm:gap-12"
            >
              {[
                { value: '100%', label: 'Silk Mark Certified' },
                { value: '45+', label: 'Master Loom Families' },
                { value: '18,000+', label: 'Draped Worldwide' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl sm:text-3xl text-[#DFC388] font-medium leading-none">
                    {stat.value}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#DDD0BC] mt-1.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Luxury Heritage Marquee Strip */}
      <div className="bg-[#5E1624] text-[#F4EFE6] py-3.5 overflow-hidden border-y border-[#C5A059]/35">
        <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap text-[11px] uppercase tracking-[0.28em]">
          {Array.from({ length: 2 }).map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center gap-10 pr-10">
              <span>Kanchipuram Mulberry Silk</span>
              <Sparkles className="w-3 h-3 text-[#C5A059]" />
              <span>Varanasi Kadwa Brocade</span>
              <Sparkles className="w-3 h-3 text-[#C5A059]" />
              <span>Bridal Zardosi Couture</span>
              <Sparkles className="w-3 h-3 text-[#C5A059]" />
              <span>Handloom Chanderi &amp; Kasavu</span>
              <Sparkles className="w-3 h-3 text-[#C5A059]" />
              <span>Complimentary Muslin Storage Bag</span>
              <Sparkles className="w-3 h-3 text-[#C5A059]" />
            </div>
          ))}
        </div>
      </div>

      {/* 3. Trust Pillars */}
      <section className="bg-[#F4EFE6] border-b border-[#E2D8C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {[
            {
              Icon: ShieldCheck,
              title: 'Silk Mark Certified',
              desc: 'Authenticity guaranteed on every handloom silk.',
            },
            {
              Icon: Truck,
              title: 'Insured Express Delivery',
              desc: 'Complimentary pan-India shipping above ₹12,000.',
            },
            {
              Icon: Award,
              title: 'Heirloom Packaging',
              desc: 'Breathable cotton muslin wraps & care cards.',
            },
            {
              Icon: Sparkles,
              title: 'Direct Loom Provenance',
              desc: 'Sourced directly from Indian master weavers.',
            },
          ].map(({ Icon, title, desc }) => (
            <div key={title} className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3.5">
              <div className="w-11 h-11 rounded-full border border-[#C5A059]/50 bg-[#FAF7F2] flex items-center justify-center text-[#5E1624] shrink-0">
                <Icon className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-display text-lg font-medium text-[#2A1719] leading-tight">
                  {title}
                </h3>
                <p className="text-xs text-[#6B5B58] mt-1 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Shop by Category (all 10 categories) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Curated Silhouette Directory"
            title="Shop by Category"
            subtitle="Explore twenty-four timeless expressions of Indian draping artistry—from Kanchipuram and Banarasi heirlooms to lehengas, blouses, dupattas, and handloom dhotis."
            align="left"
          />
          <Link
            to="/shop"
            className="luxury-link inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-semibold text-[#5E1624] shrink-0"
          >
            <span>Browse All Sarees</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5 sm:gap-7">
          {CATEGORIES.map((category, i) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.02, 0.25) }}
              className="flex justify-center"
            >
              <Link
                to={`/shop?category=${encodeURIComponent(category.name)}`}
                className="group flex flex-col items-center w-full max-w-[190px]"
              >
                <div className="relative w-full aspect-square rounded-full overflow-hidden bg-[#EAE1D3] border-[3px] border-[#8B2336] shadow-[0_12px_28px_rgba(43,9,16,0.12)] ring-2 ring-transparent ring-offset-4 ring-offset-[#FAF7F2] transition-all duration-400 group-hover:ring-[#C5A059] group-hover:border-[#5E1624] group-hover:shadow-[0_18px_38px_rgba(94,22,36,0.22)]">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-[50%_12%] scale-105 transition-transform duration-700 ease-out group-hover:scale-115"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B0910]/90 via-[#2B0910]/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-4 sm:bottom-5 px-2.5 text-center">
                    <p className="font-display text-lg sm:text-[19px] font-medium text-[#FAF7F2] tracking-wide leading-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
                      {category.shortName}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. New Arrivals */}
      <section className="bg-[#F4EFE6] border-y border-[#E2D8C8] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Fresh Off The Loom"
              title="New Arrivals"
              subtitle="Limited-run editions woven in burgundy, antique gold, and luminous ivory for the upcoming festive season."
              align="left"
            />
            <Link
              to="/shop?sort=newest"
              className="luxury-link inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-semibold text-[#5E1624] shrink-0"
            >
              <span>View All Arrivals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {newArrivals.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Collections Editorial Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-24">
        <SectionHeading
          eyebrow="Seasonal Lookbooks"
          title="Featured Collections"
          subtitle="Thoughtfully themed edits designed around craft lineage, ceremonial mood, and luminous Indian color palettes."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {COLLECTIONS.map((col, idx) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
            >
              <Link
                to={`/shop?category=${encodeURIComponent(col.categoryFilter)}`}
                className="group relative block aspect-[16/11] sm:aspect-[16/10] overflow-hidden bg-[#2B0910] border border-[#E2D8C8]"
              >
                <img
                  src={col.image}
                  alt={col.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B0910]/90 via-[#2B0910]/35 to-transparent" />
                <div className="absolute inset-0 p-7 sm:p-9 flex flex-col justify-end">
                  <span className="inline-block w-fit px-3 py-1 border border-[#C5A059]/60 bg-[#2B0910]/45 text-[#DFC388] text-[10px] uppercase tracking-[0.22em] mb-3">
                    {col.tag}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl text-[#FAF7F2] font-medium">
                    {col.title}
                  </h3>
                  <p className="text-sm text-[#E9DFCF] mt-2 max-w-md font-light line-clamp-2">
                    {col.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#DFC388] font-semibold group-hover:gap-3 transition-all">
                    <span>Discover Edit</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7. Special Offers Bridal Banner */}
      <section className="relative w-full py-20 lg:py-28 bg-[#2B0910] overflow-hidden">
        <img
          src="/images/bridal-banner.png"
          alt="THAMARAA Bridal Privilege Offer"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2B0910]/95 via-[#2B0910]/75 to-[#2B0910]/30" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="max-w-xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#C5A059]" />
              <span className="text-[11px] uppercase tracking-[0.3em] text-[#DFC388] font-semibold">
                Seasonal Trousseau Privilege
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-[#FAF7F2] font-medium leading-[1.1]">
              Up to 22% Off Bridal &amp; Heirloom Silks
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#E6DBCB] leading-relaxed font-light">
              Enjoy an additional <strong className="text-[#DFC388] font-semibold">15% privilege</strong> on
              curated trousseau orders above ₹10,000, or flat ₹2,500 off orders above ₹18,000.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {[
                { code: 'THAMARAA15', note: '15% Off ₹10,000+' },
                { code: 'ROYAL2500', note: '₹2,500 Off ₹18,000+' },
                { code: 'FIRSTDRAPE', note: '10% Welcome Offer' },
              ].map((offer) => (
                <div
                  key={offer.code}
                  className="px-4 py-2.5 border border-dashed border-[#C5A059]/70 bg-[#2B0910]/65 backdrop-blur-sm"
                >
                  <p className="text-xs font-mono tracking-[0.2em] text-[#DFC388] font-semibold">
                    {offer.code}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#EAE1D3] mt-0.5">
                    {offer.note}
                  </p>
                </div>
              ))}
            </div>

            <Link
              to="/shop?category=Handmade%20Bridal%20Collections"
              className="mt-8 inline-flex items-center gap-2.5 px-8 py-4 bg-[#C5A059] hover:bg-[#DFC388] text-[#2B0910] text-[11px] uppercase tracking-[0.24em] font-semibold transition-colors"
            >
              <span>Shop Bridal Privileges</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 8. Bestselling Sarees */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Most Coveted Heirlooms"
            title="Bestselling Sarees"
            subtitle="Beloved silhouettes celebrated by brides, collectors, and connoisseurs across India and overseas."
            align="left"
          />
          <Link
            to="/shop?sort=rating"
            className="luxury-link inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-semibold text-[#5E1624] shrink-0"
          >
            <span>Explore Bestsellers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {bestsellers.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* 9. Customer Testimonials (Auto-Scrolling Marquee) */}
      <section className="bg-[#F4EFE6] border-y border-[#E2D8C8] py-20 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Words From Our Patrons"
            title="Draped in Appreciation"
            subtitle="Reflections from women who chose THAMARAA for weddings, milestones, and cherished family gatherings."
          />
        </div>

        <div className="relative mt-14 w-full overflow-hidden">
          {/* Soft edge fade masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-[#F4EFE6] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-[#F4EFE6] to-transparent z-10" />

          <div className="flex w-max animate-testimonials">
            {Array.from({ length: 2 }).map((_, loopIdx) => (
              <div
                key={loopIdx}
                aria-hidden={loopIdx === 1}
                className="flex gap-6 pr-6 items-stretch"
              >
                {TESTIMONIALS.map((item) => (
                  <blockquote
                    key={`${loopIdx}-${item.id}`}
                    className="w-[300px] sm:w-[340px] lg:w-[360px] shrink-0 bg-[#FAF7F2] border border-[#E2D8C8] p-7 flex flex-col justify-between hover:border-[#C5A059] transition-colors"
                  >
                    <div>
                      <Quote className="w-7 h-7 text-[#C5A059]/70 mb-4" strokeWidth={1.2} />
                      <div className="flex gap-1 mb-4">
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
                        ))}
                      </div>
                      <p className="font-display text-[19px] leading-relaxed text-[#2A1719] italic">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    <footer className="mt-6 pt-5 border-t border-[#EAE1D3]">
                      <p className="text-sm font-semibold text-[#5E1624]">{item.name}</p>
                      <p className="text-[11px] text-[#7D6C66] uppercase tracking-[0.14em] mt-0.5">
                        {item.location} &middot; Verified Buyer
                      </p>
                      <p className="text-[11px] text-[#9D7A39] mt-1 line-clamp-1">{item.saree}</p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
