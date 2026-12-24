import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';

export default function ContactPage() {
  const addressQuery = encodeURIComponent(
    'Road No. 14, opp. to Ratnadeep, BNR Colony, Venkat Nagar, Banjara Hills, Hyderabad, Telangana 500034'
  );
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${addressQuery}`;

  return (
    <div className="bg-[#FAF7F2]">
      <section className="bg-[#F4EFE6] border-b border-[#E2D8C8] py-16 lg:py-20 text-center px-4">
        <div className="flex items-center justify-center gap-3 mb-3">
          <span className="h-px w-8 bg-[#C5A059]" />
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#9D7A39] font-semibold">
            Private Concierge
          </span>
          <span className="h-px w-8 bg-[#C5A059]" />
        </div>
        <h1 className="font-display text-4xl sm:text-6xl text-[#2A1719] font-medium">
          Visit or Write to Us
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#6B5B58] max-w-xl mx-auto font-light">
          Book a private bridal draping consultation, request fabric close-ups, or inquire about
          international heirloom dispatch.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        {/* Atelier Info */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-6">
            <h2 className="font-display text-3xl text-[#2A1719]">Flagship Salon</h2>
            {[
              {
                Icon: MapPin,
                title: 'Address',
                text: '2nd floor, Roa & Raju colony, Road No. 14, opp. to Ratnadeep, BNR Colony, Venkat Nagar, Banjara Hills, Hyderabad, Telangana - 500034',
              },
              {
                Icon: Phone,
                title: 'Telephone & WhatsApp',
                text: '+91 89779 19192',
              },
              {
                Icon: Mail,
                title: 'Concierge Email',
                text: 'thamaraaclothing@gmail.com',
              },
              {
                Icon: Clock,
                title: 'Salon Hours',
                text: 'Tuesday – Sunday: 10:30 AM to 8:00 PM IST (Private appointments available)',
              },
            ].map(({ Icon, title, text }) => (
              <div key={title} className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full border border-[#C5A059]/50 bg-[#F4EFE6] flex items-center justify-center text-[#5E1624] shrink-0">
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#9D7A39] font-semibold">
                    {title}
                  </p>
                  <p className="text-sm text-[#4D3B38] mt-1 leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="aspect-[16/10] overflow-hidden border border-[#E2D8C8] bg-[#EAE1D3]">
            <img
              src="/images/bridal-banner.png"
              alt="THAMARAA Flagship Salon"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Embedded Interactive Google Map */}
        <div className="lg:col-span-7 relative min-h-[420px] lg:min-h-full bg-[#F4EFE6] border-2 border-[#C5A059] shadow-[0_14px_38px_rgba(43,9,16,0.08)] overflow-hidden">
          <iframe
            title="THAMARAA Location Map"
            src={`https://maps.google.com/maps?q=${addressQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full min-h-[420px] lg:min-h-[540px] border-0 block"
            allowFullScreen
          />
          <a
            href={mapsUrl}
            className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#FAF7F2] hover:bg-[#5E1624] text-[#2A1719] hover:text-[#FAF7F2] border border-[#C5A059]/60 shadow-md text-xs font-medium tracking-wide transition-colors"
          >
            <span>Open in Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
