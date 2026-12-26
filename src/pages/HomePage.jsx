import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Star,
  Sparkles,
  Quote,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  TESTIMONIALS,
} from '../data/sarees';
import SectionHeading from '../components/SectionHeading';
import { buildWhatsappUrl } from '../components/EnquiryModal';

const MOBILE_WHATSAPP_MESSAGE =
  'Hello THAMARAA, I would like to explore your sarees, lehengas, and made-to-measure pieces.';

const MOBILE_HERO_SLIDES = [
  {
    src: '/images/traditions/paithani.jpg',
    alt: 'THAMARAA royal purple silk saree with antique gold zari border',
    position: 'object-[50%_16%]',
  },
  {
    src: '/images/traditions/bandhani.jpg',
    alt: 'THAMARAA blush pink festive lehenga with gold zari',
    position: 'object-[50%_12%]',
  },
  {
    src: '/images/traditions/organza.jpg',
    alt: 'THAMARAA ivory embroidered organza ensemble',
    position: 'object-[50%_10%]',
  },
  {
    src: '/images/folder/dhotis-real.jpg',
    alt: 'THAMARAA ivory handloom silk saree with maroon border',
    position: 'object-[50%_12%]',
  },
];

const HERO_SLIDES = [
  {
    src: '/images/hero-slide-1.png',
    alt: 'THAMARAA Embroidered Red Silk Saree Editorial Banner',
    position: 'object-[76%_20%]',
    overlay: {
      title: 'Vintage',
      subtitle: 'Collection.',
      tagline: 'Elegance that never had an age.',
      titleClass: 'font-semibold tracking-[-0.01em]',
    },
  },
  {
    src: '/images/hero-slide-2.png',
    alt: 'THAMARAA Regal Pink Silk Saree in a Heritage Corridor',
    position: 'object-[72%_18%]',
    overlay: {
      title: 'Couture',
      subtitle: 'Lehangas',
      tagline: 'For the moments that sparkle.',
      titleClass: 'font-medium tracking-[-0.025em]',
    },
  },
  {
    src: '/images/hero-slide-3.png',
    alt: 'THAMARAA Bridal & Festive Group Portrait',
    position: 'object-[72%_20%]',
    overlay: {
      title: 'Festive',
      subtitle: 'Ensembles.',
      tagline: 'Celebration woven in every story.',
      titleClass: 'font-semibold tracking-[-0.01em]',
    },
  },
  {
    src: '/images/hero-slide-4.png',
    alt: 'THAMARAA Handloom Courtyard Editorial Banner',
    position: 'object-[72%_20%]',
    overlay: {
      title: 'Handloom',
      subtitle: 'Edit.',
      tagline: 'Quiet luxury, draped effortlessly.',
      titleClass: 'font-medium tracking-[-0.025em]',
    },
  },
];

