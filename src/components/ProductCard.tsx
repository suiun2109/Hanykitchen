import React, { useState } from 'react';
import { Eye, Info, Check, PackageOpen } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  lang: 'en' | 'ru';
  onAddToCart: (product: Product, type: 'retail' | 'wholesale', state: 'frozen' | 'cooked', qty: number) => void;
  key?: string;
}

export default function ProductCard({ product, lang, onAddToCart }: ProductCardProps) {
  const [purchaseType, setPurchaseType] = useState<'retail' | 'wholesale'>('retail');
  const [foodState, setFoodState] = useState<'frozen' | 'cooked'>('frozen');
  const [quantity, setQuantity] = useState<number>(1);
  const [showPackaging, setShowPackaging] = useState<boolean>(true);
  const [isAdded, setIsAdded] = useState<boolean>(false);

  // Compute correct price based on states
  let currentPrice = 0;
  if (purchaseType === 'retail') {
    currentPrice = foodState === 'frozen' ? product.priceRetailFrozen : product.priceRetailCooked;
  } else {
    currentPrice = foodState === 'frozen' ? product.priceWholesaleFrozen : product.priceWholesaleCooked;
  }

  const currentPackSize = purchaseType === 'retail' ? product.packSizeRetail : product.packSizeWholesale;

  const handleAddToCart = () => {
    // For wholesale, enforce minimum quantity if they added less
    const finalQty = purchaseType === 'wholesale' && quantity < product.minWholesaleQty 
      ? product.minWholesaleQty 
      : quantity;

    onAddToCart(product, purchaseType, foodState, finalQty);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleTypeChange = (type: 'retail' | 'wholesale') => {
    setPurchaseType(type);
    if (type === 'wholesale' && quantity < product.minWholesaleQty) {
      setQuantity(product.minWholesaleQty);
    }
  };

  const handleStateChange = (state: 'frozen' | 'cooked') => {
    setFoodState(state);
    if (state === 'cooked') {
      setShowPackaging(false);
    } else {
      setShowPackaging(true);
    }
  };

  return (
    <div 
      className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-brand-mint/40 flex flex-col h-full group"
      id={`product-card-${product.id}`}
    >
      {/* Product Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-light">
        <img 
          src={showPackaging ? product.imageFrozen : product.imageCooked} 
          alt={lang === 'en' ? product.nameEn : product.nameRu} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
          id={`product-image-${product.id}`}
        />
        
        {/* Floating Category Tag */}
        <span className="absolute top-3 left-3 bg-brand-dark/85 backdrop-blur-sm text-brand-light text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full border border-brand-accent/40 z-10">
          {product.category === 'dumplings' 
            ? (lang === 'en' ? 'Dumplings' : 'Пельмени/Манты')
            : product.category === 'samsy'
            ? (lang === 'en' ? 'Samsy' : 'Самсы')
            : product.category === 'oromo'
            ? 'Oromo'
            : (lang === 'en' ? 'Gourmet' : 'Премиум')
          }
        </span>

        {/* Hot Steaming Badge for Cooked Dishes */}
        {foodState === 'cooked' && !showPackaging && (
          <span className="absolute top-3 right-3 bg-red-600/90 backdrop-blur-md text-white text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm border border-red-400/40 z-10 animate-pulse">
            <span>🔥</span>
            <span>{lang === 'en' ? 'Piping Hot' : 'С Пылу С Жару'}</span>
          </span>
        )}

        {/* CSS Active Steam Particle Visualizer (s pylu jaru s parom!) */}
        {foodState === 'cooked' && !showPackaging && (
          <div className="absolute inset-x-0 bottom-6 flex justify-center gap-6 pointer-events-none z-10">
            <div className="w-16 h-12 bg-white/25 rounded-full blur-xl absolute bottom-0 opacity-40" />
            <span className="steam-particle-1 text-white/60 font-serif text-3xl select-none leading-none">⌇</span>
            <span className="steam-particle-2 text-white/50 font-serif text-4xl select-none leading-none -mt-2">⌇</span>
            <span className="steam-particle-3 text-white/60 font-serif text-3xl select-none leading-none">⌇</span>
          </div>
        )}

        {/* See Packaging / Cooked toggle overlay */}
        <button
          onClick={() => setShowPackaging(!showPackaging)}
          className="absolute bottom-3 right-3 bg-white/95 hover:bg-brand-mint text-brand-dark hover:text-brand-dark border border-brand-mint/60 text-[11px] font-semibold tracking-wide py-1.5 px-3 rounded-lg flex items-center gap-1.5 shadow-md transition-all z-10"
          title={lang === 'en' ? 'Switch between dish & box' : 'Переключить вид: готовое блюдо или коробка'}
          id={`toggle-packaging-${product.id}`}
        >
          {showPackaging ? (
            <>
              <Eye size={13} className="text-brand-accent" />
              <span>{lang === 'en' ? 'See Cooked' : 'Готовое Блюдо'}</span>
            </>
          ) : (
            <>
              <PackageOpen size={13} className="text-brand-medium" />
              <span>{lang === 'en' ? 'See Packaging' : 'В Упаковке'}</span>
            </>
          )}
        </button>
      </div>

      {/* Product Information Section */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Product Name */}
          <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-dark tracking-tight leading-snug">
            {lang === 'en' ? product.nameEn : product.nameRu}
          </h3>

          {/* Product Description */}
          <p className="text-xs text-brand-dark/70 font-sans mt-2 line-clamp-3 leading-relaxed">
            {lang === 'en' ? product.descriptionEn : product.descriptionRu}
          </p>

          {/* Ingredients list overlay on hover */}
          <div className="flex flex-wrap gap-1 mt-3">
            {product.ingredients.slice(0, 3).map((ing, i) => (
              <span key={i} className="text-[10px] bg-brand-light text-brand-dark/80 px-2 py-0.5 rounded-full border border-brand-mint/40 font-medium">
                {ing}
              </span>
            ))}
            {product.ingredients.length > 3 && (
              <span className="text-[10px] text-brand-accent font-semibold px-1.5 py-0.5">
                +{product.ingredients.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Custom Order Selectors */}
        <div className="space-y-3 pt-2 border-t border-brand-mint/30">
          
          {/* Retail vs Wholesale Selector (Optom i v Roznicu) */}
          <div className="flex bg-brand-light rounded-lg p-0.5 border border-brand-mint/40" id="purchase-type-container">
            <button
              onClick={() => handleTypeChange('retail')}
              className={`flex-1 text-center py-1.5 rounded-md text-xs font-semibold tracking-wide transition-all ${
                purchaseType === 'retail' 
                  ? 'bg-brand-dark text-white shadow-sm' 
                  : 'text-brand-dark/70 hover:text-brand-dark'
              }`}
              id={`btn-retail-${product.id}`}
            >
              {lang === 'en' ? 'Retail' : 'В розницу'}
            </button>
            <button
              onClick={() => handleTypeChange('wholesale')}
              className={`flex-1 text-center py-1.5 rounded-md text-xs font-semibold tracking-wide transition-all relative ${
                purchaseType === 'wholesale' 
                  ? 'bg-brand-dark text-white shadow-sm' 
                  : 'text-brand-dark/70 hover:text-brand-dark'
              }`}
              id={`btn-wholesale-${product.id}`}
            >
              <span>{lang === 'en' ? 'Wholesale' : 'Оптом'}</span>
              <span className="absolute -top-1 -right-1 bg-brand-accent text-brand-dark text-[8px] font-bold px-1 rounded-full scale-90">
                %
              </span>
            </button>
          </div>

          {/* Frozen vs Cooked Selector (Zamorojennyi i Gotovyi) */}
          <div className="flex bg-brand-light rounded-lg p-0.5 border border-brand-mint/40" id="food-state-container">
            <button
              onClick={() => handleStateChange('frozen')}
              className={`flex-1 text-center py-1.5 rounded-md text-xs font-semibold tracking-wide transition-all ${
                foodState === 'frozen' 
                  ? 'bg-brand-medium text-brand-dark font-bold shadow-sm' 
                  : 'text-brand-dark/70 hover:text-brand-dark'
              }`}
              id={`btn-frozen-${product.id}`}
            >
              ❄️ {lang === 'en' ? 'Frozen' : 'Замороженный'}
            </button>
            <button
              onClick={() => handleStateChange('cooked')}
              className={`flex-1 text-center py-1.5 rounded-md text-xs font-semibold tracking-wide transition-all ${
                foodState === 'cooked' 
                  ? 'bg-brand-accent text-brand-dark font-bold shadow-sm' 
                  : 'text-brand-dark/70 hover:text-brand-dark'
              }`}
              id={`btn-cooked-${product.id}`}
            >
              🔥 {lang === 'en' ? 'Ready to Eat' : 'Готовое'}
            </button>
          </div>
        </div>

        {/* Pricing, Quantity & Add to Basket section */}
        <div className="space-y-3 pt-2">
          
          <div className="flex items-end justify-between" id="price-pack-container">
            {/* Price display with correct state */}
            <div>
              <span className="text-2xl font-bold font-serif text-brand-dark">
                ${currentPrice.toFixed(2)}
              </span>
              <span className="text-[10px] text-brand-dark/60 block font-semibold uppercase tracking-wider">
                {lang === 'en' ? 'Price per pack' : 'Цена за упаковку'}
              </span>
            </div>

            {/* Pack size info */}
            <div className="text-right">
              <span className="text-xs bg-brand-mint text-brand-dark px-2.5 py-1 rounded-full font-medium border border-brand-medium/20 inline-block">
                📦 {currentPackSize}
              </span>
            </div>
          </div>

          {/* Wholesale Min-Qty warning / Info indicator */}
          {purchaseType === 'wholesale' && (
            <div className="flex items-start gap-1.5 bg-amber-50 text-amber-800 p-2 rounded-lg text-[11px] border border-amber-100" id="wholesale-warning">
              <Info size={13} className="shrink-0 mt-0.5 text-amber-600" />
              <span>
                {lang === 'en' 
                  ? `Wholesale discount applies. Minimum order: ${product.minWholesaleQty} packs.`
                  : `Оптовая скидка. Минимальный заказ: ${product.minWholesaleQty} упак.`
                }
              </span>
            </div>
          )}

          {/* Quantity Selector & Action Button */}
          <div className="flex items-center gap-2 pt-1" id="quantity-and-add-container">
            <div className="flex items-center border border-brand-mint rounded-lg overflow-hidden bg-brand-light shrink-0">
              <button
                onClick={() => setQuantity(Math.max(purchaseType === 'wholesale' ? product.minWholesaleQty : 1, quantity - 1))}
                className="px-2.5 py-1.5 text-brand-dark hover:bg-brand-mint/40 transition-colors font-bold text-sm"
                id={`quantity-minus-${product.id}`}
              >
                -
              </button>
              <span className="px-3 py-1 text-sm font-semibold text-brand-dark font-mono bg-white min-w-[28px] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-2.5 py-1.5 text-brand-dark hover:bg-brand-mint/40 transition-colors font-bold text-sm"
                id={`quantity-plus-${product.id}`}
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className={`flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-sm ${
                isAdded 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-brand-dark hover:bg-brand-dark/95 text-brand-light hover:-translate-y-0.5 hover:shadow-md'
              }`}
              id={`add-to-cart-btn-${product.id}`}
            >
              {isAdded ? (
                <>
                  <Check size={16} />
                  <span>{lang === 'en' ? 'Added!' : 'Добавлено!'}</span>
                </>
              ) : (
                <span>
                  {lang === 'en' ? 'Add to Cart' : 'В корзину'}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
