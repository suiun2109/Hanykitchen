import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  HelpCircle, 
  ShieldCheck, 
  Utensils, 
  ArrowUp, 
  MessageSquare,
  PackageCheck
} from 'lucide-react';

import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Chatbot from './components/Chatbot';
import LocationSection from './components/LocationSection';

import { PRODUCTS } from './data';
import { Product, CartItem, ProductCategory } from './types';

export default function App() {
  // Lang state loaded from localStorage
  const [lang, setLang] = useState<'en' | 'ru'>(() => {
    const saved = localStorage.getItem('hanis_kitchen_lang');
    return (saved === 'ru' || saved === 'en') ? saved : 'en';
  });

  // Cart state loaded from localStorage
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('hanis_kitchen_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync lang to local storage
  useEffect(() => {
    localStorage.setItem('hanis_kitchen_lang', lang);
  }, [lang]);

  // Sync cart to local storage
  useEffect(() => {
    localStorage.setItem('hanis_kitchen_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Track scroll position to show back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAddToCart = (product: Product, type: 'retail' | 'wholesale', state: 'frozen' | 'cooked', qty: number) => {
    setCartItems((prevItems) => {
      const compositeId = `${product.id}-${type}-${state}`;
      const existingIndex = prevItems.findIndex((item) => item.id === compositeId);

      if (existingIndex > -1) {
        // Increment quantity
        const updated = [...prevItems];
        updated[existingIndex].quantity += qty;
        return updated;
      } else {
        // Add new item
        return [
          ...prevItems,
          {
            id: compositeId,
            product,
            type,
            state,
            quantity: qty
          }
        ];
      }
    });
  };

  const handleUpdateCartQty = (itemId: string, newQty: number) => {
    setCartItems((prevItems) =>
      prevItems.map((item) => (item.id === itemId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveCartItem = (itemId: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter products by category
  const filteredProducts = activeCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeCategory);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-brand-light flex flex-col font-sans text-brand-dark selection:bg-brand-medium selection:text-brand-dark">
      
      {/* 1. HEADER */}
      <Header 
        cartCount={cartCount} 
        onCartToggle={() => setIsCartOpen(!isCartOpen)} 
        lang={lang}
        setLang={setLang}
        onChatToggle={() => setIsChatOpen(!isChatOpen)}
      />

      {/* 2. HERO SECTION */}
      <Hero lang={lang} />

      {/* 3. LUXURY SELLING POINTS (FEATURES) */}
      <section className="bg-white py-12 border-b border-brand-mint/50" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-brand-light transition-colors">
              <div className="p-3 bg-brand-mint text-brand-dark rounded-2xl shrink-0">
                <Utensils size={24} className="text-brand-accent" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm text-brand-dark">
                  {lang === 'en' ? 'Artisanal Handmade Quality' : 'Ручная работа премиум-класса'}
                </h3>
                <p className="text-xs text-brand-dark/70 mt-1 leading-relaxed">
                  {lang === 'en' 
                    ? 'Every single manty, samsy and pelmeni is hand-folded by our seasoned chefs following traditional family recipes.'
                    : 'Каждая манта, самса и пельмешка лепится вручную нашими поварами по старинным семейным рецептам.'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-brand-light transition-colors">
              <div className="p-3 bg-brand-mint text-brand-dark rounded-2xl shrink-0">
                <ShieldCheck size={24} className="text-brand-medium" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm text-brand-dark">
                  {lang === 'en' ? '100% Halal Certified' : '100% Халяль Сертификация'}
                </h3>
                <p className="text-xs text-brand-dark/70 mt-1 leading-relaxed">
                  {lang === 'en' 
                    ? 'We exclusively source local, high-grade meats and organic vegetables that strictly adhere to Halal safety standards.'
                    : 'Мы закупаем только отборное фермерское мясо и свежие овощи, строго соответствующие стандартам Халяль.'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-brand-light transition-colors">
              <div className="p-3 bg-brand-mint text-brand-dark rounded-2xl shrink-0">
                <PackageCheck size={24} className="text-brand-dark" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm text-brand-dark">
                  {lang === 'en' ? 'Sleek Shock Freezing' : 'Умная шоковая заморозка'}
                </h3>
                <p className="text-xs text-brand-dark/70 mt-1 leading-relaxed">
                  {lang === 'en' 
                    ? 'Our high-tech designer kitchen uses rapid cooling to completely preserve flavor, juices, and texture without preservatives.'
                    : 'Мгновенное охлаждение в специальном шкафу полностью сохраняет вкус, форму, сок и текстуру без консервантов.'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-brand-light transition-colors">
              <div className="p-3 bg-brand-mint text-brand-dark rounded-2xl shrink-0">
                <HelpCircle size={24} className="text-brand-accent" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm text-brand-dark">
                  {lang === 'en' ? 'Flexible Culinary Formats' : 'Два формата на выбор'}
                </h3>
                <p className="text-xs text-brand-dark/70 mt-1 leading-relaxed">
                  {lang === 'en' 
                    ? 'Purchase frozen products to stock up your fridge, or order ready-to-eat cooked meals hot out of our steam cookers.'
                    : 'Покупайте заморозку про запас или заказывайте в готовом и горячем виде прямо из наших пароварок.'}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3.5 STEAMING HOT LIVE KITCHEN SHOWCASE (s pylu, s jaru, s parom!) */}
      <section className="py-12 bg-white border-b border-brand-mint/50" id="live-steam">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Video Stream Column */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden shadow-2xl border-4 border-white relative aspect-video bg-brand-dark" id="live-steam-video-container">
              {/* HTML5 Auto-playing loop video with steam rising */}
              <video 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="w-full h-full object-cover"
                poster="https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1200&q=80"
              >
                <source src="https://assets.mixkit.co/videos/preview/mixkit-cooking-in-a-pot-with-lots-of-steam-44431-large.mp4" type="video/mp4" />
                <source src="https://assets.mixkit.co/videos/preview/mixkit-steam-rising-from-a-hot-pot-close-up-44432-large.mp4" type="video/mp4" />
              </video>

              {/* Live indicator overlay */}
              <div className="absolute top-4 left-4 bg-red-600 text-white font-bold text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border border-red-500 animate-pulse flex items-center gap-1.5 z-10">
                <span className="w-2 h-2 rounded-full bg-white block" />
                <span>{lang === 'en' ? 'LIVE • STEAMING' : 'Прямой эфир • С пылу, с жару'}</span>
              </div>

              {/* Bottom banner details */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-transparent p-5 text-brand-light z-10">
                <h4 className="font-serif font-bold text-base">
                  {lang === 'en' ? "Our Traditional Steamer 'Mantyshnica' in Action" : "Наша национальная мантышница в действии"}
                </h4>
                <p className="text-xs text-brand-light/80 mt-1">
                  {lang === 'en' 
                    ? "Fresh artisanal Manty and Oromo steamed at 212°F. Authentic cooking locking in all natural juices."
                    : "Свежие манты и оромо готовятся на пару при 100°C. Настоящий пар сохраняет сочность начинки."}
                </p>
              </div>
            </div>

            {/* Culinary Info Card Column */}
            <div className="lg:col-span-5 space-y-6 lg:pl-4">
              <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest bg-brand-mint/60 px-3 py-1 rounded-full border border-brand-medium/20 inline-block">
                {lang === 'en' ? 'S Pylu, S Jaru! • With Steam' : 'С пылу, с жару! • С паром'}
              </span>
              
              <h2 className="font-serif text-3xl font-bold text-brand-dark tracking-tight">
                {lang === 'en' ? 'Piping Hot & Steaming Fresh' : 'Горячие блюда с густым паром'}
              </h2>

              <p className="text-xs sm:text-sm text-brand-dark/80 leading-relaxed font-sans">
                {lang === 'en'
                  ? 'Watch our master chefs steam delicious Central Asian delicacies. Choose the "Cooked" option when purchasing to receive your order hot, fresh out of the steam cookers, ready to serve instantly.'
                  : 'Посмотрите, как наши повара готовят нежные манты и оромо. Выберите опцию "Готовое" при заказе, и мы упакуем ваши блюда горячими, с пылу с жару и с густым паром, чтобы вы могли сразу подать их на стол.'}
              </p>

              {/* Feature Points */}
              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3">
                  <span className="text-brand-accent text-lg">♨️</span>
                  <div>
                    <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">
                      {lang === 'en' ? 'Vapor Lock Packaging' : 'Термо-сохраняющая упаковка'}
                    </h4>
                    <p className="text-xs text-brand-dark/60 mt-0.5">
                      {lang === 'en' ? 'Our double-walled thermal containers keep the steam inside and your dishes hot for up to 90 minutes.' : 'Двойные термо-контейнеры удерживают тепло и пар, сохраняя блюдо горячим до полутора часов.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-brand-accent text-lg">🥟</span>
                  <div>
                    <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">
                      {lang === 'en' ? 'Instantly Steamed' : 'Приготовлено на заказ'}
                    </h4>
                    <p className="text-xs text-brand-dark/60 mt-0.5">
                      {lang === 'en' ? 'We never pre-cook and reheat. Every order is steamed fresh on Capitol Hill!' : 'Мы никогда не разогреваем старое. Каждая порция парится непосредственно под ваш заказ!'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. MAIN MENU SECTION (FILTER & CARDS) */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1" id="menu">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[10px] font-bold text-brand-accent uppercase tracking-widest bg-brand-mint px-3 py-1 rounded-full border border-brand-medium/20">
            {lang === 'en' ? 'Gourmet Selection' : 'Наш Ассортимент'}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-dark mt-3 tracking-tight">
            {lang === 'en' ? 'Handcrafted Culinary Collections' : 'Шедевры домашней кухни'}
          </h2>
          <p className="text-xs sm:text-sm text-brand-dark/75 mt-2 leading-relaxed">
            {lang === 'en' 
              ? 'Browse our signature products. Switch pricing between retail and wholesale, or choose frozen vs hot-cooked. Hover to inspect fresh, organic ingredients.'
              : 'Выбирайте любимые блюда. Переключайте тарифы оптом/в розницу или тип готовности. Наведите на карточку, чтобы изучить состав.'}
          </p>
        </div>

        {/* Categories Pills Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10" id="category-pills">
          {[
            { id: 'all', labelEn: '🍽️ All Dishes', labelRu: '🍽️ Все Блюда' },
            { id: 'dumplings', labelEn: '🥟 Pelmeni & Manty', labelRu: '🥟 Пельмени и Манты' },
            { id: 'samsy', labelEn: '🥐 Samsy pastries', labelRu: '🥐 Хрустящие Самсы' },
            { id: 'oromo', labelEn: '🌀 Oromo Rolls', labelRu: '🌀 Оромо Рулеты' },
            { id: 'other', labelEn: '🍒 Sweet & Kits', labelRu: '🍒 Вишня и Лагман' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as ProductCategory | 'all')}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all shadow-sm ${
                activeCategory === cat.id
                  ? 'bg-brand-dark text-brand-light ring-2 ring-brand-accent/50 scale-105'
                  : 'bg-white hover:bg-brand-mint text-brand-dark hover:text-brand-dark border border-brand-mint/40'
              }`}
              id={`pill-${cat.id}`}
            >
              {lang === 'en' ? cat.labelEn : cat.labelRu}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              lang={lang} 
              onAddToCart={handleAddToCart} 
            />
          ))}
        </div>

      </section>

      {/* 5. LOCATION & GOOGLE MAP SECTION */}
      <LocationSection lang={lang} />

      {/* 6. WHATSAPP BOTTOM BAR INFO & CONVERSATIONAL BANNER */}
      <section className="bg-brand-dark text-brand-light py-12 border-t border-brand-accent/20">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <span className="text-brand-accent text-3xl">📱</span>
          <h3 className="font-serif text-2xl font-bold tracking-tight">
            {lang === 'en' ? 'Have custom requests or large wholesale events?' : 'Планируете крупное мероприятие или особый заказ?'}
          </h3>
          <p className="text-xs sm:text-sm text-brand-light/80 max-w-xl mx-auto leading-relaxed">
            {lang === 'en' 
              ? 'Our chefs can customize spice levels, flour blends, and ingredient proportions for bulk orders over $300. Connect with us on WhatsApp for tailored support.'
              : 'Мы можем скорректировать остроту, состав теста или начинку для крупных заказов на сумму от $300. Напишите нам в WhatsApp для обсуждения деталей.'}
          </p>
          <div className="pt-2">
            <a 
              href="https://wa.me/12066668204"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs tracking-wider uppercase shadow-md transition-all hover:-translate-y-0.5"
              id="whatsapp-large-cta"
            >
              <span>{lang === 'en' ? 'Message on WhatsApp' : 'Связаться через WhatsApp'}</span>
              <span className="font-bold text-emerald-100 font-mono">206-666-8204</span>
            </a>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="bg-brand-dark/95 border-t border-brand-accent/10 py-8 text-xs text-brand-light/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="font-serif text-lg font-bold text-brand-light">
            Hani's Kitchen
          </div>
          <p className="max-w-md mx-auto">
            {lang === 'en' 
              ? 'Premium frozen & freshly steamed Kyrgyz & European culinary dishes in Seattle, Washington.' 
              : 'Замороженные полуфабрикаты и готовые горячие блюда среднеазиатской и европейской кухни в Сиэтле, Вашингтон.'}
          </p>
          <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} Hani's Kitchen. All rights reserved.</p>
            <p className="flex items-center gap-1">
              <span>Made with love for gourmet family dinners</span>
              <span>🍲</span>
            </p>
          </div>
        </div>
      </footer>

      {/* --- FLOATING & DRAWER ELEMENTS --- */}

      {/* Floating Chatbot Assistant Toggle Button */}
      {!isChatOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 p-4 rounded-full bg-brand-dark text-brand-light hover:bg-brand-dark/95 shadow-2xl border border-brand-accent/50 transition-all duration-300 z-40 hover:-translate-y-1 hover:scale-105 group"
          title={lang === 'en' ? 'Culinary Assistant' : 'Кулинарный ИИ-помощник'}
          id="floating-chat-btn"
        >
          <MessageSquare className="text-brand-medium group-hover:rotate-12 transition-transform" size={24} />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-accent"></span>
          </span>
        </button>
      )}

      {/* Chatbot overlay */}
      <Chatbot 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
        lang={lang} 
      />

      {/* Cart drawer overlay */}
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        lang={lang}
      />

      {/* Back to top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 p-3 rounded-full bg-white text-brand-dark hover:bg-brand-mint border border-brand-mint/60 shadow-lg transition-all duration-300 z-40 hover:-translate-y-1 scale-90"
          title="Scroll to Top"
          id="scroll-to-top-btn"
        >
          <ArrowUp size={16} />
        </button>
      )}

    </div>
  );
}