const WEAVING_TRADITIONS = [
  {
    number: '01',
    id: 'kanchipuram-sarees',
    label: 'Kanchipuram Sarees',
    categoryName: 'Kanchipuram Sarees',
    description: 'Temple-town silk, generous zari borders and the weight of a keepsake.',
    image: '/images/traditions/kanchipuram.jpg',
    position: 'object-[50%_20%]',
    swatch: ['#6B1D5C', '#C5A059'],
  },
  {
    number: '02',
    id: 'banarasi',
    label: 'Banarasi Sarees',
    categoryName: 'Banarasi',
    description: 'Mughal-era motifs, brocade and a rich pallu.',
    image: '/images/traditions/banarasi.jpg',
    position: 'object-[45%_18%]',
    swatch: ['#1F4E4A', '#C5A059'],
  },
  {
    number: '03',
    id: 'chanderi',
    label: 'Chanderi Sarees',
    categoryName: 'Chanderi',
    description: 'Feather-light cotton-silk with a soft, pearl-like sheen.',
    image: '/images/traditions/chanderi.jpg',
    position: 'object-[50%_15%]',
    swatch: ['#687D6A', '#E8DFCF'],
  },
  {
    number: '04',
    id: 'gadwal',
    label: 'Gadwal Sarees',
    categoryName: 'Gadwal',
    description: 'A silk body, a cotton border and a contrast pallu — a Deccan classic.',
    image: '/images/traditions/gadwal.jpg',
    position: 'object-[50%_15%]',
    swatch: ['#8B2336', '#C5A059'],
  },
  {
    number: '05',
    id: 'paithani',
    label: 'Paithani Sarees',
    categoryName: 'Paithani',
    description: 'Handwoven silk, jewel colours and a signature peacock pallu.',
    image: '/images/folder/paithani-real.jpg',
    position: 'object-[50%_14%]',
    swatch: ['#74B9C4', '#C5A059'],
  },
  {
    number: '06',
    id: 'organza',
    label: 'Organza Sarees',
    categoryName: 'Organza',
    description: 'A sheer, airy drape with a modern glow.',
    image: '/images/traditions/organza.jpg',
    position: 'object-[50%_15%]',
    swatch: ['#234743', '#C5A059'],
  },
  {
    number: '07',
    id: 'patola',
    label: 'Patola Sarees',
    categoryName: 'Patola',
    description: 'Double-ikat geometry from Patan, woven on both sides.',
    image: '/images/traditions/patola.jpg',
    position: 'object-[50%_18%]',
    swatch: ['#6F2A1F', '#C5A059'],
  },
  {
    number: '08',
    id: 'tussar',
    label: 'Tussar Sarees',
    categoryName: 'Tussar',
    description: 'Earthy, textured silk with a natural golden sheen.',
    image: '/images/traditions/tussar.jpg',
    position: 'object-[50%_15%]',
    swatch: ['#7A4E2D', '#D9B675'],
  },
  {
    number: '09',
    id: 'mangalagiri',
    label: 'Mangalagiri Sarees',
    categoryName: 'Mangalagiri',
    description: 'Andhra cotton, fine zari borders and a crisp, poised drape.',
    image: '/images/traditions/mangalagiri.jpg',
    position: 'object-[50%_12%]',
    swatch: ['#6D7B63', '#D9C5A0'],
  },
  {
    number: '10',
    id: 'lehengas',
    label: 'Lehengas',
    categoryName: 'Lehengas',
    description: 'Regal bridal and festive lehenga ensembles in rich silk and antique zardosi.',
    image: '/images/folder/lehengas-real.jpg',
    position: 'object-[50%_14%]',
    swatch: ['#7A1F2D', '#C5A059'],
  },
  {
    number: '11',
    id: 'dresses',
    label: 'Dresses',
    categoryName: 'Dresses',
    description: 'Contemporary Indian ethnic dresses tailored in pure silk, organza, and cotton.',
    image: '/images/folder/dresses-real.jpg',
    position: 'object-[50%_14%]',
    swatch: ['#C88A7C', '#DFC388'],
  },
  {
    number: '12',
    id: 'kids',
    label: 'Kids',
    categoryName: 'Kids',
    description: 'Heirloom pattu pavadais and festive ethnic silhouettes crafted for little ones.',
    image: '/images/folder/kids-real.jpg',
    position: 'object-[50%_14%]',
    swatch: ['#D9822B', '#DFC388'],
  },
  {
    number: '13',
    id: 'daily-wear-sarees',
    label: 'Daily Wear Sarees',
    categoryName: 'Daily Wear Sarees',
    description: 'Easy, repeatable elegance for the everyday.',
    image: '/images/traditions/daily-wear.jpg',
    position: 'object-[68%_18%]',
    swatch: ['#B84A39', '#E0B462'],
  },
  {
    number: '14',
    id: 'frocks',
    label: 'Frocks',
    categoryName: 'Frocks',
    description: 'Graceful handloom long frocks blending traditional zari borders with modern ease.',
    image: '/images/folder/frocks-real.jpg',
    position: 'object-[50%_14%]',
    swatch: ['#E6B800', '#DFC388'],
  },
  {
    number: '15',
    id: 'handmade-bridal-collections',
    label: 'Handmade Bridal Collections',
    categoryName: 'Handmade Bridal Collections',
    description: 'One-of-a-kind handwoven and hand-embroidered bridal trousseau editions.',
    image: '/images/folder/bridal-real.jpg',
    position: 'object-[50%_16%]',
    swatch: ['#B81D24', '#DFC388'],
  },
  {
    number: '16',
    id: 'blouses',
    label: 'Blouses',
    categoryName: 'Blouses',
    description: 'Tailored silk, maggam-work, and brocade blouses paired for every drape.',
    image: '/images/folder/blouses-real.jpg',
    position: 'object-[50%_20%]',
    swatch: ['#D62E7A', '#C5A059'],
  },
  {
    number: '17',
    id: 'cotton-sarees',
    label: 'Cotton Sarees',
    categoryName: 'Cotton Sarees',
    description: 'Pure handloom cotton crafted for cool, effortless all-day grace.',
    image: '/images/traditions/cotton.jpg',
    position: 'object-[50%_12%]',
    swatch: ['#7C98AB', '#E8E3D9'],
  },
  {
    number: '18',
    id: 'venkatagiri-sarees',
    label: 'Venkatagiri Sarees',
    categoryName: 'Venkatagiri Sarees',
    description: 'Fine jamdani-weave silks prized for softness and golden edging.',
    image: '/images/traditions/venkatagiri.jpg',
    position: 'object-[50%_12%]',
    swatch: ['#C5B69E', '#DFC388'],
  },
  {
    number: '19',
    id: 'pochampally-saree',
    label: 'Pochampally Saree',
    categoryName: 'Pochampally Saree',
    description: 'Geometric Telangana ikat weaves radiating artisanal mastery.',
    image: '/images/traditions/pochampally.jpg',
    position: 'object-[50%_18%]',
    swatch: ['#9E2A2B', '#2C3E50'],
  },
  {
    number: '20',
    id: 'jamdani-sarees',
    label: 'Jamdani Sarees',
    categoryName: 'Jamdani Sarees',
    description: 'Extra-weft muslin and silk motifs handwoven with airy delicacy.',
    image: '/images/traditions/jamdani.jpg',
    position: 'object-[50%_12%]',
    swatch: ['#DDD5C7', '#9D7A39'],
  },
  {
    number: '21',
    id: 'bandhani-sarees',
    label: 'Bandhani Sarees',
    categoryName: 'Bandhani Sarees',
    description: 'Hand-tied heirloom tie-dye drapes kissed with antique zari borders.',
    image: '/images/traditions/bandhani.jpg',
    position: 'object-[50%_15%]',
    swatch: ['#C23B75', '#DFC388'],
  },
  {
    number: '22',
    id: 'work-sarees',
    label: 'Work Sarees',
    categoryName: 'Work Sarees',
    description: 'Zardosi, sequin, pearl, and hand-embroidered drapes for grand nights.',
    image: '/images/traditions/work-sarees.jpg',
    position: 'object-[50%_15%]',
    swatch: ['#4B1D52', '#C5A059'],
  },
  {
    number: '23',
    id: 'dupattas',
    label: 'Dupattas',
    categoryName: 'Dupattas',
    description: 'Pure Banarasi, organza, and tissue silk dupattas to elevate every ensemble.',
    image: '/images/folder/dupattas-real.jpg',
    position: 'object-[50%_18%]',
    swatch: ['#E83E8C', '#C5A059'],
  },
  {
    number: '24',
    id: 'pure-handloom-dhotis',
    label: 'Pure Handloom Dhotis',
    categoryName: 'Pure Handloom Dhotis',
    description: 'Traditional ivory pure silk and cotton handloom dhotis with zari borders.',
    image: '/images/folder/dhotis-real.jpg',
    position: 'object-[50%_14%]',
    swatch: ['#E8DFC5', '#8C1D28'],
  },
];

