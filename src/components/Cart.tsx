import React, { useState } from 'react';
import { X, Trash2, ChevronRight, Phone, CheckCircle, Copy } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (itemId: string, newQty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  lang: 'en' | 'ru';
}

export default function Cart({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  lang
}: CartProps) {
  const [customerName, setCustomerName] = useState('');
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [specialNotes, setSpecialNotes] = useState('');
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [copiedOrder, setCopiedOrder] = useState(false);

  if (!isOpen) return null;

  // Compute total pricing
  const totalAmount = cartItems.reduce((acc, item) => {
    let price = 0;
    if (item.type === 'retail') {
      price = item.state === 'frozen' ? item.product.priceRetailFrozen : item.product.priceRetailCooked;
    } else {
      price = item.state === 'frozen' ? item.product.priceWholesaleFrozen : item.product.priceWholesaleCooked;
    }
    return acc + (price * item.quantity);
  }, 0);

  // Generate WhatsApp message content beautifully formatted
  const generateOrderMessage = () => {
    let text = `✨ *NEW ORDER: HANI'S KITCHEN* ✨\n`;
    text += `━━━━━━━━━━━━━━━━━━━━\n`;
    text += `👤 *Customer Details:*\n`;
    text += `• Name: ${customerName || 'Valued Customer'}\n`;
    text += `• Phone: ${customerPhone || 'Not provided'}\n`;
    text += `• Type: ${deliveryType === 'delivery' ? '🚗 Home Delivery' : '🏪 In-Store Pickup'}\n`;
    if (deliveryType === 'delivery') {
      text += `• Address: ${deliveryAddress || 'Address needed'}\n`;
    }
    if (specialNotes) {
      text += `• Notes: ${specialNotes}\n`;
    }
    text += `━━━━━━━━━━━━━━━━━━━━\n`;
    text += `🛍️ *Order Items:*\n`;

    cartItems.forEach((item, index) => {
      let price = 0;
      if (item.type === 'retail') {
        price = item.state === 'frozen' ? item.product.priceRetailFrozen : item.product.priceRetailCooked;
      } else {
        price = item.state === 'frozen' ? item.product.priceWholesaleFrozen : item.product.priceWholesaleCooked;
      }
      const itemTotal = price * item.quantity;
      const name = lang === 'en' ? item.product.nameEn : item.product.nameRu;
      const stateLabel = item.state === 'frozen' ? '❄️ Frozen' : '🔥 Ready-to-Eat';
      const typeLabel = item.type === 'retail' ? 'Retail' : 'Wholesale';

      text += `${index + 1}. *${name}*\n`;
      text += `   ↳ Qty: ${item.quantity} | ${stateLabel} | ${typeLabel}\n`;
      text += `   ↳ Pack Price: $${price.toFixed(2)} | Subtotal: *$${itemTotal.toFixed(2)}*\n\n`;
    });

    text += `━━━━━━━━━━━━━━━━━━━━\n`;
    text += `💵 *TOTAL AMOUNT: $${totalAmount.toFixed(2)}*\n`;
    text += `Thank you for ordering with Hani's Kitchen!\n`;
    return encodeURIComponent(text);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    // Send to WhatsApp link
    const whatsappNumber = '12066668204'; // real number provided
    const encodedMsg = generateOrderMessage();
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMsg}`;
    
    // Open in a new window/tab safely
    window.open(whatsappUrl, '_blank');
    setOrderSubmitted(true);
  };

  const copyOrderToClipboard = () => {
    const rawText = decodeURIComponent(generateOrderMessage()).replace(/\*/g, '');
    navigator.clipboard.writeText(rawText);
    setCopiedOrder(true);
    setTimeout(() => setCopiedOrder(false), 2000);
  };

  const handleReset = () => {
    onClearCart();
    setCustomerName('');
    setDeliveryAddress('');
    setCustomerPhone('');
    setSpecialNotes('');
    setOrderSubmitted(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="cart-overlay-wrapper">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-brand-dark/30 backdrop-blur-sm transition-opacity" 
        onClick={onClose} 
        id="cart-backdrop"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10" id="cart-drawer">
        <div className="w-screen max-w-md bg-brand-light shadow-2xl flex flex-col h-full border-l border-brand-mint/60">
          
          {/* Header */}
          <div className="px-6 py-5 bg-brand-dark text-brand-light flex items-center justify-between border-b border-brand-accent/20">
            <h2 className="text-xl font-serif font-bold flex items-center gap-2">
              <span>🛍️</span>
              <span>{lang === 'en' ? 'Your Shopping Bag' : 'Ваша Корзина'}</span>
            </h2>
            <button 
              onClick={onClose} 
              className="p-1 rounded-full text-brand-mint hover:text-white hover:bg-white/10 transition-colors"
              id="close-cart-btn"
            >
              <X size={22} />
            </button>
          </div>

          {orderSubmitted ? (
            /* Success State */
            <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col items-center justify-center text-center space-y-6" id="cart-success-state">
              <CheckCircle size={64} className="text-emerald-600 animate-bounce" />
              
              <div>
                <h3 className="font-serif text-2xl font-bold text-brand-dark">
                  {lang === 'en' ? 'Order Sent via WhatsApp!' : 'Заказ отправлен на WhatsApp!'}
                </h3>
                <p className="text-sm text-brand-dark/80 mt-3 max-w-sm leading-relaxed">
                  {lang === 'en' 
                    ? "We've redirected you to WhatsApp to complete and send your order details to Hani's Kitchen. We will coordinate delivery/pickup with you directly!"
                    : "Мы перенаправили вас в WhatsApp для завершения и отправки деталей заказа в Hani's Kitchen. Мы согласуем доставку или самовывоз напрямую!"
                  }
                </p>
              </div>

              {/* Box showing order copy capability if redirect fails */}
              <div className="bg-brand-mint/40 border border-brand-medium/30 p-4 rounded-xl text-left w-full space-y-3">
                <span className="text-[10px] font-bold text-brand-dark uppercase tracking-wider block">
                  {lang === 'en' ? 'Backup Copy Options:' : 'Резервные параметры:'}
                </span>
                <p className="text-[11px] text-brand-dark/75 leading-tight">
                  {lang === 'en' 
                    ? "If WhatsApp didn't open automatically, you can copy your order details to clipboard and paste them directly to 206-666-8204."
                    : "Если WhatsApp не открылся автоматически, вы можете скопировать детали заказа и отправить вручную на номер 206-666-8204."
                  }
                </p>
                <button
                  onClick={copyOrderToClipboard}
                  className="w-full py-2 bg-white hover:bg-brand-mint text-brand-dark border border-brand-medium/50 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <Copy size={14} className="text-brand-accent" />
                  <span>{copiedOrder ? (lang === 'en' ? 'Copied!' : 'Скопировано!') : (lang === 'en' ? 'Copy Order Details' : 'Скопировать заказ')}</span>
                </button>
              </div>

              <div className="space-y-3 w-full">
                <a
                  href={`https://wa.me/12066668204?text=${generateOrderMessage()}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <Phone size={16} />
                  <span>{lang === 'en' ? 'Open WhatsApp Again' : 'Открыть WhatsApp еще раз'}</span>
                </a>
                
                <button
                  onClick={handleReset}
                  className="w-full py-2.5 text-brand-dark/70 hover:text-brand-dark text-xs font-semibold uppercase tracking-wider"
                >
                  {lang === 'en' ? 'Start a New Order' : 'Начать новый заказ'}
                </button>
              </div>
            </div>
          ) : (
            /* Standard Cart Items List & Checkout */
            <div className="flex-1 flex flex-col min-h-0" id="cart-content-active">
              
              {/* Items List */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12" id="cart-empty-state">
                    <span className="text-5xl">🥟</span>
                    <div>
                      <h4 className="font-serif text-lg font-bold text-brand-dark">
                        {lang === 'en' ? 'Your cart is feeling light' : 'В корзине пока пусто'}
                      </h4>
                      <p className="text-xs text-brand-dark/60 mt-1 max-w-xs">
                        {lang === 'en' 
                          ? 'Add some gourmet, handmade Kyrgyz & European dishes to get started.' 
                          : 'Добавьте вкусные домашние пельмени, сочные манты или хрустящие самсы!'
                        }
                      </p>
                    </div>
                    <button
                      onClick={onClose}
                      className="px-6 py-2 bg-brand-dark text-brand-light hover:bg-brand-dark/95 text-xs font-semibold rounded-full shadow-sm"
                    >
                      {lang === 'en' ? 'Browse Delicious Food' : 'Перейти к меню'}
                    </button>
                  </div>
                ) : (
                  cartItems.map((item) => {
                    let price = 0;
                    if (item.type === 'retail') {
                      price = item.state === 'frozen' ? item.product.priceRetailFrozen : item.product.priceRetailCooked;
                    } else {
                      price = item.state === 'frozen' ? item.product.priceWholesaleFrozen : item.product.priceWholesaleCooked;
                    }

                    const itemTotal = price * item.quantity;

                    return (
                      <div 
                        key={item.id} 
                        className="flex gap-4 p-3.5 bg-white rounded-xl border border-brand-mint/40 shadow-sm hover:border-brand-medium/50 transition-colors"
                        id={`cart-item-${item.id}`}
                      >
                        {/* Thumbnail */}
                        <div className="h-16 w-16 rounded-lg overflow-hidden shrink-0 border border-brand-mint/20">
                          <img 
                            src={item.state === 'frozen' ? item.product.imageFrozen : item.product.imageCooked} 
                            alt={lang === 'en' ? item.product.nameEn : item.product.nameRu} 
                            className="h-full w-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div className="flex justify-between items-start gap-2">
                            <div>
                              <h4 className="font-serif text-sm font-bold text-brand-dark truncate">
                                {lang === 'en' ? item.product.nameEn : item.product.nameRu}
                              </h4>
                              {/* Option Tags */}
                              <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                                <span className="text-[9px] font-bold bg-brand-light text-brand-dark px-1.5 py-0.5 rounded uppercase border border-brand-mint/30">
                                  {item.type === 'retail' ? (lang === 'en' ? 'Retail' : 'Розница') : (lang === 'en' ? 'Wholesale' : 'Опт')}
                                </span>
                                <span className="text-[9px] font-semibold bg-brand-mint text-brand-dark px-1.5 py-0.5 rounded">
                                  {item.state === 'frozen' ? '❄️ ' + (lang === 'en' ? 'Frozen' : 'Замор.') : '🔥 ' + (lang === 'en' ? 'Ready' : 'Готовое')}
                                </span>
                              </div>
                            </div>
                            
                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="text-gray-400 hover:text-rose-600 p-1 rounded-full hover:bg-rose-50 transition-colors shrink-0"
                              title={lang === 'en' ? 'Remove item' : 'Удалить'}
                              id={`remove-item-${item.id}`}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>

                          <div className="flex justify-between items-center mt-2 pt-2 border-t border-brand-light">
                            {/* Qty Manager */}
                            <div className="flex items-center border border-brand-mint/60 rounded-md overflow-hidden bg-brand-light scale-90 origin-left">
                              <button
                                onClick={() => onUpdateQty(item.id, Math.max(item.type === 'wholesale' ? item.product.minWholesaleQty : 1, item.quantity - 1))}
                                className="px-2 py-0.5 text-brand-dark font-bold text-xs"
                                id={`cart-minus-${item.id}`}
                              >
                                -
                              </button>
                              <span className="px-2 py-0.5 text-xs font-semibold text-brand-dark font-mono bg-white min-w-[20px] text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                                className="px-2 py-0.5 text-brand-dark font-bold text-xs"
                                id={`cart-plus-${item.id}`}
                              >
                                +
                              </button>
                            </div>

                            {/* Price */}
                            <span className="text-sm font-bold text-brand-dark font-serif">
                              ${itemTotal.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Pricing Subtotal Block */}
              {cartItems.length > 0 && (
                <div className="border-t border-brand-mint bg-brand-mint/25 p-5 space-y-3" id="cart-total-block">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-brand-dark/80">
                      {lang === 'en' ? 'Subtotal Amount:' : 'Сумма заказа:'}
                    </span>
                    <span className="text-2xl font-serif font-extrabold text-brand-dark">
                      ${totalAmount.toFixed(2)}
                    </span>
                  </div>
                  
                  {/* Checkout Form */}
                  <form onSubmit={handleCheckoutSubmit} className="space-y-3.5 pt-3 border-t border-brand-mint/40" id="checkout-form">
                    <span className="text-xs font-bold text-brand-dark uppercase tracking-wider block">
                      {lang === 'en' ? 'Complete Order Details:' : 'Оформить заказ:'}
                    </span>

                    {/* Name */}
                    <div>
                      <input 
                        type="text" 
                        required
                        placeholder={lang === 'en' ? 'Your Name*' : 'Ваше Имя*'}
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-lg border border-brand-mint/80 bg-white text-brand-dark placeholder-brand-dark/50 focus:outline-none focus:border-brand-medium focus:ring-1 focus:ring-brand-medium"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <input 
                        type="tel" 
                        required
                        placeholder={lang === 'en' ? 'Your Phone Number*' : 'Ваш номер телефона*'}
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-lg border border-brand-mint/80 bg-white text-brand-dark placeholder-brand-dark/50 focus:outline-none focus:border-brand-medium focus:ring-1 focus:ring-brand-medium"
                      />
                    </div>

                    {/* Delivery / Pickup Choice */}
                    <div className="flex bg-white rounded-lg p-0.5 border border-brand-mint/80">
                      <button
                        type="button"
                        onClick={() => setDeliveryType('delivery')}
                        className={`flex-1 text-center py-1.5 rounded-md text-[11px] font-semibold transition-all ${
                          deliveryType === 'delivery' 
                            ? 'bg-brand-dark text-white' 
                            : 'text-brand-dark/70'
                        }`}
                      >
                        🚗 {lang === 'en' ? 'Delivery' : 'Доставка'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeliveryType('pickup')}
                        className={`flex-1 text-center py-1.5 rounded-md text-[11px] font-semibold transition-all ${
                          deliveryType === 'pickup' 
                            ? 'bg-brand-dark text-white' 
                            : 'text-brand-dark/70'
                        }`}
                      >
                        🏪 {lang === 'en' ? 'In-Store Pickup' : 'Самовывоз'}
                      </button>
                    </div>

                    {/* Address (If delivery is chosen) */}
                    {deliveryType === 'delivery' && (
                      <div className="animate-fade-in">
                        <input 
                          type="text" 
                          required={deliveryType === 'delivery'}
                          placeholder={lang === 'en' ? 'Delivery Address (Seattle area)*' : 'Адрес доставки (Сиэтл)*'}
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          className="w-full text-xs p-2.5 rounded-lg border border-brand-mint/80 bg-white text-brand-dark placeholder-brand-dark/50 focus:outline-none focus:border-brand-medium focus:ring-1 focus:ring-brand-medium"
                        />
                      </div>
                    )}

                    {/* Notes */}
                    <div>
                      <textarea 
                        placeholder={lang === 'en' ? 'Special Requests (e.g. deliver frozen, extra spices)' : 'Пожелания (напр. доставить замороженным, без специй)'}
                        value={specialNotes}
                        onChange={(e) => setSpecialNotes(e.target.value)}
                        rows={2}
                        className="w-full text-xs p-2.5 rounded-lg border border-brand-mint/80 bg-white text-brand-dark placeholder-brand-dark/50 focus:outline-none focus:border-brand-medium focus:ring-1 focus:ring-brand-medium resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full py-3 bg-brand-dark hover:bg-brand-dark/95 text-brand-light font-semibold rounded-xl flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5 transition-all text-sm mt-2"
                      id="submit-order-whatsapp-btn"
                    >
                      <Phone size={16} className="text-brand-accent" />
                      <span>
                        {lang === 'en' ? 'Submit Order via WhatsApp' : 'Оформить через WhatsApp'}
                      </span>
                      <ChevronRight size={16} />
                    </button>
                  </form>
                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
