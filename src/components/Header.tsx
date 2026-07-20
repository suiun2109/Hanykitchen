import { ShoppingBag, MessageSquare, PhoneCall, Globe } from 'lucide-react';
import logoImg from '../assets/images/hanis_kitchen_logo_1783136696304.jpg';

interface HeaderProps {
  cartCount: number;
  onCartToggle: () => void;
  lang: 'en' | 'ru';
  setLang: (lang: 'en' | 'ru') => void;
  onChatToggle: () => void;
}

export default function Header({
  cartCount,
  onCartToggle,
  lang,
  setLang,
  onChatToggle
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-brand-light/95 backdrop-blur-md border-b border-brand-mint/60 shadow-sm" id="main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left Side: Contact & Map quick links */}
          <div className="hidden md:flex items-center space-x-6 text-sm text-brand-dark/80" id="header-left">
            <a 
              href="https://wa.me/12066668204" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-2 hover:text-brand-accent transition-colors duration-200"
              id="header-whatsapp-link"
            >
              <PhoneCall size={16} className="text-brand-medium" />
              <span className="font-medium">206-666-8204</span>
            </a>
            <a 
              href="#location" 
              className="hover:text-brand-accent transition-colors duration-200 border-l border-brand-mint pl-6 font-medium"
              id="header-address-link"
            >
              {lang === 'en' ? 'Seattle, WA' : 'Сиэтл, Вашингтон'}
            </a>
          </div>

          {/* Center: Brand Logo (Centered logo as requested: Adelaide logotip po seredine) */}
          <div className="flex-1 flex justify-center items-center" id="header-logo-container">
            <div className="flex flex-col items-center py-2">
              <a href="#hero" className="flex items-center gap-3">
                <img 
                  src={logoImg} 
                  alt="Hani's Kitchen Logo" 
                  className="h-14 w-14 rounded-full border-2 border-brand-accent/40 shadow-sm object-cover"
                  referrerPolicy="no-referrer"
                  id="header-logo-image"
                />
                <div className="flex flex-col">
                  <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-brand-dark leading-none">
                    Hani's Kitchen
                  </span>
                  <span className="text-[9px] uppercase tracking-widest text-brand-accent font-semibold mt-1">
                    {lang === 'en' ? 'Gourmet frozen & cooked' : 'Замороженные и готовые блюда'}
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Side: Language, Chatbot & Cart */}
          <div className="flex items-center space-x-3 sm:space-x-4" id="header-right">
            
            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === 'en' ? 'ru' : 'en')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold bg-brand-mint text-brand-dark hover:bg-brand-medium/30 transition-colors"
              title={lang === 'en' ? 'Switch to Russian' : 'Переключить на русский'}
              id="lang-switcher-btn"
            >
              <Globe size={13} />
              <span>{lang === 'en' ? 'RU' : 'EN'}</span>
            </button>

            {/* AI Chatbot Assistant Button */}
            <button
              onClick={onChatToggle}
              className="p-2.5 rounded-full text-brand-dark hover:text-brand-accent hover:bg-brand-mint/40 transition-all duration-200 relative group"
              title={lang === 'en' ? 'AI Culinary Chatbot' : 'Кулинарный ИИ-чатбот'}
              id="header-chat-btn"
            >
              <MessageSquare size={20} />
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
              </span>
            </button>

            {/* Elegant Cart Button */}
            <button
              onClick={onCartToggle}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-brand-dark text-brand-light hover:bg-brand-dark/95 transition-all duration-200 shadow-md relative group hover:-translate-y-0.5"
              id="header-cart-btn"
            >
              <ShoppingBag size={18} className="text-brand-medium group-hover:scale-110 transition-transform" />
              <span className="text-xs font-semibold hidden sm:inline">
                {lang === 'en' ? 'Cart' : 'Корзина'}
              </span>
              <span className="flex items-center justify-center bg-brand-accent text-brand-dark text-[11px] font-bold h-5 w-5 rounded-full" id="cart-badge">
                {cartCount}
              </span>
            </button>

          </div>
        </div>
      </div>
    </header>
  );
}
