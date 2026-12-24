import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { InstagramIcon } from './SocialIcons';
import { CATEGORIES } from '../data/sarees';

export default function Footer() {
  return (
    <footer className="bg-[#2B0910] text-[#EAE1D3] border-t border-[#C5A059]/30">
      {/* Upper luxury gold accent bar */}
      <div className="gold-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5 pr-0 lg:pr-10">
            <Link to="/" className="inline-block">
              <img
                src="/images/thamaraa-logo.png"
                alt="THAMARAA Clothing GV LLP"
                className="h-14 sm:h-16 w-auto object-contain brightness-0 invert opacity-95"
              />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-[#D8CBB8] max-w-sm font-light">
              Curating Silk Mark certified heirloom weaves from Kanchipuram, Varanasi, Chanderi,
              and Kerala—celebrating quiet luxury, pure artistry, and enduring Indian grace.
            </p>
            <div className="mt-6 space-y-2.5 text-xs text-[#D8CBB8]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>
                  2nd floor, Roa &amp; Raju colony, Road No. 14, opp. to Ratnadeep, BNR Colony,
                  Venkat Nagar, Banjara Hills, Hyderabad, Telangana - 500034
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a href="tel:+918977919192" className="hover:text-[#FAF7F2] transition-colors">
                  +91 89779 19192 (Concierge 10 AM – 8 PM IST)
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a
                  href="mailto:thamaraaclothing@gmail.com"
                  className="hover:text-[#FAF7F2] transition-colors"
                >
                  thamaraaclothing@gmail.com
                </a>
              </p>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com/thamaraa.official?fqnt=dmFtMDl1OGtzc2Nv"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 border border-[#C5A059]/35 flex items-center justify-center text-[#DFC388] hover:bg-[#C5A059] hover:text-[#2B0910] transition-all duration-300"
              >
                <InstagramIcon className="w-4 h-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] uppercase tracking-[0.26em] text-[#C5A059] font-semibold mb-5">
              Signature Weaves
            </h3>
            <ul className="grid grid-cols-1 gap-2.5 text-sm text-[#D8CBB8]">
              {CATEGORIES.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(cat.name)}`}
                    className="hover:text-[#FAF7F2] hover:pl-1 transition-all duration-200"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* House Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.26em] text-[#C5A059] font-semibold mb-5">
              The House
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D8CBB8]">
              <li>
                <Link to="/collections" className="hover:text-[#FAF7F2] transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FAF7F2] transition-colors">
                  Our Heritage
                </Link>
              </li>
              <li>
                <Link to="/shop?sort=newest" className="hover:text-[#FAF7F2] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#FAF7F2] transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-[#FAF7F2] transition-colors">
                  Privé Account
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FAF7F2] transition-colors">
                  Book Consultation
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-[#C5A059]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.14em] uppercase text-[#C4B4A3]">
          <p>&copy; {new Date().getFullYear()} THAMARAA ATELIER. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <span>Silk Mark Certified</span>
            <span>Insured Express Shipping</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
