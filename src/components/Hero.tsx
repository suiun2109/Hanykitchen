import kyrgyzDastarhan from '../assets/images/kyrgyz_dastarhan_1783137803224.jpg';

interface HeroProps {
  lang: 'en' | 'ru';
}

export default function Hero({ lang }: HeroProps) {
  return (
    <section 
      className="relative overflow-hidden bg-gradient-to-b from-brand-light to-brand-mint/40 py-16 sm:py-24 border-b border-brand-mint/50" 
      id="hero"
    >
      {/* Decorative designer background blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-brand-medium/10 blur-3xl" />
      <div className="absolute -bottom-12 -right-32 w-96 h-96 rounded-full bg-brand-accent/5 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero text section (Centered-feel on mobile, Elegant left alignment on desktop) */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6" id="hero-text-container">
            
            {/* Wholesale badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-mint text-brand-dark text-xs font-semibold uppercase tracking-wider border border-brand-medium/30">
              <span className="w-1.5 h-1.5 bg-brand-accent rounded-full animate-pulse" />
              {lang === 'en' ? 'Wholesale & Retail • Online Orders' : 'Оптом и в розницу • Онлайн-заказ'}
            </div>

            {/* Giant Centered Header */}
            <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-brand-dark leading-tight" id="hero-title">
              Hani's Kitchen
            </h1>

            <p className="font-serif text-xl sm:text-2xl text-brand-accent italic font-medium -mt-2">
              {lang === 'en' ? 'Where Central Asian Tradition Meets European Perfection' : 'Там, где среднеазиатские традиции встречаются с европейским совершенством'}
            </p>

            <p className="text-base sm:text-lg text-brand-dark/80 max-w-xl font-sans leading-relaxed">
              {lang === 'en' 
                ? 'Indulge in our exquisite, artisan-crafted frozen and ready-to-eat products. Whether for wholesale distribution or a cozy family dinner, we deliver premium beef dumplings (Manty, Pelmeni), golden crispy Samsy, and savory Oromo direct to your table.'
                : 'Побалуйте себя изысканными замороженными и готовыми блюдами ручной работы. Для оптовых поставок или уютного семейного ужина мы доставляем сочные манты и пельмени с говядиной, хрустящие самсы и нежный оромо прямо на ваш стол.'
              }
            </p>

            {/* Premium feature checklist */}
            <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-brand-dark/90 tracking-wide pt-2 w-full max-w-md">
              <div className="flex items-center gap-2">
                <span className="text-brand-accent">✦</span>
                <span>{lang === 'en' ? '100% Halal Beef & Chicken' : '100% Халяль Говядина и Курица'}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-brand-accent">✦</span>
                <span>{lang === 'en' ? 'Frozen or Ready-to-Eat' : 'Замороженные или Готовые'}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-brand-accent">✦</span>
                <span>{lang === 'en' ? 'Bulk Wholesale Deals' : 'Выгодный Опт для Бизнеса'}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-brand-accent">✦</span>
                <span>{lang === 'en' ? 'Bespoke Family Recipes' : 'Уникальные Семейные Рецепты'}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-4">
              <a 
                href="#menu" 
                className="w-full sm:w-auto text-center px-8 py-3.5 rounded-full bg-brand-dark text-brand-light font-medium shadow-lg hover:bg-brand-dark/95 transition-all duration-200 hover:-translate-y-0.5"
              >
                {lang === 'en' ? 'Explore Our Menu' : 'Посмотреть Меню'}
              </a>
              <a 
                href="#location" 
                className="w-full sm:w-auto text-center px-8 py-3.5 rounded-full bg-white text-brand-dark font-medium border-2 border-brand-mint hover:bg-brand-light transition-all duration-200"
              >
                {lang === 'en' ? 'Visit Store & Map' : 'Адрес и Карта'}
              </a>
            </div>
          </div>

          {/* Kyrgyz national dastarhan layout as requested */}
          <div className="lg:col-span-6 relative flex justify-center" id="hero-image-container">
            {/* Elegant luxury designer frame with borders and golden offset card */}
            <div className="relative w-full max-w-lg aspect-[16/10] sm:aspect-[16/11] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/90">
              <div className="absolute inset-0 bg-brand-dark/10 mix-blend-multiply z-10" />
              <img 
                src={kyrgyzDastarhan} 
                alt="Kyrgyz national dastarhan table laden with food" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlapping designer label */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-4 rounded-xl border border-brand-mint/40 shadow-lg z-20 flex justify-between items-center">
                <div>
                  <h4 className="font-serif text-sm font-bold text-brand-dark">
                    {lang === 'en' ? "Traditional Kyrgyz Dastarhan" : "Кыргызский Национальный Дастархан"}
                  </h4>
                  <p className="text-[11px] text-brand-dark/70 mt-0.5">
                    {lang === 'en' ? 'Laden with steaming hot traditional delicacies.' : 'Накрытый стол с горячими блюдами национальной кухни.'}
                  </p>
                </div>
                <span className="text-2xl animate-bounce">🥟</span>
              </div>
            </div>

            {/* Back accent frame */}
            <div className="absolute -top-3 -left-3 w-full h-full border border-brand-accent/20 rounded-2xl -z-10 translate-x-2 translate-y-2 pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}