const BOUTIQUE_ITEMS = [
  {
    number: '01',
    id: 'dresses',
    label: 'Dresses',
    categoryName: 'Dresses',
    description: 'Easy silhouettes with an occasion-ready edge.',
    image: '/images/folder/dresses-real.jpg',
    position: 'object-[50%_14%]',
  },
  {
    number: '02',
    id: 'handmade-bridal-collections',
    label: 'Handmade Bridal Collections',
    categoryName: 'Handmade Bridal Collections',
    description: "Made by hand, for a day you'll remember by heart.",
    image: '/images/folder/bridal-real.jpg',
    position: 'object-[50%_16%]',
  },
  {
    number: '03',
    id: 'blouses',
    label: 'Blouses',
    categoryName: 'Blouses',
    description: 'The finishing note — tailored, detailed, yours.',
    image: '/images/folder/blouses-real.jpg',
    position: 'object-[50%_20%]',
  },
  {
    number: '04',
    id: 'dupattas',
    label: 'Dupattas',
    categoryName: 'Dupattas',
    description: 'A sweep of colour to complete the story.',
    image: '/images/folder/dupattas-real.jpg',
    position: 'object-[50%_18%]',
  },
  {
    number: '05',
    id: 'pure-handloom-dhotis',
    label: 'Pure Handloom Dhotis',
    categoryName: 'Pure Handloom Dhotis',
    description: 'Traditional handloom, available on enquiry.',
    image: '/images/folder/dhotis-real.jpg',
    position: 'object-[50%_14%]',
  },
];

