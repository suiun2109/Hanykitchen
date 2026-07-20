import { MapPin, Phone, Clock, Compass, Share2 } from 'lucide-react';

interface LocationSectionProps {
  lang: 'en' | 'ru';
}

export default function LocationSection({ lang }: LocationSectionProps) {
  const addressString = '1201 Summit Ave, Seattle, WA 98101';
  const whatsappNumber = '2066668204';
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addressString)}`;

  return (
    <section className="py-16 bg-brand-light/70 border-t border-brand-mint/40" id="location">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest bg-brand-mint/50 px-3 py-1 rounded-full border border-brand-medium/20">
            {lang === 'en' ? 'Our Seattle Headquarters' : 'Наш цех и магазин в Сиэтле'}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-dark mt-3 tracking-tight">
            {lang === 'en' ? 'Visit Us or Get Delivery' : 'Заезжайте в гости или закажите доставку'}
          </h2>
          <p className="text-sm text-brand-dark/70 font-sans mt-2">
            {lang === 'en'
              ? 'Conveniently located in the heart of Capitol Hill. Pop in to purchase ready-to-cook packages or grab a hot meal!'
              : 'Удобное расположение в самом центре Капитол-Хилл. Заезжайте за заморозкой или перекусите горячими блюдами прямо у нас!'}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Card: Info Panel (Left) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 bg-white p-8 rounded-2xl border border-brand-mint/40 shadow-sm" id="location-info-card">
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-bold text-brand-dark">
                {lang === 'en' ? "Hani's Kitchen Storefront" : 'Магазин Hani\'s Kitchen'}
              </h3>
              
              {/* Address detail */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-brand-mint rounded-xl text-brand-dark shrink-0">
                  <MapPin size={20} className="text-brand-accent" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">
                    {lang === 'en' ? 'Address' : 'Адрес'}
                  </h4>
                  <p className="text-sm text-brand-dark/80 font-medium mt-1">
                    {addressString}
                  </p>
                  <p className="text-xs text-brand-dark/60 mt-0.5">
                    Capitol Hill, Seattle, WA
                  </p>
                </div>
              </div>

              {/* Phone detail */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-brand-mint rounded-xl text-brand-dark shrink-0">
                  <Phone size={20} className="text-brand-medium" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">
                    {lang === 'en' ? 'WhatsApp & Phone' : 'WhatsApp и Телефон'}
                  </h4>
                  <a 
                    href="https://wa.me/12066668204"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-brand-dark font-bold mt-1 block hover:text-brand-accent transition-colors"
                  >
                    +1 (206) 666-8204
                  </a>
                  <p className="text-xs text-brand-dark/60 mt-0.5">
                    {lang === 'en' ? 'Text us on WhatsApp for custom orders!' : 'Пишите в WhatsApp для особых заказов!'}
                  </p>
                </div>
              </div>

              {/* Hours detail */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-brand-mint rounded-xl text-brand-dark shrink-0">
                  <Clock size={20} className="text-brand-dark" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">
                    {lang === 'en' ? 'Working Hours' : 'Часы работы'}
                  </h4>
                  <div className="text-sm text-brand-dark/80 font-semibold mt-1 space-y-0.5">
                    <p>Mon - Sat: 10:00 AM - 8:00 PM</p>
                    <p className="text-brand-accent">Sun: 11:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Directions Buttons */}
            <div className="pt-6 border-t border-brand-mint/40 flex flex-col sm:flex-row gap-3">
              <a 
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-brand-dark hover:bg-brand-dark/95 text-brand-light font-medium text-xs tracking-wider uppercase text-center flex items-center justify-center gap-2 shadow-sm transition-all hover:-translate-y-0.5"
                id="get-directions-btn"
              >
                <Compass size={16} className="text-brand-accent" />
                <span>{lang === 'en' ? 'Get Directions' : 'Маршрут на карте'}</span>
              </a>
              <a 
                href={`https://wa.me/12066668204`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-brand-mint hover:bg-brand-medium/30 text-brand-dark font-semibold text-xs tracking-wider uppercase text-center flex items-center justify-center gap-2 transition-all"
                id="whatsapp-chat-btn"
              >
                <Share2 size={16} />
                <span>{lang === 'en' ? 'Chat on WhatsApp' : 'Написать нам'}</span>
              </a>
            </div>
          </div>

          {/* Framed Google Map (Right) */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden shadow-md border-4 border-white relative h-[400px] lg:h-auto min-h-[350px]" id="map-frame-container">
            {/* Free keyless custom styled Google Map iframe */}
            <iframe 
              src="https://maps.google.com/maps?q=1201%20Summit%20Ave,%20Seattle,%20WA%2098101&t=&z=16&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              title="Hani's Kitchen Google Map"
              className="absolute inset-0 w-full h-full"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