export default function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [showAllTraditions, setShowAllTraditions] = useState(true);
  const [activeTraditionId, setActiveTraditionId] = useState(WEAVING_TRADITIONS[0].id);
  const [activeBoutiqueId, setActiveBoutiqueId] = useState(BOUTIQUE_ITEMS[0].id);
  const visibleTraditions = showAllTraditions
    ? WEAVING_TRADITIONS
    : WEAVING_TRADITIONS.slice(0, 12);
  const remainingTraditions = WEAVING_TRADITIONS.length - 12;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const activeSlide = HERO_SLIDES[heroIndex];
  const activeMobileSlide = MOBILE_HERO_SLIDES[heroIndex % MOBILE_HERO_SLIDES.length];

  return (
    <div className="w-full overflow-x-clip">
      {/* 1A. Mobile Editorial Hero View */}
      <section className="relative md:hidden w-full min-h-[560px] sm:min-h-[600px] flex flex-col justify-end bg-[#1D1614] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeMobileSlide.src}
            src={activeMobileSlide.src}
            alt={activeMobileSlide.alt}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 0.9 }, scale: { duration: 6, ease: 'easeOut' } }}
            className={`absolute inset-0 w-full h-full object-cover ${activeMobileSlide.position}`}
          />
        </AnimatePresence>

        {/* Subtle top fade */}
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#1D1614]/45 to-transparent pointer-events-none" />

        {/* Editorial bottom scrim kept low so the portrait stays bright & unobstructed */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(22,18,16,0.94) 0%, rgba(22,18,16,0.68) 28%, rgba(22,18,16,0.14) 50%, rgba(22,18,16,0) 70%)',
          }}
        />

        {/* Foreground Content */}
        <div className="relative z-10 px-5 pt-20 pb-5 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-2 text-[9px] uppercase tracking-[0.2em] text-[#EAE1D3]/90 font-medium">
              <span>Banjara Hills</span>
              <span aria-hidden="true" className="h-px w-5 bg-[#EAE1D3]/60" />
              <span>Hyderabad</span>
            </div>

            {/* Serif Headline */}
            <h1
              className="text-[clamp(1.65rem,7vw,2rem)] leading-[1.06] tracking-[-0.02em] font-normal text-[#FAF7F2]"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              <span className="block">Tradition with</span>
              <span className="block italic text-[#DFC388]">main-character</span>
              <span className="block">energy.</span>
            </h1>

            {/* Supporting Copy */}
            <p className="mt-2 text-[11.5px] leading-[1.48] text-[#F4EFE6]/90 font-light max-w-[290px]">
              Sarees, lehengas and made-to-measure pieces for women and little girls. Come in, or
              message us on WhatsApp.
            </p>

            {/* Compact Side-by-Side CTAs */}
            <div className="mt-3.5 flex flex-nowrap items-center gap-3">
              <Link
                to="/collections"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#DFC388] hover:bg-[#EAD29F] active:scale-[0.98] px-4 py-2.5 text-[9.5px] uppercase tracking-[0.12em] font-semibold text-[#1E1917] shadow-[0_10px_24px_rgba(0,0,0,0.26)] transition-all whitespace-nowrap shrink-0"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-3 h-3" strokeWidth={1.7} />
              </Link>

              <a
                href={buildWhatsappUrl(MOBILE_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 pb-0.5 border-b border-[#FAF7F2]/80 text-[9.5px] uppercase tracking-[0.12em] font-semibold text-[#FAF7F2] hover:text-[#DFC388] hover:border-[#DFC388] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Chat on WhatsApp</span>
                <ArrowRight className="w-3 h-3" strokeWidth={1.7} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 1B. Full-Width Desktop Luxury Hero Carousel */}
      <section className="hidden md:flex relative w-full min-h-[56vh] lg:min-h-[62vh] items-center bg-[#2B0910] overflow-hidden">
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
        {/* Subtle top gradient for overlaid navbar legibility */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#2B0910]/45 to-transparent pointer-events-none" />

        {/* Per-slide editorial lockup */}
        <AnimatePresence>
          {activeSlide.overlay && (
            <motion.div
              key="overlay-gradient"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 bg-gradient-to-r from-[#2B0910]/65 via-[#2B0910]/28 to-transparent pointer-events-none"
            />
          )}
        </AnimatePresence>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-14 w-full flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-[#FAF7F2] drop-shadow-[0_6px_28px_rgba(43,9,16,0.35)] pointer-events-none select-none"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4 text-[11px] uppercase tracking-[0.24em] text-[#EAE1D3]/92 font-medium">
              <span>Banjara Hills</span>
              <span aria-hidden="true" className="h-px w-8 bg-[#EAE1D3]/65" />
              <span>Hyderabad</span>
            </div>

            {/* Serif Headline */}
            <h1
              className="text-[clamp(2.85rem,5vw,4.35rem)] leading-[1.03] tracking-[-0.02em] font-normal text-[#FAF7F2]"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              <span className="block">Tradition with</span>
              <span className="block italic text-[#DFC388]">main-character</span>
              <span className="block">energy.</span>
            </h1>

            {/* Supporting Copy */}
            <p className="mt-4 text-[15px] lg:text-[16px] leading-[1.6] text-[#F4EFE6]/92 font-light max-w-md">
              Sarees, lehengas and made-to-measure pieces for women and little girls. Come in, or
              message us on WhatsApp.
            </p>
          </motion.div>

          {/* Desktop CTA Buttons Row */}
          <div className="mt-8 flex flex-wrap items-center gap-7 pointer-events-auto">
            <Link
              to="/collections"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-[#DFC388] hover:bg-[#EAD29F] active:scale-[0.98] px-8 py-4 text-[11.5px] uppercase tracking-[0.18em] font-semibold text-[#1E1917] shadow-[0_12px_28px_rgba(0,0,0,0.22)] transition-all"
            >
              <span>Explore Collections</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.7} />
            </Link>

            <a
              href={buildWhatsappUrl(MOBILE_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 pb-1.5 border-b border-[#FAF7F2]/85 text-[11.5px] uppercase tracking-[0.18em] font-semibold text-[#FAF7F2] hover:text-[#DFC388] hover:border-[#DFC388] transition-colors drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]"
            >
              <span>Chat on WhatsApp</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.7} />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Luxury Heritage Marquee Strip */}
      <div
        id="marquee-strip"
        className="bg-[#5E1624] text-[#F4EFE6] py-3.5 overflow-hidden border-y border-[#C5A059]/35"
      >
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

      {/* 3. Twenty-Four Craft Traditions Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12 lg:mb-14">
          <h2
            className="text-[clamp(2.35rem,4.9vw,4.15rem)] leading-[1.06] tracking-[-0.02em] font-normal text-[#2A1719]"
            style={{ fontFamily: 'var(--font-editorial)' }}
          >
            <span className="block">Twenty-four craft traditions.</span>
            <span className="block italic text-[#5E1624]">
              One timeless house.
            </span>
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#5B4B47] max-w-xs lg:mb-2">
            From heirloom Kanchipuram silks and lehengas to kids&apos; wear, blouses,
            dupattas, and pure handloom dhotis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Portrait (from sarees/ folder) */}
          <div className="lg:sticky lg:top-24 w-full">
            <div className="relative w-full aspect-[4/5] max-h-[420px] lg:max-h-none bg-[#EAE1D3] overflow-hidden">
              {WEAVING_TRADITIONS.map((item, idx) => {
                const isActive = item.id === activeTraditionId;
                return (
                  <img
                    key={item.id}
                    src={item.image}
                    alt={item.label}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out ${item.position} ${
                      isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Right Two-Column Editorial Directory */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
              {visibleTraditions.map((item) => {
                const isActive = item.id === activeTraditionId;
                return (
                  <a
                    key={item.id}
                    href={buildWhatsappUrl(item.label)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setActiveTraditionId(item.id)}
                    onFocus={() => setActiveTraditionId(item.id)}
                    className={`group block border-t py-4 transition-colors duration-300 ${
                      isActive
                        ? 'border-[#5E1624]'
                        : 'border-[#E2D8C8] hover:border-[#5E1624]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-medium tracking-[0.06em] text-[#7D6C66] tabular-nums">
                          {item.number}
                        </span>
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{
                            background: `linear-gradient(135deg, ${item.swatch[0]} 50%, ${item.swatch[1]} 50%)`,
                          }}
                        />
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 transition-colors duration-300 ${
                          isActive
                            ? 'text-[#5E1624]'
                            : 'text-[#8C7B75] group-hover:text-[#5E1624]'
                        }`}
                        strokeWidth={1.5}
                      />
                    </div>

                    <h3
                      className={`mt-2 text-[21px] sm:text-[23px] leading-[1.18] tracking-[-0.01em] font-normal transition-colors duration-300 ${
                        isActive
                          ? 'text-[#5E1624]'
                          : 'text-[#2A1719] group-hover:text-[#5E1624]'
                      }`}
                      style={{ fontFamily: 'var(--font-editorial)' }}
                    >
                      {item.label}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#6B5B58]">
                      {item.description}
                    </p>
                  </a>
                );
              })}
            </div>

            <div className="border-t border-[#E2D8C8] pt-6 flex flex-wrap items-center justify-between gap-4">
              {remainingTraditions > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    if (showAllTraditions) {
                      const activeIndex = WEAVING_TRADITIONS.findIndex(
                        (t) => t.id === activeTraditionId
                      );
                      if (activeIndex >= 12) {
                        setActiveTraditionId(WEAVING_TRADITIONS[0].id);
                      }
                    }
                    setShowAllTraditions((prev) => !prev);
                  }}
                  aria-expanded={showAllTraditions}
                  className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-semibold text-[#5E1624] hover:text-[#420D18] transition-colors cursor-pointer"
                >
                  <span>
                    {showAllTraditions
                      ? 'Show Fewer Traditions'
                      : `View ${remainingTraditions} More Traditions`}
                  </span>
                  {showAllTraditions ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              )}
              <Link
                to="/shop"
                className="luxury-link inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-semibold text-[#5E1624]"
              >
                <span>Browse All Categories</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Celebrities Choice */}
      <section className="bg-[#F4EFE6] border-y border-[#E2D8C8] py-14 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Spotted In THAMARAA"
              title="Our Celebrities Choice"
              subtitle="Iconic silhouettes, luminous weaves, and couture drapes adored by our celebrated muses and patrons."
              align="left"
            />
            <Link
              to="/shop"
              className="luxury-link inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-semibold text-[#5E1624] shrink-0"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Featured Kanchipuram Sarees — Celebrities Choice Spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 bg-[#FAF7F2] border border-[#E2D8C8] overflow-hidden"
          >
            <div className="lg:col-span-5 relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-auto lg:h-[520px] bg-[#EAE1D3] overflow-hidden">
              <img
                src="/images/traditions/kanchipuram.jpg"
                alt="Kanchipuram Silk Saree — Celebrities Choice"
                loading="lazy"
                className="w-full h-full object-cover object-[50%_48%]"
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-14 flex flex-col justify-center items-start">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#C5A059]" />
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#9D7A39] font-semibold">
                  Celebrities Choice
                </span>
              </div>
              <h3
                className="text-3xl sm:text-4xl lg:text-[42px] leading-[1.1] font-normal text-[#2A1719]"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Kanchipuram Sarees
              </h3>
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#5A4844] font-light max-w-xl">
                Crafted in the heart of Tamil Nadu, our Kanchipuram sarees celebrate centuries of
                weaving excellence. Each piece is handwoven using pure silk, adorned with rich zari
                borders and temple-inspired motifs that reflect grandeur and cultural heritage.
                Known for their luxurious texture, vibrant hues, and timeless elegance, these sarees
                are perfect for weddings, festive occasions, and heirloom-worthy wardrobes.
              </p>
              <a
                href={buildWhatsappUrl('Kanchipuram Sarees')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#922328] hover:bg-[#5E1624] text-[#FAF7F2] px-8 py-3.5 text-[11.5px] uppercase tracking-[0.2em] font-semibold transition-colors shadow-sm"
              >
                <span>Enquiry</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.7} />
              </a>
            </div>
          </motion.div>

          {/* Featured Banaras Sarees — Alternating Split Spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 bg-[#FAF7F2] border border-[#E2D8C8] overflow-hidden"
          >
            <div className="lg:col-span-5 lg:order-2 relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-auto lg:h-[520px] bg-[#EAE1D3] overflow-hidden">
              <img
                src="/images/traditions/banarasi.jpg"
                alt="Banaras Silk Saree — Celebrities Choice"
                loading="lazy"
                className="w-full h-full object-cover object-[42%_22%]"
              />
            </div>
            <div className="lg:col-span-7 lg:order-1 p-7 sm:p-10 lg:p-14 flex flex-col justify-center items-start">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#C5A059]" />
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#9D7A39] font-semibold">
                  Celebrities Choice
                </span>
              </div>
              <h3
                className="text-3xl sm:text-4xl lg:text-[42px] leading-[1.1] font-normal text-[#2A1719]"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Banaras Sarees
              </h3>
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#5A4844] font-light max-w-xl">
                Inspired by the royal artistry of Varanasi, our Banaras sarees are a blend of grace
                and finely detailed craftsmanship. Featuring delicate brocade patterns, floral jaal,
                meenakari work, and the iconic Mughal touches, these drapes are lightweight yet
                exquisitely regal. Every weave showcases opulence—making it an effortless choice for
                celebrations, rituals, and refined style.
              </p>
              <a
                href={buildWhatsappUrl('Banaras Sarees')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#922328] hover:bg-[#5E1624] text-[#FAF7F2] px-8 py-3.5 text-[11.5px] uppercase tracking-[0.2em] font-semibold transition-colors shadow-sm"
              >
                <span>Enquiry</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.7} />
              </a>
            </div>
          </motion.div>

          {/* Featured Paithani Sarees — Alternating Split Spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 bg-[#FAF7F2] border border-[#E2D8C8] overflow-hidden"
          >
            <div className="lg:col-span-5 relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-auto lg:h-[520px] bg-[#EAE1D3] overflow-hidden">
              <img
                src="/images/folder/paithani-real.jpg"
                alt="Paithani Silk Saree — Celebrities Choice"
                loading="lazy"
                className="w-full h-full object-cover object-[50%_14%]"
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-14 flex flex-col justify-center items-start">
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#C5A059]" />
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#9D7A39] font-semibold">
                  Celebrities Choice
                </span>
              </div>
              <h3
                className="text-3xl sm:text-4xl lg:text-[42px] leading-[1.1] font-normal text-[#2A1719]"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                Paithani Sarees
              </h3>
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#5A4844] font-light max-w-xl">
                A true treasure from Maharashtra, Paithani sarees embody tradition, luxury, and fine
                artistry. Handwoven using pure silk with signature hand-loomed peacock pallu and
                intricate motifs, each saree carries an unmatched charm. Known for its vivid colours
                and mirror-like finish, a Paithani is not just a saree—it&apos;s a collectible legacy.
              </p>
              <a
                href={buildWhatsappUrl('Paithani Sarees')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#922328] hover:bg-[#5E1624] text-[#FAF7F2] px-8 py-3.5 text-[11.5px] uppercase tracking-[0.2em] font-semibold transition-colors shadow-sm"
              >
                <span>Enquiry</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.7} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6B. 03 Boutique — Ready to wear. Hard to forget. */}
      <section className="bg-[#FAF7F2] py-16 sm:py-22 lg:py-26">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          {/* Header */}
          <div className="mb-12 lg:mb-14">
            <div className="flex items-center gap-3 mb-4 text-[11px] uppercase tracking-[0.26em] text-[#9D7A39] font-semibold">
              <span className="tabular-nums">03</span>
              <span aria-hidden="true" className="h-px w-8 bg-[#C5A059]" />
              <span>Boutique</span>
            </div>
            <h2
              className="text-[clamp(2.5rem,5vw,4.35rem)] leading-[1.05] tracking-[-0.02em] font-normal text-[#2A1719]"
              style={{ fontFamily: 'var(--font-editorial)' }}
            >
              <span className="block">Ready to wear.</span>
              <span className="block italic text-[#5E1624]">Hard to forget.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Sticky Preview Portrait */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 w-full">
              <div className="relative w-full aspect-[4/5] max-h-[460px] lg:max-h-none bg-[#EAE1D3] border border-[#E2D8C8] overflow-hidden">
                {BOUTIQUE_ITEMS.map((item, idx) => {
                  const isActive = item.id === activeBoutiqueId;
                  return (
                    <img
                      key={item.id}
                      src={item.image}
                      alt={item.label}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out ${item.position} ${
                        isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Right Ruled Interactive Rows */}
            <div className="lg:col-span-7 border-b border-[#D8CBB8]">
              {BOUTIQUE_ITEMS.map((item) => {
                const isActive = item.id === activeBoutiqueId;
                return (
                  <a
                    key={item.id}
                    href={buildWhatsappUrl(item.label)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setActiveBoutiqueId(item.id)}
                    onFocus={() => setActiveBoutiqueId(item.id)}
                    className={`group flex items-center justify-between gap-4 sm:gap-8 border-t py-6 sm:py-8 transition-colors duration-300 ${
                      isActive
                        ? 'border-[#5E1624]'
                        : 'border-[#D8CBB8] hover:border-[#5E1624]'
                    }`}
                  >
                    <div className="flex items-start gap-5 sm:gap-10 min-w-0">
                      <span className="mt-2 sm:mt-3 text-[11px] font-medium tracking-[0.08em] text-[#9D7A39] tabular-nums shrink-0">
                        {item.number}
                      </span>
                      <div className="min-w-0">
                        <h3
                          className={`text-[clamp(1.65rem,3vw,2.45rem)] leading-[1.14] tracking-[-0.015em] font-normal transition-colors duration-300 ${
                            isActive
                              ? 'text-[#5E1624]'
                              : 'text-[#2A1719] group-hover:text-[#5E1624]'
                          }`}
                          style={{ fontFamily: 'var(--font-editorial)' }}
                        >
                          {item.label}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#6B5B58] font-light">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`w-11 h-11 rounded-full shrink-0 border flex items-center justify-center transition-colors duration-300 ${
                        isActive
                          ? 'bg-[#5E1624] border-[#5E1624] text-[#FAF7F2]'
                          : 'bg-transparent border-[#CBBBA3] text-[#5E1624] group-hover:bg-[#5E1624] group-hover:border-[#5E1624] group-hover:text-[#FAF7F2]'
                      }`}
                    >
                      <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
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

      {/* 8. Customer Testimonials (Auto-Scrolling Marquee) */}
      <section className="bg-[#F4EFE6] border-y border-[#E2D8C8] py-14 sm:py-20 lg:py-24 overflow-hidden">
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
                    className="w-[285px] sm:w-[340px] lg:w-[360px] shrink-0 bg-[#FAF7F2] border border-[#E2D8C8] p-6 sm:p-7 flex flex-col justify-between hover:border-[#C5A059] transition-colors"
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
